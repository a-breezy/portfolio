import React from "react";
import { Link } from "react-router-dom";
import { education, skills, profile } from "../data/site";

export const Eyebrow = ({ children }) => <p className="eyebrow">{children}</p>;

// One numbered row in the "Selected work" list.
export const WorkRow = ({ project, index }) => (
	<article
		className={[
			"work-row",
			index % 2 ? "is-flipped" : "",
			project.image ? "" : "no-image",
		].join(" ")}
	>
		<span className="work-num">{String(index + 1).padStart(2, "0")}</span>
		<div className="work-text">
			<p className="meta">{project.category}</p>
			<h3>
				<Link to={`/work/${project.slug}`}>{project.title}</Link>
			</h3>
			<p className="work-outcome">{project.outcome || project.summary}</p>
			<ul className="tags" aria-label="Stack">
				{project.stack.slice(0, 4).map((s) => (
					<li key={s}>{s}</li>
				))}
			</ul>
			<Link className="text-link" to={`/work/${project.slug}`}>
				Read case study <span aria-hidden="true">→</span>
			</Link>
		</div>
		{project.image && (
			<Link to={`/work/${project.slug}`} className="work-image" tabIndex={-1}>
				<img src={project.image} alt={`${project.title} screenshot`} />
			</Link>
		)}
	</article>
);

export const Education = () => (
	<div className="edu">
		{education.map((e) => (
			<div className="edu-item" key={e.school}>
				<h3>{e.degree}</h3>
				<p>{e.school}</p>
				<p className="meta">
					{e.dates} · {e.status}
				</p>
			</div>
		))}
	</div>
);

export const Skills = () => (
	<dl className="skills">
		{skills.map((g) => (
			<div key={g.group}>
				<dt className="meta">{g.group}</dt>
				<dd>{g.items.join(" · ")}</dd>
			</div>
		))}
	</dl>
);

export const ContactBand = () => (
	<section className="contact-band">
		<div className="container">
			{/* COPY: closing line */}
			<h2>Building something with wearables or AI?</h2>
			<p>I'm always glad to talk about projects, internships and ideas.</p>
			<div className="actions">
				<Link className="btn btn-solid" to="/contact">
					Get in touch
				</Link>
				<a className="btn" href={profile.links.linkedin}>
					LinkedIn
				</a>
				<a className="btn" href={profile.links.github}>
					GitHub
				</a>
			</div>
		</div>
	</section>
);
