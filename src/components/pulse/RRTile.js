import heart, { DataLabel } from "./heartData";

// R-R tachogram: one bar per recent interval, newest highlighted.
export default function RRTile({ replay, data = heart }) {
	const { recent, rmssd, lastRR } = replay;
	const lo = Math.min(...recent) - 20;
	const hi = Math.max(...recent) + 20;
	const n = recent.length;
	const W = 240;
	const H = 64;
	const bw = W / n;
	return (
		<section className="rr-tile" aria-label="R–R intervals">
			<h3 className="rr-title">R–R intervals</h3>
			<svg
				className="rr-bars"
				viewBox={`0 0 ${W} ${H}`}
				preserveAspectRatio="none"
				role="img"
				aria-label={`Last ${n} R–R intervals, most recent ${lastRR} milliseconds`}
			>
				{recent.map((v, i) => {
					const h = Math.max(2, ((v - lo) / (hi - lo)) * H * 0.95);
					return (
						<rect
							key={i}
							className={i === n - 1 ? "rr-bar rr-bar-now" : "rr-bar"}
							x={i * bw + bw * 0.15}
							y={H - h}
							width={bw * 0.7}
							height={h}
						/>
					);
				})}
			</svg>
			<dl className="rr-stats">
				<div>
					<dt>RMSSD</dt>
					<dd>
						{rmssd}
						<small> ms</small>
					</dd>
				</div>
				<div>
					<dt>Last R–R</dt>
					<dd>
						{lastRR}
						<small> ms</small>
					</dd>
				</div>
			</dl>
			<DataLabel data={data} />
		</section>
	);
}
