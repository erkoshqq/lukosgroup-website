# lukosgroup-website - context (state of origin/main @ d15d974, 2026-12-02)
Репозиторий: github.com/erkoshqq/lukosgroup-website. Рабочие заметки по сайту (для разработки, на сайт не попадают).
Merged: #1 cleanup, #2 numbers+Strela+map, #3 engineering-fixes. No open PRs.

## Rules / decisions from the user
- TYPOGRAPHY RULE (user, 2026-12-15): NO long dashes (- or -) anywhere. Use a plain hyphen "-" (" - " between words, "9:00-18:00" in ranges): long dashes look AI-generated. Also use ё consistently, decimal comma, space before units.
- While discussing: do NOT push or open PRs. Only when user says "делай/исправляй". Merging allowed when user asks (user said "сделай сам").
- Pepsi must NOT be mentioned anywhere.
- No "procurement assistance" wording that implies collusion; only "участие в закупках в качестве поставщика".
- Figures (updated 2026-12-14): clients «более 150» everywhere (Eng home + contacts); 14 видов оборудования НК and 26 instruments both correct (user); 70% → replaced by «26 экспертов»; 99.4% and ±1 мм removed (±1 мм → «3D лазерное сканирование»); «Государственная лицензия» → «Аккредитация I и II уровней»; lab «лицензированная/аккредитованная» wording removed (no lab accreditation confirmed); Technologies: official dealer of MANY more brands than the 12 listed (user) - «150+ брендов - официальный дилер» is OK, brands page says list is partial.
- Figures (older): 3500+ objects, 7 лет (everywhere incl. Maintenance), 26 экспертов, 12,3 млн м² keep, "100%" keep, 150+ довольных клиентов on Eng contacts keep, "9 методик НК / 30 м / 3D" keep.
- Map regions = 3500 total (updated 2026-12-17 per clients): Карагандинская 870 > Астана 520 > Алматы 380 > Шымкент 260 > southern regions (Туркестанская 200, Алматинская 170, Жамбылская 150, Кызылординская 120, Жетысуская 90) > west (Атырау 100, Мангистау 90, Актюбе 80, ЗКО 70) > north (Акмола 70, Костанай 50, Павлодар 50, СКО 30) > east (ВКО 50, Абай 40); Улытау 110. Illustrative.
- Video and big PNGs in public/images: don't touch (will change).
- Projects catalog: user will add ~30 real projects later (NDA on rest). Don't touch now.
- Presentation PDF: none yet, leave the button as is.
- Strela-P: photo added 2026-12-17 (public/instrum/strela-p.jpg). Manufacturer ООО «ЦИЭКС» (esrc.ru), specs from geo-ndt.ru; NOT ZETLAB: 5 трёхосевых модулей, 0,1-200 Гц, запись до 600 с, кабели до 300 м.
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
- Primary domain: https://www.lukosgroup.kz (apex redirects to www - confirmed by user). All metadataBase/canonical/og/sitemap/JSON-LD use www.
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
- Data from company: обследование от 3 дней; заключение ≈5 дней после; цена - индивидуально (не публикуем цифр); аккредитация KZ37VWC00275894 от 07.04.2026, уровни I и II; заключение принимают ГАСК, банки/финорганизации, суды, страховые, проектные орг., госорганы, собственники.
- Legal base: Правила тех. обследования, приказ МПС РК № 263 от 29.05.2026 (с 01.07.2026), п.3 - 10 обязательных случаев. Old order 2015 (№702) repealed.
- Extended blocks live in app/engineering/services/seoContent.ts (per slug) + [slug]/ServiceSeoSections.tsx, FAQPage JSON-LD. Done for all 6 service pages (PR #8). Other 5: сроки «индивидуально» (no data), no accepters block, no mandatory block. Geography: shared CITIES list (33 cities) - company travels anywhere in KZ (user). If user gives timelines per service, put them into facts.

## BACKLOG - full audit 2026-12-14 (work step by step, tick off here)
Legend: [me] can do without user data · [user] needs answer/material · [law] lawyer question.

### Critical
- [x] (2026-12-14) Project card/modal redesign: modal 2 columns (photo 4:3 uncropped + thumbnails | tags, title, text, Год/Город/Площадь|Длина, CTA «Обсудить похожий объект»); no-photo projects open compact text-only modal; gallery stripped of non-existent files; cards aspect 16/10, softer zoom. «Услуги N» box removed.
- [x] (2026-12-14) Project modal: page scrolled instead of modal (Lenis). Fix: shared useScrollLock (html overflow hidden + lenis.stop, Esc closes) + data-lenis-prevent; applied to project modal, certificate/about/services lightboxes, mobile menu. Lenis disabled on prefers-reduced-motion. MISSED in audit - always test modals/scroll inside overlays.
- [x] (2026-12-14) Strela-P hidden until photo (Instruments3 filters items without img; set img to /instrum/strela-p.jpg when added).
- [x] (2026-12-14) [me] Eng home ServicesSlider: watermark renders service.id slug ("technical-inspection") instead of 01..06; links go to /services/<id> (redirect hop) → /engineering/services/<id>, use Link.
- [x] (2026-12-14) Projects are REAL (user) - kept; missing photos now show placeholder «Фото готовится» (image: ""). Was: [me] Hide template projects 5-12 (ЖК «Северное сияние», ТЦ «Меридиан», «Бизнес-центр», мост и т.д.) + 11 broken images in ProjectsPage until real ~30 projects arrive [user].
- [x] (2026-12-14) [me] Hide "Скачать презентацию" (PRESENTATION_URL const in engineering/HomePage.tsx) (presentation.pdf 404) until PDF exists [user]; hide Strela-P card until strela-p.jpg [user].
- [x] (2026-12-14) Unverifiable figures resolved (see Figures): "70% снижение риска аварий" (eng about), "точность 99.4%" (defectoscopy slider+meta), "Точность 100%" (lab meta), "100% покрытие РК", "100% выполненных работ" (user said keep 100%), "безупречная репутация".
- [x] (2026-12-14) Conflicting figures resolved: clients "Более 100+ компаний" (home, also double "более") vs "150+ довольных клиентов" (contacts); equipment "14 видов НК" vs "27 единиц" vs "9 методов"; Maint about "с 6-летней историей" vs "более 7 лет".
- [x] (2026-12-14) "Лицензированная лаборатория" vs "аккредитованная лаборатория" (eng metas) - one correct wording + doc number.
- [x] (2026-12-14) [me] Forms security (honeypot `website`, 5/10min per IP, server validation, generic errors, missing env logged): honeypot + rate limit, server-side validation name/phone, don't return Bitrix error text to client, fail loudly if BITRIX_WEBHOOK_URL missing.
- [ ] [law] Privacy policy: operator must be legal entity (ТОО + БИН), not "группа компаний"; KZ personal-data localization (Bitrix24 cloud servers outside KZ?); consent checkbox vs "нажимая кнопку".

### Group home (/)
- [x] (2026-12-15) [me] ~100 words, no h2 - add short text block; add Organization JSON-LD for group. (title/desc trimmed 2026-12-15)
- [x] resolved via documents (license 25031217 exists).
- [x] (2026-12-15, lukos/group + direction links + «Позвонить» with phones of all 3 directions; legal pages logo too) [me] Group header differs from directions ("lukosgroup", "Связаться" → footer) - align.

### Engineering
- [x] (2026-12-15, text now about Lukos Engineering; «аудит» removed, ПБ and технадзор kept: attestat/accreditation exist) [me] AboutIntro text "LUKOS GROUP - группа компаний, специализирующаяся на обследованиях" describes Eng not group; mentions "экспертиза ПБ, тех. надзор, аудит" not in services [user: are they offered?].
- [x] (2026-12-15, now link «Все проекты», visible on touch) CompletedProjects: "Подробнее" is a dead <button>; all 4 projects 2021.
- [x] (2026-12-15; also keyboard arrows no longer hijack form inputs; removed spec «280x282x? мм») Instruments3: arrows without aria-label; decimals with dot (0.814 кг, 0.2-20 МГц) → comma; useEffect deps warning.
- [x] (2026-12-15) Slider: "±1мм", "30м" → spaces; "Поверочный расчет"/"расчёт" mix.
- [x] (2026-12-15) Eng home title 80 chars ("… | Дефектоскопия") → ≤60.
- [x] (2026-12-15, h1 30px; widget hidden on first mobile screen, smaller on mobile) [me] Mobile: Eng hero h1 smaller than Tech/Maint; round chat widget overlaps stat cards on all directions.
- [x] (2026-12-15) About: title suffix "| LUKOS GROUP" → "| Lukos Engineering"; meta "LUKOS GROUP - лидер" (hyphen, unproven "лидер"); "Lukos Group" casing; "ПРОКРУТИТЬ" label; "12.3М" → "12,3 млн".
- [ ] [user] About: "Мобильные лаборатории" true? Photo "Военная база" OK to publish?
- [x] (2026-12-15, OG/unused vars done; word count still low) [me] Services page: ~150 words; OG title "Услуги LUKOS GROUP - Полный цикл обследования" mismatches; 7 unused vars/imports.
- [x] (2026-12-15) [me] Service pages metas: remove 99.4%/100%, soften "Официальное заключение о безопасности" (verification calc); descriptions 166-186 → ≤160; data.ts conclusion typo "заключение, который" → "которое".
- [ ] [user] Timelines for 5 other services.
- [x] (2026-12-15) [me] Projects map: gray until hover, unusable on touch → color fill by count, tap support. "Более 3500 … проектов" vs "Найдено 12" wording.
- [ ] [user] Projects meta names КазМунайГаз/Kazakhmys/КазАтомПром - permission to name?
- [ ] [user] Contacts: "офис в центре города" true? Response time "в течение 1 часа в рабочее время" vs CTA "в течение часа" → unify (add "в рабочее время").
- [x] (2026-12-15) Hours hardcoded in 3 places (Footer, ContactPage, contactInfo) → single source.
- [ ] [later] Video 21 MB + 6 PNG ~14 MB → WebP/AVIF, compressed video + poster (user: will be replaced).

### Technologies
- note 2026-12-15: About now says «работаем с производителями и их официальными дистрибьюторами, оригинальное оборудование с гарантией производителя» - confirm with user (pending question).
- [x] (2026-12-14, dash fixed; user: dealer of 150+ is true) Hero stat "150+ брендов - официальный дилер" → "12 - официальный дилер / 150+ брендов поставляем"; hyphen→dash.
- [x] (2026-12-15) [me] Home process step 3 "Поставка" text is about alternatives → rewrite.
- [x] (2026-12-15) [me] "Печатная техника - Печатная техника для офиса и бизнеса" tautology.
- [ ] [user] "Работаем напрямую с мировыми брендами" true (or via distributors)?
- [x] (2026-12-15) [me] About: "сотрудничаем…, поэтому отвечаем за качество" logic; meta "поставляет… поставляет".
- [ ] [me/user] Category pages (6) ~90 words; brand pages (12) ~80 words same template (duplicate risk; Lenovo=ASUS description) → unique content: lines/models, typical tasks, delivery terms, warranty, FAQ.
- [x] (2026-12-17) DIGIS: user wants it AS A BRAND (products: экраны, панели, кронштейны, стойки, документ-камеры). Removal was my mistake, reverted. Brand pages without a category show `products` chips.
- [x] (2026-12-15) [me] /brands: brand names only in logo images → add text names.
- [ ] [user] Cases, photos of deliveries, warranty, lead times, geography.
- [x] (2026-12-15) [me] Footer: add categories column (like Eng services column).
- [x] (2026-12-15) Titles 77/84 chars, descriptions 198-212 → trim.

### Maintenance
- note 2026-12-15: «поверка» replaced by «обслуживание/калибровка» until user confirms accreditation; services/process now have own details (data.ts details); footers of Tech (Оборудование) and Maint (Услуги) have link columns.
- [x] (2026-12-14) About "с 6-летней историей" → 7 лет.
- [ ] [user] Emergency hours: site says Mon-Fri 9-18 but promises emergency service - 24/7 number?
- [ ] [user] "Поверка датчиков" - accreditation for поверка? else "обслуживание и калибровка".
- [x] (2026-12-15) [me] "Где мы работаем" (mining, metallurgy, cement) reads as experience → "С чем готовы работать" unless confirmed [user].
- [x] (2026-12-15) [me] Expand abbreviations ОТ и ПБ, КСУ, КИПиА, SAP on first use.
- [x] (2026-12-15) [me] Remove visible "иллюстрация" label on vibro SVG; "Новая услуга" badge will age.
- [x] (2026-12-15) [me] Duplicate text across home/services/process → make services/process unique.
- [ ] [user/me] Photos, geography, cases, separate service pages (вибродиагностика, ремонт редукторов/насосов), FAQ.
- [x] (2026-12-15) Title 82 / desc 204 → trim.

### Site-wide
- note 2026-12-15: share images = app/opengraph-image.png + per direction (generated with PIL + Inter, script idea: gradient+grid, lukos/<dir>, title, subtitle); every page openGraph has images:[/<dir>/opengraph-image.png]. Map colored via CSS <style> (not DOM mutation: React re-render reset it), pointer events: mouse hover / tap click.
- [x] (2026-12-15, Instruments3 section overflow-x-clip) Mobile /engineering: 2px horizontal overflow (scrollWidth 392 at 390) - pre-existing, find source (not the menu aside, which is offscreen).
- [x] (2026-12-15, inverted per user: all dashes → hyphen; ё; decimal comma; unit spaces; brand spelling) Typography: hyphen→dash ("Пн-Пт: 9:00-18:00" etc.), decimal comma, unit spaces, consistent ё (choose: use ё everywhere), single brand spelling (LUKOS GROUP / Lukos Engineering …).
- [x] (2026-12-15) [me] OG image for all pages (none now).
- [x] (2026-12-15) Yandex verification duplicated (layout meta + metadata.verification).
- [x] (2026-12-15, SITE_UPDATED + PAGE_UPDATED in app/sitemap.ts - update when content changes) [me] Sitemap lastModified = build date for all pages → real dates or omit.
- [ ] [later] Kazakh language version.
- [x] (2026-12-15) [me] Forms: <label htmlFor>/id, autocomplete="name"/"tel"/"email", consent checkbox [law].
- [x] (2026-12-15, all <img> → next/image; lenis package; route.ts; JSON-LD phone from contactInfo; eslint clean) [me] ESLint: 8 <img> → next/image, unused vars, hook deps; lenis package deprecated (@studio-freight/lenis → lenis) + respect prefers-reduced-motion; api route .tsx → .ts; JSON-LD phone hardcoded in ServiceDetailPage.
- [x] [me] "Подробнее" only on hover → visible on touch; chat widget overlap on mobile.
- [ ] [user] Instagram link same for all directions - separate accounts?
- [ ] [blocked] Lighthouse run was blocked by environment safety check; user can ask explicitly to retry.

## Permit documents (public/certificates, checked 2026-12-14)
Legal entity of Engineering: ТОО «LKS Engineering», БИН 220240040704, Караганда, ул. Орлова 113/2.
Slider (CertificatesSlider) shows 1,2,3,5,7,8 with captions «Сертификат N» (meaningless).
- 1-2: Государственная ЛИЦЕНЗИЯ № 25031217 от 08.09.2025, изыскательская деятельность, класс 1 (инж.-геологические и инж.-геодезические работы); лицензиар - Управление ГАСК Карагандинской обл. → «Государственная лицензия» on site was TRUE (I replaced it with accreditation in PR #12 without checking - restore).
- 3: Аттестат на работы в области промышленной безопасности KZ81VEK00017219 от 03.12.2024, 5 лет (до 03.12.2029): экспертиза ПБ (технологии, тех. устройства, материалы на ОПО; проектная документация по недропользованию; опасные тех. устройства). → «экспертиза ПБ» claim is real.
- 4 (NOT shown): аккредитация KZ57VWC00206179 (LKS Engineering) тех. обследование I-II ур., действовала до 08.04.2026 - EXPIRED; replaced by KZ37VWC00275894 от 07.04.2026 (user) - image of new one NOT in repo.
- 5: аккредитация KZ41VWC00252736 - инжиниринговые услуги по ТЕХНИЧЕСКОМУ НАДЗОРУ, I уровень, до 07.08.2027. → «технический надзор» is real (no service page yet).
- 6 (NOT shown): аккредитация KZ87VWC00199043 ТОО «Lukos Group» тех. обследование, до 29.01.2026 - EXPIRED.
- 7: ISO 45001 (СТ РК ISO 45001-2019) KZ.Q.01.0720.C25.14967, до 04.09.2028.
- 8: ISO 9001 (СТ РК ISO 9001-2016) KZ.Q.01.0720.C25.14966, до 04.09.2028.
- No laboratory accreditation among documents (lab wording removal in PR #12 correct).
DONE 2026-12-14: block rebuilt as cards from app/components/permitDocuments.ts (kind, title, scope, №, dates, issuer, multi-page viewer); expired scans 4.jpg/6.jpg deleted; «Государственная лицензия и аккредитации» restored (Eng hero, group card); license № on geodetic/geological pages. TODO: scan of KZ37VWC00275894 [user] → put file in public/certificates and add path to images[] of 'accreditation-inspection'; consider service pages for экспертиза ПБ and технадзор [user]; legal entity for privacy policy (Engineering = LKS Engineering; Technologies/Maintenance entities? [user]).

## Projects (2026-12-15)
- Data: app/engineering/projects/projectsData.ts (shared by /engineering/projects and CompletedProjects on Engineering home). Old 12 projects replaced by 2026 list from the company (14 rows → 13 cards: two identical «Административное здание» merged).
- Rule: no city, no client, no area. Year only. Photos must not reveal the place: blur signs, plaques, addresses, names, car plates; crop neighbours. Pipeline: /home/claude/proj/make.py (blur boxes + crop, WebP q80, ≤1600 px, no EXIF) → public/projects/<year>/.
- Not published (identifiable): 2 (blue-yellow lab facade), 13 (granite building with flag), 14 (long glass facade), 11 photo with «СПЕЦСООРУЖЕНИЕ» sign. Projects 2 and 13+14 shown without photo.
- Filters = service tags; empty categories hidden automatically.
- 2025 added (11 cards). Not published: 11 «Главный корпус электростанции» (works list unconfirmed by company; photo with chimney is identifiable), photo of 2 «Детский дом» (identifiable, children's institution; card without photo), photo 12.2 (scenic bridge with hills). People on 2025/10 removed by inpainting (cv2.inpaint), not blur boxes.
- Page sort: photos first, then year desc.
- 2024 added (4 cards, numbering 16-19 from company). Not published: 16 photo (business centre facade, identifiable; card without photo), 18.png and 18_3 (cluster of red TV towers on a hill, identifiable; used 18_2 only), 19.png (looks AI-generated), 17.png (exterior looks AI-generated; used interior 17_1).
- Open: 2025-11 power plant (works to confirm); ask whether 2025 ФОК photo is AI-processed.
- (2026-12-15) User: all photos are real (incl. ФОК, 19.png, 17.png → added as second photos). Rule: publish ONLY projects with photo and full works list. Removed no-photo cards (2026 лаборатория, админздания, 2025 детский дом, 2024 бизнес-центр). 24 projects. Power plant 2025-11 stays out until works confirmed.
- Engineering home showcase (CompletedProjects SHOWCASE): 2024-19 эстакада, 2025-07 незавершённое строительство, 2024-18 АМС, 2025-05 ФОК.

## Engineering answers (2026-12-17)
- Do NOT name КазМунайГаз / Kazakhmys / КазАтомПром in texts/meta (client logos on /engineering/about stay - user did not ask to remove).
- Mobile laboratory: ONE (singular). Mentioned on about page and in technical-inspection performer.
- "Военная база" photo removed (file deleted).
- Office NOT in city centre: contact page says «Офис в Караганде».
- Response: «в течение часа в рабочее время».
- Other 5 services are part of technical inspection, rarely ordered alone: their facts show «Формат: в составе обследования», intro + FAQ timing reference inspection timings (от 3 дней + ~5 дней на заключение).
- Fixed collapsed client logos grid on /engineering/about (Image fill without relative parent).

## Technologies answers (2026-12-17)
- Lukos Technologies = dealer buying through official distributors (NOT directly from manufacturers). Never write «напрямую с производителями». Wording: «работаем через официальных дистрибьюторов, поставляем оригинальное оборудование». «Официальный дилер» claims stay (approved earlier by user).
- SEO rule: client names (КазМунайГаз etc.) not in meta/SEO texts; logos on pages are OK.
- Office map: shared OfficeMap component (app/components/OfficeMap.tsx) on contact pages of all 3 directions, with address and 2GIS route link (2026-12-17).
- Engineering contact page now on the same template as Technologies/Maintenance (app/engineering/contact/page.tsx, ContactForm with service/object/city). Social proof block and «Быстрый ответ» removed (response time in hero). CTAConsultation hidden on /engineering/contact (was a duplicate form) (2026-12-17).
- (2026-12-17) New accreditation scan KZ37VWC00275894 added: public/certificates/accreditation-2026.jpg, valid 07.04.2026-07.04.2028, issuer Комитет по делам строительства и ЖКХ МПС РК.
- (2026-12-17) Projects page order = PROJECT_ORDER in projectsData.ts (first 6 set by user: незавершённое, искусственные сооружения, производственное здание 2024, эстакада 2024, АМС, здание общественного назначения; rest by photo quality). New projects must be added there.

## Redesign - released to prod 2026-12-26 (was branch eng-home-redesign)
- OLD DESIGN is preserved in branch `old-design` (= main at c0d5082). Vercel builds it as a preview. To roll back: merge/reset main to old-design.
- Tokens in app/globals.css @theme: concrete #ECEEEC, ink #15191D, graphite #5A636B, rule #CDD2D4, navy #14284B; fonts Fira Sans + Fira Sans Condensed (h1/h2) via @fontsource in app/layout.tsx.
- Removed: caps eyebrows, icon-card grids, gradients/grid overlays, scroll fade-ins (MotionSettings reducedMotion + stripped whileInView), 3D instruments carousel, marquees, line-art hero visuals, fake vibration chart, Configurator on Tech home, «Наши принципы».
- Shared: DivisionPageHero (solid navy), DivisionCTA (concrete, used by Engineering CTAConsultation too), SectionHeading (left, no eyebrow), RuledList, ProcessTimeline (numbered steps), LogoGrid, InstrumentsCarousel (big photo + card + thumbnail strip; arrows, keys, swipe), instrumentsData.ts.
- Engineering home centre piece: scale of 4 technical-condition categories (wording to be confirmed by engineers).
- 2026-12-24: LogoMarquee restyled (ruled cells, grayscale, mask fade, pause button, reduced-motion static) for clients (Eng home/about) and brands (Tech home). Real team photos added to Eng home and service heroes; group home has NO photos (user: only-Engineering photos on group home is worse than none). random1.jpg was NOT their photo - deleted. New real photos in public/images/team (app/engineering/services/photos.ts). Big PNGs in public/images (bridge, building_corner, laser, meter, storage) look stock/AI - not used. Tech/Maint still need own photos.
