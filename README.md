# ANJEN.in — Digital Creative Agency

Static, GitHub Pages-ready homepage for ANJEN. The current version is a front-end starter with responsive navigation, scroll reveals, and a subtle pointer-reactive hero composition.

## Files
- `index.html` — homepage and section content
- `assets/css/style.css` — responsive visual system and animation styles
- `assets/js/main.js` — mobile menu, reveal effects, hero interaction
- `assets/images/anjen-logo.webp` — supplied ANJEN logo
- `CNAME` — custom domain configuration

## Deploy to GitHub Pages
1. Create a GitHub repository named `ANJEN` (or use your existing repository).
2. Upload the contents of this folder to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Keep the `CNAME` file containing `anjen.in`.
6. In GoDaddy DNS, configure the GitHub Pages records recommended by GitHub for your repository. Typically this means an apex A-record set for `anjen.in` and a `www` CNAME pointing to your GitHub Pages hostname. Use the exact values shown in GitHub Pages settings.
7. In GitHub Pages settings, set the custom domain to `anjen.in` and enable **Enforce HTTPS** once DNS verification completes.

## Hybrid backend plan
This first homepage is static. Backend-dependent features (admin login, portfolio management, enquiry storage and image uploads) are not connected yet. The planned next step is Supabase:
- Create tables for projects, services, enquiries and site settings.
- Enable Row Level Security.
- Use a public/anon key in the browser only with strict RLS policies.
- Keep service-role keys and other secrets off the frontend and out of GitHub.
- Use Supabase Storage for approved portfolio images.

## Before public launch
- Replace concept portfolio tiles with real, approved project images and descriptions.
- Confirm final service descriptions and package inclusions.
- Connect a secure enquiry form/backend.
- Add privacy policy and terms.
- Test all links, mobile layouts, SEO metadata and custom-domain HTTPS.
