# ShineXtra — Har Safai Mein Extra Shine

A responsive, pre-launch quotation storefront for 27 cleaning-product families. The public catalogue is not a stock or price guarantee.

## Customer flow
Home → product catalogue and category filters → individual detail (click image or View product) → 250 ml, 500 ml, 1 L, 5 L or custom mL/L capacity → cart → single quotation enquiry → product-name order preview → WhatsApp/email hand-off to admin. Custom capacity and all product supplies are quote-only. Final specifications, packaging, licensing, stock, freight, tax and delivery terms require confirmation. No payment is activated.

## Asset and accessibility
Each product has optimized WebP pack images (illustrative, not photographs of actual stock). Motion backgrounds and visual effects respect reduced-motion, forced-colors and mobile layouts.

## Secure operations
The public storefront is served by GitHub Pages. Enquiry intake and protected owner dashboard are separate. The dashboard requires authorized sign-in; customer tracking uses product name + mobile number; admin dashboard (admin.html) is Supabase-Auth protected. Do not commit credentials, buyer data, supplier costs, or payment keys. Account-based customer login and merchant payment are pending production validation.

Edit data/catalog.js for product content, assets/app.js for UI flow, assets/style.css for design, data/specifications.json for public specifications. Test navigation, cart edits, invalid quantities, custom capacities, checkout, focus, mobile and no network payment before publishing. Use a new cache version for changes.

Public contact: call/WhatsApp +91 79835 58954, shinextra.india@gmail.com, Haridwar, Uttarakhand. Pack images are illustrative; prices are on quotation.
