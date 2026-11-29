# Printer Plus Packaging — website

Custom packaging and printing website for **printerpluspackaging.com**.
Target market: USA first, then Canada, UK and Europe. B2B buyers.

## Tech

- Next.js (App Router) + TypeScript, plain CSS (`app/globals.css`)
- Static export: `output: "export"` in `next.config.ts` → builds to `out/`
- No database. The quote form posts to `public/api/quote.php` (PHP mail, runs on Hostinger only)

```bash
npm install
npm run dev      # local development at http://localhost:3000
npm run build    # static site in out/
```

## Where things are

| Path | What |
|---|---|
| `lib/site.ts` | Business details: phone, email, address, USPs, MOQ, turnaround |
| `lib/products.ts` | All product / box style pages (content, specs, FAQs) |
| `app/page.tsx` | Homepage |
| `app/[slug]/page.tsx` | Product page template |
| `components/` | Header, Footer, QuoteForm, cards, motion |
| `public/api/quote.php` | Quote form mail handler (Hostinger) |
| `public/.htaccess` | HTTPS, caching and security headers (Hostinger / Apache) |
| `ROADMAP.md` | Full project plan and decisions |

## Rules from the owner (do not change without approval)

1. **Theme:** emerald and gold. **Never use orange.**
2. **Confirmed facts:** minimum order **100 units**; production **10–12 business days after design approval**.
3. **Never claim:** free dieline, free 3D proof, free shipping, no die/plate charges.
4. **No fake content:** no invented reviews, testimonials, certifications, client logos or stats.
5. **No competitor material:** do not copy competitors' images, text, layouts or logos.
6. Phone, address, photos and logo will be supplied by the owner. Until then keep the placeholders.
7. Work on a branch and open a pull request. The owner approves before anything goes to the live domain.

## Hosting

- **Vercel:** preview / staging. Every pull request gets its own preview link.
  The PHP quote form does **not** run on Vercel; it needs a different form backend there.
- **Hostinger:** upload the contents of `out/` to `public_html` for the live site (PHP form works there).
