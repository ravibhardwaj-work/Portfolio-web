# Finance and analytics design system

## 1. Overall Design Direction

Create a sophisticated cinematic editorial minimalist aesthetic.

Combine:

- Contemporary Swiss-inspired typography.
- High-end independent editorial design.
- Analogue photographic textures.
- Muted neutral colours.
- Expressive italic serif typography.
- Intentional asymmetry.
- Generous whitespace.
- Occasional modular bento-grid compositions.
- Strong contrasts between light and black sections.

The website should resemble a carefully art-directed digital publication or premium creative portfolio rather than a generic corporate website, SaaS landing page or developer dashboard.

Translate the attached photography-portfolio reference into an original visual identity suitable for finance, research and analytics.

The interface should feel sophisticated, understated, tactile, cinematic and professional.

## 2. Colour Palette

Use the following approximate design tokens:

- Primary canvas: #EFEFEE
- White surfaces: #FAFAFA
- Muted sage-grey: #99A39C
- Primary text: #080808
- Dark sections: #050505
- Secondary text: #626462
- Borders and dividers: #DADCD9
- Faded decorative graphics: #DFE1DE

Keep the palette predominantly monochromatic.

Use muted sage-grey primarily within backgrounds, imagery and occasional visual surfaces.

Do not use sage as the default colour of every interactive element.

The slightly grey, matte, paper-like canvas is a defining characteristic of the design. Avoid an entirely pure-white website.

## 3. Typography

Use two complementary font families.

Primary font:
- Inter, Manrope or a similar modern neo-grotesque sans-serif.
- Prefer regular and medium weights.
- Use tight letter spacing on large headings.
- Avoid unnecessarily heavy headings.

Secondary font:
- Bodoni Moda Italic or Cormorant Garamond Italic.
- Use expressive, high-contrast serif typography.
- Apply selectively to individual phrases, words and heading lines.
- Do not extensively use serif typography in navigation or ordinary paragraphs.

Use mixed-font headings as a principal visual signature.

Desktop typography scale:
- Oversized display: 90–140px.
- Hero headings: 64–100px.
- Major section headings: 40–60px.
- Secondary headings: 26–36px.
- Card headings: 18–24px.
- Body text: 15–17px.
- Navigation: 12–14px.
- Metadata and captions: 11–13px.

Use:
- Heading line heights of approximately 1.0–1.15.
- Body line heights of approximately 1.5–1.7.
- Responsive typography using CSS clamp().
- Slightly negative letter spacing on display typography.

## 4. Textures and Atmospheric Effects

Textures are essential to the visual identity.

### Matte Paper Texture
- Use extremely fine monochromatic noise on selected light backgrounds.
- Approximate opacity: 1–3%.
- The texture should be barely visible.
- Avoid obvious repeating patterns.

### Analogue Film Grain
- Use fine photographic grain.
- Slightly desaturated imagery.
- Soft highlights and natural shadow falloff.
- Occasional deliberate motion blur.
- Maintain a cinematic, tactile photographic quality.

### Atmospheric Backgrounds
- Subtle diffusion between closely related neutral colours.
- Restrained gradients produced by lighting rather than colourful decorative effects.
- Occasional soft vignettes.
- Restrained long-exposure horizontal light streaks where appropriate.

### Decorative Graphics
- Oversized, partially cropped geometric shapes or abstract outlines.
- Use approximately 3–6% opacity.
- Position behind selected layouts.
- Never interfere with readable content.

Generate lightweight, seamless noise textures locally if separate texture images are unavailable.

Keep textures optional, subtle and independently reusable.

## 5. Layout and Spacing

Use an editorial grid rather than repetitive symmetrical sections.

Desktop guidelines:
- Maximum content width: 1280–1440px.
- Outer page padding: 24–40px.
- Interior section padding: 64–96px.
- Major vertical section gaps: 100–160px.
- Standard grid gap: 24–32px.
- Bento-grid gaps: 12–16px.

Use a mixture of:
- Centred compositions.
- Asymmetrical two-column layouts.
- Full-width sections.
- Offset image galleries.
- Large areas of intentional whitespace.

Do not fill empty spaces simply because they are available.

## 6. Navigation Bar

Create a floating, horizontally centred, black capsule navigation bar.

- Fully rounded pill shape.
- Compact proportions.
- Personal wordmark on the left.
- Navigation links in the centre.
- Contrasting white pill action on the right.
- White or soft-grey typography.
- Minimal borders and shadows.
- Floating over the hero where appropriate.
- Remain compact when sticky.

Adapt intelligently for mobile.

## 7. Hero Section

The hero should feel like the cover of an editorial magazine.

- Large, nearly full-width image container.
- Rounded corners of 16–24px.
- Cinematic background imagery.
- Intentional composition and negative space.
- Large white typography directly over the image.
- Asymmetrically positioned supporting information.
- A subtle tinted overlay where contrast is necessary.
- A small translucent supporting card near one edge.

Use the attached original finance-themed architectural image as the initial hero image.

Preserve its muted sage-grey tones, analogue grain, motion blur and atmospheric quality.

