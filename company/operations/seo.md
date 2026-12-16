# Redbud Systems — SEO Strategy

Goal: rank for high-intent Oklahoma and AI-agent search terms with minimal ongoing effort. AI agents handle content creation and technical maintenance; the human operator only approves.

---

## 1. Target keywords

### Primary (high intent, lower volume)
- "AI agent software development Oklahoma City"
- "in-editor AI extension developer Oklahoma"
- "security-first AI agent company"
- "vibe coded agent software"
- "custom AI agent build for [industry]"

### Secondary (broader, educational)
- "how to build AI agents for customer support"
- "in-editor coding assistant custom codebase"
- "secure AI agent development"
- "Oklahoma software development company AI"

### Local (Oklahoma)
- "Oklahoma City software development"
- "OKC custom software company"
- "Tulsa AI development agency"
- "Oklahoma AI agent developers"

---

## 2. On-page SEO (built into the website)

Every page includes:
- Unique `<title>` and `<meta description>`
- One H1, hierarchical H2/H3
- Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- Alt text on every image
- Open Graph and Twitter Card meta tags
- JSON-LD structured data (Organization, LocalBusiness, Service)
- Canonical URLs
- Fast, mobile-first, accessible (WCAG AA)

See `website/index.html` and `website/css/style.css` for implementation.

---

## 3. Technical SEO

- `robots.txt` — allow crawl, disallow private/admin paths
- `sitemap.xml` — auto-generated, submitted to Google Search Console and Bing Webmaster Tools
- Clean, descriptive URLs (`/services/ai-agent-software`, `/contact`)
- SSL/HTTPS enforced (via hosting provider)
- Page speed: compressed images, minimal JS, critical CSS inline
- Mobile-friendly (responsive, tested on mobile)
- 404 page with navigation back to site

Files: `website/robots.txt`, `website/sitemap.xml`, `website/404.html`

---

## 4. Local SEO (Oklahoma)

- Claim and optimize Google Business Profile: "Redbud Systems — Oklahoma City, OK"
  - Category: Software development / AI company
  - Services: AI agent software, in-editor development, custom software
  - Hours, phone, website, photos (office/team/brand marks)
  - Collect reviews from design partners
- Bing Places listing
- NAP consistency (Name, Address, Phone) across site and directories
- Local schema markup (LocalBusiness JSON-LD)
- Mention "Oklahoma City" and "Oklahoma" naturally in homepage and about page

---

## 5. Content plan (AI-generated, human-approved)

Publish one article every 2 weeks. AI drafts; operator reviews.

| Topic | Format | Target keyword |
|-------|--------|----------------|
| Security-first AI agent development | Blog | secure AI agent development |
| In-editor AI assistants for custom codebases | Blog | in-editor coding assistant |
| Vibe coding vs. traditional development | Blog | vibe coded software |
| Case study: [design partner] | Case study | AI agent software Oklahoma |
| Oklahoma tech scene / local software dev | Blog | Oklahoma City software development |

AI agent workflow:
1. Research keyword and competitors
2. Draft article with outline, headings, keyword placement
3. Operator reviews and publishes
4. Share to LinkedIn (automated draft)

---

## 6. Measurement

- Google Search Console: impressions, clicks, average position
- Google Analytics 4: traffic, conversions (contact form submissions)
- Review monthly; double down on keywords that convert

---

## Implementation checklist

- [ ] Google Business Profile claimed and verified
- [ ] Bing Places listing created
- [ ] `robots.txt` and `sitemap.xml` added to website root
- [ ] JSON-LD Organization + LocalBusiness schema on homepage
- [ ] Google Search Console property added, sitemap submitted
- [ ] Google Analytics 4 installed
- [ ] First 3 blog articles drafted by AI, reviewed, published
- [ ] Review SEO metrics monthly
