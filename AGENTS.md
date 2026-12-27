# AGENTS.md | rules for coding agents

Read this file and `BUSINESS_REQUIREMENTS.md` before changing anything. Then read
`CODE_AUDIT.md` for open findings and `ARCHITECTURE.md` for the shape of the app.

## Non-negotiables

1. **Never invent business facts.** No license number, emergency number, phone
   line, email, price, policy, staff identity, review or photo that the owner has
   not supplied. Missing values stay null, the UI omits them, the admin marks the
   field Required, and the visitor is offered the WhatsApp inquiry.
2. **Additive migrations only.** New columns and new tables. No drops, no data
   rewrites, no destructive statements. Every file safe to run twice
   (`if not exists`, `create or replace`, `coalesce` for seeds).
3. **Authorization is membership in `public.admins`, never the presence of a
   session.** Any new admin surface, action or route handler goes through
   `getAdminUser()` in `src/lib/admin-guard.ts`.
4. **The server decides prices, dates and capacity.** Browser input is a request,
   not a value. Use `src/lib/pricing.ts`; do not duplicate its rules.
5. **All four locales or none.** Copy lives in `scripts/i18n/*.mjs`; run
   `npm run i18n:build` and never hand-edit `src/messages/*.json`.
6. **Do not break the demo.** `main` must stay deployable: the owner may show the
   site to a client at any time.

## Verification commands

```sh
npm ci                 # when a full local environment is available
npm run i18n:build     # regenerate the four message files
npm run i18n:check     # must print "ok: <n> keys x 4 locales"
npm run typecheck      # tsc --noEmit
npm run lint
npm run build          # next build, also runs the type check and lint
npm run seed:build     # only when seed sources change
```

If `npm ci` cannot complete in the working environment, the Vercel preview build
is the verification of record: it runs `next build` with
`typescript.ignoreBuildErrors: false` and `eslint.ignoreDuringBuilds: false`.
Say so explicitly in the report instead of claiming a local pass.

## Delivery workflow

1. One branch per change (`stageN/topic` or `phaseN/topic`), never a direct commit to main.
2. Push, wait for the Vercel preview to report READY, read the build log lines.
3. Only then fast-forward `main` (`git push origin <sha>:refs/heads/main`), never force-push.
4. Report: commit SHA, files changed, each check's real output, database
   before/after when schema changed, and what still needs owner input.

## Database work

Use the session pooler URI from the vault login "Supabase (Desert Soul)" with
`psql`, delete the copied credential file afterwards, and record before/after
schema, RLS state, policy list and row counts for every migration. Never run
destructive statements. Keep `supabase/schema.sql` in step with the migrations.
