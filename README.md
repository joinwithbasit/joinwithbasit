
# Basit Shahbaz — Join With Basit

WordPress Developer, Front-End Developer & Creative Web Designer based in Islamabad, Pakistan.

I build responsive websites, WooCommerce stores and interactive digital experiences that combine thoughtful design, functionality and modern web technologies.

[Official Portfolio](https://joinwithbasit.vercel.app/) · [About Me](https://joinwithbasit.vercel.app/about/) · [LinkedIn](https://www.linkedin.com/in/basit-shahbaz/)

## Core Expertise

- WordPress, Elementor Pro and WooCommerce
- Front-End Development with HTML, CSS and JavaScript
- GSAP, ScrollTrigger and Lenis smooth scrolling
- Interactive Web Design and Creative Development
- Responsive Design and Website Performance
- Technical SEO, GEO and AEO

## Selected Portfolio Projects

- [Finspark Finance](https://finspark.finance/)
- [10X Rising](https://10xrising.com/)
- [Synovus Energy](https://synovusenergy.com/)
- [The Vista](https://thevista.one/)
- [CaterSource TX](https://catersourcetx.com/)
- [Allora Eyewear](https://alloraeyewear.com/)
- [Zediwear](https://zediwear.com/)
- [Daniha](https://daniha.shop/)
- [Dietitian Dure Sameen](https://dietitianduresameen.com/)

## Professional Focus

My work combines WordPress development with custom front-end interactions, accessible interfaces and performance-conscious design.

I am based in Islamabad, Pakistan, and open to local and remote professional opportunities.

Explore my work at [Join With Basit — Official Portfolio](https://joinwithbasit.vercel.app/).

---

## Portfolio Technical Documentation

# Join With Basit — GEO & AEO V2 (2026-12-15)

This release upgrades the two existing pages without adding any new page, framework, runtime dependency or redesign. The uploaded repository at commit `7d877aca5e30ed7d4a3712763f9194c71b4468ce` matched the live HTML and gallery script byte-for-byte during the audit.

## Release changes

- All nine project cards and links are now in the initial HTML. Filtering and expansion enhance persistent DOM nodes; preview iframes load near the viewport and are removed when hidden. The same initial three cards and nine featured carousel projects are retained.
- Existing hero, skills and About copy now describes the genuine WordPress, Elementor, WooCommerce, GSAP, Lenis and Islamabad context.
- Existing Person identity remains unchanged; homepage JSON-LD adds an ItemList and four Service entities. About JSON-LD references the portfolio source repository, which is linked visibly on the existing page.
- Sitemap last-modified dates are updated. Robots.txt stays unchanged. The optional llms.txt includes the repository reference. Vercel configuration normalizes the canonical slash and explicit index URLs.
- No visual regression is certified: Chromium was unavailable in the preparation environment. Static validation, JS syntax checks and simulated gallery interaction tests passed. The historic performance and browser testing statements below relate to the **previous release only**.

## Deploy

Extract this ZIP, copy its contents into the existing GitHub repository root (not into another nested folder), commit as a new branch, and inspect the Vercel preview. Preserve the previous deployment for rollback. Check both pages on desktop and mobile, both themes, archive filtering, featured carousel, contact interactions and canonical redirects. Merge to main only after preview acceptance. Do not remove the Google verification file or any original asset.

After production deployment, submit the existing sitemap and request inspection of the homepage and /about/ in Google Search Console and Bing Webmaster Tools. No reindexing or deployment action has been performed by preparing this package.

---

## Historical README (previous release)

# Join With Basit — optimized standalone portfolio

This is the complete updated static website. Extract the ZIP, open its folder in VS Code and run Live Server (or `python -m http.server 8000`). For Vercel, commit the contents at the repository root, use the Other framework preset, leave build command empty and serve the root directory. No package installation or build step is required.

## What changed
- Recovered the original portrait, inline photo, favicons and CV from the URLs in the supplied project. Converted the photos to responsive WebP files, keeping transparency in the portrait. The four portrait sizes preserve sharpness on different device pixel ratios.
- Self-hosted the Figtree variable WOFF2 fonts, the original GSAP 3.13.0, ScrollTrigger 3.13.0 and Lenis 1.3.11 builds, and the existing tool icons.
- Preserved every section script and initialized them in order using deferred loading. ScrollTrigger loads on first scroll or a deep-linked visit (the supplied source has no initial ScrollTrigger instances); GSAP and Lenis remain active from startup. Shared a single Three.js 0.160.1 loader for the globe and creative universe; it loads when a 3D section approaches the viewport. Localized the original globe texture.
- Added meta description and robots.txt. Fixed missing local-asset requests, redundant favicon and CV probes, and the first-paint decorative glyph shift.
- Improved insufficient light-mode text contrast using the same blue-grey palette, including the dimmed about-section word animation. Dark-mode palette was not changed.
- Preserved the existing static layout, project filters, rotating project cards, theme toggle, smooth scrolling, about interactions, 3D scenes, skill demos, contact ticket, confetti and footer effects.

## External links
The actual live client website previews remain external and are intentionally preserved: third-party network availability and iframe restrictions are outside the portfolio's control. Social and WhatsApp links also remain external. The CV itself is now local.

## Source
All individual CSS and JavaScript files remain editable, with no new build pipeline. Vendored dependency license notices are in assets/licenses and included in the vendor files where supplied.

## Testing
Tested in desktop (1440×900) and mobile (390×844) Chromium with JavaScript syntax and local path checks. Theme switching, responsive navigation, about break/restore, portfolio filters and expand/collapse, both 3D canvases, demo cart, device selector, contact ticket and footer interactions passed. No application JavaScript errors were observed; external iframe requests were intentionally blocked in the interaction test. Live third-party iframe content and production Vercel hosting were not tested. The design was compared against the provided standalone source, not against a separate version of the deployed site.

## Personal-brand SEO, image discovery and AI search
Canonical production host: https://joinwithbasit.vercel.app

- Home title and description identify Basit Shahbaz, WordPress development and Join With Basit.
- New crawlable /about/ profile page includes a visible professional introduction, services, career history, portrait, selected work, contact links and plain-language questions and answers. Its branding matches the existing site, while the homepage retains its creative layout.
- Homepage includes WebSite, WebPage and Person JSON-LD. The about page includes ProfilePage, Person and WebSite JSON-LD. The stable person ID and sameAs links connect the portfolio with the public LinkedIn and Instagram profiles. No fake reviews, ratings or invented awards are included.
- Permanent black-background favicon at /favicon.png and /favicon.webp (96×96), multi-size /favicon.ico and 180×180 /apple-touch-icon.png. No theme-dependent favicon links.
- Portrait has a descriptive stable filename, alt text, responsive sizes, Open Graph metadata and an image sitemap reference.
- /robots.txt allows search crawlers including Googlebot, Bingbot and OAI-SearchBot via its wildcard rule. /sitemap.xml includes both canonical pages and the portrait image.
- Social sharing metadata, canonical URLs and indexable static HTML are included. Google does not require special AI-only files or FAQ markup for its AI search features.

## After deploying: search launch checklist
1. Push the extracted files to the existing GitHub repository and let the existing Vercel project deploy. Use the same production domain. Do not delete the existing Git repository folder or history.
2. Open these URLs and confirm they return the correct content:
   - https://joinwithbasit.vercel.app/
   - https://joinwithbasit.vercel.app/about/
   - https://joinwithbasit.vercel.app/favicon.png
   - https://joinwithbasit.vercel.app/robots.txt
   - https://joinwithbasit.vercel.app/sitemap.xml
   - https://joinwithbasit.vercel.app/assets/images/basit-shahbaz-wordpress-developer.webp
3. In Google Search Console (https://search.google.com/search-console), select the existing URL-prefix property, submit sitemap.xml, inspect the home and about URLs, test the live URLs and request indexing once. Check the indexing and performance reports over time.
4. Test structured data at https://search.google.com/test/rich-results and use Google's URL Inspection tool to confirm the portrait and favicon are accessible. Site names and favicon appearance are ultimately chosen by Google.
5. On LinkedIn, ensure the public profile is visible, set the website link to https://joinwithbasit.vercel.app/about/ (or the homepage), and use consistent public name and professional identity:
   - Suggested headline: WordPress Developer & Web Designer | WooCommerce | Front-End Development | Join With Basit
   - Suggested About: I'm Basit Shahbaz, an independent WordPress developer and web designer based in Islamabad, Pakistan. I build custom WordPress websites, WooCommerce stores and interactive front-end experiences. Explore my work and experience at https://joinwithbasit.vercel.app/.
   - Add the portfolio under Featured and keep the public profile photo and experience accurate. This is a recommended manual profile update; no LinkedIn settings were changed.
6. Use the same public name, brand and portfolio URL on professional profiles. Seek legitimate links from genuine past-client credits, collaborators, professional directories and project writeups where appropriate. Avoid buying links, fake reviews or duplicating thin keyword-targeted pages.
7. Optional: submit the same sitemap in Bing Webmaster Tools (https://www.bing.com/webmasters/). Monitor branded searches (Basit Shahbaz, Join With Basit, joinwithbasit) before gradually targeting WordPress developer Islamabad, WordPress developer Pakistan and broader terms.
8. Search Console re-crawling and image indexing can take time. No website code can guarantee first place, a Google knowledge panel, a favicon or portrait result, a LinkedIn search position, or an AI-generated mention. AI search inclusion depends on the engine's discovery, indexing, relevance and source selection.

Official references:
- https://developers.google.com/search/docs/appearance/favicon-in-search
- https://developers.google.com/search/docs/appearance/site-names
- https://developers.google.com/search/docs/appearance/structured-data/profile-page
- https://developers.google.com/search/docs/appearance/google-images
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.openai.com/api/docs/bots

## Local Lighthouse results (5 December 2026)

Lighthouse 13.7.0, Chromium, served locally with gzip compression. These are laboratory results, not live Vercel measurements. The mobile score varied between independent runs.

| Test | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| Homepage — mobile run 1 | 97 | 100 | 100 | 100 |
| Homepage — mobile run 2 | 100 | 100 | 100 | 100 |
| Homepage — desktop | 100 | 100 | 100 | 100 |
| About — mobile | 100 | 100 | 100 | 100 |
