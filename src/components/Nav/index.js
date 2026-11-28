import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";

let homeBanner = require("../../assets/img/homepage/home-banner.jpg");
let contactBanner = require("../../assets/img/homepage/contact-banner.jpg");
let resumeBanner = require("../../assets/img/homepage/resume-banner.jpg");
let projectsBanner = require("../../assets/img/homepage/projects-banner.jpg");

const Nav = (props) => {
	const { pages = [], currentPage, setCurrentPage } = props;
	const [banner, setBanner] = useState(null);
	const [linkColor, setLinkColor] = useState("");
	const { pathname } = useLocation();

	// keep the active page in sync with the URL (direct loads, back/forward)
	useEffect(() => {
		const match = pages.find((page) => `/${page.toLowerCase()}` === pathname);
		const next = match || (pathname === "/thankyou" ? "Contact" : pages[0]);
		if (next && next !== currentPage) setCurrentPage(next);
	}, [pathname, pages, currentPage, setCurrentPage]);

	useEffect(() => {
		if (currentPage === "Home") {
			document.title = "Ambrose Wilkinson";
			setBanner(homeBanner);
			setLinkColor("");
		} else {
			document.title = currentPage;
			if (currentPage === "Contact") {
				setBanner(contactBanner);
				setLinkColor("color-link");
			}
			if (currentPage === "Resume") {
				setBanner(resumeBanner);
				setLinkColor("");
			}
			if (currentPage === "Projects") {
				setBanner(projectsBanner);
				setLinkColor("color-link");
			}
		}
	}, [currentPage]);

	return (
		<div
			id="hero"
			style={{
				backgroundImage: `url(${banner})`,
			}}
		>
			<Container className="header">
				<Row className="nav">
					<Col>
						<Link to="/" className={`${linkColor} link`}>
							<h1
								className="text-center p-3"
								onClick={() => setCurrentPage(pages[0])}
							>
								Ambrose Wilkinson
							</h1>
						</Link>
					</Col>
					<Col>
						<nav className="text-center p-4">
							<div className="navlinks align-items-center">
								<Link
									to="/contact"
									className={`${linkColor} link px-2`}
									onClick={() => setCurrentPage(pages[1])}
								>
									Contact
								</Link>
								<Link
									to="/resume"
									className={`${linkColor} link px-2`}
									onClick={() => setCurrentPage(pages[2])}
								>
									Resume
								</Link>
								<Link
									to="/projects"
									className={`${linkColor} link px-2`}
									onClick={() => setCurrentPage(pages[3])}
								>
									Projects
								</Link>
							</div>
						</nav>
					</Col>
				</Row>
			</Container>
		</div>
	);
};

export default Nav;
