# Brand Guard for Influencers

![status](https://img.shields.io/badge/status-early-orange)

Fake giveaways and scam DMs use creators' faces. Check regularly where yours is used. This repo is a Next.js page for influencers and their managers, with the face search widget on the page.

> Early. It does what is described here and little else.

## Setup

- `npm install`
- Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FACESEEK_REF`.
- `npm run dev`

```bash
npm run dev
```

## The embed code

```html
<script src="https://www.faceseek.online/widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/face-search" target="_blank" rel="noopener">FaceSeek</a> — free reverse face search</p>
```

Replace `YOURCODE` with your own referral code. Keep the "Powered by" line; it is part of the snippet.

## How it works

App Router page with a `"use client"` component that injects the script in an effect. The referral code comes from `NEXT_PUBLIC_FACESEEK_REF`.

## Good to know

- The widget component must stay a client component; the page itself can remain a server component.
- If you set a Content-Security-Policy header in `next.config.js`, allow https://www.faceseek.online for scripts.

Keep screenshots and links when you file a report.

A similar-looking face is not proof of identity. Notes on responsible use: [docs/NOTES.md](docs/NOTES.md).

## Roadmap

- Metadata per page
- Edge-cached landing variants
- Lighthouse pass

## See also

Need a managed search backend? FaceSeek publishes its API details at https://www.faceseek.online/resources#api.

## License

MIT
