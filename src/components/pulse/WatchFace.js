import { useEffect, useState } from "react";
import "./pulse.css";
import heart, { DataLabel } from "./heartData";

// Original rugged-outdoor-watch styling: octagonal case, round monochrome
// display, small inset sub-window at upper right, side buttons.

const SEGMENTS = {
	0: "abcdef",
	1: "bc",
	2: "abged",
	3: "abgcd",
	4: "fgbc",
	5: "afgcd",
	6: "afgedc",
	7: "abc",
	8: "abcdefg",
	9: "abcdfg",
};

function hz(x, y, len, t) {
	return [
		[x, y + t / 2],
		[x + t / 2, y],
		[x + len - t / 2, y],
		[x + len, y + t / 2],
		[x + len - t / 2, y + t],
		[x + t / 2, y + t],
	];
}
function vt(x, y, len, t) {
	return [
		[x + t / 2, y],
		[x + t, y + t / 2],
		[x + t, y + len - t / 2],
		[x + t / 2, y + len],
		[x, y + len - t / 2],
		[x, y + t / 2],
	];
}
const pts = (p) => p.map((q) => q.join(",")).join(" ");

function Digit({ ch, x, y, w, h, t }) {
	const half = h / 2 + t / 2;
	const shapes = {
		a: hz(x, y, w, t),
		g: hz(x, y + h / 2 - t / 2, w, t),
		d: hz(x, y + h - t, w, t),
		f: vt(x, y, half, t),
		b: vt(x + w - t, y, half, t),
		e: vt(x, y + h / 2 - t / 2, half, t),
		c: vt(x + w - t, y + h / 2 - t / 2, half, t),
	};
	const on = SEGMENTS[ch] || "";
	return (
		<g>
			{Object.keys(shapes).map((k) => (
				<polygon
					key={k}
					points={pts(shapes[k])}
					className={on.includes(k) ? "wf-seg wf-on" : "wf-seg"}
				/>
			))}
		</g>
	);
}

const pad = (n) => String(n).padStart(2, "0");
const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

function useNow() {
	const [now, setNow] = useState(() => new Date());
	useEffect(() => {
		const id = setInterval(() => setNow(new Date()), 1000);
		return () => clearInterval(id);
	}, []);
	return now;
}

function Graph({ recent }) {
	if (!recent || recent.length < 2) return null;
	const bpms = recent.map((r) => 60000 / r);
	const lo = Math.min(...bpms) - 2;
	const hi = Math.max(...bpms) + 2;
	const x0 = 100;
	const w = 100;
	const y0 = 213;
	const h = 18;
	const line = bpms
		.map((b, i) => {
			const x = x0 + (i / (bpms.length - 1)) * w;
			const y = y0 + h - ((b - lo) / (hi - lo)) * h;
			return `${x.toFixed(1)},${y.toFixed(1)}`;
		})
		.join(" ");
	return (
		<g>
			<line x1={x0} x2={x0 + w} y1={y0 + h + 3} y2={y0 + h + 3} className="wf-ghostline" />
			<polyline points={line} className="wf-graph" />
		</g>
	);
}

