# Team page and responsive layout verification

Repository: LashikaKapoor28/CodeUnityWebsite.
Branch base: 7b4ee4de558bd2b1a75c699058021991bf3308ce, the original-design checklist update merged through PR #18.

## Team and About

- Team is a standalone page linked from the primary navigation, footer and About mission section. About retains the mission, impact figures, contacts, contact form and FAQs.
- Ten unique team cards cover Founders, Technology, Outreach and Social Media. Kabir Tiwari and Daze Zhang are both CTOs. Alfonso appears once, in Social Media.
- Nissi Sanju and Lashika Kapoor use the two photographs supplied by the user. WebP copies preserve the supplied compositions; CSS displays them as circular portraits. The other eight people use a neutral grey person silhouette, as requested.
- No portraits are fabricated, and no additional surname or location is inferred for Alfonso.
- The old About `#team` bookmark redirects to Team. The legacy Contact page still redirects to About `#contact`.
- Browser checks confirm the Team active-navigation state, About-to-Team link, mobile menu, Escape close, desktop-resize close and FAQ open/close behavior. Existing contact and application destinations are preserved.

## Responsive layout

- Playwright checked Home, Programs, Projects, Sponsors, Events, Testimonials, About, Team and Contact at 375, 768, 1360, 1440, 1920 and 2560px: 54 route/viewport combinations, with no horizontal overflow, broken image sources or JavaScript page errors.
- Desktop brand, navigation and application actions do not overlap at 1360px or wider. Below that width the existing mobile navigation presentation is used.
- Measured homepage content width is 1200px at 1440px, 1680px at 1920px and 1760px at 2560px. Root text is 16px through normal laptop sizes, 18px at 1920px and 20px at 2560px. Narrow reading sections retain a 48rem cap.
- Team cards use one column at 375px, two at 768px and three at 1440px and above. Cards, portraits and page images grow with the wider layouts.
- Visual review covered both supplied portraits, the grey placeholders, Social Media grouping, a phone Team viewport and the homepage at 2560px.

## Original design and checks

- Font families, font weights, original palette, gradients, borders, corner styles and shadows are preserved. Changes to shared and page-local CSS adjust dimensions and responsive behavior.
- Existing program content, projects, testimonial quotes, photos, logos, sponsorship announcement and deployment configuration are preserved.
- JavaScript syntax checks and `git diff --check` pass.
- Desktop and mobile Lighthouse audits of Team each report 100 for Accessibility, Best Practices and SEO. Both also flag the existing footer social-link abbreviations for a visible-label/accessibility-name mismatch; that inherited footer markup is outside this change. These audits do not include performance scoring.
