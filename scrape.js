# LRP Report Viewer — Setup Guide

## What you have
```
lrp-project/
├── index.html                        ← your website
├── public/
│   └── lrp-data.json                 ← cached data (auto-updated daily)
├── scripts/
│   ├── package.json                  ← scraper dependencies
│   └── scrape.js                     ← Playwright scraper
└── .github/
    └── workflows/
        └── scrape.yml                ← runs daily at 4 PM CST (Mon–Fri)
```

---

## Step 1 — Create a GitHub Repository

1. Go to **github.com** and sign in
2. Click the **+** button (top right) → **New repository**
3. Name it: `lrp-report` (or anything you like)
4. Set it to **Public**
5. **Do NOT** check "Add a README" — leave it empty
6. Click **Create repository**

---

## Step 2 — Upload the Files

GitHub will show you an empty repo page. Click **"uploading an existing file"**.

Upload ALL files, keeping the folder structure exactly as-is:
- `index.html`
- `public/lrp-data.json`
- `scripts/package.json`
- `scripts/scrape.js`
- `.github/workflows/scrape.yml`

> **Important:** The `.github` folder starts with a dot — make sure it uploads. On Mac, press Cmd+Shift+. to show hidden files.

Click **Commit changes**.

---

## Step 3 — Connect to Vercel

1. Go to **vercel.com** and sign in (you already connected with GitHub)
2. Click **Add New Project**
3. Find your `lrp-report` repo and click **Import**
4. Leave all settings as default — Vercel will auto-detect it as a static site
5. Click **Deploy**

In about 60 seconds your site will be live at a URL like:
`https://lrp-report-yourname.vercel.app`

---

## Step 4 — Test the Scraper Manually

Before waiting until 4 PM, run it once manually to make sure it works:

1. In your GitHub repo, click the **Actions** tab
2. Click **Scrape USDA LRP Report** in the left sidebar
3. Click **Run workflow** → **Run workflow** (green button)
4. Watch the run — it should take about 60–90 seconds
5. When it's green ✓, check your `public/lrp-data.json` file — it should have fresh data

If the scraper run is green, your daily automation is confirmed working.

---

## Step 5 — Verify on Vercel

After the workflow runs and commits new data, Vercel will automatically redeploy (takes ~30 seconds). Visit your Vercel URL and you should see today's full LRP data.

---

## Daily Schedule

The scraper runs automatically at **4:00 PM CST Monday–Friday**.

If USDA hasn't published data yet (happens occasionally), the scraper preserves the previous day's data rather than wiping it.

---

## Troubleshooting

**Scraper fails (red X in Actions):**
- Click the failed run → expand the "Run scraper" step to see the error
- Most common cause: USDA site was temporarily down. Just re-run manually.

**Site shows old data:**
- Check the Actions tab — did the latest run succeed?
- Vercel redeploys automatically after every successful commit, usually within 30s

**Need help?**
- GitHub Actions logs are under the **Actions** tab in your repo
- Each run shows exactly what happened step by step
