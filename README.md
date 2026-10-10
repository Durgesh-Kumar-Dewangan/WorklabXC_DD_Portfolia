# Durgesh XC portfolio

A static, dependency-free site: `index.html`, `assets/` and `favicon.svg`. There is no build step.

## Deploy with GitHub (recommended)
1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Set **Framework Preset** to **Other**. Leave Build Command and Output Directory empty, then click **Deploy**.

Every push to `main` redeploys the site.

## Deploy with the CLI
```
npm i -g vercel
vercel        # preview deployment
vercel --prod # production deployment
```

## Edit the site
- Text, projects and email addresses are in `index.html`.
- Replace `assets/photo.jpg` or `assets/testaing-logo.png` with new files of the same name.
- After you get your live URL, you can add `<meta property="og:image" content="https://YOUR-DOMAIN/assets/photo.jpg">` to the `<head>` for link previews.

## Notes
- Fonts load from Google Fonts. The site works without them but falls back to system fonts.
- `vercel.json` turns on clean URLs, basic security headers and a one-week cache for `/assets`.
