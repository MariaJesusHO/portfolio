# Maria Jesus Huaccha · Systems Engineering & Artificial Intelligence

[Visit my portfolio](https://mariajesusho-portfolio.vercel.app/) · [Research](https://mariajesusho-portfolio.vercel.app/research) · [LinkedIn](https://www.linkedin.com/in/maria-jesus-ho/)

I'm Maje, a Systems Engineering student at Universidad Peruana de Ciencias Aplicadas (UPC) in Lima, Peru, developing expertise in artificial intelligence, with substantial professional experience as a Senior UX Designer. In design, I often ask what someone needs to know to make a good decision. Lately, I've been asking the same question about learning agents.

## Selected work

| Project | Question explored |
| --- | --- |
| [GridRider](https://mariajesusho-portfolio.vercel.app/projects/rl-delivery-optimisation) | How much does a Q-learning delivery agent need to know? Across ten seeds, adding both addresses to the state raised mean return from 22.85 to 27.59. |
| [Credit Card Default Prediction](https://mariajesusho-portfolio.vercel.app/projects/credit-card-default-prediction) | Do MLP, LSTM and GRU networks beat Gradient Boosting, and how does the decision threshold change the balance between missed defaults and false alarms? |
| [UX Engineering Flow](https://mariajesusho-portfolio.vercel.app/projects/multi-agent-ux-flow) | How can specialised agents turn product context into reviewed React interfaces, with accessibility checks and human checkpoints? |
| [Data Analysis & Classification](https://mariajesusho-portfolio.vercel.app/projects/oxford-data-science) | What can visualisation reveal about the Linnerud and Wine datasets, and how does scaling affect classifier comparisons? |
| [ReFood Perú](https://mariajesusho-portfolio.vercel.app/projects/refood) | How might a marketplace connect people in Lima with nearby surplus meals? This academic prototype uses simulated data. |

Code and notebooks: [GridRider](https://github.com/MariaJesusHO/gridrider) · [credit risk notebooks and reproducibility audit](https://github.com/MariaJesusHO/credit-card-default-prediction) · [UX Engineering Flow](https://github.com/MariaJesusHO/ai-ux-engineering). Article: [When Reinforcement Learning Stops Improving](public/docs/reinforcement-learning-state-aliasing.pdf).

## How the site works

The site uses Next.js App Router, React, TypeScript and Tailwind CSS. Vercel hosts the production site.

- [Home](src/app/page.tsx) brings together featured projects, research, case studies and education.
- [Project data](src/lib/projects.ts) supplies the [project detail pages](src/app/projects/%5Bslug%5D/page.tsx). Each project has a unique slug and publication status.
- [Research](src/lib/research.ts) and [case studies](src/lib/case-studies.ts) have separate collections so a project can link to a longer investigation.
- Project figures live in `public/images/projects/<project>/` and come from the original notebooks and documents in each linked repository. Card illustrations are editorial, not charts: add a 16:9 file named after the project slug to `public/images/covers/` (for example `rl-delivery-optimisation.webp`) and the build picks it up through [`withCover`](src/lib/covers.ts).
- Project cards use the short `cardTitle` and `cardSummary` when set; detail pages and metadata keep the full title and summary.
- [Shared components](src/components) provide reusable interface elements. [Next.js configuration](next.config.ts) keeps older links working and redirects `/cv` to the public PDF when available. The CV's editable source and build steps are in [cv/](cv/README.md). The social sharing cover is `public/images/social-cover.jpg` (1200×630; PNG also works) and is added to the Open Graph and Twitter metadata at build time.

## Adding content

Content lives in TypeScript files in [`src/lib`](src/lib); pages reuse the components in [`src/components`](src/components). Nothing needs a redesign to add an entry.

### A project

1. Add an entry to [`src/lib/projects.ts`](src/lib/projects.ts) with a unique `slug`, `status: "draft"` while it is in progress, and a `displayOrder`. Use `cardTitle` and `cardSummary` for a shorter card; set `featured: true` to show it on Home (keep it to three).
2. For a short page, nothing else is needed: [`projects/[slug]`](src/app/projects/%5Bslug%5D/page.tsx) renders a standard page. For a full write-up, create `src/app/projects/<slug>/page.tsx` (copy an existing one such as `credit-card-default-prediction`) and add the slug to `dedicatedPages` in the `[slug]` page.
3. Change `status` to `"published"` when it is ready.

### A cover

Covers are 16:9 editorial illustrations for cards, with no embedded text; they never replace the figures inside a project. Export at 1600×900 (WebP) and save as `public/images/covers/<slug>.webp`. The build picks it up through [`withCover`](src/lib/covers.ts); no code change is needed.

| Project | File |
| --- | --- |
| GridRider | `public/images/covers/rl-delivery-optimisation.webp` |
| Credit Card Default Prediction | `public/images/covers/credit-card-default-prediction.webp` |
| UX Engineering Flow | `public/images/covers/multi-agent-ux-flow.webp` |
| Data Analysis & Classification (Oxford) | `public/images/covers/oxford-data-science.webp` |
| ReFood Perú | `public/images/covers/refood.webp` |

### Figures and screenshots

- Charts and diagrams from notebooks go in `public/images/projects/<project>/` and are placed with `<Figure>` from [`case-study.tsx`](src/components/case-study.tsx), giving `alt`, `caption` and the image's pixel `width` and `height`. Every figure opens in a lightbox.
- Images that will be supplied later (such as Figma exports) are declared in the case study's `figures` in [`src/lib/case-studies.ts`](src/lib/case-studies.ts) and placed with `<OptionalFigure>` or `<OptionalFigureRow>` from [`OptionalFigure.tsx`](src/components/OptionalFigure.tsx). Size is read from the file, and nothing renders until the file exists. A row stacks on small screens.
- Simple diagrams are inline SVG components that use the theme's CSS variables, so they work in light and dark mode (see [`FacilitaEcosystemDiagram.tsx`](src/components/FacilitaEcosystemDiagram.tsx)).

### A research article

Add an entry to [`src/lib/research.ts`](src/lib/research.ts) and create `src/app/research/<slug>/page.tsx`, following an existing article. PDFs go in `public/docs/`. Link the article from its project page, and back.

### A professional case study

Add an entry to [`src/lib/case-studies.ts`](src/lib/case-studies.ts) with `wip: true` until it is finished, and create `src/app/case-studies/<slug>/page.tsx` (see `facilita-peru`). Keep confidential material out of `public/`.

## Run locally

With Git, Node.js and npm installed, run the following commands.

```bash
git clone https://github.com/MariaJesusHO/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The build needs network access to download Google Fonts.

### Check a change

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

Before publishing, check that every file in `public/` is intended for direct download, including files that have no links on the site.

## License

The site code is licensed under the [MIT License](LICENSE). Case study text, images and design artefacts are © Maria Jesus Huaccha. All rights reserved.
