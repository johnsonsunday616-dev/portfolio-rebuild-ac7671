# Project Guide

This is a static Vite portfolio. Use React and TypeScript for component logic, React Router for routes, and the shared custom CSS tokens for the visual system. Do not add a server to handle enquiries; Netlify Forms reads the schema in `public/__forms.html`. Keep that schema aligned with the form in `src/Pages.tsx`.

- `src/Home.tsx` composes the landing page and shared space panels. `src/Pages.tsx` provides the interior routes. `src/App.tsx` owns the navigation, route focus, scroll motion, and client metadata.
- `src/components/` contains reusable UI, media, carousel, and 3D components. Use the shared media previews rather than adding competing autoplay videos. Keep embeds click-to-load and honour reduced-motion preferences.
- `src/data/` is the source of truth for the four services, projects, quick items, site copy, tools, and metadata. Use the service IDs to associate projects with spaces; the editing space’s route segment is `video-editing` while its ID is `ai-video-editing`.
- `public/work/<slug>/` holds original portfolio media prepared for the web. Use meaningful alt text, dimensioned posters, and verified project details. Keep placeholders out of the project index and do not add unconfirmed numerical results, client identities, or testimonials.
- `scripts/static.mjs` runs after Vite bundles, creates crawler-friendly metadata for each known route, and checks media and explicit project references. The Netlify publish directory is `dist`.

Prefer named components, descriptive identifiers, and data-driven rendering. Use `src/styles.css` for custom styling; maintain plum/lavender contrast and the signature accent for each space. Keep layering and animation scoped, give controls keyboard and focus states, and provide mobile fallbacks for interaction and WebGL.
