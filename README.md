# Mirys Cleanings — static website

A responsive, lightweight, no-framework site suitable for **GitHub Pages**. Uses the two supplied brand images. No build process or npm dependencies.

## Preview locally
Open `index.html` in a browser, or from the project folder run `python3 -m http.server 8000` and open `http://localhost:8000`.

## Quote requests
The form sends requests through FormSubmit (https://formsubmit.co) to the inbox set as `BUSINESS_EMAIL` in `script.js`. If you change that address, send a test request and click the activation link FormSubmit emails you.

## Reviews
The review form emails each review to the same inbox. Reviews are not posted automatically: add the ones customers gave permission to share to `index.html`.

## Publish using GitHub Pages
1. Create a public repository and upload all files preserving `assets/` folder.
2. In GitHub repository **Settings → Pages**, choose **Deploy from a branch**, `main`, `/ (root)` and save.
3. Open the URL GitHub provides and test all navigation and the form on desktop and mobile.
4. When ready for a custom domain, configure it in **Settings → Pages → Custom domain** and follow GitHub's current DNS instructions for your domain provider. Enable **Enforce HTTPS** when available.

## Photos and licensing
- The two supplied logo files are local assets in `assets/`.
- Photos are free stock images loaded from Unsplash (https://unsplash.com/license). They are not photos of our own work. The service-card photos are set in `styles.css`, and the photo row is in `index.html`.
- `assets/commercial.svg` and `assets/construction.svg` are original drawings, shown only if a service-card photo can't load.
- No client names, ratings, guarantees, address, phone numbers, or service area were invented. Update copy to match the actual business.

## Editing
- Colors are CSS variables at top of `styles.css`.
- Content and services are in `index.html`.
- Navigation and form behavior are in `script.js`.

No cookies, trackers, fonts fetched from third-party services, or analytics are included.
