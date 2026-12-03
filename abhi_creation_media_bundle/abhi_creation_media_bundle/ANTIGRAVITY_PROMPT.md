# Antigravity Build Prompt — Abhi Creation Fiber Work Website

Act as a senior product designer, UX writer, SEO specialist, and senior Next.js engineer. Build a complete, polished, production-ready business website for **Abhi Creation Fiber Work**. Do not just create a mockup or a static screenshot. Implement the actual working website in the current project.

## 1. Business context and correct terminology

The business creates and installs decorative architectural work for banquet halls and marriage halls. The supplied demonstrations show grand facade/elevation work, domes or chhatris, arches, pillars/columns, decorative jali-style details, ornamental relief panels, entrance gateways, and carved decorative elements.

Use this public-facing service description:

**Architectural Fiber & Decorative Works for Banquet Halls and Marriage Halls**

Useful SEO/service phrases: Architectural Fiber Work, Decorative Fiber Work, FRP Decorative Work, Banquet Hall Elevation, Marriage Hall Decoration, Decorative Domes, Arches, Pillars, Jali Panels, Entrance Gateways, Ornamental Wall Panels, and Custom Architectural Décor.

Important material accuracy: the owner calls this “Fiber Work”, so use Fiber Work in the brand and primary copy. FRP means fibre-reinforced plastic; GRC/GFRC means glass-fibre-reinforced concrete. They are different material systems, even though they can be used for similar architectural forms. Do not claim that every supplied project is GRC/GFRC or FRP unless the owner confirms the exact material for that project. Prefer “Fiber & Decorative Architectural Work” as the broad description, and make the material wording editable in one central business config.

The business advertises work **all over India**. Phrase it as “Serving projects across India” or “All-India enquiries welcome”. Do not invent project counts, years of experience, awards, client names, testimonials, certifications, or completed-project locations.

## 2. Brand and business details — use exactly

- Brand name: **Abhi Creation Fiber Work**
- Person to feature: **Abhimanyu Chaurasiya** (keep this name easy to edit in one config file if the owner wants a spelling change)
- Contact phone: **+91 91231 35505**
- `tel:` link: `tel:+919123135505`
- WhatsApp link: `https://wa.me/919123135505`
- Facebook: `https://www.facebook.com/abhimanyu.chaurasiya.79369`
- Instagram: `https://www.instagram.com/abhimanyu72105/`
- Location reference: Sheikhpura, Bihar, India
- Service area: All over India
- Main customer types: banquet hall owners, marriage/wedding hall owners, venue developers, contractors, architects, and people planning a new or renovated function venue.

Do not invent an email address, street address, Google Maps pin, GST number, or office timings. If contact details are missing, show phone, WhatsApp, Facebook, Instagram, and “Sheikhpura, Bihar | Work across India”.

## 3. Core design direction

Create a premium, elegant architectural-studio look. The site must feel trustworthy, spacious, craftsmanship-focused, and suitable for high-budget banquet/marriage hall projects. Use the uploaded real project photos as the visual foundation.

### Palette

Use a refined Indian architectural palette:
- Warm ivory / marble white as the light-mode base.
- Sandstone / muted terracotta as the secondary surface.
- Antique gold / champagne gold as a restrained accent, inspired by the ornate work in the photos.
- Deep charcoal / espresso for typography and dark-mode surfaces.
- A muted olive or deep emerald may be used sparingly for small accent details, never as the dominant colour.

Avoid neon colours, overly bright gradients, generic SaaS blue-purple gradients, excessive gold effects, and too many competing colours. Gold should be subtle and luxurious, not shiny or gaudy.

### Typography

- Use **Playfair Display** or **Cormorant Garamond** for large editorial headings.
- Use **Manrope** or **Inter** for body copy, buttons, navigation, and forms.
- Headings should be elegant and confident; body text should be clean and readable.
- Use a clear type scale: large hero heading, medium section headings, readable 16–18px body text on desktop, and comfortable mobile line-height.
- Do not use too many font weights or all-caps paragraphs.

### Layout and visual treatment

