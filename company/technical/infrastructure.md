# Redbud Systems — Technical Infrastructure

Zero-maintenance, secure, AI-friendly stack. The human operator does not manage servers.

---

## 1. Website hosting

| Component | Choice | Reason |
|-----------|--------|--------|
| Hosting | Vercel or Netlify (free tier) | Zero-config CI/CD, global CDN, HTTPS automatic |
| Domain | `redbud.systems` or `redbudsystems.com` (Namecheap / Cloudflare) | Professional, short, memorable |
| DNS | Cloudflare | Fast, free, security features |
| Email | Google Workspace | hello@redbud.systems, professional |
| Analytics | Google Analytics 4 + Search Console | Free, SEO tracking |
| Forms | Formspree or Netlify Forms | No backend needed |

**Deployment:** `git push` to GitHub → auto-deploys to Vercel/Netlify. AI agent can push changes; operator reviews PR.

---

## 2. Client project infrastructure

| Component | Choice | Reason |
|-----------|--------|--------|
| Code hosting | GitHub (private org) | Branch protection, PR reviews, Actions |
| CI/CD | GitHub Actions | Lint, test, build, deploy on every PR |
| Hosting (client apps) | Vercel / Railway / Fly.io | Simple deploy, HTTPS, autoscaling |
| Secrets | GitHub Secrets / 1Password | No secrets in code |
| Monitoring | Sentry (free tier) + uptime monitor | Error tracking, alerts |
| Domain (client) | Client provides or Redbud registers | Case by case |

---

## 3. Security defaults

- HTTPS everywhere (enforced)
- Branch protection: required PR review, required status checks, no direct pushes to main
- Dependabot for dependency updates
- Snyk or GitHub Dependabot alerts for vulnerabilities
- MFA on all accounts (GitHub, Google Workspace, hosting, domain)
- No API keys or secrets committed to repos
- Least-privilege access: operator + AI agent service account only
- SECURITY.md with responsible disclosure contact

---

## 4. AI agent access

AI agents operate via a service account with:
- GitHub write access (to repos)
- Read access to analytics/docs
- No access to banking or payment accounts (operator-only)

Operator reviews all AI agent PRs before merge.

---

## 5. Implementation checklist

- [ ] Register domain (redbud.systems or .com)
- [ ] Set up Cloudflare DNS
- [ ] Set up Google Workspace email
- [ ] Create GitHub organization (Redbud Systems)
- [ ] Connect GitHub → Vercel/Netlify for website auto-deploy
- [ ] Set up Google Analytics 4 + Search Console
- [ ] Enable MFA on all accounts
- [ ] Create SECURITY.md
- [ ] Set up Sentry for error monitoring
- [ ] AI agent service account created with scoped permissions
