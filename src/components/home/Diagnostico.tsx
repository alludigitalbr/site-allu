"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site-data";
import { trackLead } from "@/lib/track";

const perguntas = [
  "Um cliente consegue ver os dados de outro?",
  "Se o servidor cair hoje, você volta rápido? O backup já foi testado ou só está “configurado”?",
  "As chaves de API estão protegidas, fora do código que a IA gerou?",
  "Você sabe quanto vai custar por mês quando entrar gente de verdade?",
  "Você tem a senha do servidor, e não só quem montou o protótipo?",
];

const opcoes = ["Sim", "Não", "Não sei"];

// Na pergunta 1, "Sim" é o risco; nas demais, o risco é "Não".
const seguro = (i: number, r: string) => (i === 0 ? r === "Não" : r === "Sim");

export default function Diagnostico() {
  const [respostas, setRespostas] = useState<Record<number, string>>({});
  const completo = Object.keys(respostas).length === perguntas.length;
  const riscos = Object.entries(respostas).filter(([i, r]) => !seguro(Number(i), r)).length;

  const mensagem = [
    "Olá! Fiz o checklist “Antes de publicar” no site da Allu:",
    ...perguntas.map((p, i) => `- ${p} ${respostas[i]}`),
  ].join("\n");

  return (
    <section id="antes-de-publicar" className="py-20 lg:py-24 bg-ink-50 dark:bg-ink-950 scroll-mt-20">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="text-3xl sm:text-4xl font-bold text-ink-900 dark:text-white">
          Antes de colocar cliente de verdade no seu sistema ou aplicativo, confira
        </h2>
        <p className="mt-3 text-ink-500 dark:text-ink-400">
          Cinco perguntas, menos de 1 minuto. Se alguma resposta foi &quot;não sei&quot;, a gente
          pode te ajudar.
        </p>

        <div className="mt-8 space-y-4">
          {perguntas.map((pergunta, i) => (
            <fieldset
              key={pergunta}
              className="rounded-2xl bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 p-5"
            >
              <legend className="sr-only">{pergunta}</legend>
              <p aria-hidden className="font-semibold text-ink-900 dark:text-white">
                {i + 1}. {pergunta}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {opcoes.map((opcao) => (
                  <button
                    key={opcao}
                    type="button"
                    aria-pressed={respostas[i] === opcao}
                    onClick={() => setRespostas((r) => ({ ...r, [i]: opcao }))}
                    className={`rounded-full px-5 py-2 text-sm font-medium border transition-colors ${
                      respostas[i] === opcao
                        ? "gradient-brand border-transparent text-white"
                        : "border-ink-200 dark:border-ink-800 text-ink-700 dark:text-ink-200 hover:border-brand-600"
                    }`}
                  >
                    {opcao}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>

        <div aria-live="polite">
          {completo && (
            <div className="mt-8 rounded-2xl border-l-4 border-brand-500 bg-white dark:bg-ink-900 p-6">
              <p className="text-lg font-semibold text-ink-900 dark:text-white">
                {riscos === 0
                  ? "Boa base. Vale confirmar com um olhar técnico antes de crescer."
                  : `${riscos} ${riscos === 1 ? "ponto de atenção" : "pontos de atenção"} para resolver antes de colocar clientes reais.`}
              </p>
              <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">
                O Diagnóstico de 1 hora (R$ 200) revisa esses pontos no seu sistema e te entrega a
                lista do que corrigir primeiro.
              </p>
              <a
                href={whatsappLink(mensagem)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackLead}
                className="mt-5 inline-flex items-center justify-center rounded-lg gradient-brand px-7 py-3.5 text-sm font-semibold text-white"
              >
                Fale aqui com meu resultado
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
