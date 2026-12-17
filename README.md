# RK realtor — Website
**Realtor of luxury living**

This is a fast, secure and static marketing website for RK realtor. It is plain HTML, CSS and a small amount of JavaScript. There is no server, no database, no forms, no cookies and no third-party scripts, so there is very little that can break or be attacked. It is built to be hosted free on **GitHub Pages**.

---

## 1. What's in this folder

```
index.html          Home
services.html       All 8 services in detail + care services
why-rk.html         "Why RK realtor?": who we are, trust, comparison, the RK magic, FAQ
approach.html       "The RK Way": process, client journeys, monthly care cycle, transparency toolkit
global.html         Corporate leasing, NRI & global investors, channel partners
contact.html        Phone, e-mail and WhatsApp, presented large and clickable
404.html            "Page not found" page (GitHub Pages uses it automatically)
assets/css/style.css   All styling (brand colours and fonts are set at the top)
assets/js/main.js      Animations, mobile menu, copy-to-clipboard (no tracking)
assets/fonts/          Self-hosted fonts (Cormorant Garamond, Poppins, Allura)
assets/img/            Logo variants, favicons, icons, illustrations
tools/set_contact.py   One-step update of phone / e-mail / WhatsApp / domain
site.webmanifest, robots.txt, sitemap.xml, .nojekyll
```

**Brand system (taken from the logo):**

