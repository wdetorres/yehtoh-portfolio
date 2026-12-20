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

Next.js prerenders the page with the App Router. The image viewer is the only client component. It uses a native dialog for modal focus and Escape handling. The layout uses Tailwind CSS and custom responsive styles.

| Change                             | Files                              |
| ---------------------------------- | ---------------------------------- |
| Introduction and client list       | [app/page.tsx](app/page.tsx)       |
| Still order and image descriptions | [app/stills.ts](app/stills.ts)     |
| Viewer controls                    | [app/gallery.tsx](app/gallery.tsx) |
| Contact links                      | [app/contact.tsx](app/contact.tsx) |
| Typography and spacing             | [app/globals.css](app/globals.css) |
| Fonts and link previews            | [app/layout.tsx](app/layout.tsx)   |

Save web-ready stills in `public/stills`. Each ID in the catalog matches a WebP filename without its extension. Featured portraits use 9∶16 framing and landscapes use 16∶9. Keep original exports outside the repository.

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
