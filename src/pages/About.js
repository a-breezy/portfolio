import React from "react";
import { profile } from "../data/site";
import { usePageTitle } from "../components/Layout";
import { ContactBand, Education, Eyebrow, Skills } from "../components/Sections";
import portrait from "../assets/img/homepage/profile.jpg";

const About = () => {
	usePageTitle("About");
	return (
		<>
			<section className="container section page-top about-page">
				<div>
					<Eyebrow>{profile.location}</Eyebrow>
					<h1>About</h1>
					{profile.bio.map((para) => (
						<p className="lede" key={para}>
							{para}
						</p>
					))}
				</div>
				<img className="portrait" src={portrait} alt={profile.name} />
			</section>
			<section className="container section">
				<h2>Education</h2>
				<Education />
			</section>
			<section className="container section">
				<h2>Skills</h2>
				<Skills />
			</section>
			<ContactBand />
		</>
	);
};

export default About;
