# ARKON — Brand Brief & Identity Guidelines

**Version:** 0.1 · Foundation / working standard  
**Date:** 2027-01-01  
**Scope:** Arkon / Arkonmade, the product design and software development studio in Musanze, Rwanda.  
**Purpose:** A single reference for brand strategy, visual identity, communications and digital implementation.

> The future is crafted.

## 00 — Status and decisions

| Item | Status |
|---|---|
| Signature color: #E84B32 | Locked in discussion |
| Neue Montreal + Geist Sans | Locked in discussion |
| Geist Mono for technical detail | Proposed supporting role |
| Carbon, Parchment, Stone | User-supplied supporting palette; recommended for adoption |
| Philosophy, positioning and messaging | Proposed strategic direction |
| Logo, signature graphic device, layout and motion | Proposed design direction; prototype before approval |
| Architecture and digital standards | Proposed operating guidelines; validate internally |

This is a foundation, not a claim that every rule has already been approved by Arkon. The studio's public positioning informed the strategy; internal ownership, product roadmaps, legal clearance and existing assets have not been independently verified.

## 01 — Brand philosophy and positioning

### Core idea

**The future is crafted.** Arkon treats the future as something people deliberately make, rather than something they merely predict. Craftsmanship is the method, the future is the direction, and making things happen is the attitude.

### Purpose, mission and ambition

- **Purpose:** Reduce the distance between meaningful ideas and useful, working products.
- **Mission:** Combine product thinking, design and engineering to create thoughtful digital products that can be tested, used and improved.
- **Ambition:** Become a trusted product-building institution with a recognizable culture of craft, capable of serving founders and developing its own products from Rwanda for wider markets.

### Positioning statement

For early-stage founders and teams building digital products, Arkon is an independent product design and software development studio that brings strategy, design and engineering together to turn ambitious ideas into working systems. Unlike a purely visual agency or an execution-only development vendor, Arkon aims to take responsibility for the quality of the product as a whole.

This is a positioning hypothesis, not a verified claim of competitive superiority.

### Audience and value

Primary: founders validating ideas, building MVPs or developing SaaS products. Secondary: organizations developing or improving digital products; collaborators and prospective team members. Owned products may have separate audiences.

The desired response is **confidence in Arkon's ability to make something worthwhile, with care and intent**. Recognition is the consequence of consistent delivery, not a property of a color alone.

### Personality and principles

| Principle | Behavior |
|---|---|
| Craftsmanship | Care about the details that affect usefulness, reliability and experience. |
| Forward thinking | Explore possibilities without mistaking novelty for progress. |
| Conviction | Make decisions, build, test and learn. |
| Clarity | Make complex ideas understandable and avoid unnecessary complexity. |
| Quiet confidence | Show evidence of capability rather than exaggerating it. |

Avoid looking like a generic tech startup, a decorative creative agency or a luxury lifestyle brand. Rwanda is part of the studio's real context, not a visual stereotype or a limitation on its ambition.

## 02 — Color system

| Token | Working name | HEX | RGB | Role |
|---|---|---|---|---|
| `brand` | Arkon Vermilion | `#E84B32` | 232, 75, 50 | Signature expression, emphasis, campaigns |
| `carbon` | Carbon | `#1C1C1E` | 28, 28, 30 | Text, dark surfaces, structure |
| `paper` | Parchment | `#F4ECDF` | 244, 236, 223 | Primary light surface, editorial warmth |
| `stone` | Stone | `#C4B8A8` | 196, 184, 168 | Secondary surfaces and material accents |

### Rationale and critique

Vermilion is an expressive bridge between making, material transformation and forward motion. Its historical associations with pigments and craft provide a conceptual foundation, not proof that audiences will perceive it that way. It is not unique in technology branding; ownership must be earned through consistent use. The exact shade has not been cleared for trademark or competitor conflicts.

Carbon anchors the warm palette and gives it technical authority. Parchment introduces a tactile quality without relying on stark white. Stone adds depth but is close enough to Parchment that the two can become muddy or indistinguishable. Too much beige risks positioning Arkon as a lifestyle or architecture studio. Keep Carbon prominent and Stone restrained. Avoid making every screen orange or every background beige.

