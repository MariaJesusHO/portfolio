# Maria-Jesus Huaccha · Systems Engineering & Applied AI

[Visit my portfolio](https://mariajesusho-portfolio.vercel.app/) · [Research](https://mariajesusho-portfolio.vercel.app/research) · [LinkedIn](https://www.linkedin.com/in/maria-jesus-ho/)

I'm Maje, a Systems Engineering student at Universidad Peruana de Ciencias Aplicadas (UPC) in Lima, Peru, and a Product & UX Designer. I study how intelligent systems learn and make decisions. My background in human-computer interaction shapes the questions I ask about those decisions and how people use them.

## Selected work

| Project | Question explored |
| --- | --- |
| [Credit card default prediction](https://mariajesusho-portfolio.vercel.app/projects/credit-card-default-prediction) | How do supervised models and neural networks compare, and how does the decision threshold change the balance between missed defaults and false alarms? |
| [Delivery route optimisation](https://mariajesusho-portfolio.vercel.app/projects/rl-delivery-optimisation) | What happens when two situations that require different actions look identical to a Q-learning agent? |
| [Data analysis and classification](https://mariajesusho-portfolio.vercel.app/projects/oxford-data-science) | What can visualisation reveal about the Linnerud and Wine datasets, and how does scaling affect classifier comparisons? |
| [Multi-agent UX engineering](https://mariajesusho-portfolio.vercel.app/projects/multi-agent-ux-flow) | How can specialised agents generate and validate React components while keeping a designer involved in review? |
| [ReFood Perú](https://mariajesusho-portfolio.vercel.app/projects/refood) | How might a marketplace connect people in Lima with nearby surplus meals? This academic prototype uses simulated data. |

For a closer look at the experiments, explore the [credit risk notebooks and reproducibility audit](https://github.com/MariaJesusHO/credit-card-default-prediction) or read [When Reinforcement Learning Stops Improving](public/docs/reinforcement-learning-state-aliasing.pdf).

## How the site works

The site uses Next.js App Router, React, TypeScript and Tailwind CSS. Vercel hosts the production site.

- [Home](src/app/page.tsx) brings together featured projects, research, case studies and education.
- [Project data](src/lib/projects.ts) supplies the [project detail pages](src/app/projects/%5Bslug%5D/page.tsx). Each project has a unique slug and publication status.
- [Research](src/lib/research.ts) and [case studies](src/lib/case-studies.ts) have separate collections so a project can link to a longer investigation.
- [Shared components](src/components) provide reusable interface elements. [Next.js configuration](next.config.ts) keeps older links working and redirects `/cv` to the public PDF when available.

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

The site code is licensed under the [MIT License](LICENSE). Case study text, images and design artefacts are © Maria-Jesus Huaccha. All rights reserved.
