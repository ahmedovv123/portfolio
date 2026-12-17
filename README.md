# ahmetahmedov.com

Personal portfolio of Ahmet Ahmedov: projects, posts, a CV and a contact form.

## Stack

- Next.js 16 (App Router) and React 19
- Tailwind CSS 4 with `@tailwindcss/typography`
- MDX content rendered with `next-mdx-remote`
- Contact form with React Hook Form, Zod and Resend, protected by reCAPTCHA v3
  and a honeypot field
- Deployed on Vercel (Node 24)

## Content

Content lives in MDX files with front matter:

- `content/projects/*.mdx` - projects, sorted by `publishedAt` (newest first).
  Front matter fields: `title`, `summary`, `image`, `author`, `publishedAt`.
- `content/posts/*.mdx` - posts, with the same fields plus `keywords`.
- `content/cv/cv.mdx` - the CV page.

Images go in `public/images/`.

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

Copy `.env.example` to `.env.local` and fill it in for the contact form
(`RESEND_API_KEY`, `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`, `RECAPTCHA_SECRET_KEY`).
The rest of the site works without them.
