# HireLens: AI Resume Screener

Hire faster. Miss no great candidate.

HireLens ranks candidates for each job, explains every score, and keeps the whole hiring pipeline in one place.

**Live demo:** https://mo-hirelens.netlify.app

![HireLens landing page](docs/screenshot.png)

## Features

- **Jobs** with create, edit and delete, plus a public apply page
- **Ranked candidates** with score reasons, gaps and suggested interview questions
- **Pipeline board** and side-by-side finalist comparison
- **Resume paste or upload** (.txt)
- **Interview scheduling** with feedback scorecards
- **Reports** on the hiring funnel and source quality
- **Blind screening** and adjustable scoring criteria
- **CSV export**, notifications, team and billing screens
- **Role-based demo logins:** HR, Hiring Manager and Interviewer

## Tech stack

| Part | Used |
| --- | --- |
| Front end | HTML, CSS, vanilla JavaScript |
| Data | Browser localStorage |
| Hosting | Netlify (`netlify.toml` included) |

## Run locally

No build step.

```bash
git clone https://github.com/mo-a19/hirelens.git
cd hirelens
python3 -m http.server 8000
```

Open http://localhost:8000 and pick a demo login.

## Demo limits

- Candidate scoring in this demo is rule-based and labelled as such.
- All jobs and candidates are fictional.
- Email, payments and integrations are simulated and labelled.
- Demo passwords only. Never enter a real password.

## Production path

Next.js with Supabase (Auth, Postgres, row-level security), candidate scoring with OpenAI or Claude on the server, and Stripe billing. API keys live in hosting environment variables, never in client code.
