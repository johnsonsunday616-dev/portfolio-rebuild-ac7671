# Johnson Sunday — Creative Portfolio

A motion-led portfolio for Johnson Sunday’s AI video creation, AI video editing, social media management, and Meta Ads work. The site uses React, TypeScript, Vite, React Router, Tailwind CSS, GSAP/ScrollTrigger, Lenis, Framer Motion, and lazy-loaded React Three Fiber. It ships as static files; enquiry submissions go to Netlify Forms.

## Run and deploy

Use Node 22. With dependencies installed using `npm ci`, start `npm run dev`. For contact-form testing, use `netlify dev --port 8889` on the linked project or submit from a deployed preview. The local Vite server does not process Netlify Forms.

Netlify installs the locked dependencies with `npm ci --include=dev` before running `npm run build`, so the TypeScript, Vite, and Tailwind build tools are available even when the deploy starts without `node_modules`. It publishes `dist` and falls back to the React router for paths without a static file. The build gives known routes their own HTML metadata, generates the sitemap and robots file, and checks that local media and explicit next-project targets exist. The configured production URL is `https://portfolio-rebuild-ac7671.netlify.app`. If moving to a different domain, update `siteUrl` in `src/data/site.ts` before deploying. Open Manage and search for 'Forms' to view project enquiries.

## Update the portfolio

- **Case study:** Drop files under `public/work/<slug>/` and add an entry to `src/data/projects.ts`. Copy an existing entry or adapt the unpublished templates there. One project can list several service IDs. The matching spaces, project counts, featured list, filters, next-project links, sitemap, and share metadata derive from that data. Featured projects are the first eight entries.
- **Quick item:** Add an object to `src/data/portfolio-items.ts` with `space`, `type`, `src`, and its tools or platform when known. Quick items appear in the relevant space and work index and open in a media lightbox; they do not create case-study routes.
- **Media:** Use WebP/AVIF images and compressed MP4s with matching posters. Set `vertical: true` for portrait video and include an optional WebVTT caption file for spoken content. `VideoSource` also supports direct media URLs and YouTube/Vimeo IDs. Embedded players appear only after a visitor opens a video.
- **Look and motion:** Edit colour and font tokens in `src/styles.css`; edit slide headlines, promises, featured projects, and tool chips in `src/data/site.ts`. Scene layouts and slider timing live in `src/components/Hero.tsx`.
- **Contacts and CV:** Contact links, social profiles, the experience timeline and the CV path are managed in `src/data/site.ts`. To enable CV downloads, upload `public/cv.pdf` and set `cvUrl` to `/cv.pdf`.

## Fill in before publishing additional details

- Instagram, TikTok, YouTube, LinkedIn, and Facebook profile URLs. Unprovided profiles are not linked.
- A CV PDF and timeline entries: role, employer or “Freelance,” dates, and a one-line achievement for each entry.
- Project-specific approved client names, dates, tools, and platforms where missing; captions for spoken video where available.
- A Meta Ads case study: confirmed client permission, industry, dates, goal, strategy, results, ad creative and approved Ads Manager screenshots, and verified spend, reach, CTR, CPA, and ROAS.
- A video editing comparison: matching approved raw and finished frames/footage, editing software, and platform.
- Only if verified: the proposed AI videos created and Meta campaigns run figures. Only if supplied with permission: real testimonials. Neither is displayed as a claim now.
