# lukosgroup-website — context (state of origin/main @ d15d974, 2026-12-02)
Репозиторий: github.com/erkoshqq/lukosgroup-website. Рабочие заметки по сайту (для разработки, на сайт не попадают).
Merged: #1 cleanup, #2 numbers+Strela+map, #3 engineering-fixes. No open PRs.

## Rules / decisions from the user
- While discussing: do NOT push or open PRs. Only when user says "делай/исправляй". Merging allowed when user asks (user said "сделай сам").
- Pepsi must NOT be mentioned anywhere.
- No "procurement assistance" wording that implies collusion; only "участие в закупках в качестве поставщика".
- Figures: 3500+ objects, 7 лет (everywhere incl. Maintenance), 26 экспертов, 12,3 млн м² keep, "100%" keep, 150+ довольных клиентов on Eng contacts keep, "9 методик НК / 30 м / 3D" keep.
- Map regions = 3500 total (W/C bigger, S smaller, N/E ~equal) — illustrative, not real data.
- Video and big PNGs in public/images: don't touch (will change).
- Projects catalog: user will add ~30 real projects later (NDA on rest). Don't touch now.
- Presentation PDF: none yet, leave the button as is.
- Strela-P added (ZETLAB); photo public/instrum/strela-p.jpg still missing (img hides on error). Confirm model with user if needed.
- Each direction has its own phones; they never overlap.

## Shared
- Header: split logo, nav from brands.ts. "Связаться" REPLACED by call button (CallMenu): 1 number -> direct tel showing the number; several -> "Позвонить" dropdown with tel + WhatsApp per number. Stays visible on scroll (only nav hides). Mobile: phone icon next to burger; drawer lists numbers.
- Round widget (BitrixWidget brand=...) on ALL three directions: panel with that direction's numbers (tel + WhatsApp) + "Оставить заявку" -> /<dir>/contact.
- Footer: per-brand phones (getPhones), each number with labeled "WhatsApp" link (icon-only WA buttons removed), email, address Karaganda, hours. Eng footer service links -> /engineering/services/<id> (fixed).
- Phones (single format "+7 XXX XXX XXXX" everywhere): engineering/group +7 708 953 7178, +7 775 275 9919, +7 778 264 9243; technologies +7 708 594 8981; maintenance +7 702 907 8646, +7 708 258 6688, +7 700 372 4527.
- Forms -> /api/bitrix; all forms now send division.
- Sitemap includes all routes incl. 6 eng service pages.
- JSON-LD: shared DivisionJsonLd (name, all direction phones, email, Karaganda address) in all three layouts.
- Footer of every direction has column "Группа LUKOS": link to group home + the other two directions (same style everywhere). Email everywhere info@lukosgroup.kz.

## SEO (2026-12-02)
- Primary domain: https://www.lukosgroup.kz (apex redirects to www — confirmed by user). All metadataBase/canonical/og/sitemap/JSON-LD use www.
- Every page has canonical (alternates) = its own www URL; titles unique, 1 h1 per page.
- robots.txt -> www sitemap, Disallow /api/. *.vercel.app gets X-Robots-Tag noindex (next.config headers).
- Old pre-restructure URLs 308 -> new: /contact,/about,/services,/services/:slug,/projects,/request,/blog (-> /engineering).
- To do by user: Google Search Console + Yandex Webmaster: submit sitemap, inspect old URLs, Google Business Profile.

## Engineering
Layout: JSON-LD (phone+address); round widget; CTAConsultation at bottom of every page (gradient bg, 3 phones, validated form).
Pages: home (video hero, AboutIntro counters 3500+/7/14/26 + certificates + principles, ServicesSlider, CompletedProjects, Instruments3 27 items, ClientsMarquee), about, services + 6 service pages (~300-400 words, no price/terms/FAQ), projects (map + 12 cards: 11 images missing, 5-12 template placeholders), contact, blog (stub, unlinked), request -> redirect.
Open issues: presentation.pdf missing (ignore for now), project images/placeholders (wait for user), blog stub.

## Technologies
Layout: JSON-LD (no phone), round widget. TechCTA per page.
Pages: home, about, products + 6 categories, brands + 12 brands, contact (?category prefill).
Gaps: cases, real photos, FAQ, dealer certificates.

## Maintenance
Layout: JSON-LD (no phone), round widget. MaintCTA per page (3 phones).
Pages: home, services, process, about, contact.
Gaps: photos, cases/clients, geography, accreditations.

## Group home (/)
Hero + 3 cards + footer; "Связаться" -> footer contacts; no form. Pepsi removed.

## Next topics
- Remaining from review: Eng blog stub (user: leave it); "в течение часа" promise in Eng CTA; Tech cases; Maint photos; Eng service pages price/terms/FAQ.
1. (done) header call button, widget everywhere, footer WhatsApp labels.
2. Tech/Maint gaps (photos, cases).
3. Eng service pages: price "от", terms, FAQ.

## Service pages content (2026-12-14)
- Data from company: обследование от 3 дней; заключение ≈5 дней после; цена — индивидуально (не публикуем цифр); аккредитация KZ37VWC00275894 от 07.04.2026, уровни I и II; заключение принимают ГАСК, банки/финорганизации, суды, страховые, проектные орг., госорганы, собственники.
- Legal base: Правила тех. обследования, приказ МПС РК № 263 от 29.05.2026 (с 01.07.2026), п.3 — 10 обязательных случаев. Old order 2015 (№702) repealed.
- Extended blocks live in app/engineering/services/seoContent.ts (per slug) + [slug]/ServiceSeoSections.tsx, FAQPage JSON-LD. Done for all 6 service pages (PR #8). Other 5: сроки «индивидуально» (no data), no accepters block, no mandatory block. Geography: shared CITIES list (33 cities) — company travels anywhere in KZ (user). If user gives timelines per service, put them into facts.
