

# arkon

hello! this is arkon.

## UI


>  01 __home/landing__
>
> ![UI Inspo](/public/ui-home.svg)
>
>available [here](https://www.figma.com/design/BlFECzsxgfghlsvIWDIac5/projects?node-id=3493-220&t=0U77eO7Fb2bdWq8D-4)


# brand

The [brand brief](/docs/brand.md)

## Development

The primary application uses the Next.js App Router, TypeScript and Sass. Install dependencies with `npm ci` and run `npm run dev`. Use Node.js 20.9 or newer. Set the public site origin in `SITE_URL` before building if it differs from https://arkonmade.com.

- Run `npm run lint` and `npm run typecheck` for static checks.
- Run `npm run build` followed by `npm start` to serve the production build.
- After building, run `npx playwright install chromium` once and `npm test`. To use installed Chrome instead, set `PLAYWRIGHT_CHANNEL=chrome`. Tests launch a separate production server on port 4317.

Routes and metadata live under `src/app`. Shared UI lives in `src/components`, content in `src/content` and global SCSS in `src/styles`. See [deployment notes](docs/integrations.md).

## Release checks

Run `npm run release:check` to lint, type-check, build, run the production browser suite and snapshot the source. Use `npm run backup` for just the local snapshot and restore comparison. See the [launch checklist](docs/launch.md) for the outstanding external steps.
