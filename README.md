# Yehtoh

Portfolio for **Vincent Ivan Resare**, a video editor and colorist. The home page features up to eight frames. Open one to browse the full gallery with the arrow keys, touch gestures or thumbnails.

![Vincent Ivan Resare on a palm-lined street](public/images/share.jpg)

## Edit the portfolio

Open [Pages CMS](https://app.pagescms.org/) with the email that received the invitation. Choose **yehtoh-portfolio** and the **main** branch. Saving a content change starts a production build on Vercel.

- **Stills** lets you add an entry, upload a JPG, PNG or WebP, enter a title and image description, and optionally add a grading note. Drag entries into viewing order. Mark up to eight as **Featured** for the homepage. If you mark more, the first eight marked entries appear. If you mark none, the first eight appear.
- **Profile and contact** controls the introduction, name, role, contact links, avatar, photos, and link preview.
- **Clients** lets you add, remove and reorder logos. Use transparent artwork that reads well on black.

Choose the image inside the entry and save. Uploading to the media library alone leaves it out of the gallery. To retire a photo, remove its entry or replace its image and save before deleting the old file. Check the [live portfolio](https://yehtoh-portfolio.vercel.app) after the build finishes.

This repository is public. Upload only approved web exports without private metadata. Files can remain in Git history after removal. Stills support up to 10 MB and 50 megapixels each.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The site uses local images and fonts. No API keys or environment files are needed.

## Implementation

Next.js prerenders the page with the App Router. The gallery is the only client-side feature. It uses a native dialog for modal focus and Escape handling. The layout uses Tailwind CSS and custom responsive styles.

The [Pages CMS configuration](.pages.yml) maps editor forms to [content](content/). The site reads the files directly during static generation. No CMS credentials or runtime API calls are needed.

### Color studies

[Palette extraction](app/palette.ts) runs on the build server. It decodes each frame in its display orientation, groups sampled colors and picks five actual pixels in order of brightness. The [original stills](app/original-samples.ts) retain their curated sample locations by image content. Replacing a file automatically recalculates the palette, even if its name stays the same.

Open a still to see its palette. Hover or focus to preview a sample, select to pin it and select again to clear it. The browser draws an [RGB waveform](app/waveform.ts) from the image. **Frame only** hides the details and thumbnail strip.

The [Yehtoh wordmark](app/signature.tsx) draws once on page load. Visitors who prefer reduced motion see the completed lettering immediately.

## Checks

Install the browser engines once, then run the checks against a production build.

```sh
npx playwright install chromium webkit
npm run lint
npm run typecheck
npm run build
npm test
```

Playwright starts its own local server. The suite covers navigation, image loading and recovery, keyboard focus, and accessibility with axe. GitHub Actions runs the same checks for pull requests and pushes to `main`.

## Hosting

Vercel builds and publishes pushes to `main` using the default `vercel.app` domain. The canonical URL and social preview use Vercel’s production hostname. No custom DNS configuration is needed.

## Media

The artwork and stills belong to their respective rights holders. The brand marks identify clients. Please obtain permission before reusing these assets.
