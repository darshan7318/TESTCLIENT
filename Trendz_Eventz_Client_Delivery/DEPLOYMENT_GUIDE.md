# Trendz Eventz — Comprehensive Deployment & Hosting Guide

This guide provides step-by-step instructions for hosting the **Trendz Eventz** website across all major hosting platforms.

---

## Table of Contents
1. [cPanel / Shared Hosting (Hostinger, GoDaddy, Bluehost, Namecheap)](#1-cpanel--shared-hosting)
2. [Netlify (Recommended for Speed & Zero Maintenance)](#2-netlify-recommended)
3. [Vercel](#3-vercel)
4. [Apache or Nginx VPS (Ubuntu / Debian / AWS EC2 / DigitalOcean)](#4-vps-apache--nginx)
5. [Verifying Your Deployment](#5-verifying-your-deployment)

---

## 1. cPanel / Shared Hosting
Most business domains use cPanel or an equivalent web control panel.

### Step-by-Step:
1. Open your hosting control panel (cPanel) and open **File Manager**.
2. Click **Settings** (top right) and check **"Show Hidden Files (dotfiles)"** -> Save.
3. Navigate into the document root:
   - For primary domain: `/public_html`
   - For add-on domain or subdomain: `/public_html/your-subdomain-folder`
4. If there is a default `index.html` or `default.php` from the host, delete or back it up.
5. Upload all files from the `1-Production-Website` folder directly into `public_html`.
   *(Tip: You can upload the provided `Trendz_Eventz_Website_Production.zip` and click **Extract** in cPanel).*
6. Confirm the following structure exists in `public_html`:
   ```text
   public_html/
   ├── .htaccess
   ├── about.html
   ├── assets/
   ├── case-studies/
   ├── case-study.html
   ├── clients.html
   ├── contact.html
   ├── footer.html
   ├── index.html
   ├── netlify.toml
   ├── robots.txt
   ├── services.html
   ├── sitemap.xml
   ├── work.html
   ├── _headers
   └── _redirects
   ```
7. Visit your domain in a browser. SSL, Gzip compression, and clean URLs will work automatically via `.htaccess`.

---

## 2. Netlify (Recommended)
Netlify provides lightning-fast global CDN delivery, automated SSL certificates, and zero server maintenance.

### Method A: Direct Upload (No Git required)
1. Sign in to [app.netlify.com](https://app.netlify.com).
2. Go to **Sites** -> Scroll down to **"Want to deploy a new site without connecting to Git?"**.
3. Drag and drop the `1-Production-Website` folder into the deploy box.
4. Netlify will deploy immediately and assign an SSL URL.
5. In **Site Settings** -> **Domain Management**, click **Add custom domain** and enter your domain (e.g., `trendzeventz.com`).
6. Update your domain DNS records as prompted by Netlify.

### Method B: Git Integration (Continuous Deployment)
1. Push `2-Developer-Source` to GitHub / GitLab / Bitbucket.
2. In Netlify, click **Add new site** -> **Import an existing project**.
3. Build Settings are auto-configured via `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

---

## 3. Vercel
1. Install Vercel CLI (`npm i -g vercel`) or log in to [vercel.com](https://vercel.com).
2. To deploy the static site directly:
   ```bash
   cd 1-Production-Website
   vercel deploy --prod
   ```

---

## 4. VPS (Apache / Nginx)

### Apache (Ubuntu/Debian):
1. Copy `1-Production-Website/*` to `/var/www/trendzeventz/html`.
2. Enable `mod_rewrite`, `mod_deflate`, and `mod_headers`:
   ```bash
   sudo a2enmod rewrite deflate headers expires
   sudo systemctl restart apache2
   ```
3. In your virtual host configuration, ensure `AllowOverride All` is set so `.htaccess` is processed.

### Nginx:
Add clean URL and gzip directives in your `server` block:
```nginx
server {
    listen 80;
    server_name trendzeventz.com www.trendzeventz.com;
    root /var/www/trendzeventz/html;
    index index.html;

    # Clean URLs
    location / {
        try_files $uri $uri.html $uri/ /index.html;
    }

    # Browser Caching for static assets
    location ~* \.(jpg|jpeg|png|gif|ico|webp|svg|css|js|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, no-transform";
    }
}
```

---

## 5. Verifying Your Deployment
After deployment, verify the following:
- [x] **Home Page:** Navigation header displays with enlarged high-resolution logo and readable font size.
- [x] **Sticky Scroll:** Scrolling down smoothly compacts the header bar and logo without any visual jump.
- [x] **Mobile Menu:** Tap hamburger icon on mobile/tablet to ensure drawer menu opens and closes seamlessly.
- [x] **Zero Inline CSS:** Styles are cleanly separated into `trendz.min.css`.
- [x] **Zero External CDN Calls:** All scripts (Lucide, GSAP, Swiper) load from local assets.
- [x] **Contact Form:** Go to `contact.html` and verify client validation on empty submit.
- [x] **All Pages:** Check About, Services, Work, Clients, Contact, and case studies.
- [x] **SSL:** Ensure the padlock icon appears in browser address bar (`https://`).
