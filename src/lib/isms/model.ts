import { format, isValid, parseISO } from "date-fns";
import { CONTROLS, CONTROL_BY_ID, type Control, type Theme } from "@/lib/isms/controls";

export type Score = 1 | 2 | 3 | 4;
export type Treatment = "modify" | "avoid" | "share" | "retain";
export type BandKey = "owner" | "lead" | "board";
export type SoaForce = "auto" | "applicable" | "na";

export type Scope = {
  organization: string;
  statement: string;
  reviewOn: string;
  assessedOn: string;
};

export type Risk = {
  id: string;
  title: string;
  scenario: string;
  source: string;
  asset: string;
  consequence: Score;
  likelihood: Score;
  treatment: Treatment;
  treatmentNote: string;
  residualConsequence: Score;
  residualLikelihood: Score;
  owner: string;
  controlIds: string[];
  accepted: boolean;
  acceptedBy: string;
  acceptedOn: string;
  evidence: string;
  updatedOn: string;
};

export type SoaNote = {
  force: SoaForce;
  justification: string;
  implementation: string;
};

export type SoaStatus = "applicable" | "na" | "undecided";

export type SoaRow = {
  control: Control;
  status: SoaStatus;
  reason: string;
  linked: Risk[];
  conflict: boolean;
};

export const SCORE_LABELS: Record<Score, { consequence: string; likelihood: string }> = {
  1: {
    consequence: "Local inconvenience. No customer or legal effect.",
    likelihood: "Not expected. No recent precedent.",
  },
  2: {
    consequence: "One team disrupted, or a limited confidentiality leak.",
    likelihood: "Possible. It has happened in this sector.",
  },
  3: {
    consequence: "Customer, regulatory, or material financial harm.",
    likelihood: "Expected somewhere in scope this year.",
  },
  4: {
    consequence: "Severe harm to the organization or to people.",
    likelihood: "Already happening, or almost certain.",
  },
};

export const TREATMENTS: { id: Treatment; label: string; hint: string }[] = [
  {
    id: "modify",
    label: "Modify",
    hint: "Apply controls that reduce likelihood, consequence, or both.",
  },
  {
    id: "avoid",
    label: "Avoid",
    hint: "Stop the activity that creates the risk.",
  },
  {
    id: "share",
    label: "Share",
    hint: "A contract or insurance shifts some consequence. It does not remove accountability.",
  },
  {
    id: "retain",
    label: "Retain",
    hint: "Keep the risk. Residual should match inherent, and the owner must accept it.",
  },
];

export function isScore(value: number): value is Score {
  return value === 1 || value === 2 || value === 3 || value === 4;
}

export function level(consequence: Score, likelihood: Score): number {
  return consequence * likelihood;
}

export function bandOf(score: number): { key: BandKey; label: string } {
  if (score <= 4) return { key: "owner", label: "Risk owner may accept" };
  if (score <= 9) return { key: "lead", label: "Security lead must approve" };
  return { key: "board", label: "Top management must accept" };
}

export function showDate(iso: string): string {
  if (!iso) return "Not set";
  const parsed = parseISO(iso);
  if (!isValid(parsed)) return iso;
  return format(parsed, "d MMM yyyy");
}

export function todayIso(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function nextRiskId(risks: Risk[]): string {
  const max = risks.reduce((highest, risk) => {
    const match = /^R-(\d+)$/.exec(risk.id);
    return match ? Math.max(highest, Number(match[1])) : highest;
  }, 0);
  return `R-${String(max + 1).padStart(2, "0")}`;
}

export function blankRisk(id: string): Risk {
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
    updatedOn: todayIso(),
  };
}

