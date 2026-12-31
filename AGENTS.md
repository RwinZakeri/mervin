# MERVIN contributor guide

Read [CONTEXT.md](./CONTEXT.md), the current progress record below, and any relevant approved feature documents before proposing work. Communicate with the user in Persian. Write website copy in Persian and use a right-to-left (RTL) layout. Keep technical documentation, code, comments and commit messages in English.

## Brand and purpose

- Present MERVIN as a software development company. Use the approved services and audience in CONTEXT.md.
- Keep the identity minimal. Use a geometric M as the brand symbol. Write in a clear, formal corporate voice.
- Help visitors assess the quality of the work, understand MERVIN's technical capabilities and trust the company. The primary conversion is a project inquiry.

## Approval and scope

- Ask before every change, including visual, technical, documentation and dependency changes. Read-only inspection and research can inform the proposal.
- Describe the exact change, affected files or sections, expected result and verification. Include any progress updates in the request. Wait for explicit approval. Apply only the changes the user approved.
- Keep unrelated improvements in a separate suggestion. Preserve approved work. A request to review a section does not authorize implementation or the next section.
- Work on one section at a time. Review revisions with the user until they accept the result and authorize moving on.

## Section workflow

1. Clarify the content, audience, interactions and boundaries of the current section.
2. Research relevant live sites. Send direct links, identify the exact section and explain what to inspect on desktop and mobile. Say when a reference could not be verified. Give the user a chance to check it.
3. Propose the layout, copy, motion, responsive behavior and implementation scope. Label recommendations and unresolved decisions. Obtain approval before editing.
4. Implement the agreed changes. Use original code for close visual adaptations and customize appropriately licensed open-source components. Respect asset licenses.
5. Check the result in a browser on desktop and mobile. Check keyboard access, motion preferences, scrolling, text wrapping and image loading. Run available type, lint and build checks. Report failures and untested behavior.
6. Share previews and findings. Ask before refinements. Record approved decisions and progress after each milestone within the approved scope.

## Reference priorities

