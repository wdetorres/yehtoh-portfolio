# Yehtoh

Portfolio for **Vincent Ivan Resare**, a video editor and colorist. The home page features eight frames. Open any frame to browse the full set of 18 with the arrow keys, touch gestures or thumbnails.

![Vincent Ivan Resare on a palm-lined street](public/images/share.jpg)

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The site uses local images and fonts. No API keys or environment files are needed.

## Implementation

Next.js prerenders the page with the App Router. The gallery is the only client-side feature. It uses a native dialog for modal focus and Escape handling. The layout uses Tailwind CSS and custom responsive styles.

| Change                            | Files                                      |
| --------------------------------- | ------------------------------------------ |
| Introduction and client list      | [app/page.tsx](app/page.tsx)               |
| Still order, captions and samples | [app/stills.ts](app/stills.ts)             |
| Viewer controls                   | [app/gallery.tsx](app/gallery.tsx)         |
| Interactive color study           | [app/frame-study.tsx](app/frame-study.tsx) |
| Waveform calculation              | [app/waveform.ts](app/waveform.ts)         |
| Lightbox layout                   | [app/viewer.css](app/viewer.css)           |
| Contact links                     | [app/contact.tsx](app/contact.tsx)         |
| Typography and spacing            | [app/globals.css](app/globals.css)         |
| Fonts and link previews           | [app/layout.tsx](app/layout.tsx)           |

Save web-ready stills in `public/stills`. Each ID in the catalog matches a WebP filename without its extension. Featured portraits use 9∶16 framing and landscapes use 16∶9. The two featured rows pair portraits with stacked landscapes. Keep original exports outside the repository.

### Color studies

Only the opened still shows its palette. Each of the five swatches maps to a point on the full frame. Hover or focus to preview a sample, select to pin it and select again to clear it. **Frame only** hides the details and thumbnail strip.

When replacing a frame, update its caption and sample points in the catalog. Coordinates are percentages from the top left. Read the hex values from the final WebP and order them from dark to light. The RGB waveform is drawn locally from a reduced copy of that image. Horizontal position follows the shot from left to right, vertical position shows channel levels, and brightness indicates how often each level occurs.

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

Import the repository into Vercel as a Next.js project with the default `vercel.app` domain. The canonical URL and social preview use Vercel’s production hostname. No custom DNS configuration is needed.

## Media

The artwork and stills belong to their respective rights holders. The brand marks identify clients. Please obtain permission before reusing these assets.
