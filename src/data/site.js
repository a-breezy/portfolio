// Site-wide content. Edit copy here rather than in the page components.
// Lines marked COPY are placeholders to be rewritten.
import resumePdf from "../assets/resume/a.wilkinson.resume.pdf";

export const profile = {
	name: "Ambrose Wilkinson",
	role: "Software Engineer",
	focus: "Wearable technology & AI",
	location: "New York, NY",
	mission:
		"Striving to help people live happier, healthier and longer by innovating at the intersection of technology and health.",
	// COPY: hero statement
	headline:
		"Software engineer building at the intersection of wearable technology and AI.",
	// COPY: one or two supporting sentences
	intro:
		"I'm studying Computer Science at The City College of New York. This site is where I document the projects I'm building.",
	// COPY: short bio, one string per paragraph
	bio: [
		"Before computer science, I studied English and Sociology at Hunter College. I spend my time now on software for wearable devices and on applied AI.",
	],
	links: {
		github: "https://github.com/a-breezy",
		linkedin: "https://www.linkedin.com/in/ambrose-wilkinson/",
	},
	resumePdf,
};

// "Now exploring" tile. Kept deliberately light on detail.
export const exploring = {
	title: "A tool for first responders",
	text: "I'm developing a solution for first responders through the Zahn Innovation Center's incubator program at CCNY, starting Spring 2027. More to share as it takes shape.",
	tags: ["Zahn Innovation Center", "Spring 2027"],
};

export const education = [
	{
		school: "The City College of New York",
		degree: "B.S. Computer Science",
		dates: "Expected January 2028",
		status: "In progress",
		// Coursework shown in the skills & coursework tile. Add terms when known.
		courses: ["Machine Learning", "Algorithms", "Zahn Innovation Incubator"],
	},
	{
		school: "Hunter College, New York",
		degree: "B.A. English and Sociology",
		dates: "2012 – 2016",
		status: "Completed",
	},
];

// Provisional: trimmed from the old list. Replace once the new resume is in.
export const skills = [
	{ group: "Languages", items: ["Python", "JavaScript", "SQL", "HTML & CSS"] },
	{ group: "Web", items: ["React", "Node.js", "Express"] },
	{ group: "Data", items: ["MongoDB", "MySQL", "GraphQL"] },
	{ group: "Tools", items: ["Git"] },
];
