# Fitness coaching website

Next.js App Router + TypeScript + Tailwind CSS + Lucide. Requires Node.js 20+.

```sh
npm install
npm run dev
```
Open http://localhost:3000. Run `npm run typecheck` and `npm run build` to validate locally.

## Rebrand
Edit `config/influencer.ts`: brand name and logo parts, name, biography, copy, theme, images, program prices, testimonials, social and contact links. Add approved images inside `public/` and use paths such as `/coach.jpg`. Empty paths show explicit placeholders. Remote image hosts require a Next.js image remotePatterns configuration. Logo parts should concatenate to the brandName. All pricing is illustrative. Replace placeholder content and confirm program terms before launch. Set `demo` to false only after approving content; this enables search indexing. Demo checkout never submits or stores data. For Razorpay, implement a server-side order creation and signature verification flow before enabling the payment button. No backend or authentication is included.
