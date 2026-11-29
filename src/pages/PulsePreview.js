import { usePageTitle } from "../components/Layout";
import heart, { DataLabel } from "../components/pulse/heartData";
import HeartTrace from "../components/pulse/HeartTrace";
import RRTile from "../components/pulse/RRTile";
import WatchFace from "../components/pulse/WatchFace";
import useHeartReplay from "../components/pulse/useHeartReplay";
import "../components/pulse/pulse.css";

// Unlinked preview at /#/lab/pulse.
export default function PulsePreview() {
	usePageTitle("Pulse preview");
	const replay = useHeartReplay(heart.rr);
	return (
		<div className="container section page-top">
			<h1 className="pulse-h">Pulse preview</h1>
			<div className="pulse-stage">
				<div className="pulse-trace-wrap">
					<HeartTrace replay={replay} />
				</div>
				<WatchFace
					bpm={replay.bpm}
					beatKey={replay.beat}
					recent={replay.recent}
					size={340}
				/>
			</div>
			<div className="pulse-controls">
				<button
					type="button"
					className="pulse-btn"
					aria-pressed={replay.paused}
					onClick={replay.toggle}
				>
					{replay.paused ? "Play motion" : "Pause motion"}
				</button>
				<RRTile replay={replay} />
				<p>
					<DataLabel />
					<br />
					<small className="pulse-label">{heart.note}</small>
				</p>
			</div>
		</div>
	);
}
