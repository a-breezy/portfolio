// Every project is one object. Add new work at the top of the list.
//
// Required: slug, title, category, summary, stack
// Optional: outcome, role, timeline, links, image, featured,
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
		slug: "lets-eat",
		title: "Let's Eat",
		category: "Web",
		featured: true,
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
		featured: true,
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
		featured: true,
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
