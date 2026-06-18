# Harish Radhakrishnan — Portfolio

Cloud / ML engineer portfolio. Vite + React + TypeScript + Tailwind + Framer Motion.
Signature: a self-typing deploy terminal. Role-aware content (GenAI / MLOps / Cloud / Everything).

## Run locally

```bash
npm install
npm run dev          # http://localhost:5173
```

The contact form calls `/api/contact`, which only runs on Vercel (or `vercel dev`).
In plain `npm run dev` the form UI works but sending will fail until deployed — that's expected.

To test the API locally too:

```bash
npm i -g vercel
cp .env.example .env.local   # then fill in real values
vercel dev
```

## Make it yours — where to edit

All content lives in `src/content/` — you should rarely touch components.

| Want to change… | Edit |
|---|---|
| Projects | `src/content/projects.ts` |
| Skills, experience, education, certs, publications, links | `src/content/profile.ts` |
| Which role each item shows for | the `roles: [...]` array on that item |
| The terminal deploy story | `SEQ` in `src/components/DeployTerminal.tsx` |
| Headline / hero copy | `src/components/sections/Hero.tsx` |
| Profile photo | replace `public/profile/harish.png` (keep same filename, square image) |
| Colors | `tailwind.config.ts` (the `colors` block) |

Each project/skill/job is tagged with `roles`. The role pills filter by tag;
`everything` shows all. Adding a project = one new object in the array.
Current roles: `agentic`, `aiml`, `cloud`, `data`, `mldl`, `everything`.

### Resumes

Five PDFs live in `public/resumes/`, one per role:
`harish-agentic.pdf`, `harish-aiml.pdf`, `harish-cloud.pdf`, `harish-data.pdf`, `harish-mldl.pdf`.
The hero download button serves the one matching the selected role
(`everything` defaults to the AI & ML resume — change this in `RESUMES` in `profile.ts` if you'd rather default elsewhere).

## Contact form setup (Resend)

1. Create a free account at https://resend.com and make an API key.
2. In Vercel → Project → Settings → Environment Variables, add:
   - `RESEND_API_KEY` — your key
   - `CONTACT_TO_EMAIL` — the inbox to receive messages
3. Redeploy. Messages now arrive in your inbox with the sender's email as reply-to.

Until a domain is verified in Resend, emails send from `onboarding@resend.dev`
(fine for testing). To send from your own domain, verify it in Resend and update
the `from` field in `api/contact.ts`.

## Deploy (Vercel)

1. Push this repo to GitHub.
2. Import it at https://vercel.com/new — framework auto-detects as Vite.
3. Add the two environment variables above.
4. Deploy. Every `git push` auto-redeploys. The site is static + always-on; no server to keep alive.

Optional: add a custom domain in Vercel → Settings → Domains.

## Notes

- All animations are `transform`/`opacity` only and respect `prefers-reduced-motion`.
- Role selection persists via URL `?role=` (shareable) and localStorage.
- Type-check: `npm run build` runs `tsc` before building.
