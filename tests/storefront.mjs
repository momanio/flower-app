import assert from 'node:assert/strict'
import { mkdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { chromium } from 'playwright'
import { createRequire } from 'node:module'
import { spawn } from 'node:child_process'
import { once } from 'node:events'

const require = createRequire(import.meta.url)
async function audit(page, surface) {
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
  const issues = await page.evaluate(async () => {
    const result = await window.axe.run(document, {
      iframes: false, // The embedded Google Maps document is hosted by Google.
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
    })
    return result.violations.map((issue) => ({
      id: issue.id,
      elements: issue.nodes.map((node) => node.target),
    }))
  })
  assert.deepEqual(issues, [], surface + ': ' + JSON.stringify(issues))
}

const {
  values: { screenshots },
} = parseArgs({
  options: { screenshots: { type: 'string' } },
})
if (screenshots) await mkdir(screenshots, { recursive: true })
const windows = process.platform === 'win32'
const server = spawn(
  process.execPath,
  [
    process.env.npm_execpath,
    'run',
    'dev',
    '--',
    '--host',
    '127.0.0.1',
    '--port',
    '0',
    '--bypass-lock',
  ],
  {
    detached: !windows,
    stdio: ['ignore', 'pipe', 'inherit'],
    env: { ...process.env, NO_COLOR: '1' },
  },
)
let browser
try {
  const origin = await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Vite did not start in time')), 30000)
    server.stdout.on('data', (chunk) => {
      const url = chunk.toString().match(/http:\/\/127\.0\.0\.1:\d+\//)
      if (url) {
        clearTimeout(timeout)
        resolve(url[0])
      }
    })
    server.once('exit', (code) => {
      clearTimeout(timeout)
      reject(new Error('Vite exited: ' + code))
    })
    server.once('error', (error) => {
      clearTimeout(timeout)
      reject(error)
    })
  })
  browser = await chromium.launch()
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  // Keep the storefront checks independent of Google's map tiles and scripts.
  await page.route('https://www.google.com/maps?**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Map</title>' }),
  )
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) errors.push(message.text())
  })
  page.on('response', (res) => {
    if (res.status() >= 400) errors.push(res.status() + ' ' + res.url())
  })
  await page.goto(origin)
  await page.locator('.hero h1').waitFor()
  assert.equal(await page.locator('html').getAttribute('lang'), 'ar')
  const locales = {}
  for (const lang of ['ar', 'en']) {
    locales[lang] = JSON.parse(
      await readFile(new URL('../src/i18n/locales/' + lang + '.json', import.meta.url), 'utf8'),
    )
  }

  for (const lang of ['ar', 'en']) {
    const copy = locales[lang]
    await page.locator('.header .language-switch button[lang=' + lang + ']').click()
    assert.equal(await page.locator('html').getAttribute('dir'), lang === 'ar' ? 'rtl' : 'ltr')
    assert.equal(await page.title(), copy.meta.title)
    for (const width of [360, 390, 768, 1024, 1280, 1536]) {
      await page.setViewportSize({ width, height: 900 })
      await page.evaluate(async () => {
        window.scrollTo(0, 0)
        await document.fonts.ready
      })
      await page.locator('.hero img').evaluate((img) => img.decode())
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      assert.ok(overflow <= 0, lang + ' / ' + width + 'px overflows by ' + overflow + 'px')
      const triggers = await page
        .locator('.hero-actions a, .header button:visible')
        .evaluateAll((elements) =>
          elements.map((el) => ({
            label: el.textContent,
            width: el.getBoundingClientRect().width,
            height: el.getBoundingClientRect().height,
          })),
        )
      assert.ok(
        triggers.every((el) => el.width >= 44 && el.height >= 44),
        JSON.stringify(triggers),
      )
      if (screenshots)
        await page.screenshot({ path: join(screenshots, lang + '-' + width + '.png') })
    }

    await audit(page, lang + ' storefront')
    const cards = page.locator('.product-card')
    assert.equal(await cards.count(), 8)
    for (const card of await cards.all()) {
      const href = new URL(await card.locator('.product-wa').getAttribute('href'))
      assert.equal(href.host, 'wa.me')
      const message = href.searchParams.get('text')
      assert.ok(message.includes(await card.locator('h3').textContent()))
      assert.ok(message.includes(await card.locator('.price').textContent()))
      assert.match(message, /1/)
    }
    await page.locator('.filters button').nth(2).click()
    assert.equal(await cards.count(), 1)
    await page.locator('.occasion').nth(4).click()
    assert.equal(await cards.count(), 2)
    await page.locator('.occasion-filter').click()
    await cards.first().locator('button').click()
    await cards.nth(1).locator('button').click()
    await page.locator('.bag-trigger').click()
    await page.locator('.cart-items li').first().locator('.stepper button').last().click()
    const drawer = page.locator('.cart-drawer')
    await drawer.locator('summary').click()
    await drawer.locator('input').nth(0).fill('Noor')
    await drawer.locator('input[type=date]').fill('2099-06-20')
    await drawer.locator('input').nth(2).fill('Al Yasmin')
    await drawer.locator('textarea').fill('For you & Mum ♥')
    await audit(page, lang + ' drawer')
    if (screenshots) await page.screenshot({ path: join(screenshots, lang + '-bag.png') })
    const order = new URL(
      await drawer.locator('.checkout a').getAttribute('href'),
    ).searchParams.get('text')
    for (const part of [
      'Noor',
      '2099-06-20',
      'Al Yasmin',
      'For you & Mum ♥',
      '× 2',
      '× 1',
      '570',
      '250',
      '820',
      copy.products['garden-whisper'].name,
    ])
      assert.ok(order.includes(part), order)
    await page.keyboard.press('Escape')
    await page.reload()
    assert.equal(await page.locator('html').getAttribute('lang'), lang)
    await page.locator('.bag-trigger').click()
    assert.equal(await page.locator('.stepper span').first().textContent(), '2')
    await page.locator('.remove-item').first().click()
    await page.locator('.remove-item').first().click()
    await page.locator('.empty-cart').waitFor()
    await page.keyboard.press('Escape')

    const builder = page.locator('#custom')
    await builder.locator('select').first().selectOption('tulips')
    const custom = new URL(await builder.locator('a').getAttribute('href')).searchParams.get('text')
    for (const choice of ['tulips', 'blush', 'medium', 'paper'])
      assert.ok(custom.includes(copy.custom.choices[choice]))
    await page.locator('.gallery-grid button').first().click()
    await page.locator('.lightbox-bar button').last().click()
    assert.equal(await page.locator('#photo-title').textContent(), copy.gallery.alts.petals)
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('#gallery + #delivery').count(), 1)
    const map = page.locator('main:has(+ footer) > .studio-map:last-child')
    const embed = map.locator('iframe')
    assert.equal(await embed.getAttribute('title'), copy.delivery.location)
    const mapUrl = new URL(await embed.getAttribute('src'))
    assert.equal(mapUrl.origin, 'https://www.google.com')
    assert.equal(mapUrl.searchParams.get('q'), copy.delivery.location)
    assert.equal(mapUrl.searchParams.get('hl'), lang)
    assert.equal(mapUrl.searchParams.get('output'), 'embed')
    const openMap = map.getByRole('link', { name: copy.delivery.openMap })
    const mapLink = new URL(await openMap.getAttribute('href'))
    assert.equal(mapLink.searchParams.get('query'), copy.delivery.location)
    await page.locator('#faq summary').first().click()
    assert.equal(await page.locator('#faq details').first().getAttribute('open'), '')
    await page.setViewportSize({ width: 360, height: 780 })
    await page.locator('.open-menu').click()
    await page.locator('.menu-dialog a[href="#bouquets"]').click()
    assert.equal(await page.locator('.menu-dialog').count(), 0)
    await page.locator('.bag-trigger').click()
    assert.ok(
      await page
        .locator('.cart-drawer')
        .evaluate((el) => el.getBoundingClientRect().width <= innerWidth),
    )
    await page.keyboard.press('Escape')
    console.log(
      lang +
        ': six viewport sizes, catalog, cart, messages, builder, gallery, map, FAQ and mobile navigation passed',
    )
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.locator('.marquee-control').click()
  await page.waitForFunction(
    () => Math.abs(document.querySelector('.occasion-list').scrollLeft) > 8,
  )
  await page.locator('.marquee-control').click()
  assert.equal(await page.locator('.occasion-list').getAttribute('data-playing'), 'false')
  await page.locator('.filters button').nth(1).click()
  await page.locator('#custom').scrollIntoViewIfNeeded()
  const imageFailures = await page.locator('img').evaluateAll(async (images) => {
    await Promise.all(
      images.map((img) => {
        img.loading = 'eager'
        return img.decode().catch(() => {})
      }),
    )
    return images.filter((img) => !img.naturalWidth).map((img) => img.src)
  })
  assert.deepEqual(imageFailures, [])
  if (screenshots) {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.locator('.filters button').first().click()
    await page.screenshot({ path: join(screenshots, 'collection.png') })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.screenshot({ path: join(screenshots, 'storefront.png'), fullPage: true })
  }
  assert.deepEqual(errors, [])
} finally {
  await browser?.close()
  if (server.pid && server.exitCode === null) {
    const closed = once(server, 'exit')
    if (windows) spawn('taskkill', ['/PID', String(server.pid), '/T', '/F'])
    else process.kill(-server.pid, 'SIGTERM')
    await closed
  }
}
