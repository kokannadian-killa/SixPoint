import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import { bandOf, type Score } from "@/lib/isms/model";

export function ScoreMark({ value }: { value: number }) {
  const band = bandOf(value);
  const tone =
    band.key === "board"
      ? "bg-oxide text-on-oxide"
      : band.key === "lead"
        ? "bg-oxide-soft text-oxide"
        : "border border-line bg-sheet text-ink";
  return (
    <span
      className={`inline-flex min-h-8 min-w-8 items-center justify-center rounded-md px-2 text-sm font-semibold tabular-nums ${tone}`}
      title={band.label}
    >
      {value}
    </span>
  );
}

export function BandLine({ value }: { value: number }) {
  return <span className="text-sm text-muted">{bandOf(value).label}</span>;
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-ink">{label}</span>
      {children}
      {hint ? <span className="text-muted">{hint}</span> : null}
    </label>
  );
}

const fieldClass =
  "w-full rounded-md border border-line bg-sheet px-3 py-2.5 text-ink outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxide";

export function TextField(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${fieldClass} ${props.className ?? ""}`} />;
}

export function AreaField(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${fieldClass} min-h-24 ${props.className ?? ""}`} />;
}

export function Button({
  tone = "ink",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: "ink" | "oxide" | "ghost" }) {
  const tones = {
    ink: "bg-ink text-sheet hover:opacity-90",
    oxide: "bg-oxide text-on-oxide hover:opacity-90",
    ghost: "border border-line bg-sheet text-ink hover:border-ink",
  } as const;
  return (
    <button
      {...props}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${tones[tone]} ${className}`}
    />
  );
}

export function ScorePicker({
  label,
  value,
  hint,
  onChange,
}: {
  label: string;
  value: Score;
  hint: string;
  onChange: (value: Score) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-sm font-medium text-ink">{label}</legend>
      <div className="grid grid-cols-4 gap-2">
        {([1, 2, 3, 4] as Score[]).map((score) => {
          const selected = score === value;
          return (
            <button
              key={score}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(score)}
              className={`min-h-11 rounded-md border text-sm font-semibold tabular-nums ${
                selected ? "border-ink bg-ink text-sheet" : "border-line bg-sheet text-ink"
              }`}
            >
              {score}
            </button>
          );
        })}
      </div>
      <p className="text-sm text-muted">{hint}</p>
    </fieldset>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-lg border border-line bg-sheet p-4 md:p-5 ${className}`}>{children}</section>;
}
