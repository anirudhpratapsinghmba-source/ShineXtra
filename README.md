# ShineXtra — Har Safai Mein Extra Shine

A static, responsive, editable pre-launch catalogue and enquiry website. No npm, build process, database, or paid hosting required for the static version.

## Run / publish
1. Open index.html locally, or serve the repository with a static HTTP server.
2. GitHub: Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save.
3. When the Pages deployment succeeds, open the URL displayed in Settings → Pages. Do not assume the site is live before this step.

## Edit
- data/catalog.js: brand, tagline, homepage and about copy, contact channels, 28 product records, size, price, phase, status, color, package style and optional image path.
- admin.html: browser-only draft editor, JSON import by paste, local preview and export catalog.js. No password or server-side storage is implied. To publish, replace data/catalog.js in GitHub with exported file, commit, and allow Pages to redeploy. Clear local preview to see published changes.
- assets/style.css: palette, type, responsive layouts.
- assets/logo.svg: draft vector logo.
- assets/app.js: navigation, page content, filters, illustration templates, enquiry basket, FAQ and policy copy.
- Put actual product photos in assets/ and set each product image to assets/filename.jpg; replace draft label artwork after legal and quality review.

## Product plan
28 proposed finished-product families, 8 priority, 11 expansion and 9 development entries. All are marked Coming soon by default. Source basis: supplier-derived concentrate entries in the owner's previous financial model; no independent supplier verification. Four product extensions (urinal cleaner, heavy-duty degreaser, stainless steel cleaner, foam auto wash) and auto interior cleaner are candidate applications, not confirmed formulations. Do not use one base for another application without supplier approval and testing. Cosmetic products require applicable approvals. No prices, certifications, kill claims, supplier cost data, phone or email are invented. All pack sizes are proposals.

## Enquiries and future commerce
Basket quantities are saved locally. Forms prepare text and offer copy/download. Email/WhatsApp links only appear when configured; no server receives a lead and no payment is taken. Before commercial launch, add verified business identity and contacts, legal policies, approved labels and actual product stock/pricing. Add a secure backend/authentication, lead storage, order management and payment gateway with server-side signature verification if needed. Never put secrets or supplier pricing in this public repo.

## Test
Open Home, About, Products, product detail, Institutional, Dealership, Contact, Basket, FAQ, Policies and Admin. Filter by category/phase/search, select a product and pack, change quantity, remove item, prepare enquiry and download, edit a draft and export, reset preview, test mobile menu. Verify Pages deployment separately.

## Brand image assets
Upload these files directly into the assets directory: brand-logo.webp, brand-range.webp, multi-cleaner.webp, toilet-cleaner.webp, floor-cleaner.webp, handwash.webp, glass-cleaner.webp, car-shampoo.webp, bathroom-cleaner.webp, dishwash.webp. The site uses an SVG fallback if image files have not been uploaded. All artwork is a packaging concept; efficacy claims and labels require approval. The remaining 20 product families retain individual vector packaging concepts until their own packshots are ready.