- Maximum content width around 1200–1320px, centered.
- Generous vertical spacing and clean alignment.
- Use strong architectural imagery, tasteful borders, subtle shadows, rounded corners only where suitable, and delicate decorative line motifs inspired by arches or carved patterns.
- Avoid overusing cards. Mix full-width photo sections, asymmetric editorial layouts, grids, and split sections.
- Use subtle entrance animations and hover transitions; respect `prefers-reduced-motion`.
- The page must look excellent at 360px mobile width, tablet, laptop, and large desktop widths.

## 4. Theme behavior — mandatory

- Default theme must be **System**. Read the device/browser preference automatically on first visit.
- Provide a visible theme control with **System / Light / Dark** options.
- Use `next-themes` or an equivalent robust implementation with no flash of the wrong theme during hydration.
- Respect system preference until the visitor manually chooses Light or Dark.
- Persist a manual preference so it remains selected on later visits.
- Light theme: warm ivory backgrounds, charcoal text, sandstone surfaces, subtle antique-gold details.
- Dark theme: deep charcoal/espresso backgrounds, warm off-white text, muted gold accents, and properly contrasted cards and form fields.
- Check every section, dropdown, modal, gallery lightbox, and mobile menu in both themes. No invisible text, low-contrast buttons, or hard-coded light-only backgrounds.

## 5. Language behavior — mandatory

- Default language must be **English**.
- Add a clear language toggle: **EN | Hinglish**.
- Hinglish must be written in Roman script, not Devanagari Hindi.
- All important interface text and page content must actually switch: navigation, hero, service descriptions, project captions, form labels, validation messages, FAQ, buttons, footer, and metadata where practical.
- Do not use an automatic browser translation widget. Maintain a clean translation dictionary/content object in the code.
- Remember the chosen language between visits, but start in English for a first-time visitor.

## 6. Required technology and implementation standards

Use:
- Next.js App Router (current stable version already compatible with the project).
- TypeScript.
- Tailwind CSS.
- `next-themes` for system/light/dark behaviour.
- `lucide-react` for consistent icons.
- Framer Motion or Motion for small, tasteful interactions only.
- `next/image` for responsive image optimization.

Implementation rules:
- First inspect the existing repository. Preserve useful existing setup and do not overwrite unrelated files.
- If this is an empty project, initialize a clean Next.js App Router + TypeScript + Tailwind application.
- Use reusable components and clean separation of content/data from UI.
- Put business details, navigation items, service entries, gallery items, videos, social URLs, and translations in a central editable data/config file.
- Use semantic HTML, accessible controls, keyboard navigation, visible focus states, and correct alt text.
- Avoid unnecessary dependencies and avoid a large UI component library unless already installed.
- Do not add a backend or database just for the contact form. The lead form should open WhatsApp with a pre-filled message.
- Do not use fake loading states, dead buttons, placeholder links, or buttons with no action.
- Run lint/type checks and a production build, fix all errors, and report the commands/results at completion.

## 7. Media files — use the supplied assets

The supplied media bundle is structured under `public/assets/`. Use these real files; do not replace them with random stock photos or AI-generated buildings/people.

### Images

- `/assets/images/venue-entrance-portrait.webp` — close view of the main arched entry.
- `/assets/images/venue-facade-wide-01.webp`
- `/assets/images/venue-facade-wide-02.webp`
- `/assets/images/venue-facade-wide-03.webp`
- `/assets/images/venue-facade-wide-04.webp` — wide exterior facade views.
- `/assets/images/venue-gateway-wide.webp` — entrance/gateway and domed chhatris.
- `/assets/images/venue-night-view.webp` — night view of the venue/campus.
- `/assets/images/golden-ornate-facade.webp` — ornate golden facade example.
- `/assets/images/ornamental-fiber-panel-closeup.webp` — close-up of carved decorative panel.
- `/assets/images/fiber-carving-workshop.webp` — artisan/workshop demonstration.
- `/assets/images/team-photo-grey-suit.webp` — event photo containing two men. The younger man in the light-grey suit is on the **right side**. Feature him in the About/Team section. Crop carefully with CSS or a non-destructive focal position if needed; do not stretch, alter, regenerate, or misidentify faces. Do not label the older man as the business owner. If a tight crop harms the photo, use the full original photo and a neutral “Meet the Team” caption.

