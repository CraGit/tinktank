# TinkTank Coworking (tinktank.hr)

Next.js App Router marketing site for TinkTank coworking in Split. Content is managed in Contentful (hr / en).

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- next-intl (`hr` default, `en` prefixed)
- Tailwind CSS + Contentful + Nodemailer SMTP contact form

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Create a `.env.local` with:

```bash
CONTENTFUL_SPACE_ID=
CONTENTFUL_ACCESS_KEY=
SMTP_HOST=
SMTP_PORT=
SMTP_SECURE=true
SMTP_USER=
SMTP_PASS=
SMTP_TO_EMAIL=
SMTP_FROM_EMAIL=
SITE_URL=https://tinktank.hr
```

## Scripts

```bash
npm run dev     # development server
npm run build   # production build (+ next-sitemap)
npm run start   # start production server
npm run lint    # ESLint
```

## Routes

| Path | Description |
|------|-------------|
| `/` / `/en` | Homepage |
| `/articles` | Article listing |
| `/articles/[slug]` | Article detail |
| `/privacy-policy` | Privacy policy |
| `/terms-of-use` | Terms of use |
| `/message-sent` | Contact form success |
| `/admin` | Redirect to Contentful |
| `/webmail` | Redirect to webmail |
