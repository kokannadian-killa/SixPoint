import { useMemo, useState } from "react";
import { THEMES, type Theme } from "@/lib/isms/controls";
import { soaRows, type SoaStatus } from "@/lib/isms/model";
import { useIsms } from "@/lib/isms/store";
import { AreaField, Button, Field, Panel, TextField } from "@/components/isms/ui";

const FILTERS: { id: "open" | SoaStatus | "all"; label: string }[] = [
  { id: "open", label: "Needs a decision" },
  { id: "applicable", label: "Applicable" },
  { id: "na", label: "Not applicable" },
  { id: "all", label: "All 93" },
];

export function Statement() {
  const risks = useIsms((state) => state.risks);
  const notes = useIsms((state) => state.notes);
  const setNote = useIsms((state) => state.setNote);
  const justifyUndecided = useIsms((state) => state.justifyUndecided);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("open");
  const [theme, setTheme] = useState<Theme | "all">("all");
  const [active, setActive] = useState("5.1");
  const [bulk, setBulk] = useState("");
  const rows = useMemo(() => soaRows(risks, notes), [risks, notes]);
  const visible = rows.filter((row) => {
    if (theme !== "all" && row.control.theme !== theme) return false;
    if (filter === "all") return true;
    if (filter === "open") return row.status === "undecided" || row.conflict;
    return row.status === filter;
  });
  const current = rows.find((row) => row.control.id === active) ?? visible[0] ?? rows[0];
  const note = current ? notes[current.control.id] : undefined;
  const openCount = rows.filter((row) => row.status === "undecided" || row.conflict).length;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-4xl">Statement of Applicability</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          All 93 Annex A controls. A control becomes applicable when a risk links it. Everything else needs a justification, or it stays open. {openCount} still need a decision.
        </p>
      </div>

      <Panel className="flex flex-col gap-3">
        <Field
          label="Justify every remaining undecided control"
          hint="Use this only when one reason truly covers the set. You can reopen any row after."
        >
          <TextField
            value={bulk}
            onChange={(event) => setBulk(event.target.value)}
            placeholder="Why these controls are outside the scope"
          />
        </Field>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            tone="ghost"
            disabled={!bulk.trim()}
            onClick={() => {
              justifyUndecided(theme, bulk);
              setBulk("");
            }}
          >
            Apply to undecided {theme === "all" ? "controls" : `${theme.toLowerCase()} controls`}
          </Button>
        </div>
      </Panel>

      <div className="no-print flex flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={`min-h-11 rounded-md border px-3 text-sm font-semibold ${
                filter === item.id ? "border-ink bg-ink text-sheet" : "border-line bg-sheet text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <FilterChip label="All themes" pressed={theme === "all"} onClick={() => setTheme("all")} />
          {THEMES.map((item) => (
            <FilterChip key={item} label={item} pressed={theme === item} onClick={() => setTheme(item)} />
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_20rem]">
        <ul className="flex max-h-[40rem] flex-col gap-1 overflow-auto">
          {visible.length === 0 ? <li className="text-sm text-muted">Nothing in this filter.</li> : null}
          {visible.map((row) => (
            <li key={row.control.id}>
              <button
                type="button"
                onClick={() => setActive(row.control.id)}
                className={`flex w-full items-start justify-between gap-3 rounded-md px-3 py-2 text-left ${
                  current?.control.id === row.control.id ? "bg-ink text-sheet" : "hover:bg-sheet"
                }`}
              >
                <span>
                  <span className="block text-sm font-semibold">
                    {row.control.id} · {row.control.name}
                  </span>
                  <span className={`block text-sm ${current?.control.id === row.control.id ? "text-sheet" : "text-muted"}`}>
                    {row.control.theme} · {statusLabel(row.status)}
                    {row.conflict ? " · conflict" : ""}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {current ? (
          <Panel className="flex flex-col gap-3">
            <p className="text-sm text-muted">{current.control.theme}</p>
            <h2 className="text-2xl">
              {current.control.id} {current.control.name}
            </h2>
            <p className="text-sm">{current.reason}</p>
            {current.linked.length > 0 ? (
              <p className="text-sm text-muted">
                Still linked from {current.linked.map((risk) => risk.id).join(", ")}. An exclusion conflicts until you unlink it.
              </p>
            ) : null}
            <fieldset className="flex flex-col gap-2">
              <legend className="text-sm font-medium">Decision</legend>
              {(
                [
                  ["auto", "Follow the register"],
                  ["applicable", "Applicable"],
                  ["na", "Not applicable"],
                ] as const
              ).map(([force, label]) => (
                <label key={force} className="flex min-h-11 items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="soa-force"
                    checked={(note?.force ?? "auto") === force}
                    onChange={() => setNote(current.control.id, { force })}
                  />
                  {label}
                </label>
              ))}
            </fieldset>
            <Field label="Justification">
              <AreaField
                value={note?.justification ?? ""}
                onChange={(event) => setNote(current.control.id, { justification: event.target.value })}
              />
            </Field>
            <Field label="How it is implemented">
              <AreaField
                value={note?.implementation ?? ""}
                onChange={(event) => setNote(current.control.id, { implementation: event.target.value })}
              />
            </Field>
          </Panel>
        ) : null}
      </div>
    </div>
  );
}

function FilterChip({ label, pressed, onClick }: { label: string; pressed: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`min-h-11 rounded-md border px-3 text-sm ${pressed ? "border-ink bg-sheet font-semibold" : "border-line text-muted"}`}
    >
      {label}
    </button>
  );
}

function statusLabel(status: SoaStatus): string {
  if (status === "na") return "Not applicable";
  if (status === "applicable") return "Applicable";
  return "Undecided";
}
