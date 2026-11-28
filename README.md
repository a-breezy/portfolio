# ambrosewilkinson.com

Portfolio of Ambrose Wilkinson: software engineer focused on wearable technology and AI.

Built with React (Create React App) and React Router, deployed to GitHub Pages.

## Run it

```sh
npm install
npm start        # dev server at http://localhost:3000
npm run build    # production build in build/
npm run deploy   # build and publish to GitHub Pages
```

## Where the content lives

All copy lives in `src/data/`, not in the page components.

| File | What it holds |
| --- | --- |
| `src/data/site.js` | Name, headline, intro, bio, links, education, skills |
| `src/data/projects.js` | Every project and its case study |
| `src/data/resume.js` | Experience and certificates for the Resume page |

Lines marked `COPY` are placeholders to rewrite.

## Add a project

1. Put a screenshot in `src/assets/img/dev/` and import it at the top of `src/data/projects.js`.
2. Add an object to the top of the `projects` array:

```js
{
	slug: "my-project",            // URL: /#/work/my-project
	title: "My Project",
	category: "Wearable",          // a filter appears once there are 2+ categories
	featured: true,                // shows in "Selected work" on the home page (first 3)
	outcome: "One line on what it does or proved.",
	summary: "A short overview, used when there is no full case study yet.",
	role: "What you did",
	timeline: "Jan – Apr 2026",
	stack: ["Python", "PyTorch"],
	links: { live: "https://...", repo: "https://github.com/..." },
	image: myProjectImage,

	// Optional case study. Each section appears only if filled in.
	problem: "Who it's for and what wasn't working.",
	prototype: "What you built and the key hardware/model choices.",
	decision: "The one decision you want credit for.",
	result: {
		text: "What worked, what didn't, what's next.",
		metrics: [{ label: "Latency", value: "40 ms" }], // real measurements only
	},
},
```

## Routing

The site uses `HashRouter` so deep links work on GitHub Pages (`/#/work/lets-eat`).
Plain `#anchor` links are read as routes, so in-page jumps use `scrollToId()` from
`src/components/Layout.js`.
