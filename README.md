# Jyotsna Jha, portfolio

Next.js (App Router), TypeScript and Tailwind CSS.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the finished site to build/
```

Pushing to `master` publishes the site through Cloudflare Pages (build command `npm run build`, output folder
`build`). Redirects and headers: `public/_redirects`, `public/_headers`.

- All text, links and skills: `src/content/profile.ts`
- Colours and shared styles: `src/app/globals.css`
- Portrait and screenshots: `src/assets/`
- CV served for download: `public/Jyotsna-Jha-Resume.pdf`
- `NEXT_PUBLIC_SITE_URL` overrides the domain used in metadata and the sitemap
  (default `https://www.jyotsnajha.com.np`)
