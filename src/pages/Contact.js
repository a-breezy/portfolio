import React, { useState } from "react";
import { profile } from "../data/site";
import { usePageTitle } from "../components/Layout";
import { Eyebrow } from "../components/Sections";

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const Contact = () => {
	usePageTitle("Contact");
	const [form, setForm] = useState({ name: "", email: "", message: "" });
	const [error, setError] = useState("");

	const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

	// Native submit to FormSubmit; only block it when a field is invalid.
	const onSubmit = (e) => {
		if (!form.name.trim() || !form.message.trim()) {
			e.preventDefault();
			setError("Please add your name and a message.");
		} else if (!emailOk(form.email)) {
			e.preventDefault();
			setError("That email address doesn't look right. Check it and try again.");
		} else {
			setError("");
		}
	};

	return (
		<section className="container section page-top contact">
			<div>
				<Eyebrow>Contact</Eyebrow>
				<h1>Get in touch</h1>
				{/* COPY */}
				<p className="lede">
					Questions about a project, an internship, or something you're building?
					Send a note and I'll reply as soon as I can.
				</p>
				<p className="contact-links">
					<a href={profile.links.linkedin}>LinkedIn</a>
					<a href={profile.links.github}>GitHub</a>
				</p>
			</div>

			<form
				className="contact-form"
				action="https://formsubmit.co/8b99b88dee7cf12a8ddd537aa2fa9861"
				method="POST"
				onSubmit={onSubmit}
				noValidate
			>
				<label htmlFor="cf-name">Name</label>
				<input
					id="cf-name"
					name="name"
					autoComplete="name"
					value={form.name}
					onChange={onChange}
					required
				/>
				<label htmlFor="cf-email">Email</label>
				<input
					id="cf-email"
					type="email"
					name="email"
					autoComplete="email"
					value={form.email}
					onChange={onChange}
					required
				/>
				<label htmlFor="cf-message">Message</label>
				<textarea
					id="cf-message"
					name="message"
					rows="6"
					value={form.message}
					onChange={onChange}
					required
				/>
				<input type="hidden" name="_subject" value="Portfolio contact" />
				<input
					type="hidden"
					name="_next"
					value="https://ambrosewilkinson.com/#/thankyou"
				/>
				<input type="text" name="_honey" className="visually-hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
				{error && (
					<p className="form-error" role="alert">
						{error}
					</p>
				)}
				<button className="btn btn-solid" type="submit">
					Send message
				</button>
			</form>
		</section>
	);
};

export default Contact;