User instructions and supplied screenshots take priority. The approved dark MERVIN preview follows the [Aceternity UI homepage](https://ui.aceternity.com/) screenshot supplied at 19:46. Default to black with the Persian RTL introduction on the left and three staggered, partially cropped preview columns fading into the background on the right. Keep the header, blue primary action and restrained charcoal secondary action. Use the local [Aceternity 3D Card Effect](https://ui.aceternity.com/components/3d-card-effect) for pointer interaction. The expanded gallery belongs to a later section.

Use Vercel for grid and spacing, Apple for scroll pacing, Stripe and GitHub for globe interactions, Linear for interaction details, and Strapi for product layouts. Consider Aceternity UI, Magic UI, React Bits and shadcn/ui for components. Use Awwwards and Dribbble for creative exploration. Select only relevant examples for each review.

Avoid excessive gradients, neon, glow, glass effects, rounded corners, repeated icon cards, generic stock imagery, interface emoji, arbitrary spacing, ornamental motion, boilerplate marketing copy and unmodified library defaults. Never invent clients, endorsements, statistics, outcomes or business locations.

## Structure and technology

Follow the relevant conventions of the local Limonad project. Create paths only when needed and approved.

- Place Next.js routes and layouts in `app/`, feature code in `src/features/<feature>/`, shared UI in `src/share/ui/`, shared hooks, types and utilities in `src/share/{hooks,types,utils}/`, library code in `src/lib/` and public assets in `public/`.
- Use `docs/<topic>.md` for focused notes, `docs/superpowers/specs/` for specifications and `docs/superpowers/plans/` for implementation plans. Keep the glossary in CONTEXT.md. Do not copy Limonad's business features, credentials, dependencies or generated output.
- Use TypeScript, Tailwind CSS, shadcn/ui and selected Aceternity UI components. Coordinate scroll-linked motion with GSAP and ScrollTrigger. Keep native scrolling, accessible HTML and reduced-motion support.
- Reserve React Three Fiber, Three.js, Drei and custom GLSL for the later globe experience. Plan for one persistent canvas, adaptive GPU particles, illustrative connections and a static fallback. The user approved installing 3D packages during setup. Keep them out of the hero runtime.

## Project setup

- Use pnpm and the committed lockfile when available. Run pnpm dev to start Next.js.
- Keep route entry points in app/ and page features in src/features/home/. The first section belongs in src/features/home/components/hero/.
- See the [UI inventory](docs/ui-inventory.md) for installed components. Keep the two libraries separate.
- Use local Git with Husky and lint-staged. Obtain explicit permission for commits and pushes.

## Progress

- The current section is the hero headline. The user approved a single thin blue selection frame around the full Persian title «طراحی وب‌سایت», with four square handles and no size label. The frame appears once after the existing word reveal on desktop and mobile. With a mouse, the frame reveals from the pointer entry edge. Reduced motion uses a static hover frame. Lint, typecheck and the production build passed. Chrome verified the one-time reveal at 320, 390 and 1440 pixels, all four mouse entry directions, both theme colors, touch scrolling and reduced-motion hover. The next action is to review the headline motion with the user.
- The current section is the standalone portfolio at `/portfolio`. The user approved a Persian RTL page with Vidans featured first, all 13 existing portfolio projects, title search, a keyboard-accessible screenshot preview and a separate Vidans dashboard view. The page uses the existing images and inquiry number. The main navigation, mobile menu and secondary hero action open the new route. The hero portfolio badge and project cards still open their previews. The list uses two columns on desktop and one on mobile, with dark and light themes and reduced-motion support. Lint, typecheck and build passed. Chrome checked navigation, all images, both themes, Persian search, touch, keyboard scrolling and focus restoration at desktop and mobile sizes, with layout checks from 320 to 2428 pixels. The existing hero keyboard test still targets the former secondary button. A temporary copy passed on desktop and mobile through the hero portfolio badge. Both mobile logo checks passed on an isolated production build after concurrent build output replaced the first server's assets. The next action is to review the standalone portfolio with the user. The brand grid review remains pending.
- The current section is the brand grid. The user approved replacing the global wordmarks with all 38 raster logos from the supplied pack, then requested the original section dimensions and ten randomly rotating logos at a time. The section is titled «نشان‌های تجاری». It keeps five columns on desktop and two on mobile. The shuffled pool rotates through all logos, stays static with reduced motion and supports manual pause. Each slot mounts its image near the viewport and requests the active theme variant from public/images/logos/. Lint, typecheck and build passed. Chrome verified lazy loading, theme switching, the full 38-logo rotation on desktop and touch rotation on mobile. The existing desktop gallery image assertion still fails on its intentionally hidden studio image. The next action is to review the logo section with the user before further edits.
- The hero keeps all 12 prior projects and adds Vidans as the first of 13, followed by Limoome and Hamyan. Vidans uses the supplied full-page screenshot as its cover and offers the supplied dashboard image through a separate preview button. Limoome now shows the supplied dashboard, cropped horizontally in its optimized preview to emphasize the interface. All three source images are stored in assets/portfolio/originals/screenshots/. The next action is to review the hero previews and motion with the user.
- The current section is the hero portfolio wall. The user approved replacing its concept artwork with 12 real project screenshots, starting with Limoome and Hamyan, followed by Farmeto, AI AyandehSaz, KayhanEx, Cando, Khana House, Delta Doors, Chele Abrisham, Mehratra, Betasa and Tajhiz Talar Saman. All 41 original JPEGs from the supplied archive were copied byte for byte into assets/portfolio/originals/. The hero uses 12 optimized WebP images in public/images/portfolio/. Limoome is labeled as a login screen and KayhanEx uses the captured top of the page. The hero tour, search and keyboard preview use the selected real projects. The expanded gallery still uses its earlier concepts. Lint, typecheck and build passed. Chrome verified all hero tests on desktop and mobile, with the hover test skipped on touch. Additional checks covered image loading, search and overflow at eight widths from 320 to 2428px. The desktop gallery's existing load assertion includes the intentionally hidden studio image and failed. All eight visible desktop gallery images loaded. The next action is to review the hero selection and motion with the user before any further changes.
- Before the hero portfolio update, the expanded gallery was the current section. The user rejected the width-based height and card proportions. Gallery.tsx and gallery.module.css now follow the 11:17 and 11:18 screenshots with a 120vh desktop layout, a single tall left card ending above the cut, three clipped lower columns and no visible caption bars. Desktop shows eight concepts. Mobile retains all nine including studio and uses natural height with a lighter crop. Build, lint and typecheck passed. Chrome covered 11 widths from 320 to 2428px, reduced motion, scrolling, side and bottom crops, image loading, touch, clicks and keyboard previews. Mobile focus restoration passed on retry with both motion preferences. Next, review the layout and motion with the user before further edits. The following section is not implemented.
- The user rejected the full-width Prism Sweep behind the portfolio wall and approved keeping it behind the introduction only. In src/features/home/components/hero/hero.module.css, the prism shares the introduction's grid cell and fades to the theme background before the desktop columns or mobile cards. Keep the portfolio gaps and faded edges free of prism colors. PrismSweep.tsx uses Motion without WebGL or new dependencies. Eight cyan, blue, violet and pink bands fan out from the lower right toward the left. The first blue design was too faint. The user selected 50% dark-theme opacity after reviewing the 60% version. The 2.4-second entrance plays once, then the effect responds to the mouse without continuous drift. Mobile, coarse pointers and reduced motion use a static version.
- The expanded gallery sits immediately below the global brands grid. The user approved existing MERVIN concepts with banking featured in the large right panel of the 20:10 reference. The gallery uses nine original concept previews. The interactive globe remains out of scope.
- src/features/home/components/gallery/ contains the Persian introduction, blue emphasis, staggered project cards, dashed guides and GSAP scroll reveals. The mobile layout places banking above two columns. The gallery shares the theme and the existing keyboard-accessible preview dialog through PreviewContext. Reduced motion shows all cards immediately.
- For the brand grid, the user chose the ten wordmarks in the 20:01 Aceternity reference and a neutral global brands heading over the technology list. Do not describe these brands as clients or partners.
- The grid lives in src/features/home/components/logos/ and uses local SVGs in public/images/logos/ from [SVG Logos](https://github.com/gilbarbara/logos) and [Wikimedia Commons](https://commons.wikimedia.org/). Desktop uses two rows of five, mobile uses two columns. GSAP reveals whole wordmarks from above, starting at the top right, then cycles them sequentially. The section shares the existing theme, pauses offscreen, supports manual pause and stays static with reduced motion.
- The approved Persian headline, introduction and two actions are in src/features/home/components/hero/Hero.tsx. The hero uses local variable Vazirmatn, a word-by-word reveal, a geometric M and a dark default with an optional light theme. On mobile the wall sits below the introduction.
- The user selected the 10:57:43 recording for the hero wall transition and requested full-page scrolling within each focused card. PortfolioWall.tsx and hero.module.css replace the independent velocity-driven tracks with a synchronized GSAP zoom and diagonal pan. The focused card brightens, displays the project title and concept label and scrolls to the end while the surrounding grid stays still. Ten original WebP covers in public/images/hero/ pair with ten custom SVG continuations. The gallery and dialog retain the original covers.
- Native scrolling stays independent. The wall pauses offscreen, in hidden tabs, during dialogs and on manual pause. Hover retains Aceternity tilt. Reduced motion starts paused and disables tilt and headline motion. Search and the keyboard-accessible preview dialog stay within the hero.
- The user confirmed the company positioning, seven services, audience, Persian RTL layout, corporate voice, geometric M and project inquiry goal.
- Both inquiry and contact actions use the user-requested temporary telephone number 09000000000 in src/features/home/components/hero/content.ts. Replace it with the confirmed number before publication. The browser's favicon request currently returns 404.
- Verification passed for pnpm lint, pnpm typecheck and pnpm build. Playwright used a temporary config pointing to the production build on a local server with one worker. Thirteen tests passed and the mouse-only hero tilt test was skipped on touch. Gallery checks in Chrome covered seven widths from 320 to 1890 pixels, both themes, image loading, motion preferences, touch, keyboard activation and focus restoration. The featured 720px banking asset is displayed up to 880px wide.
- Prism Sweep passed lint, type checking, build and seven temporary Chrome checks from 320 to 1920 pixels covering both themes, separation from the portfolio wall, pointer response, reduced motion, scrolling and overflow. Sampled pixels between columns matched pure black or white in all 14 screenshots. The existing suite passed 13 tests with the mouse-only tilt test skipped on touch. A development hydration warning about an extra cz-shortcut-listen attribute on the body did not reproduce in the test browser.
- The hero tour passed lint, type checking and production build. Chrome on the production build passed 15 Playwright tests with the mouse-only tilt check skipped on touch. Additional checks from 320 to 1920 pixels covered focus placement, overflow, both themes, touch and click previews. The next action is to review the hero animation and lighting with the user. The expanded gallery motion review remains pending. Obtain approval before refinements or starting any later section.

For each approved milestone, track the current section, completed work, accepted and rejected directions, user preferences, pending changes, known issues and next action. Keep this record current until a separate tracker is approved.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