### Videos

- `/assets/videos/work-demo-01-portrait.mp4`
- `/assets/videos/work-demo-02-portrait.mp4`
- `/assets/videos/work-demo-03-landscape.mp4`
- `/assets/videos/work-demo-04-landscape.mp4`

Build a polished video showcase using all four supplied video files. Use native video controls, poster images from the supplied gallery, `preload="metadata"`, and responsive aspect ratios. Do not autoplay sound. On mobile, videos should remain easy to play and not overflow their cards.

If the bundle has not been copied into the project yet, do not reference broken paths. Tell the user to place the extracted `public/assets` folder in the Next.js project, then use the filenames above.

## 8. Site structure — create a complete single-page marketing website

Build the homepage as a polished long-form landing page with anchored navigation. Add separate project/service detail pages only if they add real value; the complete homepage is the priority.

### A. Top announcement strip

A slim elegant strip with a short message such as:
“Architectural Fiber & Decorative Work | Projects Across India”
Include a small “Call for Enquiry” link using the phone number. Make the strip responsive and unobtrusive.

### B. Header / navigation

- A text-based brand lockup: **ABHI CREATION** with smaller **FIBER WORK** below it.
- Optional simple monogram “AC” inside a thin architectural arch outline. Do not create a complicated logo that distracts from the work.
- Desktop navigation: Home, About, Services, Projects, Videos, Contact.
- Language toggle EN | Hinglish.
- Theme menu System / Light / Dark.
- A standout but tasteful “Get a Quote” CTA.
- Mobile menu with accessible open/close button, focus handling, and close-on-navigation.
- Header may become sticky after scrolling, but should not cover anchor section headings.

### C. Hero section

Use a strong, real wide facade image as the hero visual. Prefer `/assets/images/venue-facade-wide-01.webp` or the best-fitting supplied wide facade photo. Avoid using the unrelated night photo as the main hero.

Hero copy direction:
- Eyebrow: “ARCHITECTURAL FIBER & DECORATIVE WORK”
- Headline: “Make Every Entrance Unforgettable.”
- Supporting copy: “Custom decorative architectural work for banquet halls and marriage halls — from grand entrances and domes to pillars, panels, and detailed finishing.”
- Primary CTA: “Get a Project Quote” → scroll to contact form.
- Secondary CTA: “Explore Our Work” → scroll to gallery.
- Small service-area line: “Based in Sheikhpura, Bihar · Serving projects across India”.

The hero must immediately communicate what the business does. On desktop, use a considered two-column or overlapping image/text composition. On mobile, place the headline and CTAs first, then a beautiful image. Ensure text remains readable on top of photos; use an overlay only when needed.

### D. Credibility / service highlights strip

Show 3–4 short proof points without invented numbers:
- Custom Decorative Designs
- Banquet & Marriage Hall Work
- Fabrication & Installation Enquiries
- Projects Across India

Do not add fake statistics such as “500+ projects”, “15 years”, or “100% satisfaction”.

### E. About / Meet the Person section

- Use `/assets/images/team-photo-grey-suit.webp`.
- Focus visual attention on the younger man in the light-grey suit on the right side of the photo.
- Heading: “Craftsmanship Behind Every Detail”.
- Introduce **Abhimanyu Chaurasiya** as the person associated with Abhi Creation Fiber Work, using careful factual wording. Keep the name editable from config.
- Explain that the business focuses on decorative architectural fiber work for banquet and marriage hall projects, with attention to design detail, finish, and site requirements.
- Do not invent a personal biography, qualification, years of experience, awards, or company history.
- Provide a “Discuss Your Project” WhatsApp CTA.

### F. Services section

Create elegant service entries with simple line icons and photos where relevant. Include only services that match the supplied work and business positioning:
1. Decorative Fiber / FRP Architectural Work.
2. Banquet Hall & Marriage Hall Elevation.
3. Decorative Domes and Chhatris.
4. Arches, Entrance Portals, and Gateways.
5. Decorative Pillars, Columns, and Capitals.
6. Jali-Style Panels and Decorative Screens.
7. Ornamental Relief Panels and Carved Details.
8. Custom Decorative Elements and Finishing.

