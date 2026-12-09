# Public design, motion, and search update

The homepage introduces the practical benefit of oral-systemic education and an interactive SVG research illustration. Education and Science now share the homepage's paper/forest palette, editorial typography, navigation, and footer. Education has a series index; Science has chapter navigation. Existing research findings, evidence limitations, and source links are retained.

The hero highlights three research connections and labels the selected evidence type. Its ambient motion pauses when offscreen or when the tab is hidden, includes a visitor pause control, and follows reduced-motion preferences. The evidence explorer traces the selected connection, transitions its finding/limitation/sources together, supports Arrow/Home/End navigation, and gives each instance unique accessible IDs. No new application dependencies were added.

Search metadata is defined through `lib/page-metadata.ts` for the affected public pages and education modules. It supplies canonical, OpenGraph, and Twitter values together to avoid Next's nested metadata inheritance pitfalls. All eleven modules are in the sitemap. Login/signup are noindex and excluded from it. Existing LinkedIn article canonicals remain intact. The public Atlas link is explicitly labeled as requiring collaborator access.

## Validation

Run from this application directory:

```sh
npm test
npm run build
npm run verify:clinical
node scripts/verify-seo-build.cjs
npm run typecheck
```

The local checks passed with 106 tests and 99 generated static pages. Built-document verification covers headings, clinical links, tagged referral links, page metadata, all eleven module sitemap entries, utility indexing, and eighteen syndicated article canonicals.

Browser checks covered the homepage at 320, 390, 768, and 1440 pixels and Education/Science at 320, 390, 768, 1024, and 1440 pixels. No horizontal overflow was found. Homepage checks exercised the mobile menu, diagram selection/pause, explorer selection and keyboard navigation, reduced motion, and headline/primary CTA visibility without JavaScript. Education/Science in-page anchors resolve.

The local build used the nonfunctional integration placeholders documented in `CLINICAL-BRIEF-RELEASE.md`. Do not deploy those values. Login, databases, payments, outbound messages, and AI integrations were not exercised. Deployment should use the existing project's configured environment. Search ranking and real-user performance impacts require post-release measurement.
