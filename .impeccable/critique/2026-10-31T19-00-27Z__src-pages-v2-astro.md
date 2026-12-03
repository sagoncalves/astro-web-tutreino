---
target: /v2 Disco review copy, visual critique
total_score: 28
p0_count: 0
p1_count: 2
timestamp: 2026-10-31T19-00-27Z
slug: src-pages-v2-astro
---
# Critique: Tutreino homepage (/) and /v2 (Disco review copy)

Artifact with annotated screenshots and drawn suggestions: https://claude.ai/artifact/C7dbsnn3LhqpM5phkYvrGc
Viewports: 1440x900 and 390x844, local dev server. Contrast from CSS tokens (WCAG 2).

## Design health score

| # | Heuristic | / | /v2 | Key issue |
|---|-----------|---|-----|-----------|
| 1 | Visibility of system status | 2 | 2 | No active nav state; phone testimonial carousel shows no position; fake typing indicator and unread badge |
| 2 | Match system / real world | 3 | 3 | Voseo, UYU, real towns; "white label", "periodización", "setup", "SaaS" leak through |
| 3 | User control and freedom | 3 | 3 | Pop-up closes; phone carousel cannot be paused |
| 4 | Consistency and standards | 2 | 2 | 7 CTA labels, 1 destination (all wa.me); 3 blues on /; /v2 nav plate mark vs dumbbell favicon |
| 5 | Error prevention | 3 | 3 | "Probar 30 días gratis" promises sign-up, opens a WhatsApp chat |
| 6 | Recognition rather than recall | 3 | 3 | What Tutreino is only stated in FAQ answer 1 |
| 7 | Flexibility and efficiency | 3 | 3 | Phone first screen has no CTA (nav CTA hidden <=760px) |
| 8 | Aesthetic and minimalist design | 2 | 3 | /: gradient, glows, grid, mono, VS column; both: payments twice, pop-up over content |
| 9 | Error recovery | 3 | 3 | Good 404 |
| 10 | Help and documentation | 3 | 3 | FAQ x8, soporte, WhatsApp |
| **Total** | | **27** | **28** | / Acceptable, /v2 Good |

## Anti-patterns verdict
LLM: / reads as template SaaS: animated gradient text on all 10 display headings plus the Pro price (.h-grad), Tailwind default blues (#1d4ed8/#3b82f6/#dbeafe) instead of logo #007aff, 64px grid backdrop + blurred glows, Space Mono labels, identical icon-card grids (3/4/6). /v2 removes the surface tells (solid logo blue, League Spartan + Atkinson Hyperlegible Next, flat chalk bands, plate colors for status only, AA contrast) but keeps the same structure and two-line headline formula.
Detector (CLI): 3 findings, all SiteLayout.astro: overused-font Geist :144; bounce-easing :404, :421 (WhatsApp badge/bubble).
Detector (in page): / 67 findings on 48 elements (about 22 real); /v2 38 on 26 (about 5 real). Real on /: low-contrast x13 (.h-test-role, .h-int-desc, footer h4), gradient-text, line-length (~136ch in #flujo cards), tiny-text .h-vprice-anual 11.5px, skipped-heading (h2 -> footer h4), bounce-easing, Geist. Real on /v2: line-length, skipped-heading, bounce-easing.
False positives: hero contrast (transparent gradient stop read as black), nesting/tiny text in phone and dashboard mockups, dormant widgets, decorative glow children, dark-glow, dashed .h-jline connector, gradient CSS overridden on /v2, tight-leading 1.2999 rounding on /v2 FAQ.

## Overall impression
The product mockups (cobros panel, churn alert, three-gym phone fan) are specific and outcome-led; the page around them is generic. /v2 is the better base. Biggest opportunity: make the first screen ask for the trial and stop covering content with the WhatsApp pop-up.

## What's working
- Mockups sell outcomes with local specifics (UYU 684.500, 94% cobrado solo, 312 de 332, named at-risk members).
- The phone fan explains white label without words.
- Local voice: voseo, UYU, Mercedes/Fray Bentos/Melo/La Paloma, WhatsApp-first.
- /v2 ties color and type to the logo; muted text 5.3:1.

## Priority issues
- [P1] No call to action in the first screen (both). Nav CTA hidden below 761px; first body CTA in pricing (~6,800px). Fix: primary "Probar 30 días gratis" (WhatsApp glyph) + "Ver cómo funciona" link + "Se abre WhatsApp · Sin tarjeta · Cancelás cuando quieras"; compact nav CTA on phones. /impeccable layout
- [P1] WhatsApp pop-up auto-opens after 40% of a screen and stays over content; fake red "1"; 24px close; covers Pro price on phones (both). Fix: keep the FAB, drop auto-open + badge, sticky bar on phones, WhatsApp designed into hero and closing. /impeccable quieter
- [P1] Template surface on / only: gradient formula x10, grid + glows, Space Mono, Tailwind blues vs logo blue. Fix: adopt /v2 surface; two-tone only for hero and closing. /impeccable quieter, /impeccable typeset
- [P1] Contrast on / only: --mute #8494ae on #f8f9fb 2.9:1 (hero first line, "Antes" list, roles, "/ mes"); #3b82f6 11px labels 3.5:1. Fix: /v2 values #5d6c84 (5.3:1), #0062d6 (5.7:1). /impeccable audit
- [P2] Every section has the same shape; identical card grids; member section shows icons not the app; payments pitched twice. /impeccable layout, /impeccable distill
- [P2] Forced <br> orphans: "un día", "veces.", "celular.", "mañana."; /v2 subhead "panel.". /impeccable typeset
- [P2] Testimonials anonymous: initials in 6 unrelated colors, no photos/logos/numbers, phone carousel autoplays every 4s without controls (WCAG 2.2.2). /impeccable layout
- [P2] 7 CTA labels, one WhatsApp destination; footer "Agendá una demo" scrolls to pricing. /impeccable clarify

## Persona red flags
- First-timer: cannot tell it is gym management in 5s; no button; English "white label".
- Phone, one hand: no first-screen CTA; pop-up covers ~1/5 of screen and the Pro price; carousel moves mid-read; 24px close target.
- Checks details: hero promise "Tu marca" is Pro-only; "Probar 30 días gratis" opens a demo chat; footer demo link jumps to pricing; static cards lift on hover.
- Gym owner outside Montevideo (PRODUCT.md): WhatsApp path fits; hero sells branding before dues and churn; mono and "IA" badges read as tech product.

## Minor observations
Hover lift on non-link cards; 56px VS column; FAQ P.01 numbering; pulsing dot in CTA; straight quotes; generic footer tagline; empty lower half of hero phone screens; / hero band clipped at 1280px; ~136ch setup-step lines; footer h2 -> h4; pop-up above open phone menu; /v2 white on #007aff 4.0:1 for 17px button text; 11.5px billing note; /v2 nav plate mark vs dumbbell favicon/app icon/OG image; local dev logo 500 (Astro MissingSharp), production fine.

## Questions to consider
- What if the hero led with the outcome (dues collected without chasing) and used the phones as proof of "tu marca"? White label is Pro-only.
- If WhatsApp is how people start, why is it a pop-up and not the hero button?
- Does every section need a 72-88px headline?
- What could the page borrow from the gym: class board, plate colors, check-in screen?
- What has to be true for /v2 to replace /?
