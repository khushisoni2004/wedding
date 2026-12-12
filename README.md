# Riya & Krish · The Royal Wedding Cinematic

An immersive single-page Indian wedding invitation built as a continuous royal palace story. It combines cinematic ceremony videos, scroll-led parallax, original SVG ornamentation, fireworks, petals, a storybook interlude, a floating memory gallery and a browser-safe wedding chime.

## Experience map

| Moment | Visual / motion | Source |
| --- | --- | --- |
| Royal entrance | Palace portrait, petals, invitation typography | `public/images/entrance.png` |
| Royal invitation | Parchment scroll, gold frame, lotus motif | `public/assets/royal/` |
| Peacock garden | Original SVG peacocks and blessing interlude | `public/assets/royal/peacock.svg` |
| Save the Date | Full vertical royal letter artwork and countdown | `public/images/save-letter.png` |
| Engagement | Ring exchange video with rose-gold scene treatment | `public/videos/engagement-motion.mp4` |
| Haldi | Haldi application video with sunshine palette | `public/videos/haldi-motion.mp4` |
| Sangeet | Twirl video, fireworks and navy palace lighting | `public/videos/sangeet-twirl.mp4` |
| Mehendi | Mehendi application video with botanical palette | `public/videos/mehendi-motion.mp4` |
| Shubh Vivah | Varmala video with board-safe playback framing | `public/videos/wedding-varmala.mp4` |
| Story finale | Original palace artwork, petals and gold typography | `public/images/entrance.png` |
| Memories | Floating photo composition with full-screen viewer | Existing couple photography |

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000`.

## Production checks

```bash
npm run lint
npm run build
npm start
```

## Edit wedding details

All ceremony names, dates, times, venues, image paths and video paths live in [`src/config/wedding.ts`](src/config/wedding.ts). Update this file instead of changing ceremony text inside components.

## Replace media

- Place ceremony photography in `public/images/`.
- Place muted, vertical or crop-safe motion clips in `public/videos/`.
- Keep the matching `image` path as each video poster/fallback in `wedding.ts`.
- The Varmala clip is intentionally looped before the later invitation-board frames so the board is not shown.

## Motion system

- CSS 3D transforms create depth for palace scenes, arch transitions and the royal scroll.
- `requestAnimationFrame` updates bounded parallax variables during native scrolling.
- Petals and fireworks are lightweight CSS particle systems with reduced-motion support.
- Video scenes use muted inline playback with poster fallbacks.
- The memory gallery opens images in an accessible full-screen viewer.
- The music control only starts the Web Audio chime after explicit visitor interaction; no autoplay audio is forced.

## Deployment

This is a standard Next.js App Router project and can be deployed to Vercel, Netlify or any Node host:

```bash
npm run build
npm start
```

The RSVP area is intentionally not a fake backend submission. Connect a server action, form endpoint or WhatsApp flow before collecting real responses.
