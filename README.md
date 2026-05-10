# MindfulCare – Mental Health Counseling Platform

A professional mental health website built with **Next.js 14**, **Tailwind CSS**, and **TypeScript**. It lists licensed providers, lets users filter and book sessions, and hosts evidence-based mental health resources.

---

## Features

- **Home page** – hero, feature highlights, featured providers, testimonials, CTA
- **Find a Provider** – filterable directory (specialty, session type, availability, accepting-new flag)
- **Resources** – filterable article library with individual article pages
- **About** – mission, values, stats
- Crisis hotline banner in the footer (988 Lifeline)
- Fully responsive, WCAG-accessible markup
- Docker / Docker Compose for production deployment

---

## Tech Stack

| Layer        | Choice                          |
|:------------|:--------------------------------|
| Framework    | Next.js 14 (App Router)         |
| Styling      | Tailwind CSS 3                  |
| Language     | TypeScript 5                    |
| Icons        | Lucide React                    |
| Images       | next/image (optimised)          |
| Container    | Docker (multi-stage, standalone)|

---

## Project Structure

```
src/
├── app/                    # Next.js App Router pages & layouts
│   ├── layout.tsx          # Root layout (Navbar + Footer)
│   ├── page.tsx            # Home page
│   ├── about/page.tsx
│   ├── providers/page.tsx
│   └── resources/
│       ├── page.tsx
│       └── [slug]/page.tsx # Dynamic article pages
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── ui/                 # Reusable: Button, Badge
│   ├── home/               # Hero, Features, Testimonials, CTA
│   ├── providers/          # ProviderCard, ProviderList, ProviderFilter
│   └── resources/          # ResourceCard, ResourceList
├── data/
│   ├── providers.ts        # Provider seed data
│   └── resources.ts        # Resource seed data
└── types/
    └── index.ts            # Shared TypeScript interfaces
```

---

## Getting Started (Local Development)

### Prerequisites

- Node.js 20+
- npm 10+

### Install & run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (hot-reload)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm start
```

---

## Docker Deployment

### Option A — Docker Compose (recommended)

```bash
# Build and start
docker compose up --build -d

# View logs
docker compose logs -f web

# Stop
docker compose down
```

The app will be available at **http://localhost:3000**.

### Option B — Manual Docker

```bash
# Build the image
docker build -t mindfulcare .

# Run
docker run -p 3000:3000 mindfulcare
```

### Health check

The Docker Compose service includes a health check that polls `http://localhost:3000` every 30 seconds. Check status with:

```bash
docker inspect mindfulcare-web --format='{{.State.Health.Status}}'
```

---

## Extending the App

### Adding a provider

Open [src/data/providers.ts](src/data/providers.ts) and add a new entry following the `Provider` type defined in [src/types/index.ts](src/types/index.ts).

### Adding a resource article

1. Add metadata to [src/data/resources.ts](src/data/resources.ts).
2. Replace the placeholder body in [src/app/resources/[slug]/page.tsx](src/app/resources/%5Bslug%5D/page.tsx) with your content source (MDX, CMS API, etc.).

### Connecting a real booking system

The "Book a Session" buttons in `ProviderCard` currently link to `/providers`. Wire them to your scheduling provider (e.g., Calendly, Jane App, SimplePractice) by updating the `href` prop or swapping in an embedded widget.

### Environment variables

Create a `.env.local` file at the project root for any secrets or API keys:

```env
# Example
NEXT_PUBLIC_BOOKING_URL=https://your-booking-provider.com
```

---

## Scripts

| Command        | Description                    |
|:--------------|:-------------------------------|
| `npm run dev`  | Start dev server (port 3000)   |
| `npm run build`| Production build               |
| `npm start`    | Start production server        |
| `npm run lint` | Run ESLint                     |

---

## License

MIT — free to use, modify, and distribute.

---

> **Disclaimer:** This site is for informational purposes only and does not constitute medical advice. If you are experiencing a mental health emergency, please call or text **988** (Suicide & Crisis Lifeline).
