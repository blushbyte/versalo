# Versalo

[Open Versalo](https://blushbyte.github.io/versalo/)

A static Astro landing page for a fictional Shopify translation product. The illustrated street links to a sample product page in English, French, Spanish, Italian and German. The translations are authored examples, and the sample cart is local to the page.

## Local development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev` and open the printed URL ending in `/versalo/`. Run `npm run build` and `npm run preview` to check the static build.

GitHub Actions builds and publishes the contents of `dist/` on each push to `main`. To deploy under a different domain or path, update `site` and `base` in `astro.config.mjs`.

## Signup behavior

The Starter form is a client-side demonstration. There is no backend, payment or subscription. Names and email addresses are cleared after validation. The only event added to the data layer on success is

```js
window.dataLayer.push({event: "generate_lead", plan: "starter"})
```

Check by submitting a blank name and a malformed email. Correct the fields and resubmit. The page should show confirmation without navigating and `window.dataLayer` should contain a single lead.

## Assets

Original AI-generated artwork for this demo is served as responsive WebP files. The Open Graph preview is a 1200 × 630 JPEG. Source Serif 4 and Plus Jakarta Sans are bundled locally via Fontsource under the SIL Open Font License.
