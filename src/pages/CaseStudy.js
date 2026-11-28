import React from "react";
import { Link, useParams } from "react-router-dom";
import projects, { getProject } from "../data/projects";
import { usePageTitle } from "../components/Layout";
import { Eyebrow } from "../components/Sections";
import NotFound from "./NotFound";

const Step = ({ label, children }) => (
	<section className="cs-step">
		<h2>{label}</h2>
		<div className="cs-body">{children}</div>
	</section>
);

const CaseStudy = () => {
	const { slug } = useParams();
	const project = getProject(slug);
	usePageTitle(project ? project.title : "Not found");
	if (!project) return <NotFound />;

	const i = projects.indexOf(project);
	const prev = projects[i - 1];
	const next = projects[i + 1];
	const { links = {}, result } = project;
	const hasStory = project.problem || project.prototype || result;

	return (
		<article className="container section page-top case-study">
			<Eyebrow>
				Case study · {project.category}
			</Eyebrow>
			<h1>{project.title}</h1>
			{project.outcome && <p className="lede">{project.outcome}</p>}

			<dl className="cs-meta">
				{project.role && (
					<div>
						<dt className="meta">Role</dt>
						<dd>{project.role}</dd>
					</div>
				)}
				{project.timeline && (
					<div>
						<dt className="meta">Timeline</dt>
						<dd>{project.timeline}</dd>
					</div>
				)}
				<div>
					<dt className="meta">Stack</dt>
					<dd>{project.stack.join(", ")}</dd>
				</div>
				{(links.live || links.repo) && (
					<div>
						<dt className="meta">Links</dt>
						<dd className="cs-links">
							{links.live && <a href={links.live}>Live site</a>}
							{links.repo && <a href={links.repo}>Source code</a>}
						</dd>
					</div>
				)}
			</dl>

			{project.image && (
				<img
					className="cs-hero"
					src={project.image}
					alt={`${project.title} screenshot`}
				/>
			)}

			{!hasStory && (
				<Step label="Overview">
					<p>{project.summary}</p>
				</Step>
			)}
			{project.problem && (
				<Step label="Problem">
					<p>{project.problem}</p>
				</Step>
			)}
			{project.prototype && (
				<Step label="Prototype">
					<p>{project.prototype}</p>
					{project.decision && (
						<blockquote className="cs-decision">{project.decision}</blockquote>
					)}
				</Step>
			)}
			{result && (
				<Step label="Result">
					{result.metrics && (
						<div className="cs-metrics">
							{result.metrics.map((m) => (
								<div key={m.label}>
									<span className="cs-metric-value">{m.value}</span>
									<span className="meta">{m.label}</span>
								</div>
							))}
						</div>
					)}
					{result.text && <p>{result.text}</p>}
				</Step>
			)}

			<nav className="cs-pager" aria-label="More projects">
				{prev ? (
					<Link to={`/work/${prev.slug}`}>
						<span className="meta">Previous</span>
						{prev.title}
					</Link>
				) : (
					<span />
				)}
				{next ? (
					<Link to={`/work/${next.slug}`} className="is-next">
						<span className="meta">Next</span>
						{next.title}
					</Link>
				) : (
					<Link to="/work" className="is-next">
						<span className="meta">Back to</span>
						All work
					</Link>
				)}
			</nav>
		</article>
	);
};

export default CaseStudy;
