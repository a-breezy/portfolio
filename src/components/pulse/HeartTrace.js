import { useCallback, useEffect, useRef, useState } from "react";

const WINDOW_S = 5;

function g(d, mu, s, a) {
	const z = (d - mu) / s;
	return a * Math.exp(-z * z / 2);
}

// Synthesized PQRST shape summed over the recorded beats near time t.
function wave(t, replay) {
	const { beatAt, total, n, cum } = replay;
	const cycle = Math.floor(t / total);
	const tm = t - cycle * total;
	let lo = 0;
	let hi = n;
	while (lo < hi) {
		const m = (lo + hi) >> 1;
		if (cum[m] < tm - 0.6) lo = m + 1;
		else hi = m;
	}
	let v = 0;
	for (let k = cycle * n + lo - 1; beatAt(k) < t + 0.5; k++) {
		const d = t - beatAt(k);
		v +=
			g(d, -0.18, 0.025, 0.12) +
			g(d, -0.035, 0.01, -0.15) +
			g(d, 0, 0.011, 1) +
			g(d, 0.035, 0.012, -0.25) +
			g(d, 0.24, 0.05, 0.3);
	}
	return v;
}

function useMedia(query) {
	const [match, setMatch] = useState(
		() => typeof window !== "undefined" && window.matchMedia(query).matches
	);
	useEffect(() => {
		const mq = window.matchMedia(query);
		const on = () => setMatch(mq.matches);
		mq.addEventListener("change", on);
		on();
		return () => mq.removeEventListener("change", on);
	}, [query]);
	return match;
}

// Low-opacity ECG trace. Animates on desktop; draws one still frame on
// phones (max-width 760px) and with prefers-reduced-motion, to save battery.
export default function HeartTrace({ replay, className = "" }) {
	const canvas = useRef(null);
	const phone = useMedia("(max-width: 760px)");
	const reduced = useMedia("(prefers-reduced-motion: reduce)");
	const still = phone || reduced;
	const frozenAt = useRef(null);
	const replayRef = useRef(replay);
	replayRef.current = replay;

	const draw = useCallback((t) => {
		const c = canvas.current;
		if (!c) return;
		const dpr = window.devicePixelRatio || 1;
		const r = c.getBoundingClientRect();
		const w = Math.max(1, Math.round(r.width * dpr));
		const h = Math.max(1, Math.round(r.height * dpr));
		if (c.width !== w || c.height !== h) {
			c.width = w;
			c.height = h;
		}
		const ctx = c.getContext("2d");
		ctx.clearRect(0, 0, w, h);
		const color =
			getComputedStyle(document.documentElement).getPropertyValue("--pulse").trim() ||
			"#c2334d";
		ctx.strokeStyle = color;
		ctx.lineWidth = 1.6 * dpr;
		ctx.lineJoin = "round";
		ctx.beginPath();
		const rep = replayRef.current;
		for (let x = 0; x <= w; x += 2 * dpr) {
			const tt = t - WINDOW_S + (x / w) * WINDOW_S;
			const y = h * 0.6 - wave(tt, rep) * h * 0.3;
			if (x === 0) ctx.moveTo(x, y);
			else ctx.lineTo(x, y);
		}
		ctx.stroke();
	}, []);

	const animate = !still && replay.running;

	useEffect(() => {
		if (animate) {
			let raf;
			const loop = () => {
				draw(replayRef.current.getTime());
				raf = requestAnimationFrame(loop);
			};
			raf = requestAnimationFrame(loop);
			return () => cancelAnimationFrame(raf);
		}
		// Still frame: freeze at the time it was first drawn on a still device.
		if (still) {
			if (frozenAt.current == null) frozenAt.current = replayRef.current.getTime();
			draw(frozenAt.current);
		} else {
			draw(replayRef.current.getTime());
		}
		return undefined;
	}, [animate, still, draw]);

	// Redraw on resize and theme change when not animating.
	useEffect(() => {
		const redraw = () => {
			if (!animate) draw(still ? frozenAt.current ?? replayRef.current.getTime() : replayRef.current.getTime());
		};
		const ro = new ResizeObserver(redraw);
		ro.observe(canvas.current);
		const mq = window.matchMedia("(prefers-color-scheme: dark)");
		mq.addEventListener("change", redraw);
		return () => {
			ro.disconnect();
			mq.removeEventListener("change", redraw);
		};
	}, [animate, still, draw]);

	return <canvas ref={canvas} className={`pulse-trace ${className}`.trim()} aria-hidden="true" />;
}
