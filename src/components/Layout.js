import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { profile } from "../data/site";

const navItems = [
	{ to: "/work", label: "Work" },
	{ to: "/about", label: "About" },
	{ to: "/resume", label: "Resume" },
	{ to: "/contact", label: "Contact" },
];

export const Header = () => {
	const [open, setOpen] = useState(false);
	const { pathname } = useLocation();

	// close the mobile menu and return to the top on every route change
	useEffect(() => {
		setOpen(false);
		window.scrollTo(0, 0);
	}, [pathname]);

	return (
		<header className="site-header">
			<div className="container header-inner">
				<Link to="/" className="wordmark">
					{profile.name}
				</Link>
				<button
					type="button"
					className="menu-toggle"
					aria-expanded={open}
					aria-controls="site-nav"
					onClick={() => setOpen(!open)}
				>
					{open ? "Close" : "Menu"}
				</button>
				<nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"}>
					{navItems.map((item) => (
						<NavLink key={item.to} to={item.to}>
							{item.label}
						</NavLink>
					))}
				</nav>
			</div>
		</header>
	);
};

export const Footer = () => (
	<footer className="site-footer">
		<div className="container footer-inner">
			<span>
				© {new Date().getFullYear()} {profile.name}
			</span>
			<span className="footer-links">
				<a href={profile.links.github}>GitHub</a>
				<a href={profile.links.linkedin}>LinkedIn</a>
			</span>
		</div>
	</footer>
);

export const usePageTitle = (title) => {
	useEffect(() => {
		document.title = title ? `${title} · ${profile.name}` : profile.name;
	}, [title]);
};

// In-page jumps. Plain "#id" links would be read as routes by HashRouter.
export const scrollToId = (id) => {
	const el = document.getElementById(id);
	if (!el) return;
	el.scrollIntoView({ behavior: "smooth", block: "start" });
	if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
	el.focus({ preventScroll: true });
};
