> STATUS (19 Jul 2026): ✅ DONE — shaanbelchada.com is LIVE on Vercel with valid HTTPS. DNS records were added at name.com; apex → Vercel, www → 308 redirect to apex. The steps below are kept for reference only.

# shaanbelchada.com — Go-Live Runbook

Status (3 Jul 2026): the domain **is already registered at name.com** and has been
**attached to the Vercel project** (`jasonzacmusics-projects/shaanbelchada`).
Vercel has already created the alias — the site goes live automatically as soon
as the DNS records below exist at name.com. Nothing else is needed.

---

## Copy-paste prompt for Codex

```
You are connecting an already-registered domain to an already-deployed Vercel site.

Context:
- Domain: shaanbelchada.com — registered at name.com (nameservers ns1psw.name.com etc.)
- Site: already deployed and aliased on Vercel project "shaanbelchada"
  (team: jasonzacmusics-projects). Production currently serves at
  https://shaanbelchada.vercel.app and Vercel is waiting for DNS.
- Do NOT transfer the domain, do NOT change nameservers (keep name.com DNS),
  do NOT buy anything.

Your job:
1. Log into name.com (the account owner will provide credentials / do the clicking
   if you cannot), open: My Domains → shaanbelchada.com → DNS Records.
2. Delete any existing A record for the bare domain (@ / blank host) and any
   conflicting CNAME/ALIAS on @ or www (name.com parking records included).
3. Add exactly these two records:
   - Type: A     | Host: (blank / @) | Answer: 216.150.1.1                          | TTL: 300
   - Type: A     | Host: (blank / @) | Answer: 216.150.16.1                         | TTL: 300
   - Type: CNAME | Host: www         | Answer: da77c7fd2a4aa621.vercel-dns-016.com  | TTL: 300
   (Legacy values 76.76.21.21 / cname.vercel-dns.com also work, but the values
    above are what Vercel's dashboard shows for this project — verified via API.)
4. Wait for propagation (5–30 min), then verify:
   - `dig +short shaanbelchada.com` returns 216.150.1.1 / 216.150.16.1
   - `dig +short www.shaanbelchada.com` returns da77c7fd2a4aa621.vercel-dns-016.com (or vercel IPs)
   - https://shaanbelchada.com loads the artist site with a valid HTTPS padlock
     (Vercel issues the certificate automatically — no cert work needed).
5. If Vercel still shows "Invalid Configuration" after 1 hour, re-check that no
   other A/AAAA/CNAME records exist on @ or www.
6. Report back: the two records as entered, dig outputs, and a screenshot of
   https://shaanbelchada.com loading.
```

---

## Checklist for Shaan's dad (5 minutes at name.com)

1. Go to **name.com** and sign in.
2. Open **My Domains → shaanbelchada.com → DNS Records**.
3. **Delete** any record already on the blank/@ host (name.com adds parking records).
4. **Add record #1** — Type **A**, Host **(leave blank)**, Answer **216.150.1.1**, TTL 300.
5. **Add record #2** — Type **A**, Host **(leave blank)**, Answer **216.150.16.1**, TTL 300.
6. **Add record #3** — Type **CNAME**, Host **www**, Answer **da77c7fd2a4aa621.vercel-dns-016.com**, TTL 300.
6. Save. Within ~15 minutes, **https://shaanbelchada.com** shows the site with a padlock.

That's everything — HTTPS certificates, the www→root redirect and renewals of the
alias are all automatic on Vercel's side.

---

## Reference

- Vercel project: `jasonzacmusics-projects/shaanbelchada`
- Live fallback URL (works forever): https://shaanbelchada.vercel.app
- Team admin: https://shaanbelchada.vercel.app/admin — username `shaanteam` (password held by Jason/management)
- www.shaanbelchada.com also attached (308-redirects to the apex)
- Deploy command (from this folder): `vercel --prod --yes`
