import { collectGaps, level, showDate, soaRows, todayIso } from "@/lib/isms/model";
import { useIsms } from "@/lib/isms/store";
import { Panel, ScoreMark } from "@/components/isms/ui";

type View = "board" | "register" | "statement" | "review";

export function Board({ onOpen }: { onOpen: (view: View) => void }) {
  const scope = useIsms((state) => state.scope);
  const risks = useIsms((state) => state.risks);
  const notes = useIsms((state) => state.notes);
  const example = useIsms((state) => state.example);
  const startEmpty = useIsms((state) => state.startEmpty);
  const today = todayIso();
  const gaps = collectGaps(risks, notes, scope, today);
  const rows = soaRows(risks, notes);
  const decided = rows.filter((row) => row.status !== "undecided" && !row.conflict).length;
  const bands = { owner: 0, lead: 0, board: 0 };
  for (const risk of risks) {
    const score = level(risk.residualConsequence, risk.residualLikelihood);
    const key = score <= 4 ? "owner" : score <= 9 ? "lead" : "board";
    bands[key] += 1;
  }
  const total = Math.max(risks.length, 1);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <p className="text-sm font-medium tracking-wide text-oxide uppercase">ISO/IEC 27001:2022 · Clause 6.1</p>
        <h1 className="text-4xl text-ink md:text-5xl">
          {scope.organization.trim() || "Untitled organization"}
        </h1>
        <p className="max-w-3xl text-base text-muted">
          {scope.statement.trim() || "Write the scope on the review page. Only information inside that boundary is scored."}
        </p>
        {example ? (
          <p className="max-w-3xl text-sm text-ink">
            The four risks are the worked example. Edit them, or start from an empty register.
          </p>
        ) : null}
      </header>

      <div className="grid gap-3 md:grid-cols-4">
        <Metric label="Risks" value={String(risks.length)} />
        <Metric label="SoA decided" value={`${decided} / 93`} />
        <Metric label="Open gaps" value={String(gaps.length)} />
        <Metric label="Next review" value={showDate(scope.reviewOn)} />
      </div>

      <Panel>
        <h2 className="text-2xl">Residual risk</h2>
        <p className="mt-1 text-sm text-muted">Consequence × likelihood. 1–4 owner, 5–9 security lead, 10–16 top management.</p>
        <div className="mt-4 flex h-3 overflow-hidden rounded-md bg-line" aria-hidden="true">
          <span className="bg-ink" style={{ width: `${(bands.owner / total) * 100}%` }} />
          <span className="bg-oxide-soft" style={{ width: `${(bands.lead / total) * 100}%` }} />
          <span className="bg-oxide" style={{ width: `${(bands.board / total) * 100}%` }} />
        </div>
        <ul className="mt-4 grid gap-2 text-sm md:grid-cols-3">
          <li>Owner band · {bands.owner}</li>
          <li>Security lead · {bands.lead}</li>
          <li>Top management · {bands.board}</li>
        </ul>
      </Panel>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <h2 className="text-2xl">Register</h2>
          {risks.length === 0 ? (
            <p className="mt-3 text-sm text-muted">No scenarios yet.</p>
          ) : (
            <ul className="mt-3 flex flex-col gap-2">
              {[...risks]
                .sort((a, b) => a.id.localeCompare(b.id))
                .map((risk) => (
                  <li key={risk.id} className="flex items-center justify-between gap-3 border-b border-line py-2 last:border-b-0">
                    <div>
                      <p className="text-sm font-semibold">
                        {risk.id} · {risk.title || "Untitled"}
                      </p>
                      <p className="text-sm text-muted">{risk.accepted ? "Residual accepted" : "Acceptance missing"}</p>
                    </div>
                    <ScoreMark value={level(risk.residualConsequence, risk.residualLikelihood)} />
                  </li>
                ))}
            </ul>
          )}
          <button type="button" className="mt-4 text-sm font-semibold text-oxide" onClick={() => onOpen("register")}>
            Open the register
          </button>
        </Panel>
        <Panel>
          <h2 className="text-2xl">What is still open</h2>
          {gaps.length === 0 ? (
            <p className="mt-3 text-sm text-ink">
              Every scored risk is accepted, and every Annex A control is either linked or justified. Record the assessment date if you change a score.
            </p>
          ) : (
            <ul className="mt-3 flex max-h-80 flex-col gap-2 overflow-auto text-sm">
              {gaps.slice(0, 8).map((gap) => (
                <li key={gap.id} className="border-b border-line pb-2 text-ink last:border-b-0">
                  {gap.text}
                </li>
              ))}
            </ul>
          )}
          {gaps.length > 8 ? <p className="mt-2 text-sm text-muted">{gaps.length - 8} more on the review page.</p> : null}
          <div className="mt-4 flex flex-wrap gap-4">
            <button type="button" className="text-sm font-semibold text-oxide" onClick={() => onOpen("statement")}>
              Statement of Applicability
            </button>
            <button type="button" className="text-sm font-semibold text-oxide" onClick={() => onOpen("review")}>
              Review and export
            </button>
          </div>
        </Panel>
      </div>

      <div className="no-print flex flex-wrap gap-3">
        <button type="button" className="text-sm font-semibold text-ink underline" onClick={startEmpty}>
          Start an empty register
        </button>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-sheet px-4 py-3">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 font-serif text-2xl tabular-nums text-ink">{value}</p>
    </div>
  );
}
