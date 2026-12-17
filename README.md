# MediRecord

*Your Health Records. Your Family. One Place.*

MediRecord is a healthcare startup website plus an interactive demo web app. It helps families organise medical records, prescriptions, medicine schedules, family profiles and an emergency card. Team Medivators built it for Pitch It Up 2026.

## Tech
TanStack Start (React 19), Tailwind CSS 4, shadcn/ui, Lucide icons, Recharts and sonner. Demo data is kept in browser localStorage, the contact form uses Netlify Forms, and the site is deployed on Netlify.

## Run locally
```bash
pnpm install
npm run dev            # http://localhost:3000
# or with Netlify emulation:
netlify dev --port 8889
```

## Roadmap
See `PLAN.md`. Remaining: Privacy Settings and Account Settings screens, full QA pass. Product phases after that are a real backend (authentication, database, secure file storage), then a security review and launch preparation.
