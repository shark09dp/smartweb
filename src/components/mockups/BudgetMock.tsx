import { MockFrame } from "./MockFrame";

const items = [
  { stage: "Fundação", desc: "Estaca escavada, diâmetro 30 cm", un: "m", qty: "420,00", unit: "R$ 86,40", total: "R$ 36.288", src: "SINAPI" },
  { stage: "Supraestrutura", desc: "Concreto usinado fck 30 MPa, lançado", un: "m³", qty: "96,50", unit: "R$ 612,10", total: "R$ 59.068", src: "SINAPI" },
  { stage: "Alvenaria", desc: "Alvenaria de bloco cerâmico 14 cm", un: "m²", qty: "1.180,00", unit: "R$ 74,90", total: "R$ 88.382", src: "SINAPI" },
  { stage: "Revestimentos", desc: "Porcelanato 80x80 com rejunte", un: "m²", qty: "640,00", unit: "R$ 168,30", total: "R$ 107.712", src: "Própria" },
];

export function BudgetMock() {
  return (
    <MockFrame crumb="OBRA-07" title="Orçamento analítico · versão 3 (aprovada)">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px] text-left text-[12px]">
          <thead className="text-[11px] uppercase tracking-wide text-ink-500">
            <tr className="border-b border-line">
              <th className="py-2 font-medium">Etapa</th>
              <th className="py-2 font-medium">Serviço</th>
              <th className="py-2 text-right font-medium">Qtd.</th>
              <th className="py-2 text-right font-medium">Unitário</th>
              <th className="py-2 text-right font-medium">Total</th>
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.desc} className="border-b border-line/60">
                <td className="py-2 text-ink-500">{i.stage}</td>
                <td className="py-2 text-ink-800">
                  {i.desc}
                  <span className={`ml-2 rounded px-1 py-px font-mono text-[9px] ${i.src === "SINAPI" ? "bg-brand-50 text-brand-700" : "bg-amber-50 text-amber-700"}`}>
                    {i.src}
                  </span>
                </td>
                <td className="py-2 text-right font-mono tabular-nums text-ink-600">{i.qty} {i.un}</td>
                <td className="py-2 text-right font-mono tabular-nums text-ink-600">{i.unit}</td>
                <td className="py-2 text-right font-mono tabular-nums text-ink-900">{i.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2.5 text-[12px]">
        <div className="rounded-lg bg-paper p-2.5">
          <p className="text-ink-500">Custo estimado</p>
          <p className="font-mono font-semibold tabular-nums text-ink-950">R$ 1.240.000</p>
        </div>
        <div className="rounded-lg bg-paper p-2.5">
          <p className="text-ink-500">BDI</p>
          <p className="font-mono font-semibold tabular-nums text-ink-950">19,5%</p>
        </div>
        <div className="rounded-lg bg-brand-600 p-2.5 text-white">
          <p className="text-brand-100">Valor contratado</p>
          <p className="font-mono font-semibold tabular-nums">R$ 1.481.800</p>
        </div>
      </div>
    </MockFrame>
  );
}
