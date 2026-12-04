import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CONTROLS, type Theme } from "@/lib/isms/controls";
import {
  blankRisk,
  knownControl,
  nextRiskId,
  soaRow,
  todayIso,
  type Risk,
  type Scope,
  type SoaNote,
  type Treatment,
} from "@/lib/isms/model";

export type Snapshot = {
  scope: Scope;
  risks: Risk[];
  notes: Record<string, SoaNote>;
};

type Store = Snapshot & {
  example: boolean;
  setScope: (patch: Partial<Scope>) => void;
  addRisk: () => string;
  updateRisk: (id: string, patch: Partial<Risk>) => void;
  deleteRisk: (id: string) => void;
  setNote: (id: string, patch: Partial<SoaNote>) => void;
  justifyUndecided: (theme: Theme | "all", justification: string) => void;
  markAssessed: () => void;
  resetExample: () => void;
  startEmpty: () => void;
  replaceAll: (next: Snapshot) => boolean;
};

const PHYSICAL_EXCLUSION =
  "No premises are under the organization’s control. Staff work remotely. Media leaving a person’s home is covered by 7.10, which stays applicable.";

function note(force: SoaNote["force"], justification: string, implementation = ""): SoaNote {
  return { force, justification, implementation };
}

function risk(partial: Risk): Risk {
  return partial;
}

export function exampleSnapshot(): Snapshot {
  const risks: Risk[] = [
    risk({
      id: "R-01",
      title: "Malicious build from a stolen CI/CD token",
      scenario:
        "A stolen CI/CD token is used to publish a malicious release to customers. Consequence stays severe if it happens; only likelihood should fall.",
      source: "Compromised developer credential",
      asset: "Release pipeline and customer builds",
      consequence: 4,
      likelihood: 2,
      treatment: "modify",
      treatmentNote: "Hardware-backed keys, short-lived tokens, signed releases, and protected branches.",
      residualConsequence: 4,
      residualLikelihood: 1,
      owner: "Build lead",
      controlIds: ["5.17", "8.5", "8.4", "8.32", "8.28"],
      accepted: true,
      acceptedBy: "Security lead",
      acceptedOn: "2026-11-02",
      evidence: "Branch protection export and signing policy reviewed 2 Nov 2026.",
      updatedOn: "2026-11-02",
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
      controlIds: ["7.10", "8.1", "5.10"],
      accepted: true,
      acceptedBy: "Security lead",
      acceptedOn: "2026-11-02",
      evidence: "Device encryption report covers every active laptop.",
      updatedOn: "2026-11-02",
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
      controlIds: ["8.12", "5.10", "6.3"],
      accepted: true,
      acceptedBy: "People lead",
      acceptedOn: "2026-11-02",
      evidence: "Mail rule ticket PE-184 and the November awareness note.",
      updatedOn: "2026-11-02",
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
      updatedOn: "2026-11-02",
    }),
  ];

  const notes: Record<string, SoaNote> = {
    "5.17": note("auto", "", "Tokens and keys are stored in a hardware-backed vault. Shared passwords are not used on the pipeline."),
    "8.5": note("auto", "", "Release jobs require a short-lived workload identity. Personal access tokens are blocked."),
    "8.4": note("auto", "", "Source and pipeline settings are limited to the build owners. Changes are reviewed."),
    "8.32": note("auto", "", "Protected branches require review before a release tag is cut."),
    "8.28": note("auto", "", "Release artifacts are signed. The build image is pinned."),
    "7.10": note("auto", "", "Removable copies of customer exports are prohibited. Disk encryption covers the laptop itself."),
    "8.1": note("auto", "", "Every active laptop reports full-disk encryption and can be wiped remotely."),
    "5.10": note("auto", "", "Acceptable use forbids personal mailboxes for payroll and local copies of customer exports."),
    "8.12": note("auto", "", "The payroll share blocks send-to personal webmail."),
    "6.3": note("auto", "", "Payroll handlers received a short briefing in November, recorded with the attendance note."),
  };

  for (const control of CONTROLS) {
    if (control.theme === "Physical" && control.id !== "7.10") {
      notes[control.id] = note("na", PHYSICAL_EXCLUSION);
    }
  }

  return {
    scope: {
      organization: "Northline Studio",
      statement:
        "Design and delivery of customer software, the build pipeline, staff endpoints, and the supplier that hosts source control. Customer production environments are out of scope.",
      reviewOn: "2027-03-31",
      assessedOn: "2026-11-02",
    },
    risks,
    notes,
  };
}

function emptySnapshot(): Snapshot {
  return {
    scope: { organization: "", statement: "", reviewOn: "", assessedOn: "" },
    risks: [],
    notes: {},
  };
}

const INVALIDATING: (keyof Risk)[] = [
  "consequence",
  "likelihood",
  "residualConsequence",
  "residualLikelihood",
  "treatment",
  "controlIds",
  "owner",
];

