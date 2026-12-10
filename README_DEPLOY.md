# Deploying frederickwatsonthird.com (Zero Build Step)

This folder is a self-contained, production-ready static portfolio site (HTML5, CSS3, vanilla JS, and optimized local images). You can host it for **free** and point your existing Wix domain (`frederickwatsonthird.com`) straight to it.

## Option A: GitHub Pages (Free, Easy Git Updates)
1. Create a public GitHub repository (e.g., `portfolio`).
2. Upload/push all files from this folder (`index.html`, `yardsign.html`, `checkin.html`, `sf-jordan.html`, `about.html`, `styles.css`, `script.js`, and `assets/`).
3. In GitHub: **Settings → Pages → Source: Deploy from a branch (`main` / root)**.
4. Under **Custom domain**, enter `www.frederickwatsonthird.com` and enable **Enforce HTTPS**.
5. In **Wix Domains → Manage DNS Records** for `frederickwatsonthird.com`:
   - Set **A Records** for `@` (apex) to GitHub Pages IPs:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Set **CNAME** for `www` to `<your-github-username>.github.io`.

## Option B: Cloudflare Pages or Netlify Drop (Fastest — Drag & Drop)
1. Go to **pages.cloudflare.com** (or **app.netlify.com/drop**).
2. Drag and drop this entire folder (or zip) to publish instantly with free HTTPS.
3. Add `frederickwatsonthird.com` and `www.frederickwatsonthird.com` as custom domains in the dashboard.
4. Copy the exact `A` and `CNAME` records shown into **Wix Domains → Manage DNS Records**.

## Note on Google Confidentiality
This external portfolio intentionally excludes Google-internal operational details, site codes, bonuses, and internal event flyers — keep those inside your corp-only Google Slides deck and gResume.
