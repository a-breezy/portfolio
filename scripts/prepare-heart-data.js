#!/usr/bin/env node
/* Convert a heart-rate export into src/data/heart/heart.json.

   Usage:
     node scripts/prepare-heart-data.js <input.csv|input.json> \
       [--device "Garmin Instinct 2"] [--date YYYY-MM-DD] [--source recorded] \
       [--minutes 5] [--out path/to/heart.json]

   Accepted inputs:
     (a) CSV with an R-R / IBI column in ms (rr, rr_ms, ibi, ibi_ms, interval ...)
     (b) CSV with a bpm / heart-rate column (R-R is approximated as 60000/bpm)
     (c) JSON array of numbers (R-R in ms), or an object with an "rr" array
*/
const fs = require("fs");
const path = require("path");

const DEFAULT_OUT = path.join(__dirname, "..", "src", "data", "heart", "heart.json");

function parseArgs(argv) {
	const opts = { source: "recorded", minutes: 5, out: DEFAULT_OUT };
	const rest = [];
	for (let i = 0; i < argv.length; i++) {
		const a = argv[i];
		if (a.startsWith("--")) {
			const key = a.slice(2);
			const val = argv[++i];
			if (val === undefined) fail(`Missing value for ${a}`);
			opts[key] = val;
		} else rest.push(a);
	}
	opts.input = rest[0];
	return opts;
}

function fail(msg) {
	console.error(`Error: ${msg}`);
	process.exit(1);
}

const norm = (h) => h.toLowerCase().replace(/[^a-z0-9]/g, "");

function splitLine(line, delim) {
	return line.split(delim).map((c) => c.trim().replace(/^"|"$/g, ""));
}

function parseCsv(text) {
	const lines = text.split(/\r?\n/).filter((l) => l.trim());
	if (!lines.length) fail("Input file is empty.");
	const counts = [",", ";", "\t"].map((d) => lines[0].split(d).length);
	const delim = [",", ";", "\t"][counts.indexOf(Math.max(...counts))];
	const first = splitLine(lines[0], delim);
	const hasHeader = first.some((c) => c !== "" && Number.isNaN(Number(c)));
	const rows = lines.slice(hasHeader ? 1 : 0).map((l) => splitLine(l, delim));
	const header = hasHeader ? first.map(norm) : first.map((_, i) => `col${i}`);
	const find = (pred) => header.findIndex(pred);

	const rrCol = find((h) => /^(rr|ibi|interval|nn)/.test(h) || /(rrinterval|ibi|rrms)/.test(h));
	const bpmCol = find((h) => /^(bpm|hr|heartrate|pulse)/.test(h) || /(heartrate|bpm)/.test(h));
	const col = (i) =>
		rows.map((r) => Number(String(r[i] ?? "").replace(",", "."))).filter((v) => Number.isFinite(v) && v > 0);

	if (rrCol >= 0) return { kind: "rr", values: col(rrCol) };
	if (bpmCol >= 0) return { kind: "bpm", values: col(bpmCol) };
	if (!hasHeader && header.length === 1) return { kind: "rr", values: col(0) };
	fail(
		`Could not find an R-R/IBI column or a bpm/heart-rate column. Headers seen: ${first.join(", ")}`
	);
}

function load(file) {
	const text = fs.readFileSync(file, "utf8");
	if (/\.json$/i.test(file) || /^\s*[[{]/.test(text)) {
		let j = JSON.parse(text);
		if (!Array.isArray(j)) j = j.rr;
		if (!Array.isArray(j) || !j.every((v) => typeof v === "number")) {
			fail("JSON input must be an array of numbers (or an object with an \"rr\" array).");
		}
		return { kind: "rr", values: j };
	}
	return parseCsv(text);
}

const rmssd = (a) => {
	if (a.length < 2) return 0;
	let s = 0;
	for (let i = 1; i < a.length; i++) s += (a[i] - a[i - 1]) ** 2;
	return Math.sqrt(s / (a.length - 1));
};

function main() {
	const opts = parseArgs(process.argv.slice(2));
	if (!opts.input) fail("Usage: node scripts/prepare-heart-data.js <input> [--device ...] [--date YYYY-MM-DD] [--source recorded]");
	if (!["recorded", "simulated"].includes(opts.source)) fail('--source must be "recorded" or "simulated".');
	if (opts.date && !/^\d{4}-\d{2}-\d{2}$/.test(opts.date)) fail("--date must be YYYY-MM-DD.");
	const minutes = Math.min(8, Math.max(3, Number(opts.minutes) || 5));

	const { kind, values } = load(opts.input);
	let rr;
	let approximate = false;
	if (kind === "bpm") {
		rr = values.map((b) => 60000 / b);
		approximate = true;
	} else {
		// Values this small are seconds, not milliseconds.
		const sorted = [...values].sort((a, b) => a - b);
		const med = sorted[Math.floor(sorted.length / 2)];
		rr = med < 10 ? values.map((v) => v * 1000) : values;
	}

	// Artifact filtering: physiologic range, then >20% jump from last kept value.
	let rangeDropped = 0;
	let jumpDropped = 0;
	let streak = 0;
	const kept = [];
	for (const v of rr) {
		if (v < 300 || v > 2000) {
			rangeDropped++;
			continue;
		}
		const prev = kept[kept.length - 1];
		if (prev !== undefined && Math.abs(v - prev) / prev > 0.2 && streak < 5) {
			jumpDropped++;
			streak++;
			continue;
		}
		streak = 0; // after 5 rejections in a row, accept the new level
		kept.push(v);
	}

	// Trim to a window of `minutes` (centered if the recording is longer).
	const limit = minutes * 60000;
	let out = kept;
	let trimmed = 0;
	let acc = 0;
	let total = kept.reduce((s, v) => s + v, 0);
	if (total > limit) {
		const startAt = (total - limit) / 2;
		out = [];
		for (const v of kept) {
			if (acc >= startAt && acc < startAt + limit) out.push(v);
			acc += v;
		}
		trimmed = kept.length - out.length;
	}
	out = out.map((v) => Math.round(v));
	total = out.reduce((s, v) => s + v, 0);
	if (!out.length) fail("No usable R-R values left after cleaning.");
	if (total < 3 * 60000) console.warn(`Warning: only ${(total / 60000).toFixed(1)} minutes of data (3-8 recommended).`);

	const note =
		opts.note ||
		(approximate
			? "R-R approximated from bpm samples (60000 / bpm); not true beat-to-beat data."
			: "R-R intervals from the recorded export, artifact-filtered.");
	const result = {
		source: opts.source,
		device: opts.device || null,
		recordedOn: opts.date || null,
		note,
		rr: out,
	};
	fs.mkdirSync(path.dirname(opts.out), { recursive: true });
	fs.writeFileSync(opts.out, JSON.stringify(result) + "\n");

	const mean = out.reduce((s, v) => s + v, 0) / out.length;
	console.log(`Input:        ${opts.input} (${kind === "bpm" ? "bpm samples, approximate R-R" : "R-R ms"})`);
	console.log(`Read:         ${values.length}`);
	console.log(`Dropped:      ${rangeDropped} outside 300-2000 ms, ${jumpDropped} jumps >20%`);
	console.log(`Trimmed:      ${trimmed} (window ${minutes} min)`);
	console.log(`Kept:         ${out.length} (${(total / 60000).toFixed(1)} min)`);
	console.log(`Mean HR:      ${(60000 / mean).toFixed(1)} bpm`);
	console.log(`RMSSD:        ${rmssd(out).toFixed(1)} ms`);
	console.log(`Wrote:        ${opts.out}`);
}

main();