export function soaRow(control: Control, risks: Risk[], note: SoaNote | undefined): SoaRow {
  const linked = risks.filter((risk) => risk.controlIds.includes(control.id));
  const force = note?.force ?? "auto";
  const justification = note?.justification.trim() ?? "";

  if (force === "na") {
    return {
      control,
      status: "na",
      reason: justification || "Exclusion has no justification",
      linked,
      conflict: linked.length > 0 || justification.length === 0,
    };
  }

  if (linked.length > 0 || force === "applicable") {
    const reason =
      linked.length > 0
        ? `Linked from ${linked.map((risk) => risk.id).join(", ")}`
        : justification || "Marked applicable, but not justified";
    return {
      control,
      status: "applicable",
      reason,
      linked,
      conflict: linked.length === 0 && justification.length === 0,
    };
  }

  return {
    control,
    status: "undecided",
    reason: "Not linked to a risk, and not justified as out of scope",
    linked,
    conflict: true,
  };
}

export function soaRows(risks: Risk[], notes: Record<string, SoaNote>): SoaRow[] {
  return CONTROLS.map((control) => soaRow(control, risks, notes[control.id]));
}

export type Gap = { id: string; text: string };

export function collectGaps(risks: Risk[], notes: Record<string, SoaNote>, scope: Scope, today: string): Gap[] {
  const gaps: Gap[] = [];
  if (!scope.organization.trim() || !scope.statement.trim()) {
    gaps.push({ id: "scope", text: "Name the organization and write the ISMS scope before treating risks." });
  }
  if (!scope.assessedOn) {
    gaps.push({ id: "assessed", text: "Clause 8.2 still needs a date for this assessment." });
  }
  if (scope.reviewOn && scope.reviewOn < today) {
    gaps.push({ id: "review", text: "The planned review date has passed. Re-score and record a new assessment." });
  }

  for (const risk of risks) {
    const residual = level(risk.residualConsequence, risk.residualLikelihood);
    if (!risk.title.trim() || !risk.scenario.trim()) {
      gaps.push({ id: `${risk.id}-story`, text: `${risk.id} needs a title and a scenario a second assessor could repeat.` });
    }
    if (!risk.owner.trim()) {
      gaps.push({ id: `${risk.id}-owner`, text: `${risk.id} has no risk owner.` });
    }
    if (risk.treatment === "modify" && risk.controlIds.length === 0) {
      gaps.push({ id: `${risk.id}-controls`, text: `${risk.id} is modified but no Annex A control is linked.` });
    }
    if (risk.treatment === "retain") {
      const inherent = level(risk.consequence, risk.likelihood);
      if (residual !== inherent) {
        gaps.push({
          id: `${risk.id}-retain`,
          text: `${risk.id} is retained, but residual ${residual} does not match inherent ${inherent}.`,
        });
      }
    }
    if (!risk.accepted) {
      gaps.push({
        id: `${risk.id}-accept`,
        text: `${risk.id} residual ${residual} is not accepted. ${bandOf(residual).label}.`,
      });
    } else if (!risk.evidence.trim()) {
      gaps.push({ id: `${risk.id}-evidence`, text: `${risk.id} is accepted with no evidence note.` });
    }
  }

  const undecided = new Map<string, number>();
  for (const row of soaRows(risks, notes)) {
    if (row.status === "undecided") {
      undecided.set(row.control.theme, (undecided.get(row.control.theme) ?? 0) + 1);
    } else if (row.conflict) {
      gaps.push({ id: `soa-${row.control.id}`, text: `${row.control.id} conflicts: ${row.reason}.` });
    } else if (row.status === "applicable" && !(notes[row.control.id]?.implementation ?? "").trim()) {
      gaps.push({
        id: `impl-${row.control.id}`,
        text: `${row.control.id} is applicable but has no implementation note.`,
      });
    }
  }
  for (const [theme, count] of undecided) {
    gaps.push({
      id: `soa-${theme}`,
      text: `${count} ${theme.toLowerCase()} controls are still undecided on the Statement of Applicability.`,
    });
  }

  return gaps;
}

export function knownControl(id: string): boolean {
  return Boolean(CONTROL_BY_ID[id]);
}

export function themeOf(id: string): Theme | undefined {
  return CONTROL_BY_ID[id]?.theme;
}
