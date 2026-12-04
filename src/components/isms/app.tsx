import { useEffect, useState } from "react";
import { Board } from "@/components/isms/board";
import { Register } from "@/components/isms/register";
import { Review } from "@/components/isms/review";
import { Statement } from "@/components/isms/statement";
import { useIsms } from "@/lib/isms/store";

type View = "board" | "register" | "statement" | "review";

const VIEWS: { id: View; label: string }[] = [
  { id: "board", label: "Board" },
  { id: "register", label: "Register" },
  { id: "statement", label: "Statement" },
  { id: "review", label: "Review" },
];

export function IsmsApp() {
  const [view, setView] = useState<View>("board");
  useHydrated();

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="no-print border-b border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <p className="font-serif text-2xl">Sixpoint</p>
            <p className="text-sm text-muted">Risk register for clause 6.1</p>
          </div>
          <nav className="flex flex-wrap gap-2" aria-label="Register sections">
            {VIEWS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-current={view === item.id ? "page" : undefined}
                onClick={() => setView(item.id)}
                className={`min-h-11 rounded-md px-3 text-sm font-semibold ${
                  view === item.id ? "bg-ink text-sheet" : "text-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-6 md:px-8 md:py-8">
        {view === "board" && <Board onOpen={setView} />}
        {view === "register" && <Register />}
        {view === "statement" && <Statement />}
        {view === "review" && <Review />}
      </main>
      <footer className="no-print mx-auto w-full max-w-6xl px-4 pb-10 text-sm text-muted md:px-8">
        A working register for the ISO/IEC 27001:2022 method. It does not certify the organization. Scores stay in this browser.
      </footer>
    </div>
  );
}

function useHydrated(): void {
  useEffect(() => {
    void Promise.resolve(useIsms.persist.rehydrate());
  }, []);
}