export function isTreatment(value: string): value is Treatment {
  return value === "modify" || value === "avoid" || value === "share" || value === "retain";
}

export function parseSnapshot(raw: unknown): Snapshot | null {
  if (!raw || typeof raw !== "object") return null;
  const record = raw as Partial<Snapshot>;
  if (!record.scope || typeof record.scope !== "object") return null;
  if (!Array.isArray(record.risks)) return null;
  const scope = record.scope;
  if (typeof scope.organization !== "string" || typeof scope.statement !== "string") return null;
  const risks: Risk[] = [];
  for (const item of record.risks) {
    if (!item || typeof item !== "object") return null;
    const riskItem = item as Risk;
    if (typeof riskItem.id !== "string" || typeof riskItem.title !== "string") return null;
    if (!isTreatment(riskItem.treatment)) return null;
    if (
      !isValidScore(riskItem.consequence) ||
      !isValidScore(riskItem.likelihood) ||
      !isValidScore(riskItem.residualConsequence) ||
      !isValidScore(riskItem.residualLikelihood)
    ) {
      return null;
    }
    const controlIds = Array.isArray(riskItem.controlIds) ? riskItem.controlIds.filter(knownControl) : [];
    risks.push({ ...blankRisk(riskItem.id), ...riskItem, controlIds });
  }
  const notes: Record<string, SoaNote> = {};
  if (record.notes && typeof record.notes === "object") {
    for (const [id, value] of Object.entries(record.notes)) {
      if (!knownControl(id) || !value || typeof value !== "object") continue;
      const parsed = value as SoaNote;
      const force = parsed.force === "applicable" || parsed.force === "na" || parsed.force === "auto" ? parsed.force : "auto";
      notes[id] = {
        force,
        justification: typeof parsed.justification === "string" ? parsed.justification : "",
        implementation: typeof parsed.implementation === "string" ? parsed.implementation : "",
      };
    }
  }
  return {
    scope: {
      organization: scope.organization,
      statement: scope.statement,
      reviewOn: typeof scope.reviewOn === "string" ? scope.reviewOn : "",
      assessedOn: typeof scope.assessedOn === "string" ? scope.assessedOn : "",
    },
    risks,
    notes,
  };
}

function isValidScore(value: unknown): value is 1 | 2 | 3 | 4 {
  return value === 1 || value === 2 || value === 3 || value === 4;
}

const seeded = exampleSnapshot();

export const useIsms = create<Store>()(
  persist(
    (set, get) => ({
      ...seeded,
      example: true,
      setScope: (patch) => set((state) => ({ example: false, scope: { ...state.scope, ...patch } })),
      addRisk: () => {
        const id = nextRiskId(get().risks);
        set((state) => ({ example: false, risks: [...state.risks, blankRisk(id)] }));
        return id;
      },
      updateRisk: (id, patch) =>
        set((state) => ({
          example: false,
          risks: state.risks.map((item) => {
            if (item.id !== id) return item;
            const invalidates = INVALIDATING.some((key) => patch[key] !== undefined);
            const next: Risk = { ...item, ...patch, updatedOn: todayIso() };
            if (invalidates) {
              next.accepted = false;
              next.acceptedOn = "";
            }
            return next;
          }),
        })),
      deleteRisk: (id) =>
        set((state) => ({ example: false, risks: state.risks.filter((item) => item.id !== id) })),
      setNote: (id, patch) =>
        set((state) => {
          const prev = state.notes[id];
          return {
            example: false,
            notes: {
              ...state.notes,
              [id]: {
                force: patch.force ?? prev?.force ?? "auto",
                justification: patch.justification ?? prev?.justification ?? "",
                implementation: patch.implementation ?? prev?.implementation ?? "",
              },
            },
          };
        }),
      justifyUndecided: (theme, justification) => {
        const text = justification.trim();
        if (!text) return;
        set((state) => {
          const notes = { ...state.notes };
          for (const control of CONTROLS) {
            if (theme !== "all" && control.theme !== theme) continue;
            const row = soaRow(control, state.risks, notes[control.id]);
            if (row.status !== "undecided") continue;
            notes[control.id] = note("na", text, notes[control.id]?.implementation ?? "");
          }
          return { example: false, notes };
        });
      },
      markAssessed: () =>
        set((state) => ({ example: false, scope: { ...state.scope, assessedOn: todayIso() } })),
      resetExample: () => set({ ...exampleSnapshot(), example: true }),
      startEmpty: () => set({ ...emptySnapshot(), example: false }),
      replaceAll: (next) => {
        const parsed = parseSnapshot(next);
        if (!parsed) return false;
        set({ ...parsed, example: false });
        return true;
      },
    }),
    {
      name: "sixpoint-isms-v1",
      skipHydration: true,
      partialize: (state) => ({
        scope: state.scope,
        risks: state.risks,
        notes: state.notes,
        example: state.example,
      }),
    },
  ),
);
