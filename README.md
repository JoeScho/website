# Joe Schofield

Personal bio site, live at https://joeschofield.vercel.app. Next.js (App Router) and Tailwind CSS, fully static.

- All copy lives in `src/data/profile.js`. Edit that file to update the site and the `/cv` page.
- `npm run dev` to work locally, `npm run lint` before committing (the pre-commit hook runs it too). Linting and formatting use [Biome](https://biomejs.dev/); `npm run lint:fix` applies its fixes and formatting.
- `npm run cv` saves the CV as `Joe Schofield CV.pdf` while `npm run dev` is running. Put `CV_PHONE` and `CV_EMAIL` in `.env.local` to include them; they never reach the public site.
- Press ⌘K / Ctrl+K on the site for the command menu.
