# CodeUnity Design System

## 1. Direction

White, minimal editorial design informed by https://www.tryclean.ai/ as requested. Use the actual reference fonts: Libertinus Serif for headings and Geist for body/interface text. Preserve CodeUnity's original photographs, student stories, curriculum, forms, sponsor logo, routes and plain HTML/CSS/JS architecture. Do not import the unrelated CodeUnityApplication/Astro redesign. No decorative status symbols, numbered icon badges, floating metric cards, fake code windows, generic illustrations, novelty characters, or gradient text.

## 2. Color and surface

White canvas #ffffff; ink #242823; muted #62665f; border #e3e6df; subtle surface #f7f8f5; primary action #242823 with white text; hover #3e493d; focus #3e493d. All page backgrounds stay white; subtle surfaces group real content. Hairline borders, no card shadows. Navigation may have a faint 0 4px 24px rgba(36,40,35,.04) shadow. Existing accent-token names remain aliases for compatibility, with neutral values in the new theme.

## 3. Typography

Self-hosted WOFF2: Libertinus Serif regular 400; Geist variable 100–900, body 400, labels/actions 500. Heading tracking -.032em and line-height 1.1. Hero clamp(44px,5.2vw,64px), page clamp(40px,4.5vw,60px), section clamp(32px,3.4vw,44px), card clamp(24px,2.2vw,30px). Lead 17px/1.6, body 16px/1.65, metadata 13–14px, label 11px with .06em spacing. Never use 800/900-weight display type or gradients.

## 4. Spacing and geometry

1200px outer content cap including 24px gutters; mobile gutters 16px. Section rhythm 96px desktop /64px mobile; compact sections 48–64px. Space scale 4,8,12,16,24,32,48,64,96px. Navigation 12px radius and 64px height; media and cards 12–16px; buttons pill radius, 44px minimum height. Preserve photo aspect ratios and people in frame. Project, program, event, sponsor and testimonial photos remain the actual existing assets.

## 5. Shared components

Navigation: Home, Programs, Projects, Sponsors, Events, Testimonials, About Us. Enroll Now and Join Now side by side, including inside mobile menu. Sticky rounded rectangular white shell. Native navigation landmark, aria-current, visible focus, mobile disclosure with Escape and focus return/trap.
Sponsor banner: generated physical fabric image at very top of Home, with live accessible text stating “We are pleased to announce MIT Beaver Works as our official sponsor” linked to Sponsors. No status badge or decorative icon.
Buttons: ink/white primary, thin-border white secondary. Hover darkens / moves up 1px; active resets; visible 3px focus outline; reduced-motion support.
Cards/media: 1px border, 12–16px corners, no gradients or stacked decorative frames. Static cards do not animate. Photos use meaningful alt text, dimensions, and intentional crops.
Team directory: approved roster, Kabir Tiwari and Daze Zhang both Chief Technology Officer (CTO); Aashritha Katuri and Katherine Nienstedt in Outreach and Social Media; Anvi Jain and Nissi Sanju in Outreach; founders retain existing titles; Alfonso listed as a team member until a role is provided. Use only approved profile photos. No invented portraits or initials posing as photos. Missing images are omitted cleanly.
About: mission, 100+ students, seven states, four course slots, three countries; team, existing personal emails, codeunity.contact@gmail.com, contact form, and original FAQs. Legacy Team/Contact redirect to About anchors.
Testimonials: preserve all existing quotes and actual student photos, with restrained white framed presentation and accessible full-image lightbox. No decorative code/quote tiles or colored sticky-note designs.
Footer: white with top border, original brand, useful route links, verified Instagram link, real contacts and current geographic reach. No placeholder social or legal links.

## 6. Interactions

Preserve image rotation, enrollment/staff/contact forms, event disclosure, FAQ controls, real student testimonials and photo lightbox. Reveal classes remain readable without animation. Functional UI icons are allowed; decorative status symbols are not. Focus rings, minimum 44px hit areas, keyboard menus/lightbox and reduced motion are required.

## 7. Verification and content limitations

Verify original GitHub repository files at 375/768/1280px and wider: navigation order, original photos and quotes, CTA destinations, redirects, no horizontal overflow, no broken assets, menu/FAQ/events/lightbox behavior. Source remains static and deploys through the existing GitHub Pages setup. New team portraits and Alfonso's specific role require approved source material. Do not fabricate either.
