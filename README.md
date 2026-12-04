# Batlah · بتلة

An Arabic-first floral studio demo for Saudi Arabia, built with React, Vite, TypeScript and Tailwind CSS. All images, fonts, translations and catalog data ship with the storefront. Customers can order a bouquet, a custom arrangement or their entire bag through WhatsApp.

## Run locally

Use Node.js 22.13+ LTS or 24+ and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The initial language is Arabic. The language selection and cart items persist on the same browser. Optional delivery and gift details stay in memory until the page reloads.

## Verify

```sh
npm run lint
npm run build
npm run preview
```

For the browser regression suite, install its local Chromium binary once.

```sh
npx playwright install chromium
npm run test:browser
```

The suite starts Vite on a temporary loopback port, checks both languages at 360, 390, 768, 1024, 1280 and 1536 px, and exercises shopping, accessibility and message generation. To save viewport screenshots, append `-- --screenshots <directory>` to the test command.

## Customize the demo

- **Shop details.** Edit `src/config/site.ts` for the WhatsApp number, working hours, address key, delivery cities, Instagram link and currency. Replace `9665XXXXXXXX` with the shop’s international number using digits only. The number appears in all WhatsApp links and the footer.
- **Catalog.** Edit `src/data/products.ts` for prices, flower tags, occasion assignments, badges and image mapping. Each product ID has a matching name, description and image description under `products` in both locale files. Keep IDs stable when updating the catalog so existing bags still work. Removed products are discarded when a saved bag is loaded.
- **Photos.** Store local WebP files in `public/images/`. Product images have full-size, `-medium` and `-small` variants. Occasion covers reference product IDs in `src/data/categories.ts`. Studio photos and their descriptions are mapped in `src/data/gallery.ts`.
- **Language and content.** Edit `src/i18n/locales/ar.json` and `en.json`. Keep both key sets aligned. These files include the wordmark text, metadata, customer-facing copy, image descriptions and WhatsApp templates. Preserve interpolation fields such as `{{name}}` and `{{total}}`.
- **Visual identity.** Theme tokens and fonts live in `src/index.css`. The brand lockup is in `src/components/ui/Brand.tsx` and the flower favicon is in `public/favicon.svg`.
- **Order handoff.** `src/lib/whatsapp.ts` encodes the current-language message. The bag total covers flowers. The florist confirms availability, delivery charges, timing and payment in the conversation.

## Client handoff

Batlah, the wordmark, AI-generated floral photography, product catalog, prices, reviews, contact details, social link, cities, hours and delivery promises are demo content. Replace or approve them with the client and test the configured WhatsApp number on a real phone. Once a public domain is available, use its absolute image URL for `og:image` in `index.html` for social sharing.
