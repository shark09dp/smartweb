import { Kpi, MockFrame } from "./MockFrame";

const data = [
  { m: "Jul", in: 62, out: 48 },
  { m: "Ago", in: 70, out: 55 },
  { m: "Set", in: 58, out: 61 },
  { m: "Out", in: 81, out: 57 },
  { m: "Nov", in: 76, out: 63 },
  { m: "Dez", in: 88, out: 66 },
];

const bills = [
  { what: "Medição · Empreiteira de alvenaria", cc: "CC-07 Obra Jardins", val: "R$ 38.400", due: "hoje", tone: "text-amber-600" },
  { what: "NF-e · Concreto usinado", cc: "CC-07 Obra Jardins", val: "R$ 21.950", due: "amanhã", tone: "text-ink-500" },
  { what: "Honorários · Projeto Casa Lago", cc: "CC-12 Arquitetura", val: "+ R$ 14.000", due: "sex", tone: "text-green-600" },
];

export function CashflowMock() {
  return (
    <MockFrame crumb="Financeiro" title="Fluxo de caixa e contas">
      <div className="grid grid-cols-3 gap-2.5">
        <Kpi label="Saldo em contas" value="R$ 486 mil" />
        <Kpi label="A receber 30 dias" value="R$ 312 mil" tone="ok" hint="7 títulos" />
        <Kpi label="A pagar 30 dias" value="R$ 247 mil" tone="signal" hint="19 títulos" />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="text-xs font-semibold text-ink-700">Entradas x saídas (R$ mil)</p>
          <div className="mt-3 flex h-32 items-end gap-2.5">
            {data.map((d) => (
              <div key={d.m} className="flex flex-1 flex-col items-center gap-1">
                <div className="flex h-28 w-full items-end justify-center gap-0.5">
                  <div className="w-1/2 rounded-t bg-brand-500" style={{ height: `${d.in}%` }} />
                  <div className="w-1/2 rounded-t bg-ink-300" style={{ height: `${d.out}%` }} />
                </div>
                <span className="font-mono text-[10px] text-ink-500">{d.m}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-3">
          <p className="text-xs font-semibold text-ink-700">Próximos vencimentos</p>
          <ul className="mt-2 divide-y divide-line rounded-lg border border-line">
            {bills.map((b) => (
              <li key={b.what} className="flex items-center justify-between gap-3 px-3 py-2">
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-medium text-ink-800">{b.what}</p>
                  <p className="font-mono text-[10px] text-ink-500">{b.cc}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[12px] tabular-nums text-ink-900">{b.val}</p>
                  <p className={`text-[10px] ${b.tone}`}>{b.due}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-2 rounded-md bg-brand-50 px-2.5 py-1.5 text-[11px] text-brand-700">
            Extrato importado: 14 lançamentos conciliados automaticamente, 2 aguardando confirmação.
          </p>
        </div>
      </div>
    </MockFrame>
  );
}
