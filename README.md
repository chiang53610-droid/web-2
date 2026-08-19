# Northstar — Flighty UI Distillation

An independent, from-scratch interface study that distills the design principles behind Flighty's public product website without copying its proprietary brand assets or source code.

## What was distilled

- restrained editorial typography and Apple-like spacing
- real-time information presented through calm, glanceable cards
- device mockups built entirely with semantic HTML and CSS
- motion-led journey stages and notification choreography
- delay forecasting, inbound-aircraft, ATC and live-airport visualizations
- friends sharing, travel passport, reviews and conversion sections
- responsive desktop and mobile layouts
- keyboard-accessible navigation and reduced-motion support

## Stack

- React 19
- Next.js 16 / Vinext
- TypeScript
- Tailwind CSS 4 plus custom CSS
- Cloudflare-compatible worker output

## Development

Requires Node.js `>=22.13.0`.

```bash
npm install
npm run dev
```

Production validation:

```bash
npm run lint
npm run build
```

## Notes

The demo brand, Northstar, all copy, flight data and interface artwork are original placeholders created for this study. Flighty is a trademark of its respective owner and is not affiliated with this project.
