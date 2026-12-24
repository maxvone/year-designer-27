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

## 3. Publish on GitHub Pages

1. Put all these files in the top level of a GitHub repository, including `assets/`.
2. In the repository, open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. After a minute or two, the page is at `https://YOUR_USERNAME.github.io/YOUR_REPO/`.
5. In `index.html`, replace each `https://YOUR_SITE_URL` with that address, without a slash at the end. Link previews need it to show the picture (`assets/og-image.jpg`).

## 4. Use your own domain later

1. In **Settings > Pages > Custom domain**, enter your domain and save. GitHub adds a `CNAME` file for you.
2. Where you bought the domain, add a DNS record. For a subdomain such as `www.example.com`, add a `CNAME` record that points to `YOUR_USERNAME.github.io`. For a bare domain such as `example.com`, add the `A` records listed in [GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
3. When GitHub offers it, turn on **Enforce HTTPS**.
4. Update the `https://YOUR_SITE_URL` addresses in `index.html` again.

## Fonts

`assets/fonts/` holds Neue Montreal (`sans-regular.woff2`, `sans-bold.woff2`) and Lady Boss (`hand.woff2`), which is used only for the signature.

Check that your licences for both fonts cover use on a public website.
