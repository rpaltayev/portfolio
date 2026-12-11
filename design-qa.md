# Design QA

final result: passed

## Comparison target

Light landing and editorial work selected by the user. Static HTML preview:
`http://127.0.0.1:4173/` and `/#work`. The current preview uses a light home panel
and a separately scrollable dark work panel, revealed by expansion of the navy
button. The initial visual comparisons below were
captured before the user requested same-page navigation; the former separate
`/portfolio.html` route now redirects to the matching section.

Source visuals:
- `C:/Users/rowsh/.codex/generated_images/01a23a72-ae1e-7df1-9961-bee50674aa18/exec-35042d30-5f3e-4247-9f5b-ef6a54ba5257.png`
- `C:/Users/rowsh/.codex/generated_images/01a23a72-ae1e-7df1-9961-bee50674aa18/exec-12458339-d38c-45f2-abb3-d48bc15a4add.png`

Both source images are 1487 × 1058 pixels. Browser implementation is 1440 × 1024 CSS
pixels. Comparison boards normalize each source to 720 × 512 and render each live
1440 × 1024 page at 50%, beside the source in the same screenshot. These slight
aspect differences are under 0.1%. The board viewport is 1476 × 580 CSS pixels.
No browser chrome or device frame is part of the visual target.

## Comparison history

1. Initial browser checks: desktop 1440 × 1024, mobile 390 × 844.
   - [P2, fixed] Landing foreground selector also positioned the skip link in the
     flex flow, shifting the hero and creating horizontal overflow. Restricted
     it to header, main, and footer.
   - Corrected the Brighten employer name to match the résumé.
2. Full-view source and implementation captured together in the browser:
   - `http://127.0.0.1:4173/.preview/qa/landing-comparison.html`
   - `http://127.0.0.1:4173/.preview/qa/work-comparison.html`
   - [P2, fixed] Landing name and role were smaller than the
     selected reference; increased desktop sizes to 76px and 40px respectively.
   - [P2, fixed] Featured project title and body hierarchy was
     too small; increased desktop titles to 48px and copy to 23px.
   - Replaced the decorative work-page dots with a raster extraction of the
     selected reference asset.
3. Post-fix browser captures compared both references and live implementations
   together again on both full-view boards. Name, role, project headings, and
   descriptions now retain the intended hierarchy. All P2 visual findings are
   resolved; minor generated-reference font variations are P3.
4. Focused comparisons captured from `/.preview/qa/landing-focused.html` and
   `/.preview/qa/work-focused.html`. These use
   1440 × 1024 source and implementation frames at 1:1 CSS scale, cropped to the
   hero/control and featured-project copy regions. Browser screenshots were
   emitted in the chat; the browser tool provides no filesystem screenshot path.
   Evidence URLs are retained below for reproduction. Horizontal clipping in
   these diagnostic boards affects only the inspection frame, not the site.
5. [P2, fixed] Shift+Tab from the first dialog control could reach browser chrome.
   Added explicit first/last Tab wrapping. Post-fix browser verification showed
   Shift+Tab focusing the last screenshot link, then Tab returning to Close.
   Backdrop click and Escape close the dialog, restore trigger focus, and remove
   the page scroll lock. The native dialog keeps background content inert.

## Required fidelity surfaces

- **Fonts and typography:** self-hosted variable Nunito, appropriate 750/800
  display weights, readable body and navigation text. Desktop title sizes were
  corrected after comparison. Mobile headings wrap without clipping. Generated
  source letterforms vary slightly; this is acceptable P3 rather than an exact
  font reproduction claim.
- **Spacing and layout rhythm:** matching open light composition, restrained
  header rule, centered landing actions, 32%/remaining-width editorial feature
  grid, 370px previews, and generous section spacing. Actual descriptions vary
  in length, so their wrapping and feature alignment differ intentionally.
- **Colors and tokens:** off-white `#f7f7f7`, navy `#172446`, muted `#5c5f69`, and
  blue links `#345bba`. Primary buttons use consistent solid navy across pages;
  the reference's varying blue shading is intentionally consolidated.