Use responsive cropping rather than stretching the image.

## 8. Translucent Overlay Cards

For components positioned over imagery:

- Dark desaturated translucent backgrounds.
- Backdrop blur of approximately 12–20px.
- Subtle transparent borders.
- Soft rounded corners.
- Small white typography.
- Compact white pill buttons.

Avoid excessive glassmorphism, coloured glows or bright borders.

## 9. Buttons and Links

Develop separate reusable styles for:

- White pill buttons.
- Black pill buttons.
- Outlined pill buttons.
- Minimal inline text links.
- Circular icon buttons.
- Small square carousel navigation buttons.

Use compact dimensions and restrained typography.

Prefer subtle hover transitions, small arrows and monochromatic colours.

Avoid large conventional rectangular call-to-action buttons.

## 10. Editorial Headings and Section Labels

Support multiple heading compositions:

- Centre-aligned mixed-font headings.
- Large left-aligned headings.
- Oversized right-aligned statements.
- Two-line headings with italic serif emphasis.
- Small section labels on one side and large headings on the other.
- Supporting paragraphs positioned asymmetrically.

Small section labels should use:
- 11–13px typography.
- Regular font weights.
- Muted-grey or black text.
- Optional understated circular outline icons.
- No filled badge backgrounds.

Avoid applying an identical heading layout to every page section.

## 11. Images and Media

Use art-directed imagery rather than generic corporate stock photography.

- Cinematic photography.
- Desaturated architectural imagery.
- Editorial photographs of reports and documents.
- Monochromatic photography.
- Financial dashboards and chart imagery where appropriate.
- Intentional cropping.
- Varied aspect ratios.
- Rounded image corners of approximately 8–16px.
- Small captions positioned underneath images.

Allow for restrained translucent play buttons and media-overlay controls.

Do not place unnecessary outer card frames around photographs.

## 12. Asymmetrical Project Galleries

Create intentionally staggered image galleries.

- Vary project thumbnail dimensions.
- Use portrait, square and landscape ratios.
- Apply deliberate vertical offsets.
- Maintain generous internal spacing.
- Place project names and categories underneath images.
- Use understated directional arrows.
- Avoid heavy card borders and shadows.
- Introduce minimal image scaling or translation on hover.

Maintain a clear and accessible reading order.

## 13. Full-Width Black Sections

Use occasional near-black sections to interrupt the light editorial canvas.

- Black background.
- White active typography.
- Soft-grey inactive typography.
- Thin charcoal separators.
- Minimal decoration.
- Large interactive lists.
- Supporting imagery in a smaller adjacent column.

Allow selected items to change the supporting visual or description.

Use this visual pattern for relevant project categories and professional disciplines.

## 14. Bento Grids

Create curated compositions using differently sized tiles.

- Combine horizontal, vertical and square tiles.
- Use consistent narrow gutters.
- Mix white, image-based, monochromatic and sage-coloured surfaces.
- Use soft 8–12px corner radii.
- Minimal borders and shadows.
- Sparse interiors with clearly prioritised information.
- Optional overlapping document or photograph compositions.

Bento grids should feel individually art-directed, not like generic dashboard cards.

## 15. Accordion Components

- White rounded rectangular rows.
- Subtle separation between rows.
- No noticeable shadows.
- Small left-aligned titles.
- Plus/minus icon on the right.
- Smooth expansion and collapse.
- Expanded content remains within the same surface.

## 16. Testimonial and Quotation Layouts

Define an optional editorial quotation component.

- Two-column layout.
- White quotation card on one side.
- Cinematic supporting imagery on the other.
- Small attribution near the lower edge.
- Restrained typography.
- Optional minimal carousel controls.

Do not introduce testimonials unless genuine content is supplied.

## 17. Oversized Display Text

Support occasional oversized typography between major sections.

- Extremely large sans-serif lettering.
- Selective italic serif accents.
- Lighter grey emphasis where appropriate.
- Tight tracking.
- Minimal decoration.
- Optional slow horizontal movement.

Ensure responsive sizing and reduced-motion support.

## 18. Footer

Create a full-width near-black footer.

Include:
- Large mixed-font editorial heading.
- Compact contact information.
- Small columns of functional links.
- Thin horizontal separators.
- Small circular social icons.
- An oversized personal wordmark anchored near the bottom.

The footer wordmark should form part of the composition rather than resemble a conventional small website logo.

## 19. Resume and Timeline Styling

- Thin vertical neutral timeline.
- Small monochromatic markers.
- Muted date labels.
- Prominent role and qualification titles.
- Restrained organisation and location metadata.
- Comfortable paragraph spacing.
- Subtle separators between entries.

Avoid enclosing every work experience or education entry in a heavy card.

Use editorial text columns and occasional minimal white supporting panels.

## 20. Certificates Styling

- Present certificates like framed printed documents.
- Preserve document aspect ratios.
- Use neutral thumbnail backgrounds.
- Small captions and issuer details.
- Understated verification links.
- Minimal enlarged document modal with a darkened backdrop.

Avoid unnecessary award illustrations, achievement badges and colourful borders.

## 21. Financial Charts

