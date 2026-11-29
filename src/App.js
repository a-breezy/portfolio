import React from "react";
import { HashRouter as Router, Navigate, Route, Routes } from "react-router-dom";

import { Footer, Header, scrollToId } from "./components/Layout";
import Home from "./pages/Home";
import Work from "./pages/Work";
import CaseStudy from "./pages/CaseStudy";
import About from "./pages/About";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";
import PulsePreview from "./pages/PulsePreview";
import NotFound, { ThankYou } from "./pages/NotFound";

// HashRouter keeps deep links working on GitHub Pages.
function App() {
	return (
		<Router>
			<button
				type="button"
				className="skip-link"
				onClick={() => scrollToId("main")}
			>
				Skip to content
			</button>
			<Header />
			<main id="main" tabIndex={-1}>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/work" element={<Work />} />
					<Route path="/work/:slug" element={<CaseStudy />} />
					<Route path="/about" element={<About />} />
					<Route path="/resume" element={<Resume />} />
					<Route path="/contact" element={<Contact />} />
					<Route path="/thankyou" element={<ThankYou />} />
					<Route path="/lab/pulse" element={<PulsePreview />} />
					{/* old URL */}
					<Route path="/projects" element={<Navigate to="/work" replace />} />
					<Route path="*" element={<NotFound />} />
				</Routes>
			</main>
			<Footer />
		</Router>
	);
}

export default App;
