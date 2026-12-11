"use client";

import { useState } from "react";

const departamentos = [
  {
    nome: "Recepção",
    itens: ["Primeiro contato", "Informações sobre procedimentos", "Agendamentos e dúvidas"],
  },
  {
    nome: "Relacionamento",
    itens: ["Acompanhamento das clientes", "Pós-atendimento", "Retornos e fidelização"],
  },
  {
    nome: "Administrativo",
    itens: ["Questões financeiras", "Pagamentos", "Demandas administrativas"],
  },
  {
    nome: "Triagem",
    itens: [
      "Identificação da necessidade da cliente",
      "Organização das solicitações",
      "Direcionamento para o departamento responsável",
    ],
  },
];

export default function Departamentos() {
  const [ativo, setAtivo] = useState(0);
  const atual = departamentos[ativo];

  return (
    <div className="mt-12 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 items-center">
      <div className="relative rounded-3xl card-surface p-6 sm:p-8">
        <div className="mx-auto flex w-fit items-center gap-2 rounded-full gradient-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25">
          <span className="h-2 w-2 rounded-full bg-white" />
          1 número de WhatsApp
        </div>
        <div aria-hidden className="mx-auto h-8 w-px bg-brand-400/60" />
        <div role="tablist" aria-label="Departamentos" className="grid grid-cols-2 gap-3">
          {departamentos.map((d, i) => (
            <button
              key={d.nome}
              role="tab"
              aria-selected={ativo === i}
              onClick={() => setAtivo(i)}
              onMouseEnter={() => setAtivo(i)}
              className={`rounded-2xl border px-4 py-4 text-left text-sm font-semibold transition-all ${
                ativo === i
                  ? "border-brand-500 bg-brand-50 dark:bg-brand-500/10 text-brand-700 dark:text-brand-400 shadow-md"
                  : "border-ink-200 dark:border-ink-800 text-ink-700 dark:text-ink-200 hover:border-brand-400"
              }`}
            >
              <span className="block text-xs font-medium uppercase tracking-wide opacity-70">Fila</span>
              {d.nome}
            </button>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-ink-500 dark:text-ink-400">
          Ilustração. Toque em um departamento para ver o papel de cada fila.
        </p>
      </div>

      <div role="tabpanel" className="rounded-3xl bg-brand-50 dark:bg-ink-900 border border-brand-100 dark:border-ink-800 p-7 sm:p-9">
        <h3 className="text-2xl font-bold text-ink-900 dark:text-white">{atual.nome}</h3>
        <ul className="mt-5 space-y-3">
          {atual.itens.map((item) => (
            <li key={item} className="flex items-start gap-3 text-ink-700 dark:text-ink-200">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ink-500 dark:text-ink-400">
          As conversas ficam organizadas por fila e a gestão acompanha tudo em um só lugar.
        </p>
      </div>
    </div>
  );
}
