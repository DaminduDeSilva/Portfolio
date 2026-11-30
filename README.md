# Damindu De Silva portfolio

An Ubuntu-inspired portfolio built with Next.js. The desktop opens `About_me.deb` and provides project files, achievements, a résumé viewer, technical skills, contact details, and a terminal.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

- `src/data/profile.ts`: contact details and certificate links
- `src/data/currentProjects.ts`: current project highlights
- `src/data/achievements.ts`: award certificates
- `public/resume.pdf`: résumé shown by the document viewer
- `src/components/apps/FileExplorerApp.tsx`: older project archive and file shortcuts

## Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

The production site is hosted on Netlify at [damindu.work](https://damindu.work). Build and deploy settings should use this Next.js project, not the old `dist` directory left by a previous build system.
