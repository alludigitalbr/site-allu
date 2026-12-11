import type { ReactNode } from "react";

function Frame({ title, children, caption = true }: { title: string; children: ReactNode; caption?: boolean }) {
  return (
    <figure>
      <div className="rounded-2xl overflow-hidden shadow-2xl shadow-brand-600/10 card-surface">
        <div className="flex items-center gap-1.5 border-b border-border-subtle px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-ink-200 dark:bg-ink-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-200 dark:bg-ink-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-200 dark:bg-ink-700" />
          <span className="ml-3 text-xs font-medium text-ink-500 dark:text-ink-400">{title}</span>
        </div>
        <div className="p-4 sm:p-5">{children}</div>
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-xs text-ink-500 dark:text-ink-400">
          Ilustração da interface. Nomes e dados são exemplos.
        </figcaption>
      )}
    </figure>
  );
}

function Avatar({ nome, cor = "bg-brand-500" }: { nome: string; cor?: string }) {
  return (
    <span className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white ${cor}`}>
      {nome.slice(0, 1)}
    </span>
  );
}

const cores = ["bg-brand-500", "bg-accent-blue", "bg-accent-500", "bg-ink-700", "bg-brand-700", "bg-ink-500"];

const filas = [
  { nome: "Recepção", atendentes: ["Camila", "Bianca"] },
  { nome: "Relacionamento", atendentes: ["Fernanda", "Luiza"] },
  { nome: "Administrativo", atendentes: ["Paula"] },
  { nome: "Triagem", atendentes: ["Renata"] },
];

export function HeroMockup() {
  return (
    <Frame title="Nura CRM · Visão da supervisão">
      <div className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-4">
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">Filas</p>
          {filas.map((f, i) => (
            <div
              key={f.nome}
              className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                i === 0 ? "bg-brand-50 dark:bg-brand-500/10 text-brand-700 dark:text-brand-400" : "text-ink-700 dark:text-ink-200"
              }`}
            >
              {f.nome}
            </div>
          ))}
        </div>
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 rounded-lg gradient-brand px-3 py-2 text-xs font-semibold text-white">
            <span className="h-2 w-2 rounded-full bg-white" /> 1 número de WhatsApp
          </div>
          {[
            { c: "Mariana", m: "Oi! Queria saber sobre a avaliação.", f: "Recepção", a: "Camila" },
            { c: "Juliana", m: "Posso remarcar meu retorno?", f: "Relacionamento", a: "Fernanda" },
            { c: "Patrícia", m: "Preciso da segunda via do pagamento.", f: "Administrativo", a: "Paula" },
            { c: "Aline", m: "Gostaria de tirar uma dúvida.", f: "Triagem", a: "Renata" },
          ].map((x, i) => (
            <div key={x.c} className="flex items-center gap-3 rounded-xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 px-3 py-2.5">
              <Avatar nome={x.c} cor={cores[(i + 2) % cores.length]} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-ink-900 dark:text-white">{x.c}</p>
                <p className="truncate text-xs text-ink-500 dark:text-ink-400">{x.m}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-[11px] font-semibold text-brand-600">{x.f}</p>
                <p className="text-[11px] text-ink-500 dark:text-ink-400">{x.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function ResponsavelMockup() {
  return (
    <Frame title="Conversa em atendimento">
      <div className="rounded-xl bg-brand-50 dark:bg-ink-800 border border-brand-100 dark:border-ink-700 p-4 grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
        {[
          ["Cliente", "Mariana"],
          ["Responsável", "Camila Souza"],
          ["Departamento", "Recepção"],
          ["Status", "Em atendimento"],
        ].map(([k, v]) => (
          <div key={k}>
            <p className="text-ink-500 dark:text-ink-400">{k}</p>
            <p className="mt-0.5 font-semibold text-ink-900 dark:text-white">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-2.5 text-sm">
        <p className="max-w-[80%] rounded-2xl rounded-tl-sm bg-ink-100 dark:bg-ink-800 px-4 py-2.5 text-ink-900 dark:text-white">
          Oi! Gostaria de agendar uma avaliação.
        </p>
        <p className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm gradient-brand px-4 py-2.5 text-white">
          Olá, Mariana! Aqui é a Camila, da recepção. Vou te ajudar com isso.
        </p>
      </div>
    </Frame>
  );
}

export function DashboardMockup() {
  const kpis = [
    ["Aguardando cliente", "A atendente já respondeu"],
    ["Aguardando atendente", "Resposta pendente da equipe"],
    ["Em andamento", "Conversas abertas agora"],
    ["Pendentes", "Atendimentos sem conclusão"],
  ];
  const barras = [78, 54, 64, 38, 46, 30];
  const nomes = ["Camila", "Bianca", "Fernanda", "Luiza", "Paula", "Renata"];
  const dep = [
    ["Recepção", 70],
    ["Relacionamento", 55],
    ["Administrativo", 35],
    ["Triagem", 45],
  ] as const;
  return (
    <Frame title="Nura CRM · Painel de gestão">
      <div className="grid grid-cols-2 gap-3">
        {kpis.map(([t, d], i) => (
          <div
            key={t}
            className={`rounded-xl border p-3 ${
              i < 2 ? "border-brand-400 bg-brand-50 dark:bg-brand-500/10" : "border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900"
            }`}
          >
            <p className="text-xs font-semibold text-ink-900 dark:text-white">{t}</p>
            <div className="mt-2 h-2 w-12 rounded-full bg-ink-200 dark:bg-ink-700" aria-hidden />
            <p className="mt-2 text-[11px] text-ink-500 dark:text-ink-400">{d}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl border border-ink-200 dark:border-ink-800 p-3">
          <p className="text-xs font-semibold text-ink-900 dark:text-white">Atendimentos por atendente</p>
          <div className="mt-3 flex h-24 items-end gap-2">
            {barras.map((h, i) => (
              <div key={nomes[i]} className="flex flex-1 flex-col items-center gap-1">
                <div className="w-full rounded-t bg-brand-500/80" style={{ height: `${h}%` }} />
                <span className="text-[9px] text-ink-500 dark:text-ink-400">{nomes[i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-ink-200 dark:border-ink-800 p-3">
          <p className="text-xs font-semibold text-ink-900 dark:text-white">Por departamento</p>
          <div className="mt-3 space-y-2.5">
            {dep.map(([n, v]) => (
              <div key={n}>
                <p className="text-[11px] text-ink-500 dark:text-ink-400">{n}</p>
                <div className="mt-1 h-2 rounded-full bg-ink-100 dark:bg-ink-800">
                  <div className="h-2 rounded-full bg-accent-blue" style={{ width: `${v}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

const colunas = [
  { t: "Novo contato", cards: [["Larissa", "Recepção", "Camila", "Novo contato", "5 min"], ["Carolina", "Triagem", "Renata", "Prioridade", "12 min"]] },
  { t: "Avaliação", cards: [["Mariana", "Recepção", "Camila", "Avaliação", "1 h"]] },
  { t: "Procedimento", cards: [["Juliana", "Relacionamento", "Fernanda", "Procedimento", "3 h"]] },
  { t: "Pós-atendimento", cards: [["Patrícia", "Relacionamento", "Luiza", "Retorno", "1 dia"]] },
];

export function KanbanMockup() {
  return (
    <Frame title="Nura CRM · Kanban operacional">
      <div className="mb-3 flex flex-wrap gap-2 text-[11px]">
        {["Etiqueta", "Atendente", "Data", "Tempo de atendimento"].map((f) => (
          <span key={f} className="rounded-full border border-ink-200 dark:border-ink-800 px-3 py-1 font-medium text-ink-700 dark:text-ink-200">
            Filtrar por {f.toLowerCase()}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {colunas.map((c) => (
          <div key={c.t} className="rounded-xl bg-ink-50 dark:bg-ink-800/60 p-2.5">
            <p className="px-1 pb-2 text-xs font-semibold text-ink-700 dark:text-ink-200">{c.t}</p>
            <div className="space-y-2">
              {c.cards.map(([n, d, a, tag, t]) => (
                <div key={n} className="rounded-lg bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 p-2.5">
                  <p className="text-xs font-semibold text-ink-900 dark:text-white">{n}</p>
                  <p className="mt-0.5 text-[11px] text-ink-500 dark:text-ink-400">{d} · {a}</p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-brand-50 dark:bg-brand-500/10 px-2 py-0.5 text-[10px] font-semibold text-brand-700 dark:text-brand-400">{tag}</span>
                    <span className="text-[10px] text-ink-500 dark:text-ink-400">{t}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function ChatInternoMockup() {
  return (
    <Frame title="Chat interno da equipe">
      <div className="space-y-3 text-sm">
        <div className="flex items-end gap-2.5">
          <Avatar nome="Supervisora" cor="bg-accent-blue" />
          <div>
            <p className="mb-1 text-[11px] font-semibold text-ink-500 dark:text-ink-400">Supervisora</p>
            <p className="max-w-xs rounded-2xl rounded-bl-sm bg-ink-100 dark:bg-ink-800 px-4 py-2.5 text-ink-900 dark:text-white">
              Camila, consegue verificar o retorno da cliente Mariana?
            </p>
          </div>
        </div>
        <div className="flex flex-row-reverse items-end gap-2.5">
          <Avatar nome="Camila" />
          <div className="text-right">
            <p className="mb-1 text-[11px] font-semibold text-ink-500 dark:text-ink-400">Camila · Recepção</p>
            <p className="inline-block rounded-2xl rounded-br-sm gradient-brand px-4 py-2.5 text-white">Sim! Já estou verificando.</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function ProdutividadeVisuais() {
  const box = "rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-800/60 p-3 text-xs";
  return {
    automacao: (
      <div className={box}>
        <div className="flex items-center gap-2 font-semibold text-ink-900 dark:text-white">
          <span className="rounded bg-brand-500 px-1.5 py-0.5 text-[10px] text-white">Gatilho</span> Nova mensagem
          <span aria-hidden>→</span>
          <span className="rounded bg-accent-blue px-1.5 py-0.5 text-[10px] text-white">Ação</span> Direcionar à fila
        </div>
      </div>
    ),
    respostas: (
      <div className={box}>
        <p className="font-semibold text-ink-900 dark:text-white">/orientacoes</p>
        <p className="mt-1 text-ink-500 dark:text-ink-400">Orientações antes e depois do procedimento.</p>
      </div>
    ),
    agendadas: (
      <div className={box}>
        <p className="font-semibold text-ink-900 dark:text-white">Mensagem programada</p>
        <p className="mt-1 text-ink-500 dark:text-ink-400">Acompanhamento pós-atendimento · envio na data escolhida</p>
      </div>
    ),
    etiquetas: (
      <div className={`${box} flex flex-wrap gap-1.5`}>
        {["Novo contato", "Avaliação", "Procedimento", "Retorno", "Pós-atendimento", "Prioridade"].map((t) => (
          <span key={t} className="rounded-full bg-brand-50 dark:bg-brand-500/10 px-2 py-0.5 text-[10px] font-semibold text-brand-700 dark:text-brand-400">{t}</span>
        ))}
      </div>
    ),
  };
}