For each entry, write concise benefit-led copy. Make it clear that designs, material, dimensions, finish, fabrication, and installation scope are finalized according to the actual project. Do not promise structural engineering or civil construction services unless confirmed.

### G. Portfolio / work samples gallery — very important

This section should be one of the strongest parts of the site. Use every supplied project image in a well-composed responsive gallery.

- Add category filters such as All, Hall Facades, Entrances & Gateways, Domes & Details, Ornamental Panels, and Workshop.
- Use descriptive captions grounded in what is visible. Examples: “Decorative hall facade”, “Arched entrance detail”, “Domed pavilion elements”, “Ornamental carved panel”, “Decorative gateway”, “Workshop craftsmanship”.
- Do not invent client names, project names, cities, dates, or project specifications.
- Clicking an image opens an accessible lightbox with previous/next controls, close button, image caption, ESC support, and keyboard navigation.
- Use `next/image`, lazy loading below the fold, and appropriate image sizes.
- Make the gallery visually rich without making all images tiny. Consider a masonry/editorial grid with varied but intentional image ratios.

### H. Video demonstrations

Heading: “See the Work in Action” or “Work & Site Demonstrations”.
- Display all four MP4s using a clean responsive grid.
- Use suitable supplied still images as video posters.
- Give each clip a neutral caption like “Work Demonstration 01” rather than inventing what's shown in the video.
- Native controls must work. Do not autoplay with sound. Ensure videos load only when needed.

### I. How the project works / process

Show a simple, visually clear 4- or 5-step process:
1. Share your hall/project details.
2. Discuss design preferences and reference images.
3. Confirm measurements, material, finish, and scope.
4. Fabrication and finishing as agreed.
5. Delivery / installation coordination and handover as agreed.

Use wording like “project steps are confirmed during enquiry” so the website does not promise services that have not been verified.

### J. Why choose Abhi Creation

Use factual, non-exaggerated points:
- Focus on decorative architectural detailing.
- Work examples for banquet and marriage hall spaces.
- Custom design discussion based on venue requirements.
- Direct phone and WhatsApp communication.
- Enquiries accepted from across India.

Do not invent guarantees, warranty terms, certifications, or a large workforce.

### K. FAQ section

Add accessible accordion FAQs. Suggested questions:
- What type of fiber and decorative work do you do?
- Do you work on banquet halls and marriage halls?
- Can I share a reference design or photo?
- Do you take projects outside Bihar?
- How can I get an estimate?
- What information should I share before requesting a quote?

Answers must be honest: ask the visitor to share location, approximate dimensions, reference photos/design, desired finish, and project timeline on WhatsApp. Avoid quoting prices or guaranteed completion timelines on the website.

### L. Contact / enquiry section — conversion priority

Create a high-visibility contact section with a warm, inviting layout.

Show:
- Phone: +91 91231 35505 (click-to-call)
- WhatsApp: same number (click-to-chat)
- Location: Sheikhpura, Bihar, India
- Service area: All over India
- Facebook and Instagram profile links.

