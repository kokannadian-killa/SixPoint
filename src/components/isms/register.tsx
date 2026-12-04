import { useEffect, useMemo, useState } from "react";
import { CONTROLS, CONTROL_BY_ID } from "@/lib/isms/controls";
import {
  SCORE_LABELS,
  TREATMENTS,
  bandOf,
  level,
  todayIso,
  type Score,
  type Treatment,
} from "@/lib/isms/model";
import { useIsms } from "@/lib/isms/store";
import { AreaField, BandLine, Button, Field, Panel, ScoreMark, ScorePicker, TextField } from "@/components/isms/ui";

export function Register() {
  const risks = useIsms((state) => state.risks);
  const addRisk = useIsms((state) => state.addRisk);
  const updateRisk = useIsms((state) => state.updateRisk);
  const deleteRisk = useIsms((state) => state.deleteRisk);
  const [selected, setSelected] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const ordered = useMemo(() => [...risks].sort((a, b) => a.id.localeCompare(b.id)), [risks]);
  const current = ordered.find((risk) => risk.id === selected) ?? null;

  useEffect(() => {
    if (!selected && ordered[0]) setSelected(ordered[0].id);
    if (selected && !ordered.some((risk) => risk.id === selected)) {
      setSelected(ordered[0]?.id ?? null);
      setConfirmDelete(false);
    }
  }, [ordered, selected]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-4xl">Risk register</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Write the scenario, score inherent risk, choose a treatment, then set residual risk and record acceptance. Changing a score clears acceptance.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => {
            const id = addRisk();
            setSelected(id);
          }}
        >
          Add scenario
        </Button>
      </div>

      {ordered.length === 0 ? (
        <Panel>
          <p className="text-sm text-muted">The register is empty. Add a scenario to start clause 6.1.2.</p>
        </Panel>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[18rem_1fr]">
          <ul className="flex flex-col gap-2">
            {ordered.map((risk) => {
              const residual = level(risk.residualConsequence, risk.residualLikelihood);
              const active = risk.id === current?.id;
              return (
                <li key={risk.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(risk.id);
                      setConfirmDelete(false);
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-3 text-left ${
                      active ? "border-ink bg-sheet" : "border-line bg-sheet"
                    }`}
                  >
                    <span>
                      <span className="block text-sm font-semibold">{risk.id}</span>
                      <span className="block text-sm text-muted">{risk.title || "Untitled"}</span>
                    </span>
                    <ScoreMark value={residual} />
                  </button>
                </li>
              );
            })}
          </ul>

          {current ? (
            <Panel className="flex flex-col gap-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-muted">{current.id}</p>
                  <h2 className="text-3xl">{current.title || "Untitled scenario"}</h2>
                </div>
                {confirmDelete ? (
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      tone="oxide"
                      onClick={() => {
                        deleteRisk(current.id);
                        setConfirmDelete(false);
                      }}
                    >
                      Confirm remove
                    </Button>
                    <Button type="button" tone="ghost" onClick={() => setConfirmDelete(false)}>
                      Keep
                    </Button>
                  </div>
                ) : (
                  <Button type="button" tone="ghost" onClick={() => setConfirmDelete(true)}>
                    Remove
                  </Button>
                )}
              </div>

              <Field label="Title">
                <TextField
                  value={current.title}
                  placeholder="What would a manager call this?"
                  onChange={(event) => updateRisk(current.id, { title: event.target.value })}
                />
              </Field>
              <Field label="Scenario" hint="Source, event, what is harmed, and the consequence.">
                <AreaField
                  value={current.scenario}
                  onChange={(event) => updateRisk(current.id, { scenario: event.target.value })}
                />
              </Field>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Risk source">
                  <TextField
                    value={current.source}
                    onChange={(event) => updateRisk(current.id, { source: event.target.value })}
                  />
                </Field>
                <Field label="Asset or objective">
                  <TextField
                    value={current.asset}
                    onChange={(event) => updateRisk(current.id, { asset: event.target.value })}
                  />
                </Field>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <ScorePicker
                  label="Consequence"
                  value={current.consequence}
                  hint={SCORE_LABELS[current.consequence].consequence}
                  onChange={(value) => updateRisk(current.id, { consequence: value })}
                />
                <ScorePicker
                  label="Likelihood this year"
                  value={current.likelihood}
                  hint={SCORE_LABELS[current.likelihood].likelihood}
                  onChange={(value) => updateRisk(current.id, { likelihood: value })}
                />
              </div>
              <p className="text-sm">
                Inherent{" "}
                <strong className="tabular-nums">{level(current.consequence, current.likelihood)}</strong>
                {" · "}
                {bandOf(level(current.consequence, current.likelihood)).label}
              </p>

              <fieldset className="flex flex-col gap-2">
                <legend className="text-sm font-medium">Treatment</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {TREATMENTS.map((option) => {
                    const selectedTreatment = current.treatment === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={selectedTreatment}
                        onClick={() => updateRisk(current.id, { treatment: option.id as Treatment })}
                        className={`rounded-md border px-3 py-3 text-left ${
                          selectedTreatment ? "border-ink bg-ink text-sheet" : "border-line bg-paper text-ink"
                        }`}
                      >
                        <span className="block text-sm font-semibold">{option.label}</span>
                        <span className={`mt-1 block text-sm ${selectedTreatment ? "text-sheet" : "text-muted"}`}>
                          {option.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <Field label="Treatment note">
                <AreaField
                  value={current.treatmentNote}
                  onChange={(event) => updateRisk(current.id, { treatmentNote: event.target.value })}
                />
              </Field>

              <ControlLinker
                selected={current.controlIds}
                onChange={(controlIds) => updateRisk(current.id, { controlIds })}
              />

              <div className="grid gap-4 md:grid-cols-2">
                <ScorePicker
                  label="Residual consequence"
                  value={current.residualConsequence}
                  hint="Often unchanged. Controls more often cut likelihood."
                  onChange={(value) => updateRisk(current.id, { residualConsequence: value })}
                />
                <ScorePicker
                  label="Residual likelihood"
                  value={current.residualLikelihood}
                  hint={SCORE_LABELS[current.residualLikelihood].likelihood}
                  onChange={(value) => updateRisk(current.id, { residualLikelihood: value })}
                />
              </div>
              <p className="flex flex-wrap items-center gap-2 text-sm">
                <span>Residual</span>
                <ScoreMark value={level(current.residualConsequence, current.residualLikelihood)} />
                <BandLine value={level(current.residualConsequence, current.residualLikelihood)} />
              </p>

              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Risk owner">
                  <TextField
                    value={current.owner}
                    onChange={(event) => updateRisk(current.id, { owner: event.target.value })}
                  />
                </Field>
                <Field label="Accepted by" hint={current.accepted ? `Accepted ${current.acceptedOn}` : "Not accepted"}>
                  <TextField
                    value={current.acceptedBy}
                    onChange={(event) => updateRisk(current.id, { acceptedBy: event.target.value })}
                  />
                </Field>
              </div>
              <Field label="Evidence" hint="What would you show an auditor that this treatment is real?">
                <AreaField
                  value={current.evidence}
                  onChange={(event) => updateRisk(current.id, { evidence: event.target.value })}
                />
              </Field>
              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  disabled={!current.acceptedBy.trim() || !current.owner.trim()}
                  onClick={() =>
                    updateRisk(current.id, {
                      accepted: true,
                      acceptedBy: current.acceptedBy.trim(),
                      acceptedOn: todayIso(),
                    })
                  }
                >
                  {current.accepted ? "Acceptance recorded" : "Record acceptance"}
                </Button>
                {current.accepted ? (
                  <Button
                    type="button"
                    tone="ghost"
                    onClick={() => updateRisk(current.id, { accepted: false, acceptedOn: "" })}
                  >
                    Withdraw acceptance
                  </Button>
                ) : null}
              </div>
            </Panel>
          ) : null}
        </div>
      )}
    </div>
  );
}

function ControlLinker({ selected, onChange }: { selected: string[]; onChange: (ids: string[]) => void }) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const matches = CONTROLS.filter((control) => {
    if (!needle) return false;
    return (
      control.id.includes(needle) ||
      control.name.toLowerCase().includes(needle) ||
      control.theme.toLowerCase().includes(needle)
    );
  }).slice(0, 8);

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium">Linked Annex A controls</p>
      <div className="flex flex-wrap gap-2">
        {selected.length === 0 ? <span className="text-sm text-muted">None yet.</span> : null}
        {selected.map((id) => (
          <button
            key={id}
            type="button"
            className="rounded-md border border-line bg-paper px-2 py-1 text-left text-sm"
            onClick={() => onChange(selected.filter((item) => item !== id))}
          >
            {id} {CONTROL_BY_ID[id]?.name ?? ""} · remove
          </button>
        ))}
      </div>
      <TextField
        value={query}
        placeholder="Search controls, for example 8.5 or backup"
        onChange={(event) => setQuery(event.target.value)}
        aria-label="Search Annex A controls"
      />
      {matches.length > 0 ? (
        <ul className="flex flex-col gap-1">
          {matches.map((control) => {
            const on = selected.includes(control.id);
            return (
              <li key={control.id}>
                <button
                  type="button"
                  className="w-full rounded-md px-2 py-2 text-left text-sm hover:bg-paper"
                  onClick={() => {
                    onChange(on ? selected.filter((id) => id !== control.id) : [...selected, control.id]);
                    setQuery("");
                  }}
                >
                  {on ? "Linked" : "Link"} {control.id} · {control.name}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
