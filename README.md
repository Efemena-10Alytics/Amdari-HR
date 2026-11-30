# Amdari HR Dashboard

Recruitment dashboard for the HR team: hiring overview, open roles, applicants,
interviews, reports and the hiring team, plus the HR sign-in flow.

Next.js app talking to the Amdari Laravel API's dedicated `/api/hr/...`
section. Fonts (Sora Variable, Clash Display) and the colour palette match
amdar-ims.

## Running it

```bash
npm install
npm run dev     # http://localhost:3100
```

The port is pinned to 3100 so it can run alongside amdar-ims on 3000.

## Which API it talks to

The API URL is chosen by the environment — you normally do not set it yourself.

| Command | Env file | API |
|---|---|---|
| `npm run dev` | `.env.development` | `http://localhost:8000/api` |
| `npm run build`, `npm start` | `.env.production` | `https://api.amdari.io/api` |

So `npm run dev` always runs against the Laravel API on this machine. Start it
from the `amdari-api` checkout:

```bash
php artisan serve --port=8000
```

That means a backend change can be tried end to end here before it is pushed
anywhere. The API's CORS config already allows `localhost` on any port, so
nothing needs configuring on that side.

To override either default for yourself, put `NEXT_PUBLIC_API_URL` in
`.env.local` (gitignored). **`.env.local` beats both files above**, so an API
URL left in it will follow you into production builds — see `.env.example`.

### Signing in

Sign-in needs an API account whose `users.staff` array contains
`hr-personnel`; anything else is rejected with 403. While no such account
exists, `NEXT_PUBLIC_DISABLE_AUTH=true` in `.env.local` opens the dashboard
without signing in. Remove it once the account is ready.

Note this is a client-side convenience, not a security boundary: the API's
`hr.only` middleware rejects any request without an HR-minted token regardless.

## Branches

Work goes on `Anderson` and is merged into `main` through GitHub.

## Routes

| Route | What it is |
|---|---|
| `/` | Hiring overview — metrics, pipeline, open roles, recent applicants, interviews |
| `/jobs/create` | Create a job, with a live candidate preview |
| `/open-roles` | Open roles, role overview, applicants, edit, and the role action dialogs |
| `/applicants` | Applicants list, profile, email, decision, stage and export |
| `/interviews` | Interviews list, detail, schedule, cancel, reschedule, scorecard |
| `/reports` | Reports overview, create report, report detail, export |
| `/hiring-team` | Team overview, invite, member details, remove |
| `/auth/*` | Sign in, forgot password, reset password, verify email, success |
| `/team-billing` | Placeholder, not yet designed |

## Notes

- Screen content is still static placeholder data in each feature's `data.ts`,
  matching the Figma board. Only authentication is wired to the API so far.
- `src/features/auth/hr-auth.ts` holds the API contract: login, profile,
  logout, staff-role assignment and the 12 staff slugs.
- Password reset and email verification use the shared account-level endpoints
  (`forgot-password`, `reset-password`, `verify-email`), as the API documents
  no HR-specific variants.
