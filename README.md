# CODA — Citizen Of Digital Age

Marketing site for CODA. Next.js 15 (App Router) + Tailwind CSS 4 + GSAP (ScrollTrigger, SplitText, DrawSVG, MotionPath) + Lenis smooth scroll + Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start   # production check
```

Deploy: push to GitHub and import into Vercel (zero config).

## Where things live

| What | File |
|---|---|
| All copy, services, projects, people | `src/lib/site.ts` |
| Colours, light/dark theme tokens | `src/app/globals.css` (`:root` and `[data-theme="dark"]`) |
| Hero transit map geometry | `src/lib/geometry.ts` |
| Sections | `src/components/*.tsx` (Hero, Marquee, Lines, Work, Philosophy, People, Contact, Footer) |

## Replacing placeholders

- **Work:** edit `projects` in `src/lib/site.ts`. Set `title`, `client`, `year`, `tags`, and optionally `image` (put files in `public/work/…`) and `href`. With an `image`, the card shows it instead of the planned-route art.
- **People:** edit `people` in `src/lib/site.ts`. These are sample profiles. Add `photo: "/people/name.jpg"` to show a portrait. Then remove the `SAMPLE` stamp in `src/components/People.tsx`.
- **Contact form:** it opens the visitor's mail app addressed to `Connect@citizenofdigitalage.com`. To send from the server instead, connect a form service (Formspree, Resend, etc.) in `src/components/Contact.tsx`.

## Performance notes

- Animations use only transform, opacity, and SVG stroke drawing.
- The hero trains pause off-screen, and the marquee only ticks while visible.
- Lenis smooth scrolling runs on desktop; touch devices keep native scrolling.
- `prefers-reduced-motion` turns off all motion and smooth scrolling.
- Fonts are self-hosted with `next/font` (Bricolage Grotesque, Geist, Geist Mono).
