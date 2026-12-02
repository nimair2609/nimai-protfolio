# Nimai Roul – Portfolio

Static site: plain HTML and CSS, no build step. Contact form uses Netlify Forms.

## Files
- `index.html` – the page and all content
- `README.md` – shown after the contact form is sent
- `styles.css` – design (light and dark mode, responsive)
- `netlify.toml` – publish settings and security headers
- `assets/img/` – your real screenshots

## Preview locally
Open `index.html` in a browser. (The contact form only works once deployed.)

## Deploy: GitHub + Netlify
1. Create a new GitHub repository, for example `portfolio`.
2. Upload every file in this folder to the repository root (Add file > Upload files), then commit.
3. Go to app.netlify.com > Add new site > Import an existing project > GitHub.
4. Pick the `portfolio` repository. Leave build command empty. Set publish directory to `.` and click Deploy.
5. When it finishes, open the site URL. Under Site configuration > Change site name, choose a clean name such as `nimairoul`.
6. Test the contact form once. Messages appear under Forms in Netlify. Turn on email notifications there (Forms > Form notifications).
7. Later, add a custom domain under Domain management if you want one.

Every push to GitHub redeploys the site automatically.

## Add real screenshots
1. Save an image in `assets/` (for example `wfm-command-center.png`). Use screenshots with sample data only, never real employee or company data.
2. In `index.html`, find `SCREENSHOT SLOT` and replace the comment with the `<figure>` line inside it.

## Keep it honest
Project labels (Live website, In development, Prototype, Concept) are on purpose. Update them only when the status truly changes.
To hide your phone number, delete the `tel:` line in the Contact section.

## After deployment
Send the live URL back. A QR code for the CV will be generated from that verified URL and tested.

## Pending
- CV download: add `Nimai_Roul_CV.pdf` to the root, then in `index.html` replace the disabled button with `<a class="btn" href="Nimai_Roul_CV.pdf" download>Download CV</a>`.
- Screenshots: WFM Command Center and NR Group HQ.

## CV upload (owner only) and recruiter download
How it works: a Netlify Function (`netlify/functions/cv.mjs`) stores one PDF in Netlify Blobs. Everyone can download it from the "Download CV (PDF)" button. Only someone with your admin password can upload or remove it.

Setup (once):
1. Netlify > Site configuration > Environment variables > add `ADMIN_PASSWORD` with a long password (at least 8 characters; 16+ is better). Redeploy.
2. Deploy through GitHub as described above. Drag-and-drop deploys do not run functions.

Upload or replace the CV:
1. Open `https://YOUR-SITE.netlify.app/admin.html` (not linked anywhere on the site, and set to noindex).
2. Enter the password, choose the PDF (max 4 MB), tap Upload CV.
3. Until a CV is uploaded, visitors see a disabled "coming soon" button. After upload, it becomes "Download CV (PDF)".

Notes: do not share the password; to change it, update the environment variable and redeploy.