- **Image quality and fidelity:** original project screenshots are correct and
  show their actual interfaces. Limited source resolution is accepted; dialogs
  preserve complete images. Decorative dots are extracted from the selected
  visual. Genuine licensed icons replace the mock's illustrative icons.
- **Copy and content:** names, current role, domain, employer dates, internal
  invention wording, project descriptions/stacks, and real links checked. No
  invented metrics, Meta technologies, or patent status. Broken form removed;
  contact is an explicit email link.

## Expected content and asset differences

The reference's illustrative project UI is replaced by actual original project
screenshots, with detail crops and full, uncropped views in native dialogs.
Original screenshots have limited resolution; no invented product UI is used.
Drone stack corrected to React/JavaScript, with verified demo and source links.
Dead Face Detection demo removed in favor of the source repositories. Contact
and career content reflect confirmed user information. Standard icons are
genuine Font Awesome Free assets, licensed alongside their files.

## Functional evidence

Browser verified primary navigation; all five project dialogs; Close button,
Escape, backdrop, Tab/Shift+Tab wrapping, and trigger-focus restoration; desktop
and mobile project layouts. The original colorful particle effect was visibly
captured during pointer movement. No page console errors or warnings were
captured. Static audit verified
24 unique local asset paths, anchors, manifest icons, dialog targets, and links.
Public résumé has two visually inspected pages, correct dates and four contact
links, no phone number, and no old domain. It is reproducibly generated.

## Evidence and final checklist

- Full-view browser screenshots: `http://127.0.0.1:4173/.preview/qa/landing-comparison.html`
  and `http://127.0.0.1:4173/.preview/qa/work-comparison.html`, captured at
  1476 × 580, live inner frame 1440 × 1024, source normalized to the same ratio.
- Focused screenshots: `http://127.0.0.1:4173/.preview/qa/landing-focused.html`
  and `http://127.0.0.1:4173/.preview/qa/work-focused.html`, source and live
  inner frames normalized to 1440 × 1024, inspected at 1:1 scale. Captured through
  the browser; screenshots were emitted directly rather than saved to disk.
- Landing tested at 320, 390, 768, and 1440px. Document scroll width equals the
  viewport at all four sizes. Work page tested at these widths; content fits
  inside the viewport with the native scrollbar. No broken visible images.
- Confirmed mobile About/experience and contact layout, and scrollable mobile
  project details. Temporary browser viewport override reset before handoff.
- JS syntax and Git whitespace checks pass. PDF binary attributes protect
  reproducible output from line-ending conversion.
- No actionable P0/P1/P2 findings remain. Reduced-motion behavior is implemented
  and source-inspected; OS preference emulation is not exposed by this browser.
  External demos were checked for successful responses, not comprehensively
  retested as separate applications.
- This is a local review preview. No design changes have been committed or pushed.

## Same-page navigation update

This was an intermediate version, superseded by the expanding-button request
described below. User requested that View selected work stay on the landing page. Work, About,
and Contact content now follow the full-height introduction in one document.
Native `#work` and `#contact` anchors scroll smoothly and respect the existing
reduced-motion CSS. There is still exactly one main landmark and one h1.
The work introduction uses h2 with the same display styling. Pointer input is
limited to the hero, and particles clear on scroll.

Browser evidence: `http://127.0.0.1:4173/#work`, captured on desktop and at
390 × 844. Clicking and keyboard Enter both retained pathname `/`, set `#work`,
and focused the work section. The destination settled 32px below the viewport
top. The merged project dialog opened and closed with Escape. Mobile content
fits the viewport with its native scrollbar. Existing font, color, screenshot,
and project-detail treatments are retained. Screenshots were emitted in chat.

Independent static audit confirmed local assets, anchors, dialog targets,
single script includes, headings, and unique IDs. Legacy section names are
mapped to their current anchors in the compatibility redirect. JavaScript
syntax and Git whitespace checks pass. No actionable P0/P1/P2 issues remain.