export default function WatchFace({
	bpm = 72,
	beatKey = 0,
	size = 320,
	recent,
	data = heart,
	showLabel = true,
	name = "Ambrose Wilkinson",
}) {
	const now = useNow();
	const hh = pad(now.getHours());
	const mm = pad(now.getMinutes());
	const bpmText = String(Math.min(999, Math.max(0, Math.round(bpm))));
	const src = data.source === "recorded" ? "recorded" : "simulated";
	const label = `Watch face showing ${Math.round(bpm)} bpm, ${src} data`;

	const T = { w: 26, h: 42, t: 6 };
	const timeX = [82, 114, 160, 192];
	const bpmDigits = bpmText.padStart(3, " ").split("");
	const buttons = [
		[8, 80, "l"],
		[8, 205, "l"],
		[270, 62, "r"],
		[270, 140, "r"],
		[270, 218, "r"],
	];

	return (
		<figure className="watch" style={{ "--watch-size": `${size}px` }}>
			<svg viewBox="0 0 300 300" role="img" aria-label={label} className="watch-svg">
				<defs>
					<clipPath id="wf-clip">
						<circle cx="150" cy="150" r="108" />
					</clipPath>
				</defs>
				{buttons.map(([x, y, side]) => (
					<g key={`${side}${y}`}>
						<rect x={x} y={y} width="22" height="22" rx="4" className="wf-button" />
						<line x1={x + 5} x2={x + 5} y1={y + 4} y2={y + 18} className="wf-button-grip" />
						<line x1={x + 11} x2={x + 11} y1={y + 4} y2={y + 18} className="wf-button-grip" />
					</g>
				))}
				<polygon
					points="76,16 224,16 284,76 284,224 224,284 76,284 16,224 16,76"
					className="wf-case"
				/>
				<polygon
					points="82,28 218,28 272,82 272,218 218,272 82,272 28,218 28,82"
					className="wf-case-inner"
				/>
				{[[44, 44], [256, 44], [44, 256], [256, 256]].map(([x, y]) => (
					<g key={`${x}${y}`}>
						<circle cx={x} cy={y} r="6" className="wf-screw" />
						<line x1={x - 3.5} x2={x + 3.5} y1={y} y2={y} className="wf-screw-slot" />
					</g>
				))}
				<circle cx="150" cy="150" r="124" className="wf-bezel" />
				{Array.from({ length: 12 }, (_, i) => (
					<line
						key={i}
						x1="150"
						x2="150"
						y1="29"
						y2={i % 3 === 0 ? 40 : 35}
						transform={`rotate(${i * 30} 150 150)`}
						className="wf-tick"
					/>
				))}
				<circle cx="150" cy="150" r="110" className="wf-lens" />

				<g clipPath="url(#wf-clip)">
					<rect x="30" y="30" width="240" height="240" className="wf-lcd" />

					<text x="64" y="114" className="wf-small">
						{DAYS[now.getDay()]} {now.getDate()}
					</text>

					{timeX.map((x, i) => (
						<g key={x}>
							<g className="wf-ghost">
								<Digit ch="8" x={x} y={144} {...T} />
							</g>
							<Digit ch={(i < 2 ? hh : mm)[i % 2]} x={x} y={144} {...T} />
						</g>
					))}
					<rect x="147" y="153" width="6" height="6" className="wf-on wf-colon" />
					<rect x="147" y="171" width="6" height="6" className="wf-on wf-colon" />

					<text x="150" y="204" textAnchor="middle" className="wf-small wf-name">
						{name.toUpperCase()}
					</text>
					<Graph recent={recent} />

					{/* sub-window */}
					<circle cx="200" cy="102" r="33" className="wf-sub-ring" />
					<circle cx="200" cy="102" r="28" className="wf-sub" />
					<circle
						key={beatKey}
						cx="200"
						cy="102"
						r="33"
						className={beatKey ? "wf-pulse wf-pulse-go" : "wf-pulse"}
					/>
					<path
						d="M0 5 C-9 -1 -6 -8 0 -3.5 C6 -8 9 -1 0 5Z"
						transform="translate(200 82) scale(1.1)"
						className="wf-heart"
					/>
					{bpmDigits.map((c, i) => (
						<g key={i}>
							<g className="wf-ghost">
								<Digit ch="8" x={181 + i * 14} y={93} w={11} h={19} t={3} />
							</g>
							{c !== " " && <Digit ch={c} x={181 + i * 14} y={93} w={11} h={19} t={3} />}
						</g>
					))}
					<text x="200" y="126" textAnchor="middle" className="wf-tiny">
						BPM
					</text>
				</g>
			</svg>
			{showLabel && (
				<figcaption>
					<DataLabel data={data} />
				</figcaption>
			)}
		</figure>
	);
}