Build a working enquiry form with:
- Name (required)
- Phone number (required, validate India-friendly 10-digit/mobile input; don't silently reject valid country-code formats)
- Project type (Banquet Hall, Marriage Hall, Other)
- City / State
- Short project details (required)
- Optional preferred contact method

On submit:
- Validate fields accessibly.
- Build a clean, readable pre-filled WhatsApp message containing the entered information.
- Open `https://wa.me/919123135505?text=...` in a new tab/window from the user click.
- Show a helpful fallback if WhatsApp cannot open: display the phone number and a “Copy Enquiry” button.
- Do not send form data to any server or store it in a database.

Also add prominent click-to-call and WhatsApp buttons. Make sure the floating mobile CTA does not cover form fields or important content.

### M. Footer

Include brand name, concise description, anchor links, phone, social links, location/service area, and copyright year generated dynamically. Keep it elegant and compact.

## 9. Interaction and conversion requirements

- Every CTA must work: anchor scrolling, click-to-call, WhatsApp click-to-chat, social links, gallery filters, gallery lightbox, mobile nav, FAQ accordion, theme control, language toggle, and enquiry form.
- Add a subtle floating WhatsApp action on desktop and a compact sticky Call / WhatsApp bar on mobile if it does not obstruct the page.
- Use a clear success/fallback state after enquiry form submission; remember this only opens WhatsApp and does not mean the message was sent.
- Keep animations subtle and fast; no distracting parallax or scroll hijacking.
- Provide useful hover, active, disabled, validation, and focus states.

## 10. SEO, sharing, and local discovery

- Page title: “Abhi Creation Fiber Work | Architectural Fiber Work for Banquet & Marriage Halls”.
- Write a natural meta description mentioning decorative architectural fiber work, banquet halls, marriage halls, Sheikhpura, Bihar, and projects across India.
- Add Open Graph and Twitter metadata with a supplied facade photo.
- Add canonical URL only if a real domain is later configured; do not invent one.
- Add `robots.txt` and `sitemap.xml` with the real site URL left configurable.
- Add JSON-LD `LocalBusiness` or `ProfessionalService` schema with only known details: business name, phone, location at city/state/country level, social links, and service area. Do not fabricate postal address, ratings, review count, price range, opening hours, or coordinates.
- Use descriptive image alt text and proper heading order.
- Keep content natural; avoid keyword stuffing.

## 11. Performance, accessibility, and quality checks

- Optimize images and avoid loading every large image immediately.
- Use `sizes`, responsive images, lazy loading, and only preload the actual hero image.
- Use video `preload="metadata"` and do not fetch all video data on first page load.
- Ensure high colour contrast in both themes.
- Keyboard-test the mobile menu, theme menu, language switch, gallery lightbox, FAQ, and enquiry form.
- Add labels and error descriptions to fields; do not rely on placeholder-only labels.
- Ensure reduced-motion preferences are respected.
- Check no horizontal overflow at 360px, 390px, tablet, and desktop sizes.
- Use proper loading, empty, and error states where needed.
- No console errors, broken asset paths, missing React keys, hydration warnings, or TypeScript errors.

## 12. Suggested component and file organization

Keep the code modular. Example structure (adapt to existing repo):

- `app/layout.tsx`
- `app/page.tsx`
- `app/globals.css`
- `components/site-header.tsx`
- `components/site-footer.tsx`
- `components/theme-control.tsx`
- `components/language-toggle.tsx`
- `components/hero-section.tsx`
- `components/about-section.tsx`
- `components/services-section.tsx`
- `components/project-gallery.tsx`
- `components/gallery-lightbox.tsx`
- `components/video-showcase.tsx`
- `components/process-section.tsx`
- `components/faq-section.tsx`
- `components/contact-section.tsx`
- `components/mobile-contact-bar.tsx`
- `lib/business-config.ts`
- `lib/site-content.ts`
- `lib/translations.ts`
- `lib/whatsapp.ts`

Use sensible component boundaries, not one enormous page component.

## 13. Final implementation checklist

Before declaring the task complete:
1. Confirm every supplied image appears in the project gallery or a relevant section.
2. Confirm all four MP4 videos are included and playable.
3. Confirm the young man in the light-grey suit on the right side of the supplied team photo is the person featured in the About/Team area; do not misidentify the other person.
4. Confirm English is the first-visit default and Hinglish toggle really switches content.
5. Confirm System is the first-visit theme default and Light/Dark overrides persist.
6. Test `tel:+919123135505`, WhatsApp, Facebook, and Instagram links.
7. Submit the enquiry form and verify that it builds the correct pre-filled WhatsApp message.
8. Test gallery filters and lightbox with keyboard and touch.
9. Test responsive design and both themes.
10. Run lint, TypeScript checks, and `next build`; fix all errors.
11. Give a concise summary of what was implemented, list any missing owner information that still needs confirmation, and provide the exact local run command.

**Build the complete website now. Do not stop after planning, do not ask unnecessary questions, and do not leave core sections as placeholders. Make good design decisions where details are unspecified, while keeping all business claims factual and editable.**
