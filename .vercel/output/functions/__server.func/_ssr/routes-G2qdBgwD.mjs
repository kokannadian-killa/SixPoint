import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as format, r as isValid, t as parseISO } from "../_libs/date-fns.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-G2qdBgwD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function row(theme, id, name) {
	return {
		id,
		name,
		theme
	};
}
var CONTROLS = [
	row("Organizational", "5.1", "Policies for information security"),
	row("Organizational", "5.2", "Information security roles and responsibilities"),
	row("Organizational", "5.3", "Segregation of duties"),
	row("Organizational", "5.4", "Management responsibilities"),
	row("Organizational", "5.5", "Contact with authorities"),
	row("Organizational", "5.6", "Contact with special interest groups"),
	row("Organizational", "5.7", "Threat intelligence"),
	row("Organizational", "5.8", "Information security in project management"),
	row("Organizational", "5.9", "Inventory of information and other associated assets"),
	row("Organizational", "5.10", "Acceptable use of information and other associated assets"),
	row("Organizational", "5.11", "Return of assets"),
	row("Organizational", "5.12", "Classification of information"),
	row("Organizational", "5.13", "Labelling of information"),
	row("Organizational", "5.14", "Information transfer"),
	row("Organizational", "5.15", "Access control"),
	row("Organizational", "5.16", "Identity management"),
	row("Organizational", "5.17", "Authentication information"),
	row("Organizational", "5.18", "Access rights"),
	row("Organizational", "5.19", "Information security in supplier relationships"),
	row("Organizational", "5.20", "Addressing information security within supplier agreements"),
	row("Organizational", "5.21", "Managing information security in the ICT supply chain"),
	row("Organizational", "5.22", "Monitoring, review and change management of supplier services"),
	row("Organizational", "5.23", "Information security for use of cloud services"),
	row("Organizational", "5.24", "Information security incident management planning and preparation"),
	row("Organizational", "5.25", "Assessment and decision on information security events"),
	row("Organizational", "5.26", "Response to information security incidents"),
	row("Organizational", "5.27", "Learning from information security incidents"),
	row("Organizational", "5.28", "Collection of evidence"),
	row("Organizational", "5.29", "Information security during disruption"),
	row("Organizational", "5.30", "ICT readiness for business continuity"),
	row("Organizational", "5.31", "Legal, statutory, regulatory and contractual requirements"),
	row("Organizational", "5.32", "Intellectual property rights"),
	row("Organizational", "5.33", "Protection of records"),
	row("Organizational", "5.34", "Privacy and protection of PII"),
	row("Organizational", "5.35", "Independent review of information security"),
	row("Organizational", "5.36", "Compliance with policies, rules and standards for information security"),
	row("Organizational", "5.37", "Documented operating procedures"),
	row("People", "6.1", "Screening"),
	row("People", "6.2", "Terms and conditions of employment"),
	row("People", "6.3", "Information security awareness, education and training"),
	row("People", "6.4", "Disciplinary process"),
	row("People", "6.5", "Responsibilities after termination or change of employment"),
	row("People", "6.6", "Confidentiality or non-disclosure agreements"),
	row("People", "6.7", "Remote working"),
	row("People", "6.8", "Information security event reporting"),
	row("Physical", "7.1", "Physical security perimeters"),
	row("Physical", "7.2", "Physical entry"),
	row("Physical", "7.3", "Securing offices, rooms and facilities"),
	row("Physical", "7.4", "Physical security monitoring"),
	row("Physical", "7.5", "Protecting against physical and environmental threats"),
	row("Physical", "7.6", "Working in secure areas"),
	row("Physical", "7.7", "Clear desk and clear screen"),
	row("Physical", "7.8", "Equipment siting and protection"),
	row("Physical", "7.9", "Security of assets off-premises"),
	row("Physical", "7.10", "Storage media"),
	row("Physical", "7.11", "Supporting utilities"),
	row("Physical", "7.12", "Cabling security"),
	row("Physical", "7.13", "Equipment maintenance"),
	row("Physical", "7.14", "Secure disposal or re-use of equipment"),
	row("Technological", "8.1", "User endpoint devices"),
	row("Technological", "8.2", "Privileged access rights"),
	row("Technological", "8.3", "Information access restriction"),
	row("Technological", "8.4", "Access to source code"),
	row("Technological", "8.5", "Secure authentication"),
	row("Technological", "8.6", "Capacity management"),
	row("Technological", "8.7", "Protection against malware"),
	row("Technological", "8.8", "Management of technical vulnerabilities"),
	row("Technological", "8.9", "Configuration management"),
	row("Technological", "8.10", "Information deletion"),
	row("Technological", "8.11", "Data masking"),
	row("Technological", "8.12", "Data leakage prevention"),
	row("Technological", "8.13", "Information backup"),
	row("Technological", "8.14", "Redundancy of information processing facilities"),
	row("Technological", "8.15", "Logging"),
	row("Technological", "8.16", "Monitoring activities"),
	row("Technological", "8.17", "Clock synchronization"),
	row("Technological", "8.18", "Use of privileged utility programs"),
	row("Technological", "8.19", "Installation of software on operational systems"),
	row("Technological", "8.20", "Networks security"),
	row("Technological", "8.21", "Security of network services"),
	row("Technological", "8.22", "Segregation of networks"),
	row("Technological", "8.23", "Web filtering"),
	row("Technological", "8.24", "Use of cryptography"),
	row("Technological", "8.25", "Secure development life cycle"),
	row("Technological", "8.26", "Application security requirements"),
	row("Technological", "8.27", "Secure system architecture and engineering principles"),
	row("Technological", "8.28", "Secure coding"),
	row("Technological", "8.29", "Security testing in development and acceptance"),
	row("Technological", "8.30", "Outsourced development"),
	row("Technological", "8.31", "Separation of development, test and production environments"),
	row("Technological", "8.32", "Change management"),
	row("Technological", "8.33", "Test information"),
	row("Technological", "8.34", "Protection of information systems during audit testing")
];
var CONTROL_BY_ID = Object.fromEntries(CONTROLS.map((control) => [control.id, control]));
var THEMES = [
	"Organizational",
	"People",
	"Physical",
	"Technological"
];
var SCORE_LABELS = {
	1: {
		consequence: "Local inconvenience. No customer or legal effect.",
		likelihood: "Not expected. No recent precedent."
	},
	2: {
		consequence: "One team disrupted, or a limited confidentiality leak.",
		likelihood: "Possible. It has happened in this sector."
	},
	3: {
		consequence: "Customer, regulatory, or material financial harm.",
		likelihood: "Expected somewhere in scope this year."
	},
	4: {
		consequence: "Severe harm to the organization or to people.",
		likelihood: "Already happening, or almost certain."
	}
};
var TREATMENTS = [
	{
		id: "modify",
		label: "Modify",
		hint: "Apply controls that reduce likelihood, consequence, or both."
	},
	{
		id: "avoid",
		label: "Avoid",
		hint: "Stop the activity that creates the risk."
	},
	{
		id: "share",
		label: "Share",
		hint: "A contract or insurance shifts some consequence. It does not remove accountability."
	},
	{
		id: "retain",
		label: "Retain",
		hint: "Keep the risk. Residual should match inherent, and the owner must accept it."
	}
];
function level(consequence, likelihood) {
	return consequence * likelihood;
}
function bandOf(score) {
	if (score <= 4) return {
		key: "owner",
		label: "Risk owner may accept"
	};
	if (score <= 9) return {
		key: "lead",
		label: "Security lead must approve"
	};
	return {
		key: "board",
		label: "Top management must accept"
	};
}
function showDate(iso) {
	if (!iso) return "Not set";
	const parsed = parseISO(iso);
	if (!isValid(parsed)) return iso;
	return format(parsed, "d MMM yyyy");
}
function todayIso() {
	const now = /* @__PURE__ */ new Date();
	const month = String(now.getMonth() + 1).padStart(2, "0");
	const day = String(now.getDate()).padStart(2, "0");
	return `${now.getFullYear()}-${month}-${day}`;
}
function nextRiskId(risks) {
	const max = risks.reduce((highest, risk) => {
		const match = /^R-(\d+)$/.exec(risk.id);
		return match ? Math.max(highest, Number(match[1])) : highest;
	}, 0);
	return `R-${String(max + 1).padStart(2, "0")}`;
}
function blankRisk(id) {
	return {
		id,
		title: "",
		scenario: "",
		source: "",
		asset: "",
		consequence: 2,
		likelihood: 2,
		treatment: "modify",
		treatmentNote: "",
		residualConsequence: 2,
		residualLikelihood: 2,
		owner: "",
		controlIds: [],
		accepted: false,
		acceptedBy: "",
		acceptedOn: "",
		evidence: "",
		updatedOn: todayIso()
	};
}
function soaRow(control, risks, note) {
	const linked = risks.filter((risk) => risk.controlIds.includes(control.id));
	const force = note?.force ?? "auto";
	const justification = note?.justification.trim() ?? "";
	if (force === "na") return {
		control,
		status: "na",
		reason: justification || "Exclusion has no justification",
		linked,
		conflict: linked.length > 0 || justification.length === 0
	};
	if (linked.length > 0 || force === "applicable") return {
		control,
		status: "applicable",
		reason: linked.length > 0 ? `Linked from ${linked.map((risk) => risk.id).join(", ")}` : justification || "Marked applicable, but not justified",
		linked,
		conflict: linked.length === 0 && justification.length === 0
	};
	return {
		control,
		status: "undecided",
		reason: "Not linked to a risk, and not justified as out of scope",
		linked,
		conflict: true
	};
}
function soaRows(risks, notes) {
	return CONTROLS.map((control) => soaRow(control, risks, notes[control.id]));
}
function collectGaps(risks, notes, scope, today) {
	const gaps = [];
	if (!scope.organization.trim() || !scope.statement.trim()) gaps.push({
		id: "scope",
		text: "Name the organization and write the ISMS scope before treating risks."
	});
	if (!scope.assessedOn) gaps.push({
		id: "assessed",
		text: "Clause 8.2 still needs a date for this assessment."
	});
	if (scope.reviewOn && scope.reviewOn < today) gaps.push({
		id: "review",
		text: "The planned review date has passed. Re-score and record a new assessment."
	});
	for (const risk of risks) {
		const residual = level(risk.residualConsequence, risk.residualLikelihood);
		if (!risk.title.trim() || !risk.scenario.trim()) gaps.push({
			id: `${risk.id}-story`,
			text: `${risk.id} needs a title and a scenario a second assessor could repeat.`
		});
		if (!risk.owner.trim()) gaps.push({
			id: `${risk.id}-owner`,
			text: `${risk.id} has no risk owner.`
		});
		if (risk.treatment === "modify" && risk.controlIds.length === 0) gaps.push({
			id: `${risk.id}-controls`,
			text: `${risk.id} is modified but no Annex A control is linked.`
		});
		if (risk.treatment === "retain") {
			const inherent = level(risk.consequence, risk.likelihood);
			if (residual !== inherent) gaps.push({
				id: `${risk.id}-retain`,
				text: `${risk.id} is retained, but residual ${residual} does not match inherent ${inherent}.`
			});
		}
		if (!risk.accepted) gaps.push({
			id: `${risk.id}-accept`,
			text: `${risk.id} residual ${residual} is not accepted. ${bandOf(residual).label}.`
		});
		else if (!risk.evidence.trim()) gaps.push({
			id: `${risk.id}-evidence`,
			text: `${risk.id} is accepted with no evidence note.`
		});
	}
	const undecided = /* @__PURE__ */ new Map();
	for (const row of soaRows(risks, notes)) if (row.status === "undecided") undecided.set(row.control.theme, (undecided.get(row.control.theme) ?? 0) + 1);
	else if (row.conflict) gaps.push({
		id: `soa-${row.control.id}`,
		text: `${row.control.id} conflicts: ${row.reason}.`
	});
	else if (row.status === "applicable" && !(notes[row.control.id]?.implementation ?? "").trim()) gaps.push({
		id: `impl-${row.control.id}`,
		text: `${row.control.id} is applicable but has no implementation note.`
	});
	for (const [theme, count] of undecided) gaps.push({
		id: `soa-${theme}`,
		text: `${count} ${theme.toLowerCase()} controls are still undecided on the Statement of Applicability.`
	});
	return gaps;
}
function knownControl(id) {
	return Boolean(CONTROL_BY_ID[id]);
}
var PHYSICAL_EXCLUSION = "No premises are under the organization’s control. Staff work remotely. Media leaving a person’s home is covered by 7.10, which stays applicable.";
function note(force, justification, implementation = "") {
	return {
		force,
		justification,
		implementation
	};
}
function risk(partial) {
	return partial;
}
function exampleSnapshot() {
	const risks = [
		risk({
			id: "R-01",
			title: "Malicious build from a stolen CI/CD token",
			scenario: "A stolen CI/CD token is used to publish a malicious release to customers. Consequence stays severe if it happens; only likelihood should fall.",
			source: "Compromised developer credential",
			asset: "Release pipeline and customer builds",
			consequence: 4,
			likelihood: 2,
			treatment: "modify",
			treatmentNote: "Hardware-backed keys, short-lived tokens, signed releases, and protected branches.",
			residualConsequence: 4,
			residualLikelihood: 1,
			owner: "Build lead",
			controlIds: [
				"5.17",
				"8.5",
				"8.4",
				"8.32",
				"8.28"
			],
			accepted: true,
			acceptedBy: "Security lead",
			acceptedOn: "2026-11-02",
			evidence: "Branch protection export and signing policy reviewed 2 Nov 2026.",
			updatedOn: "2026-11-02"
		}),
		risk({
			id: "R-02",
			title: "Lost laptop with a customer export",
			scenario: "A laptop holding a customer export is lost, and the disk was never encrypted.",
			source: "Lost or stolen endpoint",
			asset: "Staff laptops and local exports",
			consequence: 3,
			likelihood: 3,
			treatment: "modify",
			treatmentNote: "Full-disk encryption, remote wipe, and a ban on local exports of that data.",
			residualConsequence: 3,
			residualLikelihood: 1,
			owner: "IT operations",
			controlIds: [
				"7.10",
				"8.1",
				"5.10"
			],
			accepted: true,
			acceptedBy: "Security lead",
			acceptedOn: "2026-11-02",
			evidence: "Device encryption report covers every active laptop.",
			updatedOn: "2026-11-02"
		}),
		risk({
			id: "R-03",
			title: "Payroll file sent to a personal mailbox",
			scenario: "A staff member forwards a payroll file to a personal mailbox.",
			source: "Staff member",
			asset: "Payroll file share",
			consequence: 2,
			likelihood: 3,
			treatment: "modify",
			treatmentNote: "Block personal webmail for that share, and record a short awareness note.",
			residualConsequence: 2,
			residualLikelihood: 1,
			owner: "People team",
			controlIds: [
				"8.12",
				"5.10",
				"6.3"
			],
			accepted: true,
			acceptedBy: "People lead",
			acceptedOn: "2026-11-02",
			evidence: "Mail rule ticket PE-184 and the November awareness note.",
			updatedOn: "2026-11-02"
		}),
		risk({
			id: "R-04",
			title: "Staff wiki unavailable for under an hour",
			scenario: "The staff wiki is unavailable for less than an hour during supplier maintenance. No customer data sits on it.",
			source: "Hosting supplier",
			asset: "Staff wiki",
			consequence: 1,
			likelihood: 3,
			treatment: "retain",
			treatmentNote: "No new control. The activity stays. Residual matches inherent.",
			residualConsequence: 1,
			residualLikelihood: 3,
			owner: "Workplace",
			controlIds: [],
			accepted: true,
			acceptedBy: "Workplace lead",
			acceptedOn: "2026-11-02",
			evidence: "Accepted in the November management review.",
			updatedOn: "2026-11-02"
		})
	];
	const notes = {
		"5.17": note("auto", "", "Tokens and keys are stored in a hardware-backed vault. Shared passwords are not used on the pipeline."),
		"8.5": note("auto", "", "Release jobs require a short-lived workload identity. Personal access tokens are blocked."),
		"8.4": note("auto", "", "Source and pipeline settings are limited to the build owners. Changes are reviewed."),
		"8.32": note("auto", "", "Protected branches require review before a release tag is cut."),
		"8.28": note("auto", "", "Release artifacts are signed. The build image is pinned."),
		"7.10": note("auto", "", "Removable copies of customer exports are prohibited. Disk encryption covers the laptop itself."),
		"8.1": note("auto", "", "Every active laptop reports full-disk encryption and can be wiped remotely."),
		"5.10": note("auto", "", "Acceptable use forbids personal mailboxes for payroll and local copies of customer exports."),
		"8.12": note("auto", "", "The payroll share blocks send-to personal webmail."),
		"6.3": note("auto", "", "Payroll handlers received a short briefing in November, recorded with the attendance note.")
	};
	for (const control of CONTROLS) if (control.theme === "Physical" && control.id !== "7.10") notes[control.id] = note("na", PHYSICAL_EXCLUSION);
	return {
		scope: {
			organization: "Northline Studio",
			statement: "Design and delivery of customer software, the build pipeline, staff endpoints, and the supplier that hosts source control. Customer production environments are out of scope.",
			reviewOn: "2027-03-31",
			assessedOn: "2026-11-02"
		},
		risks,
		notes
	};
}
function emptySnapshot() {
	return {
		scope: {
			organization: "",
			statement: "",
			reviewOn: "",
			assessedOn: ""
		},
		risks: [],
		notes: {}
	};
}
var INVALIDATING = [
	"consequence",
	"likelihood",
	"residualConsequence",
	"residualLikelihood",
	"treatment",
	"controlIds",
	"owner"
];
function isTreatment(value) {
	return value === "modify" || value === "avoid" || value === "share" || value === "retain";
}
function parseSnapshot(raw) {
	if (!raw || typeof raw !== "object") return null;
	const record = raw;
	if (!record.scope || typeof record.scope !== "object") return null;
	if (!Array.isArray(record.risks)) return null;
	const scope = record.scope;
	if (typeof scope.organization !== "string" || typeof scope.statement !== "string") return null;
	const risks = [];
	for (const item of record.risks) {
		if (!item || typeof item !== "object") return null;
		const riskItem = item;
		if (typeof riskItem.id !== "string" || typeof riskItem.title !== "string") return null;
		if (!isTreatment(riskItem.treatment)) return null;
		if (!isValidScore(riskItem.consequence) || !isValidScore(riskItem.likelihood) || !isValidScore(riskItem.residualConsequence) || !isValidScore(riskItem.residualLikelihood)) return null;
		const controlIds = Array.isArray(riskItem.controlIds) ? riskItem.controlIds.filter(knownControl) : [];
		risks.push({
			...blankRisk(riskItem.id),
			...riskItem,
			controlIds
		});
	}
	const notes = {};
	if (record.notes && typeof record.notes === "object") for (const [id, value] of Object.entries(record.notes)) {
		if (!knownControl(id) || !value || typeof value !== "object") continue;
		const parsed = value;
		notes[id] = {
			force: parsed.force === "applicable" || parsed.force === "na" || parsed.force === "auto" ? parsed.force : "auto",
			justification: typeof parsed.justification === "string" ? parsed.justification : "",
			implementation: typeof parsed.implementation === "string" ? parsed.implementation : ""
		};
	}
	return {
		scope: {
			organization: scope.organization,
			statement: scope.statement,
			reviewOn: typeof scope.reviewOn === "string" ? scope.reviewOn : "",
			assessedOn: typeof scope.assessedOn === "string" ? scope.assessedOn : ""
		},
		risks,
		notes
	};
}
function isValidScore(value) {
	return value === 1 || value === 2 || value === 3 || value === 4;
}
var seeded = exampleSnapshot();
var useIsms = create()(persist((set, get) => ({
	...seeded,
	example: true,
	setScope: (patch) => set((state) => ({
		example: false,
		scope: {
			...state.scope,
			...patch
		}
	})),
	addRisk: () => {
		const id = nextRiskId(get().risks);
		set((state) => ({
			example: false,
			risks: [...state.risks, blankRisk(id)]
		}));
		return id;
	},
	updateRisk: (id, patch) => set((state) => ({
		example: false,
		risks: state.risks.map((item) => {
			if (item.id !== id) return item;
			const invalidates = INVALIDATING.some((key) => patch[key] !== void 0);
			const next = {
				...item,
				...patch,
				updatedOn: todayIso()
			};
			if (invalidates) {
				next.accepted = false;
				next.acceptedOn = "";
			}
			return next;
		})
	})),
	deleteRisk: (id) => set((state) => ({
		example: false,
		risks: state.risks.filter((item) => item.id !== id)
	})),
	setNote: (id, patch) => set((state) => {
		const prev = state.notes[id];
		return {
			example: false,
			notes: {
				...state.notes,
				[id]: {
					force: patch.force ?? prev?.force ?? "auto",
					justification: patch.justification ?? prev?.justification ?? "",
					implementation: patch.implementation ?? prev?.implementation ?? ""
				}
			}
		};
	}),
	justifyUndecided: (theme, justification) => {
		const text = justification.trim();
		if (!text) return;
		set((state) => {
			const notes = { ...state.notes };
			for (const control of CONTROLS) {
				if (theme !== "all" && control.theme !== theme) continue;
				if (soaRow(control, state.risks, notes[control.id]).status !== "undecided") continue;
				notes[control.id] = note("na", text, notes[control.id]?.implementation ?? "");
			}
			return {
				example: false,
				notes
			};
		});
	},
	markAssessed: () => set((state) => ({
		example: false,
		scope: {
			...state.scope,
			assessedOn: todayIso()
		}
	})),
	resetExample: () => set({
		...exampleSnapshot(),
		example: true
	}),
	startEmpty: () => set({
		...emptySnapshot(),
		example: false
	}),
	replaceAll: (next) => {
		const parsed = parseSnapshot(next);
		if (!parsed) return false;
		set({
			...parsed,
			example: false
		});
		return true;
	}
}), {
	name: "sixpoint-isms-v1",
	skipHydration: true,
	partialize: (state) => ({
		scope: state.scope,
		risks: state.risks,
		notes: state.notes,
		example: state.example
	})
}));
function ScoreMark({ value }) {
	const band = bandOf(value);
	const tone = band.key === "board" ? "bg-oxide text-on-oxide" : band.key === "lead" ? "bg-oxide-soft text-oxide" : "border border-line bg-sheet text-ink";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `inline-flex min-h-8 min-w-8 items-center justify-center rounded-md px-2 text-sm font-semibold tabular-nums ${tone}`,
		title: band.label,
		children: value
	});
}
function BandLine({ value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-sm text-muted",
		children: bandOf(value).label
	});
}
function Field({ label, hint, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex flex-col gap-1.5 text-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium text-ink",
				children: label
			}),
			children,
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted",
				children: hint
			}) : null
		]
	});
}
var fieldClass = "w-full rounded-md border border-line bg-sheet px-3 py-2.5 text-ink outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxide";
function TextField(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		...props,
		className: `${fieldClass} ${props.className ?? ""}`
	});
}
function AreaField(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		...props,
		className: `${fieldClass} min-h-24 ${props.className ?? ""}`
	});
}
function Button({ tone = "ink", className = "", ...props }) {
	const tones = {
		ink: "bg-ink text-sheet hover:opacity-90",
		oxide: "bg-oxide text-on-oxide hover:opacity-90",
		ghost: "border border-line bg-sheet text-ink hover:border-ink"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		...props,
		className: `inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${tones[tone]} ${className}`
	});
}
function ScorePicker({ label, value, hint, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
		className: "flex flex-col gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
				className: "text-sm font-medium text-ink",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-4 gap-2",
				children: [
					1,
					2,
					3,
					4
				].map((score) => {
					const selected = score === value;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": selected,
						onClick: () => onChange(score),
						className: `min-h-11 rounded-md border text-sm font-semibold tabular-nums ${selected ? "border-ink bg-ink text-sheet" : "border-line bg-sheet text-ink"}`,
						children: score
					}, score);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: hint
			})
		]
	});
}
function Panel({ children, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: `rounded-lg border border-line bg-sheet p-4 md:p-5 ${className}`,
		children
	});
}
function Board({ onOpen }) {
	const scope = useIsms((state) => state.scope);
	const risks = useIsms((state) => state.risks);
	const notes = useIsms((state) => state.notes);
	const example = useIsms((state) => state.example);
	const startEmpty = useIsms((state) => state.startEmpty);
	const gaps = collectGaps(risks, notes, scope, todayIso());
	const decided = soaRows(risks, notes).filter((row) => row.status !== "undecided" && !row.conflict).length;
	const bands = {
		owner: 0,
		lead: 0,
		board: 0
	};
	for (const risk of risks) {
		const score = level(risk.residualConsequence, risk.residualLikelihood);
		const key = score <= 4 ? "owner" : score <= 9 ? "lead" : "board";
		bands[key] += 1;
	}
	const total = Math.max(risks.length, 1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium tracking-wide text-oxide uppercase",
						children: "ISO/IEC 27001:2022 · Clause 6.1"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-4xl text-ink md:text-5xl",
						children: scope.organization.trim() || "Untitled organization"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-3xl text-base text-muted",
						children: scope.statement.trim() || "Write the scope on the review page. Only information inside that boundary is scored."
					}),
					example ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-3xl text-sm text-ink",
						children: "The four risks are the worked example. Edit them, or start from an empty register."
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 md:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Risks",
						value: String(risks.length)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "SoA decided",
						value: `${decided} / 93`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Open gaps",
						value: String(gaps.length)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Next review",
						value: showDate(scope.reviewOn)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: "Residual risk"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "Consequence × likelihood. 1–4 owner, 5–9 security lead, 10–16 top management."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex h-3 overflow-hidden rounded-md bg-line",
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "bg-ink",
							style: { width: `${bands.owner / total * 100}%` }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "bg-oxide-soft",
							style: { width: `${bands.lead / total * 100}%` }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "bg-oxide",
							style: { width: `${bands.board / total * 100}%` }
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 grid gap-2 text-sm md:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Owner band · ", bands.owner] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Security lead · ", bands.lead] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Top management · ", bands.board] })
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl",
						children: "Register"
					}),
					risks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "No scenarios yet."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 flex flex-col gap-2",
						children: [...risks].sort((a, b) => a.id.localeCompare(b.id)).map((risk) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-3 border-b border-line py-2 last:border-b-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-semibold",
								children: [
									risk.id,
									" · ",
									risk.title || "Untitled"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: risk.accepted ? "Residual accepted" : "Acceptance missing"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreMark, { value: level(risk.residualConsequence, risk.residualLikelihood) })]
						}, risk.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-4 text-sm font-semibold text-oxide",
						onClick: () => onOpen("register"),
						children: "Open the register"
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl",
						children: "What is still open"
					}),
					gaps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-ink",
						children: "Every scored risk is accepted, and every Annex A control is either linked or justified. Record the assessment date if you change a score."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 flex max-h-80 flex-col gap-2 overflow-auto text-sm",
						children: gaps.slice(0, 8).map((gap) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "border-b border-line pb-2 text-ink last:border-b-0",
							children: gap.text
						}, gap.id))
					}),
					gaps.length > 8 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [gaps.length - 8, " more on the review page."]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-sm font-semibold text-oxide",
							onClick: () => onOpen("statement"),
							children: "Statement of Applicability"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-sm font-semibold text-oxide",
							onClick: () => onOpen("review"),
							children: "Review and export"
						})]
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "no-print flex flex-wrap gap-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "text-sm font-semibold text-ink underline",
					onClick: startEmpty,
					children: "Start an empty register"
				})
			})
		]
	});
}
function Metric({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border border-line bg-sheet px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 font-serif text-2xl tabular-nums text-ink",
			children: value
		})]
	});
}
function Register() {
	const risks = useIsms((state) => state.risks);
	const addRisk = useIsms((state) => state.addRisk);
	const updateRisk = useIsms((state) => state.updateRisk);
	const deleteRisk = useIsms((state) => state.deleteRisk);
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [confirmDelete, setConfirmDelete] = (0, import_react.useState)(false);
	const ordered = (0, import_react.useMemo)(() => [...risks].sort((a, b) => a.id.localeCompare(b.id)), [risks]);
	const current = ordered.find((risk) => risk.id === selected) ?? null;
	(0, import_react.useEffect)(() => {
		if (!selected && ordered[0]) setSelected(ordered[0].id);
		if (selected && !ordered.some((risk) => risk.id === selected)) {
			setSelected(ordered[0]?.id ?? null);
			setConfirmDelete(false);
		}
	}, [ordered, selected]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: "Risk register"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-sm text-muted",
				children: "Write the scenario, score inherent risk, choose a treatment, then set residual risk and record acceptance. Changing a score clears acceptance."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				onClick: () => {
					const id = addRisk();
					setSelected(id);
				},
				children: "Add scenario"
			})]
		}), ordered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "The register is empty. Add a scenario to start clause 6.1.2."
		}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-[18rem_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-2",
				children: ordered.map((risk) => {
					const residual = level(risk.residualConsequence, risk.residualLikelihood);
					const active = risk.id === current?.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setSelected(risk.id);
							setConfirmDelete(false);
						},
						className: `flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-3 text-left ${active ? "border-ink bg-sheet" : "border-line bg-sheet"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-semibold",
							children: risk.id
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm text-muted",
							children: risk.title || "Untitled"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreMark, { value: residual })]
					}) }, risk.id);
				})
			}), current ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "flex flex-col gap-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: current.id
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-3xl",
							children: current.title || "Untitled scenario"
						})] }), confirmDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								tone: "oxide",
								onClick: () => {
									deleteRisk(current.id);
									setConfirmDelete(false);
								},
								children: "Confirm remove"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								tone: "ghost",
								onClick: () => setConfirmDelete(false),
								children: "Keep"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							tone: "ghost",
							onClick: () => setConfirmDelete(true),
							children: "Remove"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							value: current.title,
							placeholder: "What would a manager call this?",
							onChange: (event) => updateRisk(current.id, { title: event.target.value })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Scenario",
						hint: "Source, event, what is harmed, and the consequence.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
							value: current.scenario,
							onChange: (event) => updateRisk(current.id, { scenario: event.target.value })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Risk source",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								value: current.source,
								onChange: (event) => updateRisk(current.id, { source: event.target.value })
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Asset or objective",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								value: current.asset,
								onChange: (event) => updateRisk(current.id, { asset: event.target.value })
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScorePicker, {
							label: "Consequence",
							value: current.consequence,
							hint: SCORE_LABELS[current.consequence].consequence,
							onChange: (value) => updateRisk(current.id, { consequence: value })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScorePicker, {
							label: "Likelihood this year",
							value: current.likelihood,
							hint: SCORE_LABELS[current.likelihood].likelihood,
							onChange: (value) => updateRisk(current.id, { likelihood: value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm",
						children: [
							"Inherent",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "tabular-nums",
								children: level(current.consequence, current.likelihood)
							}),
							" · ",
							bandOf(level(current.consequence, current.likelihood)).label
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "text-sm font-medium",
							children: "Treatment"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-2 sm:grid-cols-2",
							children: TREATMENTS.map((option) => {
								const selectedTreatment = current.treatment === option.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": selectedTreatment,
									onClick: () => updateRisk(current.id, { treatment: option.id }),
									className: `rounded-md border px-3 py-3 text-left ${selectedTreatment ? "border-ink bg-ink text-sheet" : "border-line bg-paper text-ink"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm font-semibold",
										children: option.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `mt-1 block text-sm ${selectedTreatment ? "text-sheet" : "text-muted"}`,
										children: option.hint
									})]
								}, option.id);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Treatment note",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
							value: current.treatmentNote,
							onChange: (event) => updateRisk(current.id, { treatmentNote: event.target.value })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ControlLinker, {
						selected: current.controlIds,
						onChange: (controlIds) => updateRisk(current.id, { controlIds })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScorePicker, {
							label: "Residual consequence",
							value: current.residualConsequence,
							hint: "Often unchanged. Controls more often cut likelihood.",
							onChange: (value) => updateRisk(current.id, { residualConsequence: value })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScorePicker, {
							label: "Residual likelihood",
							value: current.residualLikelihood,
							hint: SCORE_LABELS[current.residualLikelihood].likelihood,
							onChange: (value) => updateRisk(current.id, { residualLikelihood: value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex flex-wrap items-center gap-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Residual" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreMark, { value: level(current.residualConsequence, current.residualLikelihood) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BandLine, { value: level(current.residualConsequence, current.residualLikelihood) })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Risk owner",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								value: current.owner,
								onChange: (event) => updateRisk(current.id, { owner: event.target.value })
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Accepted by",
							hint: current.accepted ? `Accepted ${current.acceptedOn}` : "Not accepted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								value: current.acceptedBy,
								onChange: (event) => updateRisk(current.id, { acceptedBy: event.target.value })
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Evidence",
						hint: "What would you show an auditor that this treatment is real?",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
							value: current.evidence,
							onChange: (event) => updateRisk(current.id, { evidence: event.target.value })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							disabled: !current.acceptedBy.trim() || !current.owner.trim(),
							onClick: () => updateRisk(current.id, {
								accepted: true,
								acceptedBy: current.acceptedBy.trim(),
								acceptedOn: todayIso()
							}),
							children: current.accepted ? "Acceptance recorded" : "Record acceptance"
						}), current.accepted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							tone: "ghost",
							onClick: () => updateRisk(current.id, {
								accepted: false,
								acceptedOn: ""
							}),
							children: "Withdraw acceptance"
						}) : null]
					})
				]
			}) : null]
		})]
	});
}
function ControlLinker({ selected, onChange }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const needle = query.trim().toLowerCase();
	const matches = CONTROLS.filter((control) => {
		if (!needle) return false;
		return control.id.includes(needle) || control.name.toLowerCase().includes(needle) || control.theme.toLowerCase().includes(needle);
	}).slice(0, 8);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium",
				children: "Linked Annex A controls"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [selected.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm text-muted",
					children: "None yet."
				}) : null, selected.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "rounded-md border border-line bg-paper px-2 py-1 text-left text-sm",
					onClick: () => onChange(selected.filter((item) => item !== id)),
					children: [
						id,
						" ",
						CONTROL_BY_ID[id]?.name ?? "",
						" · remove"
					]
				}, id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				value: query,
				placeholder: "Search controls, for example 8.5 or backup",
				onChange: (event) => setQuery(event.target.value),
				"aria-label": "Search Annex A controls"
			}),
			matches.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-1",
				children: matches.map((control) => {
					const on = selected.includes(control.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "w-full rounded-md px-2 py-2 text-left text-sm hover:bg-paper",
						onClick: () => {
							onChange(on ? selected.filter((id) => id !== control.id) : [...selected, control.id]);
							setQuery("");
						},
						children: [
							on ? "Linked" : "Link",
							" ",
							control.id,
							" · ",
							control.name
						]
					}) }, control.id);
				})
			}) : null
		]
	});
}
function Review() {
	const scope = useIsms((state) => state.scope);
	const risks = useIsms((state) => state.risks);
	const notes = useIsms((state) => state.notes);
	const setScope = useIsms((state) => state.setScope);
	const markAssessed = useIsms((state) => state.markAssessed);
	const resetExample = useIsms((state) => state.resetExample);
	const replaceAll = useIsms((state) => state.replaceAll);
	const [message, setMessage] = (0, import_react.useState)("");
	const gaps = collectGaps(risks, notes, scope, todayIso());
	const rows = soaRows(risks, notes);
	const applicable = rows.filter((row) => row.status === "applicable" && !row.conflict).length;
	const excluded = rows.filter((row) => row.status === "na" && !row.conflict).length;
	function download() {
		const payload = JSON.stringify({
			scope,
			risks,
			notes
		}, null, 2);
		const blob = new Blob([payload], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = "sixpoint-register.json";
		link.click();
		URL.revokeObjectURL(url);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-4xl",
					children: "Review"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-2xl text-sm text-muted",
					children: "Clause 8.2 is the assessment record. Clause 8.3 is evidence the treatment happened. This page is what you keep."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						tone: "ghost",
						onClick: () => window.print(),
						children: "Print"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						tone: "ghost",
						onClick: download,
						children: "Export JSON"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "grid gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl",
						children: "Scope"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Organization",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							value: scope.organization,
							onChange: (event) => setScope({ organization: event.target.value })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "ISMS scope",
						hint: "What is inside, and what you are explicitly leaving out.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
							value: scope.statement,
							onChange: (event) => setScope({ statement: event.target.value })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Next review",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								type: "date",
								value: scope.reviewOn,
								onChange: (event) => setScope({ reviewOn: event.target.value })
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Last assessment (clause 8.2)",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								readOnly: true,
								value: scope.assessedOn ? showDate(scope.assessedOn) : "Not recorded"
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "no-print",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							onClick: markAssessed,
							children: "Record assessment as of today"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: "Register"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						applicable,
						" applicable controls · ",
						excluded,
						" justified exclusions · ",
						gaps.length,
						" open gaps"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[36rem] text-left text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "text-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "ID"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "Scenario"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "Inherent"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "Treatment"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "Residual"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 font-medium",
									children: "Acceptance"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: [...risks].sort((a, b) => a.id.localeCompare(b.id)).map((risk) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t border-line align-top",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 pr-3 font-semibold",
									children: risk.id
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "py-2 pr-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-medium",
										children: risk.title || "Untitled"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted",
										children: risk.owner || "No owner"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 pr-3 tabular-nums",
									children: level(risk.consequence, risk.likelihood)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 pr-3 capitalize",
									children: risk.treatment
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 pr-3 tabular-nums",
									children: level(risk.residualConsequence, risk.residualLikelihood)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2",
									children: risk.accepted ? `${risk.acceptedBy} · ${showDate(risk.acceptedOn)}` : "Open"
								})
							]
						}, risk.id)) })]
					})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl",
				children: "Gaps"
			}), gaps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm",
				children: "None. The method’s checks are satisfied for this register."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-col gap-2 text-sm",
				children: gaps.map((gap) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "border-b border-line pb-2 last:border-b-0",
					children: gap.text
				}, gap.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "no-print flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl",
						children: "File"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm font-medium",
						children: ["Import a Sixpoint JSON file", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "file",
							accept: "application/json",
							className: "mt-2 block w-full text-sm",
							onChange: (event) => {
								const file = event.target.files?.[0];
								if (!file) return;
								const reader = new FileReader();
								reader.onload = () => {
									try {
										const parsed = parseSnapshot(JSON.parse(String(reader.result)));
										if (!parsed || !replaceAll(parsed)) {
											setMessage("That file is not a Sixpoint register.");
											return;
										}
										setMessage("Imported.");
									} catch {
										setMessage("That file could not be read.");
									}
								};
								reader.readAsText(file);
							}
						})]
					}),
					message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm",
						children: message
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							tone: "ghost",
							onClick: resetExample,
							children: "Restore the worked example"
						})
					})
				]
			})
		]
	});
}
var FILTERS = [
	{
		id: "open",
		label: "Needs a decision"
	},
	{
		id: "applicable",
		label: "Applicable"
	},
	{
		id: "na",
		label: "Not applicable"
	},
	{
		id: "all",
		label: "All 93"
	}
];
function Statement() {
	const risks = useIsms((state) => state.risks);
	const notes = useIsms((state) => state.notes);
	const setNote = useIsms((state) => state.setNote);
	const justifyUndecided = useIsms((state) => state.justifyUndecided);
	const [filter, setFilter] = (0, import_react.useState)("open");
	const [theme, setTheme] = (0, import_react.useState)("all");
	const [active, setActive] = (0, import_react.useState)("5.1");
	const [bulk, setBulk] = (0, import_react.useState)("");
	const rows = (0, import_react.useMemo)(() => soaRows(risks, notes), [risks, notes]);
	const visible = rows.filter((row) => {
		if (theme !== "all" && row.control.theme !== theme) return false;
		if (filter === "all") return true;
		if (filter === "open") return row.status === "undecided" || row.conflict;
		return row.status === filter;
	});
	const current = rows.find((row) => row.control.id === active) ?? visible[0] ?? rows[0];
	const note = current ? notes[current.control.id] : void 0;
	const openCount = rows.filter((row) => row.status === "undecided" || row.conflict).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: "Statement of Applicability"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 max-w-2xl text-sm text-muted",
				children: [
					"All 93 Annex A controls. A control becomes applicable when a risk links it. Everything else needs a justification, or it stays open. ",
					openCount,
					" still need a decision."
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "flex flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Justify every remaining undecided control",
					hint: "Use this only when one reason truly covers the set. You can reopen any row after.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						value: bulk,
						onChange: (event) => setBulk(event.target.value),
						placeholder: "Why these controls are outside the scope"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						tone: "ghost",
						disabled: !bulk.trim(),
						onClick: () => {
							justifyUndecided(theme, bulk);
							setBulk("");
						},
						children: ["Apply to undecided ", theme === "all" ? "controls" : `${theme.toLowerCase()} controls`]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: FILTERS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": filter === item.id,
						onClick: () => setFilter(item.id),
						className: `min-h-11 rounded-md border px-3 text-sm font-semibold ${filter === item.id ? "border-ink bg-ink text-sheet" : "border-line bg-sheet text-ink"}`,
						children: item.label
					}, item.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
						label: "All themes",
						pressed: theme === "all",
						onClick: () => setTheme("all")
					}), THEMES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
						label: item,
						pressed: theme === item,
						onClick: () => setTheme(item)
					}, item))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-[1fr_20rem]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "flex max-h-[40rem] flex-col gap-1 overflow-auto",
					children: [visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-sm text-muted",
						children: "Nothing in this filter."
					}) : null, visible.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setActive(row.control.id),
						className: `flex w-full items-start justify-between gap-3 rounded-md px-3 py-2 text-left ${current?.control.id === row.control.id ? "bg-ink text-sheet" : "hover:bg-sheet"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "block text-sm font-semibold",
							children: [
								row.control.id,
								" · ",
								row.control.name
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `block text-sm ${current?.control.id === row.control.id ? "text-sheet" : "text-muted"}`,
							children: [
								row.control.theme,
								" · ",
								statusLabel(row.status),
								row.conflict ? " · conflict" : ""
							]
						})] })
					}) }, row.control.id))]
				}), current ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: current.control.theme
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-2xl",
							children: [
								current.control.id,
								" ",
								current.control.name
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm",
							children: current.reason
						}),
						current.linked.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								"Still linked from ",
								current.linked.map((risk) => risk.id).join(", "),
								". An exclusion conflicts until you unlink it."
							]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "text-sm font-medium",
								children: "Decision"
							}), [
								["auto", "Follow the register"],
								["applicable", "Applicable"],
								["na", "Not applicable"]
							].map(([force, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex min-h-11 items-center gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "radio",
									name: "soa-force",
									checked: (note?.force ?? "auto") === force,
									onChange: () => setNote(current.control.id, { force })
								}), label]
							}, force))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Justification",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
								value: note?.justification ?? "",
								onChange: (event) => setNote(current.control.id, { justification: event.target.value })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "How it is implemented",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
								value: note?.implementation ?? "",
								onChange: (event) => setNote(current.control.id, { implementation: event.target.value })
							})
						})
					]
				}) : null]
			})
		]
	});
}
function FilterChip({ label, pressed, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": pressed,
		onClick,
		className: `min-h-11 rounded-md border px-3 text-sm ${pressed ? "border-ink bg-sheet font-semibold" : "border-line text-muted"}`,
		children: label
	});
}
function statusLabel(status) {
	if (status === "na") return "Not applicable";
	if (status === "applicable") return "Applicable";
	return "Undecided";
}
var VIEWS = [
	{
		id: "board",
		label: "Board"
	},
	{
		id: "register",
		label: "Register"
	},
	{
		id: "statement",
		label: "Statement"
	},
	{
		id: "review",
		label: "Review"
	}
];
function IsmsApp() {
	const [view, setView] = (0, import_react.useState)("board");
	useHydrated();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "no-print border-b border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-serif text-2xl",
						children: "Sixpoint"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Risk register for clause 6.1"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "flex flex-wrap gap-2",
						"aria-label": "Register sections",
						children: VIEWS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-current": view === item.id ? "page" : void 0,
							onClick: () => setView(item.id),
							className: `min-h-11 rounded-md px-3 text-sm font-semibold ${view === item.id ? "bg-ink text-sheet" : "text-ink"}`,
							children: item.label
						}, item.id))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto w-full max-w-6xl px-4 py-6 md:px-8 md:py-8",
				children: [
					view === "board" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Board, { onOpen: setView }),
					view === "register" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Register, {}),
					view === "statement" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Statement, {}),
					view === "review" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Review, {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "no-print mx-auto w-full max-w-6xl px-4 pb-10 text-sm text-muted md:px-8",
				children: "A working register for the ISO/IEC 27001:2022 method. It does not certify the organization. Scores stay in this browser."
			})
		]
	});
}
function useHydrated() {
	(0, import_react.useEffect)(() => {
		Promise.resolve(useIsms.persist.rehydrate());
	}, []);
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IsmsApp, {});
}
//#endregion
export { Home as component };
