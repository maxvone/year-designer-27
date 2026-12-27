# year designer '27 landing page

A static page: `index.html`, `styles.css`, `script.js` and `assets/`. There is nothing to build.

## 1. Connect your Kit form

1. In Kit, open your form. Its number is in the address, for example `app.kit.com/forms/designers/1234567/edit`.
2. In the first lines of `script.js`, replace `YOUR_FORM_ID` with that number:
   `https://app.kit.com/forms/1234567/subscriptions`
3. In the form's settings in Kit, set the email that delivers the PDF.

**Until you do this, the page is in demo mode.** Visitors see the success message, but no email is saved. Send yourself a test signup before you share the link. To preview the success message later, set `DEMO_MODE` to `true`, and set it back before you publish.

## 2. Change the workbook picture

The picture in the "what's inside" section is `assets/workbook-preview.webp` (900 × 645px). To change it, replace the file, and update `width` and `height` in `index.html` if the new picture has another size. Keep it under 300 KB so the page stays fast.

## 3. Publish

The site is on GitHub Pages, from the `main` branch and the `/ (root)` folder. Every push to `main` updates https://cosmicrainglow.com in a minute or two.

## 4. The domain

- The `CNAME` file holds the domain for GitHub Pages. Keep it.
- Where you bought the domain, an `ALIAS` record for `cosmicrainglow.com` and a `CNAME` record for `www` point to `maxvone.github.io`.
- If the address ever changes, update the domain in **Settings > Pages > Custom domain** and the three `https://cosmicrainglow.com` addresses at the top of `index.html`. Link previews need them to show the picture (`assets/og-image.jpg`).

## Fonts

`assets/fonts/` holds Neue Montreal (`sans-regular.woff2`, `sans-bold.woff2`) and Lady Boss (`hand.woff2`), which is used only for the signature.

Check that your licences for both fonts cover use on a public website.
