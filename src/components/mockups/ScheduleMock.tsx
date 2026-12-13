import { MockFrame } from "./MockFrame";

const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago"];
// início e fim em meses (0 a 8), avanço real em %
const rows = [
  { name: "Serviços preliminares", start: 0, end: 1, done: 100 },
  { name: "Fundação", start: 0.6, end: 2, done: 100 },
  { name: "Supraestrutura", start: 1.6, end: 3.8, done: 92 },
  { name: "Alvenaria", start: 3, end: 4.6, done: 58, late: true },
  { name: "Instalações", start: 3.8, end: 6, done: 34 },
  { name: "Revestimentos", start: 5, end: 7, done: 12 },
  { name: "Pintura e entrega", start: 6.6, end: 8, done: 0 },
];
const today = 4.9;

export function ScheduleMock() {
  return (
    <MockFrame crumb="OBRA-07" title="Cronograma físico-financeiro">
      <div className="overflow-x-auto">
        <div className="min-w-[520px]">
          <div className="grid grid-cols-[150px_1fr] border-b border-line pb-1.5 text-[11px] text-ink-500">
            <span>Etapa</span>
            <div className="grid grid-cols-8">
              {months.map((m) => (
                <span key={m} className="text-center font-mono">{m}</span>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-[150px] right-0">
              <div className="absolute inset-y-0 w-px bg-brand-500" style={{ left: `${(today / 8) * 100}%` }}>
                <span className="absolute -top-0.5 left-1 rounded bg-brand-600 px-1 font-mono text-[9px] text-white">hoje</span>
              </div>
            </div>
            {rows.map((r) => (
              <div key={r.name} className="grid grid-cols-[150px_1fr] items-center border-b border-line/60 py-2">
                <span className="truncate pr-2 text-[12px] text-ink-700">{r.name}</span>
                <div className="relative h-5">
                  <div
                    className={`absolute inset-y-0 rounded border ${r.late ? "border-red-300 bg-red-50" : "border-brand-200 bg-brand-50"}`}
                    style={{ left: `${(r.start / 8) * 100}%`, width: `${((r.end - r.start) / 8) * 100}%` }}
                  >
                    <div className={`h-full rounded-l ${r.late ? "bg-red-400" : "bg-brand-500"}`} style={{ width: `${r.done}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-ink-500">
            <span className="flex items-center gap-1.5"><i className="h-2 w-4 rounded-sm border border-brand-200 bg-brand-50" /> Previsto</span>
            <span className="flex items-center gap-1.5"><i className="h-2 w-4 rounded-sm bg-brand-500" /> Realizado</span>
            <span className="flex items-center gap-1.5"><i className="h-2 w-4 rounded-sm bg-red-400" /> Etapa atrasada</span>
          </div>
        </div>
      </div>
    </MockFrame>
  );
}