## Expanding button, dark work panel, and touch input

The latest user direction preserves the light landing, expands the navy CTA
from its measured bounds, and reveals the dark work view. Returning home
reverses that expansion. Both views share one document; the root viewport is
locked and the work panel owns its scroll. Short home viewports can scroll
their own controls without revealing work below. Browser Back/Forward and
direct Work/About/Contact links remain functional. Inactive views are inert.

Additional visual source: `C:/Users/rowsh/.codex/generated_images/01a23a72-ae1e-7df1-9961-bee50674aa18/exec-557362d1-9ecd-4ddc-89ef-e732709ae1ad.png`
for the dark palette and typography. The previously selected editorial work
layout and genuine screenshots are retained; the dark landing reference is a
palette source, not a request to reproduce its landing content in the work view.
This combination is intentional per the user's follow-up directions.

Combined full-view comparison inputs (browser-rendered screenshots emitted in
chat, no filesystem capture path available):
- `http://127.0.0.1:4173/.preview/qa/reveal-home-comparison.html`
- `http://127.0.0.1:4173/.preview/qa/reveal-work-comparison.html`

Each board renders the 1487 × 1058 source beside a live 1440 × 1024 iframe,
normalized to equal 622 × 442.3 display regions at a 1280 × 720 board viewport.
Full-size desktop and mobile screenshots separately verify readable body copy,
sticky navigation, controls, authentic image crops, and dark dialog treatments.
Home remains off-white `#f7f7f7`; work uses `#0e1826`, off-white text, pale blue
controls, and muted blue-gray descriptions. Nunito, layout hierarchy, asset
quality, and confirmed career/project copy remain consistent. Work navigation
and hidden panels are expected structural changes from the earlier mock.

Fix history for this iteration:
- [P2, fixed] Fractional header height caused a 1px home scrollbar. Removed the
  enhanced landing-screen minimum height. Verified home scrollHeight equals
  clientHeight at desktop 1280 × 720 and mobile 390 × 844.
- [P2, fixed] Interrupted Contact reveals could save home scroll against the
  pending work route. Scroll positions now use the committed active route;
  independent controller verification confirms Contact → resize restores its
  correct target.
- [P2, fixed] Browser fragment restoration competed with the owned work scroll.
  Manual history scroll restoration and guarded post-traversal focus resolve
  it. Browser-tested About → project dialog → Back to Work closes the modal
  and restores work scrollTop 0. Navigation-driven closes suppress stale focus.
- [P2, fixed] Native focus styling could frame an entire programmatic route
  target. Removed outlines only for noninteractive tabindex=-1 containers;
  links and buttons keep their visible keyboard focus outlines.

Interaction checks: expansion visibly captured mid-animation; reverse reveal;
desktop/mobile views; CTA Enter; focus/inert handoff; browser Back/Forward;
owned scroll; direct initial work links; project dialog cleanup; and a separate
reduced-motion harness using the real controller with an isolated preference
stub. Production preview reported no console errors or warnings. The browser
automation helper emitted MutationObserver errors in a temporary test tab;
those are not emitted by the loaded application scripts or the main preview.

Touch checks use the actual landing handlers through synthetic touch
PointerEvents in `/.preview/qa/touch-input.html`. Canvas pixels and visible
bubbles confirm drawing. Release, pointer cancellation, and excluding control
starts all passed. Pinch zoom remains available; fitting home surfaces use
`touch-action: pinch-zoom`, while overflowing/zoomed home retains vertical pan.
Work scrolling remains unchanged. One pointer is captured at a time, particles
remain capped at 160, and reduced-motion/view/visibility guards clean up input.
Trusted touch and physical-phone gesture feel were not tested in this runtime.

Independent navigation and touch source audits found no remaining concrete
issues. JavaScript syntax and Git whitespace checks pass. The latest result
remains passed; physical-device feel is a review limitation, not a known defect.
