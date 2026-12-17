# MediRecord build plan

1. [x] Brand theme (green palette, Fraunces + Instrument Sans), logo, favicon
2. [x] English/Hindi translation layer and localStorage demo data store with fictional seed data
3. [x] Website: Home, About, Features (8 sections), How It Works, Business Model, Team, Contact (Netlify Forms), header/footer
4. [x] Login / signup page with clearly labelled demo login (browser-only accounts)
5. [x] Dashboard shell (sidebar, mobile menu, auto-logout) and overview with live counts, today's schedule, activity, quick actions
6. [x] Medical Records, Prescriptions, Medicines, Family Profiles, Report Comparison (Recharts), Emergency Card screens
7. [ ] Privacy Settings screen (`src/routes/app/privacy.tsx`): per-member visibility preview, session controls, privacy toggles (store already has `savePrivacy` and `data.privacy`), prototype limitations
8. [ ] Account Settings screen (`src/routes/app/account.tsx`): profile edit (`updateProfile`), language preference, logout
9. [ ] Typecheck, lint, browser test of all flows on desktop and mobile; fix console errors
