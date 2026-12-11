# Shrikant SBS – Business Listing (Next.js 14 + Vercel)

## Setup
1. Create a **separate public GitHub repo** for uploads (e.g. `shrikant-uploads`) - separate so uploads don't trigger Vercel redeploys.
2. GitHub > Settings > Developer settings > Fine-grained token: select that repo, permission **Contents: Read and write**.
3. Push this project to GitHub, import in Vercel, add Storage > **Postgres (Neon)**.
4. Add env vars from `.env.example` (UPI_ID = your VPA, GITHUB_*).
5. Deploy, then open once: `https://YOUR-SITE/api/setup?key=SETUP_KEY` (creates tables + superadmin; safe to run again after updates).
6. Login with SUPERADMIN_EMAIL/PASSWORD -> /superadmin.

## Flow
User submits listing (logo -> GitHub API) -> /pay/ID shows UPI QR (amount + listing id pre-filled) -> user enters 12-digit UTR (+ optional screenshot) ->
Admin checks the credit in your bank/UPI app at /admin -> "Payment OK - List" makes it public. Reject sends it back so the user can pay again.
Superadmin: promote admins, set price, revenue (verified payments only).
