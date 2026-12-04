import { useState } from "react";
import { collectGaps, level, showDate, soaRows, todayIso } from "@/lib/isms/model";
import { parseSnapshot, useIsms } from "@/lib/isms/store";
import { Button, Field, Panel, TextField, AreaField } from "@/components/isms/ui";

export function Review() {
  const scope = useIsms((state) => state.scope);
  const risks = useIsms((state) => state.risks);
  const notes = useIsms((state) => state.notes);
  const setScope = useIsms((state) => state.setScope);
  const markAssessed = useIsms((state) => state.markAssessed);
  const resetExample = useIsms((state) => state.resetExample);
  const replaceAll = useIsms((state) => state.replaceAll);
  const [message, setMessage] = useState("");
  const today = todayIso();
  const gaps = collectGaps(risks, notes, scope, today);
  const rows = soaRows(risks, notes);
  const applicable = rows.filter((row) => row.status === "applicable" && !row.conflict).length;
  const excluded = rows.filter((row) => row.status === "na" && !row.conflict).length;

  function download() {
    const payload = JSON.stringify({ scope, risks, notes }, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sixpoint-register.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="no-print flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-4xl">Review</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Clause 8.2 is the assessment record. Clause 8.3 is evidence the treatment happened. This page is what you keep.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" tone="ghost" onClick={() => window.print()}>
            Print
          </Button>
          <Button type="button" tone="ghost" onClick={download}>
            Export JSON
          </Button>
        </div>
      </div>

      <Panel className="grid gap-4">
        <h2 className="text-2xl">Scope</h2>
        <Field label="Organization">
          <TextField value={scope.organization} onChange={(event) => setScope({ organization: event.target.value })} />
        </Field>
        <Field label="ISMS scope" hint="What is inside, and what you are explicitly leaving out.">
          <AreaField value={scope.statement} onChange={(event) => setScope({ statement: event.target.value })} />
        </Field>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Next review">
            <TextField type="date" value={scope.reviewOn} onChange={(event) => setScope({ reviewOn: event.target.value })} />
          </Field>
          <Field label="Last assessment (clause 8.2)">
            <TextField readOnly value={scope.assessedOn ? showDate(scope.assessedOn) : "Not recorded"} />
          </Field>
        </div>
        <div className="no-print">
          <Button type="button" onClick={markAssessed}>
            Record assessment as of today
          </Button>
        </div>
      </Panel>

      <Panel>
        <h2 className="text-2xl">Register</h2>
        <p className="mt-1 text-sm text-muted">
          {applicable} applicable controls · {excluded} justified exclusions · {gaps.length} open gaps
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="py-2 pr-3 font-medium">ID</th>
                <th className="py-2 pr-3 font-medium">Scenario</th>
                <th className="py-2 pr-3 font-medium">Inherent</th>
                <th className="py-2 pr-3 font-medium">Treatment</th>
                <th className="py-2 pr-3 font-medium">Residual</th>
                <th className="py-2 font-medium">Acceptance</th>
              </tr>
            </thead>
            <tbody>
              {[...risks]
                .sort((a, b) => a.id.localeCompare(b.id))
                .map((risk) => (
                  <tr key={risk.id} className="border-t border-line align-top">
                    <td className="py-2 pr-3 font-semibold">{risk.id}</td>
                    <td className="py-2 pr-3">
                      <p className="font-medium">{risk.title || "Untitled"}</p>
                      <p className="text-muted">{risk.owner || "No owner"}</p>
                    </td>
                    <td className="py-2 pr-3 tabular-nums">{level(risk.consequence, risk.likelihood)}</td>
                    <td className="py-2 pr-3 capitalize">{risk.treatment}</td>
                    <td className="py-2 pr-3 tabular-nums">
                      {level(risk.residualConsequence, risk.residualLikelihood)}
                    </td>
                    <td className="py-2">
                      {risk.accepted ? `${risk.acceptedBy} · ${showDate(risk.acceptedOn)}` : "Open"}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel>
        <h2 className="text-2xl">Gaps</h2>
        {gaps.length === 0 ? (
          <p className="mt-2 text-sm">None. The method’s checks are satisfied for this register.</p>
        ) : (
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            {gaps.map((gap) => (
              <li key={gap.id} className="border-b border-line pb-2 last:border-b-0">
                {gap.text}
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Panel className="no-print flex flex-col gap-3">
        <h2 className="text-2xl">File</h2>
        <label className="text-sm font-medium">
          Import a Sixpoint JSON file
          <input
            type="file"
            accept="application/json"
            className="mt-2 block w-full text-sm"
            onChange={(event) => {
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
            }}
          />
        </label>
        {message ? <p className="text-sm">{message}</p> : null}
        <div className="flex flex-wrap gap-2">
          <Button type="button" tone="ghost" onClick={resetExample}>
            Restore the worked example
          </Button>
        </div>
      </Panel>
    </div>
  );
}
