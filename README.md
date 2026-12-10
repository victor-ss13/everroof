# EverRoof (demo)

A single-page website for **EverRoof, a fictional roofing company** in Boca Raton, FL.

This is a study and portfolio project. There is no real company, client or contract behind it. Testimonials and reviews are illustrative examples written for the demo. Photos are illustrative stock images, not completed jobs. The testimonial portraits are AI-generated and labeled on the site as "Example customer · AI-generated portrait".

## Features

- Sections: hero, services, about, gallery, sample testimonials and contact
- Contact form that opens WhatsApp with a pre-filled message
- Responsive layout and basic accessibility (skip link, visible focus, semantic HTML)
- Static export: no server, database or API
- Search engine indexing disabled, since this is a demo

## Tech stack

- Next.js 16 (App Router) with static export
- React 19 and TypeScript
- SCSS Modules
- Motion (Motion for React, `motion`): scroll entrances and the "How we work" progress line; respects `prefers-reduced-motion`

## Running locally

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Other scripts:

| Command          | What it does                                   |
| ---------------- | ---------------------------------------------- |
| `npm run dev`    | Starts the development server                  |
| `npm run build`  | Builds the static site into `out/`             |
| `npm run lint`   | Runs ESLint                                    |
| `npm run format` | Runs Prettier and rewrites the files in `src/` |

On Windows PowerShell, `cp` also works. Open http://localhost:3000.

To test on a phone connected to the same Wi-Fi, replace the IP in `allowedDevOrigins` (`next.config.ts`) with your computer's local IP, restart the dev server and open `http://YOUR_IP:3000` on the phone.

## Changing the WhatsApp number

Edit `.env.local`:

```
NEXT_PUBLIC_WHATSAPP_NUMBER=15555550100
```

Use digits only, with the country code (no `+`, spaces or dashes). Restart the dev server or run the build again after changing it. If the variable is empty, the form button is disabled and the call link is hidden.

- Never commit `.env.local`.
- The value is embedded in the published files, so anyone can read it. Do not publish with a personal number.

## How the contact form works

The form builds a `wa.me` link. The visitor still has to press send inside WhatsApp. Messages are not sent automatically and no lead is stored. An email link is available as an alternative, and a call link when a number is set.

## Building and publishing

```bash
npm run build
```

The static site is generated in `out/`.

To publish on Vercel or Cloudflare Pages, connect the repository and set `NEXT_PUBLIC_WHATSAPP_NUMBER` in the project's environment variables. On Cloudflare Pages, use `npm run build` as the build command and `out` as the output directory.

### Checklist before publishing

- [x] WhatsApp number replaced with a fictional or dedicated one, followed by a new build
- [x] Personal number absent from the code and from the Git history
- [x] No personal or location metadata in images
- [ ] Tested on phone and desktop, including links, buttons and keyboard navigation
- [x] English text reviewed
- [x] The site is clearly identified as a demo

## Image credits

See [CREDITS.md](CREDITS.md).
