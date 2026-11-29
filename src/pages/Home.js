import React from "react";
import { Link } from "react-router-dom";
import projects from "../data/projects";
import { exploring, profile } from "../data/site";
import { scrollToId, usePageTitle } from "../components/Layout";
import {
	ContactBand,
	Education,
	Eyebrow,
	Skills,
	WorkRow,
} from "../components/Sections";
import portrait from "../assets/img/homepage/profile.jpg";

const Home = () => {
	usePageTitle();
	const featured = projects.filter((p) => p.featured).slice(0, 3);

	return (
		<>
			<section className="hero container">
				<div className="hero-text">
					<Eyebrow>
						{profile.role} · {profile.focus}
					</Eyebrow>
					<h1>{profile.headline}</h1>
					<p className="mission">{profile.mission}</p>
					<p className="lede">{profile.intro}</p>
					<div className="actions">
						<button
							type="button"
							className="btn btn-solid"
							onClick={() => scrollToId("selected-work")}
						>
							Selected work <span aria-hidden="true">↓</span>
						</button>
						<Link className="btn" to="/resume">
							Resume
						</Link>
					</div>
				</div>
				<img className="portrait" src={portrait} alt={profile.name} />
			</section>

			<section className="container section" id="selected-work">
				<div className="section-head">
					<h2>Selected work</h2>
					<Link className="text-link" to="/work">
						All projects <span aria-hidden="true">→</span>
					</Link>
				</div>
				{featured.map((p, i) => (
					<WorkRow project={p} index={i} key={p.slug} />
				))}
			</section>

			<section className="container section about-grid">
				<div>
					<h2>About</h2>
					{profile.bio.map((para) => (
						<p key={para}>{para}</p>
					))}
					<Link className="text-link" to="/about">
						More about me <span aria-hidden="true">→</span>
					</Link>
				</div>
				<div>
					<h2>Education</h2>
					<Education />
				</div>
			</section>

			<section className="container section exploring">
				<Eyebrow>Now exploring</Eyebrow>
				<h2>{exploring.title}</h2>
				<p className="lede">{exploring.text}</p>
				<ul className="tags">
					{exploring.tags.map((t) => (
						<li key={t}>{t}</li>
					))}
				</ul>
			</section>

			<section className="container section">
				<h2>Skills</h2>
				<Skills />
			</section>

			<ContactBand />
		</>
	);
};

export default Home;
