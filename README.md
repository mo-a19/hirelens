# HireLens — AI Resume Screener

Hire faster. Miss no great candidate.

Static standalone demo: HTML/CSS/JS + localStorage. Deploy by dragging this folder to Netlify (site name suggestion: `mo-hirelens`).

Features: premium landing, login/signup + one-click demo HR/Hiring Manager/Interviewer, dashboard KPIs, jobs CRUD + public apply page, candidates ranked with AI score reasons/gaps/questions (demo rule-based, labelled), pipeline board, compare finalists, resume paste/upload (.txt), interview scheduling + feedback scorecards, reports funnel/source quality, team & simulated billing, integrations toggles, notifications, blind screening, AI criteria settings, CSV export.

Honest limits: fictional demo data, data in one browser only, email/payments/integrations simulated and labelled, demo passwords — never use real ones. Production path: Next.js + Supabase (Auth/Postgres/RLS) + OpenAI/Claude server-side scoring + Stripe, keys in hosting env only, never in client code or chat.
