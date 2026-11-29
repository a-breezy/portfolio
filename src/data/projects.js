// Every project is one object. Add new work at the top of the list.
//
// Required: slug, title, category, summary, stack
// Optional: outcome, role, timeline, links, image, featured, archive,
//           problem, prototype, decision, result { text, metrics: [{label, value}] }
//
// The case-study page shows only the sections a project has, so a project can
// start with just a summary and grow into a full problem / prototype / result
// write-up later. Only add metrics that come from real measurements.
import letsEat from "../assets/img/dev/letsEat.png";
import moodRng from "../assets/img/dev/moodRng.png";
import kitchenSink from "../assets/img/dev/kitchenSink.png";
import saveTheSteer from "../assets/img/dev/saveTheSteer.png";

const projects = [
	{
		slug: "oura-ml",
		title: "Alcohol, Habits & My Heart Data",
		category: "Wearable + AI",
		featured: true,
		outcome: "Finds how drinking shows up in my Oura heart rate, HRV and sleep data.",
		summary:
			"An analysis of six years of my own Oura ring data (heart rate, HRV, sleep, stress and activity) alongside self-reported habit tags such as alcohol and late meals. Part 1 compares tagged nights with a personal baseline using statistics; Part 2 trains classifiers to recognize drinking nights from the same data.",
		role: "Author",
		timeline: "CSc 301 Scientific Programming & CSc 447 Machine Learning, CCNY",
		stack: ["Python", "Jupyter", "pandas", "NumPy", "SciPy", "scikit-learn"],
		links: { repo: "https://github.com/a-breezy/Oura-ML" },
		problem:
			"Oura recognizes physical activity but doesn't flag habits like drinking. How do those habits show up in heart rate, HRV and sleep, and for how long?",
		prototype:
			"Each night is compared with a personal baseline, and tagged drinking nights are compared with control nights using Welch t-tests and Cohen's d. Logistic regression and a random forest are then trained on a time-ordered split (train before 2024, test from 2024 on) to classify drinking nights.",
		result: {
			text: "On a night of drinking, heart rate rose by about 6.7 bpm and HRV fell by about 18 ms. In the 2024+ test set (836 nights, 27 of them drinking nights), a logistic regression using only heart rate and HRV caught 23 of the 27, with 154 false alarms.",
			metrics: [
				{ label: "Nights analyzed", value: "1,657" },
				{ label: "Heart rate, drinking night", value: "+6.7 bpm" },
				{ label: "HRV, drinking night", value: "−18 ms" },
				{ label: "Recall (logistic regression)", value: "0.85" },
			],
		},
	},
	{
		slug: "limber",
		title: "Limber",
		category: "Health",
		featured: true,
		outcome: "Builds a stretching routine for where you hurt and coaches you through it.",
		summary:
			"A mobile-first web app that asks where it hurts and how you live, then builds a short stretching and mobility routine. Each movement is coached one at a time with an animation, timer, breathing cues and form tips. Limber is a wellness tool, not medical advice.",
		stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Dexie (IndexedDB)", "Zod"],
		links: { repo: "https://github.com/a-breezy/limber" },
		problem:
			"People want to stretch and feel better but forget which stretches to do, don't know which movements target the area that hurts, and aren't sure they're doing them right.",
		prototype:
			"An onboarding questionnaire (pain map, red-flag safety screen, lifestyle, mobility self-check) feeds a rule-based routine generator. A guided session player shows one exercise per screen with a looping animation, countdowns and form cues.",
	},
	{
		slug: "ai-bookstore",
		title: "AI Bookstore",
		category: "AI",
		featured: true,
		outcome: "A desktop bookstore you can browse, order from and chat with a local AI about.",
		summary:
			"A five-person CCNY software engineering project (Fall 2026) to build an AI-enabled, multimodal bookstore. The desktop prototype has local accounts, checkout without payment, order tracking, an AI chat about the catalogue, and an experimental face-recognition login.",
		role: "One of five team members",
		timeline: "Fall 2026, CCNY Software Engineering",
		stack: ["Python", "PySide6 (Qt)", "Ollama (local LLM)", "OpenCV", "YOLO", "YuNet / SFace"],
		links: { repo: "https://github.com/a-breezy/ANJS_proj" },
		prototype:
			"Accounts and orders are saved to a local store with salted, hashed passwords. The AI chat runs a local LLM through Ollama that knows the catalogue and, when you're signed in, your purchases. The face login detects a face with YOLO, finds landmarks with YuNet and matches with SFace; the team documents it as a prototype, not production authentication.",
		result: {
			text: "The prototype ships 100 public-domain books from Project Gutenberg across 12 shelves.",
		},
	},
	{
		slug: "lets-eat",
		title: "Let's Eat",
		category: "Web",
		archive: true,
		outcome: "Picks a nearby restaurant for you and plots it on a map.",
		summary:
			"A restaurant randomizer. Users enter their location, the Yelp Fusion API returns a random restaurant nearby, and the result is plotted on a Google Map to show where to get their next meal.",
		role: "Front-end JavaScript logic; led team discussions and managed deadlines",
		stack: ["JavaScript", "Bulma", "Google Maps API", "Yelp Fusion API", "Express"],
		links: {
			live: "https://a-breezy.github.io/LetsEat",
			repo: "https://github.com/a-breezy/LetsEat",
		},
		image: letsEat,
	},
	{
		slug: "moodrng",
		title: "MoodRng",
		category: "Web",
		archive: true,
		outcome: "Charts mood against diet, exercise and sleep to surface habits.",
		summary:
			"A mood-tracking web app. Users log mood, diet, exercise and sleep, and the app graphs the data over time with D3.js, color-coding each entry by mood so users can see which habits line up with their happiest days.",
		stack: ["D3.js", "JavaScript", "Express", "Handlebars", "MySQL", "Sequelize"],
		links: { repo: "https://github.com/a-breezy/MoodRng" },
		image: moodRng,
	},
	{
		slug: "kitchen-sink",
		title: "Kitchen Sink",
		category: "Web",
		archive: true,
		outcome: "Find recipes from the ingredients already in your kitchen.",
		summary:
			"A recipe creation and sharing app. Users create recipes and add ingredients, which can later be searched, so they can find something to cook with what they have on hand.",
		role: "Created Mongoose models, styled the CSS and facilitated group meetings",
		stack: ["React", "GraphQL", "Apollo", "MongoDB", "Express", "JWT"],
		links: { repo: "https://github.com/antger78/kitchen_sink" },
		image: kitchenSink,
	},
	{
		slug: "save-the-steer",
		title: "Save the Steer",
		category: "Web",
		archive: true,
		outcome: "A budget tracker that keeps working offline.",
		summary:
			"A progressive web app to track your budget regardless of internet connectivity.",
		role: "Built the back end and refactored the app into a PWA",
		stack: ["JavaScript", "Express", "Node.js", "MongoDB", "Service Workers"],
		links: { repo: "https://github.com/a-breezy/save-the-steer" },
		image: saveTheSteer,
	},
];

export default projects;

export const getProject = (slug) => projects.find((p) => p.slug === slug);
