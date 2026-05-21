# QR Signature (`qr-signature-app`)

Static web app that builds a QR code containing document metadata and signer selections. No backend or database — suitable for [Vercel](https://vercel.com/) static hosting.

## Local development

```bash
npm install
npm run dev
```

Production check:

```bash
npm run build
npm run preview
```

Build output is written to **`dist/`**.

## Customizing names and positions

Edit **[`src/constants.ts`](src/constants.ts)**:

- `DEFAULT_COMPANY` — company line in the QR (default: **Trans Continent**).
- `SIGNER_NAMES` — dropdown entries for **Signed by**.
- `POSITIONS` — dropdown entries for **Position**.

Rebuild or redeploy after changes.

## QR payload format

Multi-line plain text scanned by any QR reader:

```text
Document: <your input>
Signed: <date/time when the page was opened>
Company: Trans Continent
Signed By: <selection>
Position: <selection>
```

Use **Download PNG** to save the QR as an image.

## Deploy on Vercel

1. Push this repo to GitHub (or connect your Git provider).
2. In Vercel: **New Project** → import the repo.
3. Preset **Vite** if offered; otherwise use:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy. No environment variables are required.

Root path `/` serves the app; no SPA rewrite configuration is needed for this single-page app.

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) + TypeScript
- [qrcode.react](https://www.npmjs.com/package/qrcode.react) for QR rendering and PNG export
