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
- Header: split logo, nav from brands.ts, "Связаться" -> /<dir>/contact. NO phone in header (any direction). Scroll-down -> compact (nav+CTA hidden) by design. Mobile drawer.
- Footer: per-brand phones (getPhones), WhatsApp icon per phone (icons only, no labels), email, address Karaganda, hours. Eng footer service links -> /engineering/services/<id> (fixed).
- Phones: engineering/group +7 708 953 71 78, +7 775 275 99 19, +7 778 264 92 43; technologies +7 708 594 8981; maintenance +7 702 907 8646, +7 708 258 6688, +7 700 372 4527.
- Forms -> /api/bitrix; all forms now send division.
- Sitemap includes all routes incl. 6 eng service pages.

## Engineering
Layout: JSON-LD (phone+address); BitrixWidget round button (WhatsApp/tel 77089537178/contact) — ONLY Eng has it; CTAConsultation at bottom of every page (gradient bg, 3 phones, validated form).
Pages: home (video hero, AboutIntro counters 3500+/7/14/26 + certificates + principles, ServicesSlider, CompletedProjects, Instruments3 27 items, ClientsMarquee), about, services + 6 service pages (~300-400 words, no price/terms/FAQ), projects (map + 12 cards: 11 images missing, 5-12 template placeholders), contact, blog (stub, unlinked), request -> redirect.
Open issues: presentation.pdf missing (ignore for now), project images/placeholders (wait for user), blog stub.

## Technologies
Layout: JSON-LD (no phone), NO round widget. TechCTA per page.
Pages: home, about, products + 6 categories, brands + 12 brands, contact (?category prefill).
Gaps: cases, real photos, FAQ, round widget, header phone, dealer certificates.

## Maintenance
Layout: JSON-LD (no phone), NO round widget. MaintCTA per page (3 phones).
Pages: home, services, process, about, contact.
Gaps: photos, cases/clients, geography, accreditations, round widget, header phone.

## Group home (/)
Hero + 3 cards + footer; "Связаться" -> footer contacts; no form. Pepsi removed.

## Next topics (not started)
1. Header phone/call button + round widget for all three directions (Eng has several numbers -> dropdown).
2. Tech/Maint gaps (photos, cases).
3. Eng service pages: price "от", terms, FAQ.