Starting composition for a typical editorial page: approximately 55% Parchment, 30% Carbon, 10% Vermilion and 5% Stone by visible area. This is a flexible art-direction heuristic, not a mandatory ratio. Dark and campaign compositions may reverse the balance.

### Accessibility and contrast

Calculated WCAG relative-luminance contrast ratios (rounded):

| Pair | Ratio | Normal text AA (4.5:1) |
|---|---:|---|
| Carbon / Parchment | 14.51:1 | Pass |
| Carbon / Stone | 8.73:1 | Pass |
| Carbon / Vermilion | 4.44:1 | Fail, narrowly |
| Parchment / Vermilion | 3.27:1 | Fail |
| White / Vermilion | 3.83:1 | Fail |
| Stone / Vermilion | 1.96:1 | Fail |
| Parchment / Stone | 1.66:1 | Fail |

Use Carbon text on Parchment or Stone for normal copy. Use Parchment on Carbon for dark mode. Do not round 4.44 up to a pass. For normal-sized labels on the signature Vermilion, use a functional near-black such as `#101010` (approximately 4.93:1); alternatively use Carbon buttons with Parchment text and a Vermilion accent. Large text may use pairs meeting 3:1, subject to actual size/weight. Essential component boundaries and icons generally need 3:1 against adjacent colors. Do not use Stone alone as an essential border on Parchment. Never communicate status by color alone.

Functional colors (error, warning, success, information) are separate from the identity and must be tested in both themes. Do not use the signature color as the sole error indicator. Use sRGB for digital assets; establish CMYK/spot values through physical proofs with the printer, not automatic conversion alone.

## 03 — Typography

| Family | Role | Typical usage |
|---|---|---|
| Neue Montreal | Signature / expression | Wordmark exploration, display, headings, navigation, buttons, standalone links, campaigns |
| Geist Sans | Communication | Body, descriptions, forms, documentation, dense UI, inline links |
| Geist Mono | Technical detail | Project IDs, indices, timestamps, specifications, captions where meaningful |
| Geist Pixel | Technical info | Project IDs, indices, timestamps |

Neue Montreal is the recognizable voice. Geist Sans supports readability; Geist Mono reveals structure. Mono should not dominate body copy or be used to simulate engineering credibility. Inline links retain the surrounding typeface.

### Proposed responsive type scale

| Style | Desktop size / line height | Mobile size / line height | Weight |
|---|---|---|---|
| Display | 80 / 84 px | 48 / 52 px | 500–700 |
| H1 | 64 / 68 | 40 / 44 | 500–700 |
| H2 | 48 / 52 | 32 / 36 | 500–600 |
| H3 | 32 / 38 | 24 / 30 | 500–600 |
| H4 | 24 / 30 | 20 / 26 | 500–600 |
| Body large | 20 / 30 | 18 / 28 | 400 |
| Body | 16 / 26 | 16 / 26 | 400 |
| UI label | 14 / 20 | 14 / 20 | 500 |
| Technical caption | 12 / 18 | 12 / 18 | 400–500 |

Display tracking starts around -0.035em, headings -0.02em, body normal, mono labels normal to +0.04em. Tune optically; do not apply tight tracking to small text. Aim for 45–75 characters per line in long-form content. Use sentence case by default; reserve uppercase for short labels. Verify actual available font weights and language coverage. Use fallbacks rather than synthetic weights if necessary.

