# Mankhurd Mitra — Customer UI (C-01 to C-08)

This ZIP is now a **standalone Next.js App Router project**. It includes the customer screens, shared feature components, local demo data, English/Hindi translations, the responsive customer shell, Tailwind theme, and local portrait images in `public/images/`.

## Run in VS Code
1. Extract this ZIP.
2. Open the extracted `mankhurd-mitra-customer-ui-batch` folder in VS Code.
3. Install Node.js 20.9 or newer.
4. Open Terminal and run:

```bash
npm install
npm run dev
```

5. Open http://localhost:3000

For a production build, run `npm run build` then `npm start`.

## Customer screens
- C-01 Home — `/`
- C-02 Category results — `/c/plumber` (also electrician, welder, carpenter, painter, mason, ac-repair, house-helper, labour, shifting)
- C-03 Search — `/search`
- C-04 Worker profile — `/w/ramesh`
- C-05 Login gate — reusable on the worker profile
- C-06 Rate and review — `/review/ramesh`
- C-07 Activity — `/activity`
- C-08 Account — `/account`

## Included images
All portraits are local files in `public/images/`: `ramesh-shaikh.jpg`, `sunita-devi.jpg`, `amit-kumar.jpg`, and `priya-sharma.jpg`. The last one is the customer avatar; Priya is not listed as a worker.

## Notes
- This is a front-end demo with mock data. Phone OTP, real calls/WhatsApp routing, persistence, account deletion, and backend worker data require service integration before production.
- The language switch changes the UI between English and Hindi. This project is standalone and uses a minimal demo language provider; it does not include a real authentication or database backend.
