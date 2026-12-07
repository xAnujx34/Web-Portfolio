# Anuj Lingwal — Freelance Web Designer & Developer Portfolio

A production-ready, static-first freelance web design and development portfolio built with React, TypeScript, Vite, and Tailwind CSS, prepared for Netlify deployment with Netlify Forms integration.

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Compiled Tailwind CSS v4 + CSS custom properties for dark/light themes
- **Icons:** Lucide React
- **Forms:** Netlify Forms (`project-enquiry`) with static HTML form blueprint and `mailto:` fallback
- **Hosting Target:** Netlify (static `dist/` output)

## Local Development & Production Build

### Installation

```bash
npm install
```

### Start Local Development Server

```bash
npm run dev
```

### Run TypeScript Checks

```bash
npm run lint
```

### Build for Production

```bash
npm run build
```

The production build outputs to `dist/`, including `robots.txt`, `sitemap.xml`, `favicon.svg`, and the static Netlify form blueprint inside `dist/index.html`.

## Project Structure

```text
├── index.html                  # SEO metadata, JSON-LD, theme boot script, Netlify form blueprint
├── netlify.toml                # Netlify build config, asset caching, and security headers
├── public/
│   ├── favicon.svg             # AL-branded vector favicon
│   ├── robots.txt              # Search engine indexing rules
│   └── sitemap.xml             # Sitemap for production URL
└── src/
    ├── config/
    │   └── site.ts             # Personal details, links, tagline, and default theme
    ├── data/
    │   ├── projects.ts         # Portfolio concept projects
    │   ├── services.ts         # Services and form category/service options
    │   ├── pricing.ts          # Starting packages, maintenance plan, and conditions
    │   └── faq.ts              # 10 frequently asked questions
    ├── hooks/
    │   ├── useTheme.ts         # Dark/light theme state + localStorage persistence
    │   └── useReducedMotion.ts # Respects prefers-reduced-motion
    ├── components/
    │   ├── AnimatedBackground.tsx
    │   ├── CustomCursor.tsx
    │   ├── ThemeToggle.tsx
    │   ├── Header.tsx
    │   ├── Hero.tsx
    │   ├── Projects.tsx
    │   ├── ProjectCard.tsx
    │   ├── Services.tsx
    │   ├── WhyWorkWithMe.tsx
    │   ├── Pricing.tsx
    │   ├── Maintenance.tsx
    │   ├── Workflow.tsx
    │   ├── About.tsx
    │   ├── FAQ.tsx
    │   ├── Contact.tsx
    │   ├── EnquiryForm.tsx
    │   ├── Footer.tsx
    │   └── PrivacyModal.tsx
    ├── App.tsx
    ├── index.css
    └── main.tsx
```

## Updating Content

- **Personal Details, Email & Social Links:** Edit `src/config/site.ts`.
- **Replace Portrait:** Update `portraitUrl` in `src/config/site.ts` (for local files, place the image in `public/images/portrait/` and reference `/images/portrait/<filename>`).
- **Replace Project Screenshots & URLs:** Update `screenshotUrl`, `liveUrl`, and `displayUrl` in `src/data/projects.ts`.
- **Update Pricing Packages & Maintenance:** Edit `src/data/pricing.ts`.
- **Modify Services:** Edit `src/data/services.ts` (keep `serviceFormOptions` aligned with the hidden form blueprint in `index.html` if options change).
- **Change Website Address:** Update `siteUrl` in `src/config/site.ts` (or set `VITE_SITE_URL`), and update `<link rel="canonical">`, Open Graph URLs, JSON-LD URLs in `index.html`, `public/robots.txt`, and `public/sitemap.xml`.

## Deploying on GitHub & Netlify

1. Push this repository to GitHub.
2. In Netlify, choose **Add new site -> Import an existing project** and select the GitHub repository.
3. Confirm the build settings (automatically detected from `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy the site.

### Manual Netlify Steps for Forms & Email Notifications

1. Open your site in the **Netlify Dashboard**.
2. Navigate to **Forms** (or **Project configuration -> Forms**) and confirm **Form detection** is enabled.
3. Trigger a fresh deploy if Form detection was enabled after the first deploy so Netlify parses the hidden `project-enquiry` form in `dist/index.html`.
4. Go to **Forms -> Notifications -> Add notification -> Email notification**:
   - **Event to listen for:** `New form submission`
   - **Form:** `project-enquiry`
   - **Email to notify:** `anujlingwal1234@outlook.com`
5. **Verify a live submission:** Open the deployed Netlify URL, fill out the enquiry form, submit, and confirm the entry appears under **Netlify Dashboard -> Forms -> project-enquiry** and arrives at `anujlingwal1234@outlook.com`.

## Testing Accessibility & Performance

- Test keyboard navigation (`Tab`, `Enter`, `Space`, `Escape`, and arrow keys in the FAQ accordion).
- Verify `prefers-reduced-motion` disables the custom cursor and background motion.
- Run Lighthouse / Google PageSpeed Insights against the deployed Netlify production URL (not the local dev server).

## Known Limitations

- Live Netlify Forms submissions and automated email notifications cannot be verified in local development or preview sandboxes; they operate only after deploying to Netlify with Form detection and email notifications configured.
- In local development and preview environments, the enquiry form detects the non-Netlify host and guides visitors to use the prefilled **Email Me Directly** (`mailto:`) option.
