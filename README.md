# Urban Living Spaces – Static Website
Plain HTML/CSS/JS. No build step, no backend.

## Structure
- `index.html` – all sections, SEO, Open Graph, LocalBusiness schema
- `styles.css` – design tokens in `:root` (charcoal, gold, white, light gray)
- `script.js` – portfolio data, WhatsApp form, menu, back-to-top
- `assets/images` – put `hero.jpg` here for the hero background; brochure photos are already included (hero, about, projects, before/after)
- `assets/icons` – favicon

## Customize
- **Projects:** edit the `projects` array in `script.js`.
- **WhatsApp number:** change `PHONE` in `script.js`.
- **Testimonials, hours, social links (`#`):** replace samples in `index.html`.
- **SEO:** set your real domain in Open Graph tags and add `og:url`; update schema `url`.

## Deploy
- **GitHub Pages:** push, then Settings → Pages → deploy from branch root.
- **Netlify / Vercel / Azure Static Web Apps:** point to this folder; no build command, output directory `.`.
- 