| Element | Value |
|---|---|
| Monogram brown | `#3A2316` |
| Glossy mahogany | `#4A1C12` → `#240C06` gradient |
| Frame taupe | `#847874` |
| Off-white background | `#FAF7F2` |
| Brass highlight | `#B8915F` / `#D9BE95` |
| Headings | Cormorant Garamond (echoes the "RK") |
| Body | Poppins (the logo's tagline font) |
| Script accents | Allura (echoes the hand-written "realtor") |

The open square frame from the logo is used as a repeating design element (the `.frame` class).

---

## 2. Before you publish: replace the placeholders

The site ships with **placeholder** contact details:

- Phone: `+91 00000 00000`
- E-mail: `hello@your-domain.com`
- Domain: `www.your-domain.com`

**Option A: run the helper (recommended).** You need Python 3, which is already on Mac and Linux; on Windows, install it from python.org.

```bash
cd rk-realtor-website
python3 tools/set_contact.py --phone "+91 98765 43210" --email "hello@yourdomain.in" --domain "www.yourdomain.in"
# If your WhatsApp number is different from your phone number:
python3 tools/set_contact.py --whatsapp "+91 91234 56789"
```

**Option B: find and replace.** In a code editor such as VS Code, use *Edit → Replace in Files* across the folder:

| Find | Replace with (example) |
|---|---|
| `+91 00000 00000` | `+91 98765 43210` |
| `+910000000000` | `+919876543210` |
| `910000000000` | `919876543210` (WhatsApp, no "+") |
| `hello@your-domain.com` | your e-mail |
| `www.your-domain.com` | your domain |

**Also review these statements.** They are written as company commitments, so make sure they match how you actually work:
- "Same day" response (home page, contact page, FAQ)
- Working hours: "Mon–Sat · 10:00–19:00 IST" (contact.html)
- "0 hidden charges", "100% documented", "1 relationship manager" (home page)

---

## 3. Host it on GitHub Pages (step by step)

### 3.1 Create the repository
1. Create a free account at **github.com**, or sign in to an existing one. **Turn on two-factor authentication** under *Settings → Password and authentication*.
2. Click **New repository**.
   - Name: `rk-realtor-website`, or `<your-username>.github.io` if you want it to be your main site.
   - Visibility: **Public**. GitHub Pages is free for public repositories; private repositories need a paid plan.
   - Click **Create repository**.

### 3.2 Upload the files
**The easy way (no tools):** on the new repository page, click **"uploading an existing file"**. Drag in **everything inside** the `rk-realtor-website` folder, not the folder itself, so that `index.html` sits at the top level. Then click **Commit changes**.

> The `.nojekyll` file starts with a dot and may be hidden on your computer. If it doesn't upload, create it on GitHub with *Add file → Create new file*, name it `.nojekyll`, leave it empty and commit. It makes GitHub serve the files exactly as they are.

**Using Git (for developers):**
```bash
cd rk-realtor-website
git init
git add .
git commit -m "Launch RK realtor website"
git branch -M main
git remote add origin https://github.com/<your-username>/rk-realtor-website.git
git push -u origin main
```

### 3.3 Turn on Pages
1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment**, set *Source* to **Deploy from a branch**.
3. Set *Branch* to **main** and the folder to **/ (root)**, then click **Save**.
4. Wait 1–2 minutes. Your site appears at `https://<your-username>.github.io/rk-realtor-website/`.

---

## 4. Connect your custom domain (e.g. `www.rkrealtor.in`)

### 4.1 Verify the domain with GitHub first (prevents takeovers)
1. Go to your **profile picture → Settings → Pages → Add a domain**.
2. Enter your domain, e.g. `rkrealtor.in`. GitHub shows you a **TXT record**.
3. Add that TXT record at your domain registrar (GoDaddy, Namecheap, Hostinger, Cloudflare and so on), then click **Verify**.

### 4.2 Add the domain to the repository
1. In the repository, go to **Settings → Pages → Custom domain**, enter `www.yourdomain.in` and click **Save**.
   GitHub creates a file called `CNAME` in the repository. Don't delete it.

### 4.3 Create the DNS records at your registrar
| Type | Host / Name | Value |
|---|---|---|
| `CNAME` | `www` | `<your-username>.github.io` (no repository name) |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `AAAA` (optional, IPv6) | `@` | `2606:50c0:8000::153` |
| `AAAA` (optional) | `@` | `2606:50c0:8001::153` |
| `AAAA` (optional) | `@` | `2606:50c0:8002::153` |
| `AAAA` (optional) | `@` | `2606:50c0:8003::153` |

Delete any old `A`/`CNAME` records for `@` or `www` that point somewhere else (for example the registrar's "parking" page). With both the apex and `www` set up, GitHub automatically redirects one to the other.

> Always check these values against GitHub's official page, "Managing a custom domain for your GitHub Pages site", in case they change.

### 4.4 Turn on HTTPS
After DNS has propagated (from a few minutes up to 24–48 hours), go back to **Settings → Pages** and tick **Enforce HTTPS**. The certificate is free and renews automatically.

### 4.5 Final touches
- Run `python3 tools/set_contact.py --domain "www.yourdomain.in"` so that `sitemap.xml` and `robots.txt` use your real domain.
- Submit `https://www.yourdomain.in/sitemap.xml` in **Google Search Console** and **Bing Webmaster Tools**. Verify ownership with a **DNS TXT record**, which works without changing the site.
- Create a **Google Business Profile** with the same phone, e-mail and website. This matters a lot for local search.

---

## 5. Security checklist (already built in, plus what you should do)

**Built into the site**
- Content-Security-Policy on every page: only the site's own files can load or run. No external scripts, fonts or trackers.
- No forms, no backend and no database, so there is nothing to hack or leak.
- Fonts are self-hosted, so no requests go to Google or any CDN.
- External links (WhatsApp) open with `rel="noopener noreferrer"`.
- HTTPS is provided by GitHub Pages.

**Your responsibilities**
1. **Two-factor authentication** on the GitHub account, and on the domain registrar account too.
2. **Registrar lock and auto-renew** on the domain. An expired domain is the most common way business sites get hijacked.
3. Turn on **DNSSEC** at your registrar if it's offered.
4. Keep the **verified domain** set up (section 4.1).
5. Only give repository access to people who need it (*Settings → Collaborators*).
6. **Never** commit passwords, client data or private documents. Everything in a public repository is public.
7. If you ever stop using GitHub Pages, **remove the DNS records** straight away.

---

## 6. Regular maintenance

### How to edit text (no tools needed)
1. Open the file on github.com, for example `index.html`.
2. Click the **pencil ✏️ icon**, edit the words between the tags, and leave the `<tags>` themselves alone.
3. Click **Commit changes**. The live site updates in about a minute.

> The header, footer and floating contact buttons are repeated in every page. If you change a link or wording there, make the same change in every `.html` file. Use *Replace in Files* in VS Code, or `tools/set_contact.py` for contact details.

### Adding photographs (recommended next step)
- Use your own professional photos, or images you are licensed to use.
- Resize them to a maximum of 2000 px wide and export as **WebP** or **JPG** under about 300 KB each (squoosh.app is a free tool for this).
- Put them in `assets/img/` and add them with, for example:
  `<img src="assets/img/living-room.webp" alt="Sunlit living room in a managed apartment" width="1600" height="1067" loading="lazy">`
- Always write a meaningful `alt` description, which helps accessibility and SEO.

### Adding a new page
1. Copy an existing page (e.g. `services.html` → `projects.html`).
2. Change the `<title>`, the `<meta name="description">` and the content inside `<main>`.
3. Add a link to it in the navigation of **every** page, and add it to `sitemap.xml`.

### Adding analytics or other third-party tools
The security policy blocks outside scripts on purpose. If you decide to add a privacy-friendly analytics tool, you must also add its domain to the `Content-Security-Policy` meta tag in each page. Ask your developer to do this carefully.

### Maintenance calendar
| How often | Task |
|---|---|
| **Weekly** | Tap the phone, WhatsApp and e-mail links on a phone and check they work |
| **Monthly** | Read through the site for anything outdated: services, hours, statements |
| **Monthly** | Check GitHub *Settings → Pages* still shows "Your site is live" with HTTPS |
| **Quarterly** | Review Google Search Console for errors; check page speed at pagespeed.web.dev |
| **Quarterly** | Download a backup (*Code → Download ZIP*) and store it safely |
| **Yearly** | Renew the domain (or confirm auto-renew); review who has repository access |
| **Yearly** | Update the year in any text you have hard-coded (the footer year updates itself) |

### Troubleshooting
| Problem | Fix |
|---|---|
| Site shows a 404 right after setup | Make sure `index.html` is at the top level of the repository, not inside a folder |
| Styles or images missing | File names are case-sensitive: `Logo.png` ≠ `logo.png` |
| Custom domain not working | Check the DNS records (section 4.3), wait up to 48 h, and confirm the `CNAME` file exists |
| "Enforce HTTPS" is greyed out | DNS is still propagating. Wait, then remove and re-add the custom domain |
| The 404 page looks unstyled on `username.github.io/repo-name/` | Normal before the custom domain is connected: the 404 page uses root paths (`/assets/...`), which work on your own domain |
| A change isn't showing | Hard-refresh the browser (Ctrl/Cmd + Shift + R); check *Actions* for a failed deploy |

---

© RK realtor. *Realtor of luxury living.*
