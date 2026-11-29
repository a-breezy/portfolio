import heart from "../../data/heart/heart.json";

export default heart;

// Short label shown wherever the heart data appears.
export function dataLabel(data = heart) {
	if (data.source !== "recorded") return "Simulated data";
	const device = data.device ? `my ${data.device}` : "my watch";
	const date = data.recordedOn ? ` · ${data.recordedOn}` : "";
	return `Recorded on ${device}${date}`;
}

export function DataLabel({ data = heart, className = "" }) {
	return <span className={`pulse-label ${className}`.trim()}>{dataLabel(data)}</span>;
}
