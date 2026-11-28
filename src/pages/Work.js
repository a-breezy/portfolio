import React, { useState } from "react";
import projects from "../data/projects";
import { usePageTitle } from "../components/Layout";
import { Eyebrow, WorkRow } from "../components/Sections";

const Work = () => {
	usePageTitle("Work");
	const categories = ["All", ...new Set(projects.map((p) => p.category))];
	const [filter, setFilter] = useState("All");
	const shown =
		filter === "All" ? projects : projects.filter((p) => p.category === filter);

	return (
		<section className="container section page-top">
			<Eyebrow>Projects</Eyebrow>
			<h1>Work</h1>
			{/* COPY: one-line intro */}
			<p className="lede">
				Projects I've built, newest first. Each one links to a short case study.
			</p>
			{categories.length > 2 && (
				<div className="filters" role="group" aria-label="Filter by category">
					{categories.map((c) => (
						<button
							key={c}
							type="button"
							aria-pressed={filter === c}
							onClick={() => setFilter(c)}
						>
							{c}
						</button>
					))}
				</div>
			)}
			{shown.map((p, i) => (
				<WorkRow project={p} index={i} key={p.slug} />
			))}
		</section>
	);
};

export default Work;
