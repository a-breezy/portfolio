import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const RECENT = 24;
const RMSSD_N = 30;

function reducedMotion() {
	return (
		typeof window !== "undefined" &&
		window.matchMedia &&
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}

export function rmssd(list) {
	if (list.length < 2) return 0;
	let s = 0;
	for (let i = 1; i < list.length; i++) {
		const d = list[i] - list[i - 1];
		s += d * d;
	}
	return Math.sqrt(s / (list.length - 1));
}

// Replays R-R intervals (ms) in real time, looping.
// Beat k happens at beatAt(k) seconds; the interval ending at beat k is rr[k-1].
export default function useHeartReplay(rr) {
	const n = rr.length;
	const { cum, total } = useMemo(() => {
		const c = [0];
		for (let i = 0; i < n - 1; i++) c.push(c[i] + rr[i] / 1000);
		return { cum: c, total: c[n - 1] + rr[n - 1] / 1000 };
	}, [rr, n]);

	const beatAt = useCallback(
		(k) => Math.floor(k / n) * total + cum[((k % n) + n) % n],
		[n, total, cum]
	);

	const start = 30; // begin far enough in to have a full history
	const [beat, setBeat] = useState(start);
	const [paused, setPaused] = useState(reducedMotion);
	const [hidden, setHidden] = useState(
		typeof document !== "undefined" && document.visibilityState === "hidden"
	);
	const running = !paused && !hidden;

	// Replay clock: base seconds plus time elapsed since the last resume.
	const clock = useRef({ base: beatAt(start) + 0.02, since: null });
	const getTime = useCallback(() => {
		const c = clock.current;
		return c.since == null ? c.base : c.base + (performance.now() - c.since) / 1000;
	}, []);

	useEffect(() => {
		const onVis = () => setHidden(document.visibilityState === "hidden");
		document.addEventListener("visibilitychange", onVis);
		return () => document.removeEventListener("visibilitychange", onVis);
	}, []);

	useEffect(() => {
		if (!running) return undefined;
		const c = clock.current;
		c.since = performance.now();
		let timer;
		// latest beat index at or before the current time
		const t0 = c.base;
		let k = Math.floor(t0 / total) * n;
		while (beatAt(k + 1) <= t0) k++;
		setBeat(k);
		const schedule = () => {
			const delay = Math.max(0, (beatAt(k + 1) - getTime()) * 1000);
			timer = setTimeout(() => {
				k += 1;
				setBeat(k);
				schedule();
			}, delay);
		};
		schedule();
		return () => {
			clearTimeout(timer);
			c.base = getTime();
			c.since = null;
		};
	}, [running, beatAt, getTime, n, total]);

	const toggle = useCallback(() => setPaused((p) => !p), []);

	const recent = useMemo(() => {
		const out = [];
		for (let j = RECENT; j >= 1; j--) out.push(rr[(((beat - j) % n) + n) % n]);
		return out;
	}, [beat, rr, n]);
	const lastRR = recent[recent.length - 1];
	const bpm = Math.round(60000 / lastRR);
	const rmssdMs = useMemo(() => {
		const out = [];
		for (let j = RMSSD_N; j >= 1; j--) out.push(rr[(((beat - j) % n) + n) % n]);
		return Math.round(rmssd(out));
	}, [beat, rr, n]);

	return {
		bpm,
		lastRR,
		recent,
		rmssd: rmssdMs,
		beat,
		paused,
		running,
		toggle,
		getTime,
		beatAt,
		cum,
		total,
		n,
	};
}