Create chart styling consistent with the editorial aesthetic.

- Muted sage, charcoal, grey and black.
- Minimal gridlines.
- Clear axis and numerical labels.
- Restrained legends.
- Meaningful, limited accent colours.
- Editorial captions beneath charts.
- Clearly distinguish illustrative and actual data.

Avoid default brightly coloured chart-library palettes.

## 22. Financial Tables

- White or near-white background.
- Thin horizontal separators.
- No vertical gridlines by default.
- Right-aligned numerical values.
- Tabular numerical typography.
- Muted column headings.
- Subtle variation for totals or highlighted rows.

Tables should resemble professional financial reports rather than raw spreadsheets.

## 23. Code Blocks

- Near-black or dark charcoal background.
- 8–12px corner radii.
- Monospace typography.
- Muted sage and grey syntax highlighting.
- Small language identifier.
- Minimal copy control.
- No unnecessary terminal decorations.

## 24. Research and Case Study Page Styling

- Oversized editorial page titles.
- Optional italic serif emphasis.
- Large leading project visual.
- Comfortable, narrower reading columns.
- Small project metadata.
- Full-width visualisations where appropriate.
- Fine separators.
- Generous margins.
- Understated download links.

These pages should feel like independent published research articles.

## 25. Additional UI Components

Define a consistent visual language for additional components that may be required:

- Text inputs and text areas.
- Select menus.
- Modal windows.
- Document-download links.
- Tabs.
- Category filters.
- Tooltips.
- Tags.
- Empty states.
- Loading states.
- File and document previews.

Use neutral surfaces, subtle borders, small labels, moderate rounding and minimal decoration.

Do not implement unnecessary visible functionality simply to demonstrate a component.

## 26. Animation and Interaction

Use subtle, purposeful motion.

- Gentle upward scroll reveals.
- Soft opacity transitions.
- Image scaling of approximately 1.02–1.04.
- Smooth colour transitions.
- Accordion expansion.
- Occasional restrained parallax.
- Typical transition durations of 200–400ms.

Avoid:
- Bouncing effects.
- Aggressive cursor animations.
- Excessive parallax.
- Scroll hijacking.
- Animations that delay reading or interaction.

Support prefers-reduced-motion.

## 27. Responsive Design and Accessibility

Preserve the editorial identity across desktop, tablet and mobile.

- Fluid typography.
- Responsive image cropping.
- Appropriate touch-target sizes.
- Accessible text contrast.
- Keyboard-accessible controls.
- Visible focus states.
- Responsive tables.
- No horizontal page overflow.
- Single-column mobile layouts where appropriate.
- Optimised media loading.

Prioritise readability and usability whenever a decorative effect conflicts with functionality.



## 28. Implementation map

The sections above retain the full visual brief, including future patterns. [Tokens](../src/styles/tokens.css) define the current values. [Global styles](../src/styles/global.css) apply them. The live site uses Manrope and italic Cormorant Garamond, a 1320px content limit, a 760px stacking breakpoint and an 800px menu breakpoint. Keep new components in the existing import order in [main.css](../src/styles/main.css).

Use the CSS variables for ink, paper and surfaces before introducing more colors. Use the shared 12px radius for photos and controls, the pill radius for actions, and the larger cover radius only for the hero. For a new project photograph, use an image path in the content file. Named photos select one of four squares from the existing contact sheet. Keep originals outside public.

### Reserved patterns

These are specifications for future content. They do not all have React components.

| Pattern | When and how to use it |
| --- | --- |
| Quotation or testimonial | Only with an approved quotation and attribution. Use a white panel, 26–36px quote, 13px attribution at the bottom, adjacent square photograph and 14px gutter. Stack on phones. |
| Carousel and play controls | For multiple genuine media items. Use 36px white squares with 8px corners inside 44px targets, named previous and next actions, or a circular translucent play control. No automatic playback. |
| Outlined actions and social icons | Use 1px ink outlines for secondary actions. Use circular white 44px links in the dark footer with an accessible network name. Hide missing URLs. |
| Inputs and selects | Use a visible 13px label, 16px value, 12px padding, white fill, line border and shared radius. Keep validation text beside its field and associate it programmatically. |
| Tabs, tags and tooltips | Tabs use a 2px ink underline and arrow-key navigation. Tags use quiet 12px text on paper. Tooltips use a dark surface and white 13px text on hover or focus, dismissible with Escape. |
| Loading and empty states | Use one muted sentence at body size. Announce asynchronous status politely. Preserve layout space and avoid flashing skeletons. |
| Large type transitions | Reserve 90–140px lettering for short interludes. Use a single muted italic phrase, allow wrapping and remove movement under reduced motion. |
| Parallax or horizontal motion | Limit to nonessential decorative layers. Use a small travel distance, never change scroll speed, and keep the static version complete. |
| Expanded chart types | Label units and sources in captions, separate illustrative data, provide equivalent text or a table and use ink plus sage with distinguishable shapes. Use a zero baseline for bars. |
| Financial totals | Use a slightly darker paper row, tabular figures, right alignment and medium weight. Preserve header relationships and local horizontal scrolling. |