Neue Montreal requires appropriate commercial licensing (including web embedding where applicable). Geist is open source; confirm license and redistribution terms for the actual font files. Sources: [Neue Montreal](https://pangrampangram.com/products/neue-montreal), [Geist](https://vercel.com/font). No font files are bundled.

## 04 — Logo and signature visual device

### Logo direction (not yet approved)

Explore a custom wordmark with deliberate spacing and a small-scale standalone mark. The wordmark should be recognizable in monochrome and not rely on Vermilion. Avoid generic circuit boards, rockets, code brackets and AI sparkles. Lowercase is an exploration, not a mandatory final treatment. Use Arkon in prose and ARKON for deliberate editorial labels.

Once the mark is finalized, define clear space using a measured feature of the mark, minimum digital and print sizes through legibility tests, approved color variants, co-branding lockups and favicon behavior. Until then, do not invent a registered-trademark symbol or present a text treatment as the approved logo.

### Signature device: The Craft Frame (working concept)

A modular frame that reveals how something is built: a precise rectangular boundary, an intentional open corner or interruption, and a single Vermilion registration mark. The opening suggests possibility; the structure suggests craft; the accent marks a decision or point of action.

Construction rules for initial prototypes:

1. Derive the frame from the layout grid, never an arbitrary floating decoration.
2. Use a consistent stroke family (1 px on standard web UI; 2 px or proportional optical scaling in larger graphics).
3. Keep one interruption and one accent per frame. Start with a 16 px opening on a 320 px reference frame; scale optically.
4. Align a meaningful technical label, project index or caption to the frame when needed. No invented coordinates or meaningless data.
5. Allow imagery, typography or product details to occupy the frame. Keep the contents legible and never place the frame over essential controls.
6. Provide a monochrome version and a simplified small-scale version. The device is not the logo.

Prototype three applications before approval: a case-study cover, a homepage hero and a social announcement. Test whether the device remains recognizable without the wordmark, whether it feels distinctive rather than like generic crop marks, and whether it survives small-scale reproduction. If it fails, revise or replace it.

### Art direction

Use visible structure, generous negative space, modular compositions, material detail, architecture and real product-making imagery. Show sketches, prototypes, working interfaces and people making things when appropriate. Technical annotations must communicate real information. Prefer restrained, purposeful geometry over generic gradient blobs or decorative 3D imagery. Obtain rights and consent for photography and client work.

## 05 — Grid, spacing and layout

| Breakpoint | Columns | Outer margin | Gutter |
|---|---:|---:|---:|
| Mobile < 768 px | 4 | 20 px | 16 px |
| Tablet 768–1023 px | 8 | 32 px | 24 px |
| Desktop 1024–1439 px | 12 | 48 px | 24 px |
| Wide >= 1440 px | 12 | 64 px minimum | 32 px |

Max content width: 1440 px; center the container on wider screens. Long-form reading column: approximately 640–720 px. Use a 4 px base unit with an 8 px primary rhythm. Spacing tokens: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128 px. Typical section spacing: 96–128 desktop, 64–80 tablet, 48–64 mobile. Card padding: 24 desktop / 16 mobile. Use 4–8 px corner radii for functional components; larger radii only when a specific use calls for them. Prefer alignment and hierarchy over excessive borders, shadows or nested cards.

Allow deliberate asymmetry in editorial layouts while keeping edges aligned. Use full-bleed imagery selectively. Keep reading order logical at every breakpoint, support zoom and text reflow, and avoid fixed-height text containers that clip content.

## 06 — Messaging and voice

### Message hierarchy

- Brand idea: **The future is crafted.**
- Descriptor: **Independent product design & software development studio.**
- Value proposition: **We turn ambitious ideas into thoughtfully built digital products.**
- Supporting message: **Product thinking, design and engineering — working together.**
- Context: **Based in Musanze, Rwanda.**

These are proposed copy lines, not claims of proven outcomes. Use specific evidence from actual work when available.

### Voice rules

Be clear, considered, confident and human. Use active verbs and concrete nouns. Explain what was built, for whom, why it mattered and what was learned. Avoid generic superlatives, inflated promises and corporate filler. Do not claim metrics, clients, awards or capabilities without evidence. Avoid repeated slogan-like fragments in long-form copy.

| Avoid | Prefer |
|---|---|
| We leverage cutting-edge solutions. | We design and build digital products. |
| Empowering innovation for tomorrow. | We help founders turn ideas into working products. |
| World-class results, guaranteed. | Describe the actual result and how it was measured. |
| Seamless end-to-end transformation. | Explain the specific stages of the work. |

Use action-specific CTAs: Build with us, Explore our work, Discuss your product, Read the case study. Keep error and help messages plain, respectful and actionable. Use sentence case and consistent spelling; default to international English, adapt to audience needs.

## 07 — Iconography and illustration

Use one coherent outline icon family (Lucide is a practical starting point; verify its license). Standard 24 px canvas, 2 px stroke, consistent rounded caps/joins; 16 and 20 px variants for compact UI with optical adjustments. Use filled variants only for meaningful selected states or established conventions. Avoid mixing unrelated icon families. Decorative icons should be hidden from assistive technology; icon-only controls require accessible names and visible focus. Target 44 × 44 px touch areas where practical. Use labels for unfamiliar actions.

Illustrations should follow the graphic language: structural, modular, restrained, with meaningful annotations and selective Vermilion. Do not imply that conceptual illustrations are real product screenshots or measured diagrams.

## 08 — Motion identity

Motion principle: **assemble, align, reveal.** Motion should explain structure, hierarchy or feedback rather than merely decorate.

| Token | Duration | Use |
|---|---:|---|
| Fast | 120 ms | Hover, focus-adjacent feedback |
| Standard | 200 ms | Buttons, small transitions |
| Deliberate | 320 ms | Panels, content reveals |
| Editorial | 500–700 ms | Optional brand storytelling |

Use ease-out `cubic-bezier(0.2, 0.8, 0.2, 1)` for entrances; use short ease-in for exits. Animate opacity and transforms where possible. Avoid excessive bounce, scroll hijacking, long intros and perpetual decorative motion. Honor `prefers-reduced-motion`; remove nonessential movement, preserve content and feedback, and provide controls for persistent moving content where required. Never make an animation a prerequisite for accessing content.

## 09 — Brand architecture

Proposed endorsed architecture:

- **Arkon / Arkonmade:** master brand and studio identity; use Arkon as the primary public name and arkonmade as the handle/domain where appropriate.
- **Arkon Studio:** descriptive service offering, not necessarily a separate legal entity or independent brand.
- **WorkFrom Rwanda:** owned product with its own audience and visual identity; optional endorsement “Made by Arkon.”
- **Arkon Academy:** education initiative; relationship and scope require internal confirmation before formalizing its identity.
- **Future products:** choose independent or endorsed identity based on audience, product maturity and strategic fit.

Do not force every product to use Vermilion. Endorsements should clarify the relationship without overshadowing the product. Confirm legal names, ownership and permissions before publishing architecture or partner lockups.

## 10 — Web design system

### Starter CSS tokens

```css
:root {
  --brand: #E84B32;
  --carbon: #1C1C1E;
  --paper: #F4ECDF;
  --stone: #C4B8A8;
  --ink-on-brand: #101010;
  --surface: var(--paper);
  --surface-secondary: var(--stone);
  --text: var(--carbon);
  --action-bg: var(--carbon);
  --action-text: var(--paper);
  --focus: var(--carbon);
  --font-display: 'Neue Montreal', 'Geist', Arial, sans-serif;
  --font-body: 'Geist', Arial, sans-serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
  --space-1: 4px; --space-2: 8px; --space-3: 12px;
  --space-4: 16px; --space-6: 24px; --space-8: 32px;
  --space-12: 48px; --space-16: 64px; --space-20: 80px;
  --space-24: 96px; --space-32: 128px;
  --radius-sm: 4px; --radius-md: 8px;
  --duration-fast: 120ms; --duration-standard: 200ms;
  --duration-deliberate: 320ms;
  --ease-out: cubic-bezier(.2,.8,.2,1);
}
[data-theme='dark'] {
  --surface: var(--carbon);
  --text: var(--paper);
  --action-bg: var(--paper);
  --action-text: var(--carbon);
  --focus: var(--paper);
}
body { background: var(--surface); color: var(--text); font-family: var(--font-body); }
h1,h2,h3,h4,nav,button { font-family: var(--font-display); }
:focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  .brand-reveal { animation: none; transition: none; }
}
```

These are starter tokens, not a production-tested stylesheet. Test focus contrast on all surfaces, especially custom colored components; define dark-mode secondary surfaces and semantic status tokens before shipping.

### Components and states

| Component | Direction |
|---|---|
| Primary button | Carbon/Parchment or inverse; optional Vermilion with near-black label; 44 px minimum target preferred |
| Secondary button | Transparent, clear border and text; distinguish from primary |
| Text link | Underlined in prose, readable contrast; arrow optional for standalone links |
| Navigation | Neue Montreal medium, clear current state, accessible mobile menu |
| Cards | Editorial, aligned, minimal chrome; use headings and real content |
| Inputs | Geist Sans, visible labels, clear borders, accessible error text and focus |
| Tags / metadata | Geist Mono where meaningful, avoid excessive uppercase |
| Case study | Project context, problem, decisions, work, outcomes and lessons |
| Dialogs / menus | Keyboard navigation, focus management, escape dismissal where appropriate |

Define default, hover, focus, active, disabled, loading, error and success states where applicable. Never rely on hover alone. Use semantic HTML, logical heading order, descriptive alt text, keyboard access and WCAG 2.2 AA as a target. Test real contrast, reflow, touch targets and assistive technology. Optimize image sizes, font loading and layout stability; avoid heavy motion and unnecessary scripts.

### Suggested studio website structure

Home: clear positioning, selected work, capabilities, approach, evidence and contact. Work: curated projects with meaningful case studies. Studio: philosophy, team and approach. Services: product strategy, design and development as supported by actual offerings. Products: owned initiatives and links. Contact: concise inquiry form and direct contact options. Publish only verified projects, testimonials and results.

## 11 — Brand guidelines and governance

### Do / avoid

| Do | Avoid |
|---|---|
| Use Vermilion consistently and deliberately | Introduce competing signature accents casually |
| Use the approved logo artwork once available | Stretch, rotate, redraw or decorate the mark arbitrarily |
| Let typography and spacing establish hierarchy | Use every typeface in every composition |
| Use real work and truthful annotations | Invent metrics or technical-looking labels |
| Maintain accessible contrast and readable type | Prioritize aesthetics over usability |
| Keep owned product identities appropriate to their audiences | Force all products into identical branding |

### Asset management and review

Maintain one versioned source of truth for tokens, type styles, logo masters, templates, component libraries and usage examples. Keep SVG/PDF vector masters and appropriate raster exports; record licenses and permissions. Assign an internal brand owner and a reviewer for changes. Record approved decisions and update the version when tokens or rules change. Review website, social, proposals, case studies and product endorsements for consistency.

### Before formal release

- [ ] Confirm strategic positioning and tagline with the team.
- [ ] Audit direct competitors and existing Arkon assets; check name, mark and color associations.
- [ ] Verify font licensing and language coverage.
- [ ] Prototype and approve wordmark, symbol and Craft Frame (or replacement).
- [ ] Test palette in real layouts, print proofs and accessible components.
- [ ] Confirm product relationships and endorsement rules.
- [ ] Build Figma styles, components and matching web tokens.
- [ ] Test desktop/mobile, keyboard, screen reader, contrast and reduced motion.
- [ ] Produce approved templates and export assets.
- [ ] Assign ownership, publish v1.0 and maintain a change log.

## 12 — References and limitations

Public context: [Arkon website](https://arkonmade.com), [Arkon LinkedIn](https://linkedin.com/company/arkonmade), [Arkon Dribbble](https://dribbble.com/arkonmade/services), [WorkFrom Rwanda](https://linkedin.com/showcase/workfromrwanda). The studio's full website content and internal structure were not verified. Accessibility reference: [WCAG 2.2](https://www.w3.org/TR/WCAG22/). Icon family reference: [Lucide](https://lucide.dev/).

This brief does not include finished logo artwork, production font files, trademark clearance, validated consumer research, print proofs or a tested component library. The signature visual device, exact spacing, motion, architecture and supporting color usage are design proposals for validation, not established facts about Arkon.

---

**ARKON — The future is crafted.**
