import React from "react";
import { Link } from "react-router-dom";
import { usePageTitle } from "../components/Layout";

export const ThankYou = () => {
	usePageTitle("Thank you");
	return (
		<section className="container section page-top narrow">
			<h1>Thanks for reaching out.</h1>
			<p className="lede">Your message was sent. I'll get back to you soon.</p>
			<Link className="btn" to="/work">
				Back to my work
			</Link>
		</section>
	);
};

const NotFound = () => {
	usePageTitle("Not found");
	return (
		<section className="container section page-top narrow">
			<h1>That page doesn't exist.</h1>
			<p className="lede">The link may be out of date.</p>
			<Link className="btn" to="/">
				Go to the home page
			</Link>
		</section>
	);
};

export default NotFound;
