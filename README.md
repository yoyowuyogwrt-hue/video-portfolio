# Video Portfolio

A dark, cinematic UGC portfolio site — inspired by creator portfolios but with its own aesthetic.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Customize your content

Edit **`src/data/portfolio.ts`** — this is the only file you need to change for most updates:

- **`profile`** — your name, tagline, email, bio, social links
- **`videos`** — add your work with client name, style, category, and embed URL
- **`services`** — list what you offer

### Adding videos

For **YouTube**, use the embed URL format:
`https://www.youtube.com/embed/VIDEO_ID`

For **Vimeo**:
`https://player.vimeo.com/video/VIDEO_ID`

Add a `thumbnail` image URL for the card preview (or host images in `public/`).

## Deploy

Build static files:

```bash
npm run build
```

Deploy the `dist/` folder to [Vercel](https://vercel.com), [Netlify](https://netlify.com), or [GitHub Pages](https://pages.github.com).
