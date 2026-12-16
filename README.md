# Elliot Wren — Artist Portfolio

A cinematic artist website for Elliot Wren, built with Next.js and designed around music, live performance, photography and editorial storytelling.

## Pages

- **Home** — Artist introduction, latest release, live experience and journal highlights.
- **The story** — Artist biography and creative approach.
- **Music** — Releases, track notes and streaming discovery links.
- **Live** — Performance formats and showreel direction.
- **Journal** — Editorial index and individual story pages.
- **Gallery** — Filterable photography gallery with keyboard-accessible lightbox.
- **Bookings** — Enquiry form that prepares an email draft.

## Experience

- Responsive layouts for desktop, tablet and mobile.
- Framer Motion page transitions and scroll reveals.
- Lenis smooth scrolling.
- Image hover treatments and animated controls.
- Reading progress indicator.
- Reduced-motion support.
- Custom Open Graph and Twitter share artwork.
- Generated sitemap, robots rules and branded not-found page.

## Stack

- Next.js App Router
- React and TypeScript
- Framer Motion
- Lenis
- Lucide icons

## Local development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

The booking form currently opens the visitor's email application with the enquiry details pre-filled. It does not send to a server endpoint. Before using the site for real enquiries, replace `hello@elliotwrenmusic.com` in the booking page and booking form with an approved inbox. Replace the editorial and gallery photography with approved artist imagery before presenting the site as a real artist portfolio.
