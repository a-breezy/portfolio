import React from "react";
import { Link } from "react-router-dom";
import projects from "../data/projects";
import { profile } from "../data/site";
import { certificates, experience } from "../data/resume";
import { usePageTitle } from "../components/Layout";
import { Education, Eyebrow, Skills } from "../components/Sections";

const Block = ({ title, children }) => (
	<section className="resume-block">
		<h2>{title}</h2>
		<div>{children}</div>
	</section>
);

const Resume = () => {
	usePageTitle("Resume");
	return (
		<div className="container section page-top resume">
			<Eyebrow>{profile.location}</Eyebrow>
			<h1>Resume</h1>
			<div className="actions">
				<a className="btn btn-solid" href={profile.resumePdf}>
					Download PDF
				</a>
				<Link className="btn" to="/contact">
					Contact me
				</Link>
			</div>

			<Block title="Education">
				<Education />
				{certificates.map((c) => (
					<div className="edu-item" key={c.name}>
						<h3>{c.name}</h3>
						<p>{c.school}</p>
						<p className="meta">{c.dates}</p>
					</div>
				))}
			</Block>

			<Block title="Skills">
				<Skills />
			</Block>

			<Block title="Projects">
				{projects.map((p) => (
					<div className="resume-item" key={p.slug}>
						<h3>
							<Link to={`/work/${p.slug}`}>{p.title}</Link>
						</h3>
						<p>{p.outcome || p.summary}</p>
						{p.role && <p className="meta-line">Role: {p.role}</p>}
					</div>
				))}
			</Block>

			<Block title="Experience">
				{experience.map((job) => (
					<div className="resume-item" key={job.org}>
						<h3>
							{job.org} <span className="muted">· {job.title}</span>
						</h3>
						<p className="meta">
							{job.place} · {job.dates}
						</p>
						<ul>
							{job.points.map((pt) => (
								<li key={pt}>{pt}</li>
							))}
						</ul>
					</div>
				))}
			</Block>
		</div>
	);
};

export default Resume;
