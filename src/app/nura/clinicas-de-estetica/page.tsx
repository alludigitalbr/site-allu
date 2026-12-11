import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import NuraSubNav from "@/components/nura/NuraSubNav";
import NuraFaq from "@/components/nura/NuraFaq";
import Reveal from "@/components/clinicas/Reveal";
import Departamentos from "@/components/clinicas/Departamentos";
import { DemoCta, NuraLink, WhatsCta } from "@/components/clinicas/CtaButton";
import {
  ChatInternoMockup,
  DashboardMockup,
  HeroMockup,
  KanbanMockup,
  ProdutividadeVisuais,
  ResponsavelMockup,
} from "@/components/clinicas/Mockups";
import { pageMeta } from "@/lib/seo";

const title = "Nura CRM para clínicas de estética — um WhatsApp, vários departamentos";
const description =
  "Centralize o WhatsApp da clínica, organize os departamentos em filas, saiba quem atende cada cliente e acompanhe a operação da sua equipe com o Nura CRM.";

export const metadata: Metadata = pageMeta({
  title,
  description,
  path: "/nura/clinicas-de-estetica",
});

const dores = [
  ["Clientes esperando resposta", "Uma cliente envia mensagem, mas ninguém percebe que ela ficou sem atendimento."],
  ["Falta de visibilidade", "Você não sabe exatamente qual atendente está responsável por cada conversa."],
  ["Departamentos misturados", "Recepção, financeiro, relacionamento e triagem disputam espaço no mesmo WhatsApp."],
  ["Falta de supervisão", "Para saber como está o atendimento, você precisa perguntar individualmente para cada colaboradora."],
  ["Informações espalhadas", "Conversas e informações importantes ficam nos celulares pessoais das atendentes."],
  ["Acompanhamentos esquecidos", "Clientes que precisam de retorno acabam esquecidas no meio de tantas conversas."],
];

const faq = [
  {
    q: "Posso utilizar um único número de WhatsApp com várias atendentes?",
    a: "Sim. O Nura centraliza as conversas de um número de WhatsApp e permite que várias atendentes trabalhem no mesmo canal, cada uma com seu acesso.",
  },
  {
    q: "Consigo separar o atendimento por departamentos?",
    a: "Sim. As conversas são organizadas em filas, como Recepção, Relacionamento, Administrativo e Triagem. A quantidade de filas depende do plano contratado.",
  },
  {
    q: "Consigo identificar quem está atendendo cada cliente?",
    a: "Sim. Cada conversa tem uma responsável identificada, e a gestão acompanha a distribuição dos atendimentos.",
  },
  {
    q: "A supervisora consegue visualizar os atendimentos pendentes?",
    a: "Sim. O painel de gestão mostra os atendimentos pendentes e a diferença entre quem está aguardando resposta da cliente e quem está aguardando resposta da atendente.",
  },
  {
    q: "É possível programar mensagens?",
    a: "Sim. Você pode programar mensagens e acompanhamentos para manter o relacionamento com as clientes no momento adequado.",
  },
  {
    q: "Consigo organizar as conversas com etiquetas?",
    a: "Sim. As etiquetas classificam as conversas por perfil, interesse, etapa ou necessidade da cliente.",
  },
  {
    q: "Posso acompanhar a operação através de um Kanban?",
    a: "Sim. O Kanban operacional mostra os atendimentos em colunas, com a cliente, a responsável, etiquetas e o status de cada conversa.",
  },
  {
    q: "A equipe consegue conversar internamente sem utilizar números pessoais?",
    a: "Sim. O chat interno permite trocar informações sobre o atendimento dentro do próprio Nura, sem depender de grupos improvisados.",
  },
  {
    q: "É possível automatizar etapas do atendimento?",
    a: "Sim. Os fluxos automatizam etapas de determinados processos para reduzir tarefas manuais. A automação apoia a equipe e não a substitui.",
  },
];

const antes = [
  "Conversas misturadas",
  "Atendentes sem identificação clara",
  "Clientes aguardando resposta",
  "Supervisão manual",
  "Departamentos desorganizados",
  "Informações espalhadas",
];
const com = [
  "Filas organizadas por departamento",
  "Responsáveis identificados",
  "Visibilidade sobre pendências",
  "Gestão centralizada",
  "Acompanhamento operacional",
  "Comunicação interna organizada",
];
const perfil = [
  "Clínicas com múltiplas atendentes",
  "Negócios com recepção e departamentos especializados",
  "Clínicas com uma supervisora ou gerente",
  "Operações que utilizam um único número de WhatsApp",
  "Clínicas que precisam acompanhar a qualidade e a organização dos atendimentos",
];

const pilares = [
  ["Consultoria de gestão de atendimento", "Ajudamos a identificar gargalos, organizar departamentos, estruturar filas e melhorar os processos de atendimento da sua clínica."],
  ["Implantação e configuração personalizada", "Adaptamos o Nura à estrutura da sua operação: departamentos, atendentes, responsáveis, etiquetas e fluxos de atendimento."],
  ["Customização para o seu negócio", "Sua clínica tem processos e necessidades próprias. Trabalhamos para adequar a solução à realidade da sua equipe e da sua operação."],
  ["Suporte e acompanhamento", "Você não fica sozinha tentando descobrir como utilizar o sistema. Conta com suporte para evoluir a utilização da plataforma e melhorar a gestão dos atendimentos."],
];
const crmTradicional = [
  "Você contrata o sistema.",
  "Você precisa descobrir como organizar tudo.",
  "Você configura e administra sozinha.",
  "Você precisa encontrar soluções para os gargalos.",
];
const nuraParceria = [
  "Tecnologia e consultoria.",
  "Organização da operação.",
  "Configuração alinhada ao seu negócio.",
  "Suporte especializado.",
  "Evolução contínua da gestão de atendimento.",
];

const eyebrow = "text-sm font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400";
const h2 = "mt-3 text-3xl sm:text-4xl font-bold text-ink-900 dark:text-white";
const lead = "mt-4 text-lg text-ink-500 dark:text-ink-400";

function Check({ ok = true }: { ok?: boolean }) {
  return (
    <span
      aria-hidden
      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
        ok ? "bg-brand-500 text-white" : "bg-ink-200 dark:bg-ink-700 text-ink-500 dark:text-ink-300"
      }`}
    >
      {ok ? "✓" : "×"}
    </span>
  );
}

export default function ClinicasPage() {
  const visuais = ProdutividadeVisuais();
  const recursos = [
    ["Automação de fluxos", "Automatize etapas de determinados processos de atendimento, reduzindo tarefas manuais e tornando a operação mais organizada.", visuais.automacao],
    ["Respostas rápidas", "Padronize respostas para dúvidas frequentes, procedimentos, orientações e informações da clínica.", visuais.respostas],
    ["Mensagens agendadas", "Programe mensagens e acompanhamentos para manter o relacionamento com as clientes no momento adequado.", visuais.agendadas],
    ["Etiquetas", "Classifique e organize as conversas de acordo com o perfil, interesse, etapa ou necessidade de cada cliente.", visuais.etiquetas],
  ] as const;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <Header />
      <NuraSubNav />
      <main className="flex-1">
        {/* HERO */}
        <section className="relative pt-14 pb-20 lg:pt-20 lg:pb-28 overflow-hidden">
          <div aria-hidden className="absolute inset-0 -z-10 gradient-mesh bg-white dark:bg-ink-950" />
          <div className="mx-auto max-w-6xl px-5 grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-12 items-center">
            <div>
              <p className={eyebrow}>Nura CRM para clínicas de estética</p>
              <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-ink-900 dark:text-white">
                Sua clínica cresceu.{" "}
                <span className="gradient-brand-text">Seu atendimento precisa acompanhar esse crescimento.</span>
              </h1>
              <p className="mt-6 text-lg text-ink-500 dark:text-ink-400">
                Um único WhatsApp para toda a equipe, departamentos organizados e controle de cada atendimento. Tenha
                visibilidade sobre quem está atendendo, quais clientes aguardam resposta e onde sua operação precisa
                de atenção.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <WhatsCta label="Quero organizar minha clínica" />
                <NuraLink label="Conhecer o Nura CRM" />
              </div>
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-ink-200 dark:border-ink-800 pt-6">
                {[
                  ["1", "número de WhatsApp"],
                  ["4", "departamentos"],
                  ["6+", "atendentes"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <dt className="text-3xl font-bold gradient-brand-text">{n}</dt>
                    <dd className="mt-1 text-sm text-ink-500 dark:text-ink-400">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Reveal>
              <HeroMockup />
            </Reveal>
          </div>
        </section>

        {/* DORES */}
        <section className="py-20 lg:py-24 bg-ink-50 dark:bg-ink-950">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal className="max-w-3xl">
              <p className={eyebrow}>Você se identifica?</p>
              <h2 className={h2}>Sua equipe atende o dia inteiro. Mas você sabe o que realmente acontece no WhatsApp?</h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {dores.map(([t, d], i) => (
                <Reveal key={t} delay={i * 60}>
                  <div className="h-full rounded-2xl bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 p-6">
                    <h3 className="font-semibold text-ink-900 dark:text-white">{t}</h3>
                    <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">{d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <p className="mt-10 max-w-3xl border-l-4 border-brand-500 pl-5 text-lg font-medium text-ink-900 dark:text-white">
                O problema não é sua equipe trabalhar pouco. É não ter uma estrutura que permita organizar e acompanhar
                todo esse trabalho.
              </p>
            </Reveal>
          </div>
        </section>

        {/* DEPARTAMENTOS */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal className="max-w-3xl">
              <p className={eyebrow}>Um WhatsApp, quatro departamentos</p>
              <h2 className={h2}>Toda a clínica conectada em um único lugar.</h2>
              <p className={lead}>
                Diferentes áreas trabalham no mesmo número de WhatsApp, cada uma com a sua própria fila de atendimento.
              </p>
            </Reveal>
            <Departamentos />
          </div>
        </section>

        {/* RESPONSÁVEL */}
        <section className="py-20 lg:py-24 bg-ink-50 dark:bg-ink-950">
          <div className="mx-auto max-w-6xl px-5 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <p className={eyebrow}>Responsabilidade clara</p>
              <h2 className={h2}>Chega de perguntar quem está cuidando de cada conversa.</h2>
              <p className={lead}>
                O nome da atendente responsável aparece claramente na conversa, junto com o departamento e o status do
                atendimento.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Identifique a pessoa responsável",
                  "Acompanhe a distribuição dos atendimentos",
                  "Tenha mais transparência na operação",
                  "Facilite a supervisão da equipe",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-3 text-ink-700 dark:text-ink-200">
                    <Check /> {b}
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-semibold text-ink-900 dark:text-white">
                Cada conversa tem um responsável. A gestão tem visibilidade sobre a operação.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <ResponsavelMockup />
            </Reveal>
          </div>
        </section>

        {/* PAINEL */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal className="max-w-3xl">
              <p className={eyebrow}>Painel de gestão dos atendimentos</p>
              <h2 className={h2}>Sua operação em números. Sua equipe sob controle.</h2>
              <p className={lead}>Saiba onde estão os gargalos antes que eles se transformem em clientes perdidas.</p>
            </Reveal>
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 items-start">
              <Reveal>
                <DashboardMockup />
              </Reveal>
              <Reveal delay={100} className="space-y-5">
                <div className="rounded-2xl border border-brand-400 bg-brand-50 dark:bg-brand-500/10 p-6">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-brand-700 dark:text-brand-400">
                    Aguardando cliente
                  </h3>
                  <p className="mt-2 text-ink-700 dark:text-ink-200">
                    A atendente já respondeu e a clínica está aguardando o retorno da cliente.
                  </p>
                </div>
                <div className="rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 p-6">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-ink-900 dark:text-white">
                    Aguardando atendente
                  </h3>
                  <p className="mt-2 text-ink-700 dark:text-ink-200">
                    A cliente enviou uma mensagem e ainda existe uma resposta pendente da equipe.
                  </p>
                </div>
                <p className="text-sm text-ink-500 dark:text-ink-400">
                  Acompanhe também as conversas em andamento, os atendimentos pendentes, o volume por atendente e a
                  distribuição por departamento.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* KANBAN */}
        <section className="py-20 lg:py-24 bg-ink-50 dark:bg-ink-950">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal className="max-w-3xl">
              <p className={eyebrow}>Kanban operacional</p>
              <h2 className={h2}>Visualize os atendimentos. Organize as prioridades.</h2>
              <p className={lead}>Encontre rapidamente o atendimento que precisa da sua atenção.</p>
            </Reveal>
            <Reveal className="mt-10">
              <KanbanMockup />
            </Reveal>
          </div>
        </section>

        {/* PRODUTIVIDADE */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal className="max-w-3xl">
              <p className={eyebrow}>Mais produtividade para a equipe</p>
              <h2 className={h2}>Menos tarefas repetitivas. Mais tempo para atender bem.</h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {recursos.map(([t, d, v], i) => (
                <Reveal key={t} delay={i * 60}>
                  <div className="h-full rounded-2xl card-surface p-6">
                    <h3 className="font-semibold text-ink-900 dark:text-white">{t}</h3>
                    <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">{d}</p>
                    <div className="mt-4">{v}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CHAT INTERNO */}
        <section className="py-20 lg:py-24 bg-ink-50 dark:bg-ink-950">
          <div className="mx-auto max-w-6xl px-5 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <p className={eyebrow}>Chat interno da equipe</p>
              <h2 className={h2}>A comunicação da equipe também precisa ser organizada.</h2>
              <p className={lead}>
                Chega de depender de grupos improvisados ou conversas em números pessoais para resolver assuntos da
                operação. Com o chat interno, a equipe troca informações sobre o atendimento dentro do próprio ambiente
                de trabalho.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Comunicação interna centralizada",
                  "Mais organização entre departamentos",
                  "Menos dependência de números pessoais",
                  "Facilidade para compartilhar informações operacionais",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-3 text-ink-700 dark:text-ink-200">
                    <Check /> {b}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100}>
              <ChatInternoMockup />
            </Reveal>
          </div>
        </section>

        {/* ANTES / DEPOIS */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-5">
            <Reveal className="text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-ink-900 dark:text-white">
                De um WhatsApp sobrecarregado para uma operação profissional.
              </h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
              <Reveal>
                <div className="h-full rounded-2xl border border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-900 p-7">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-ink-500 dark:text-ink-400">Antes do Nura</h3>
                  <ul className="mt-5 space-y-3">
                    {antes.map((i) => (
                      <li key={i} className="flex items-start gap-3 text-ink-700 dark:text-ink-200">
                        <Check ok={false} /> {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div className="h-full rounded-2xl border border-brand-400 bg-brand-50 dark:bg-brand-500/10 p-7">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-brand-700 dark:text-brand-400">Com o Nura</h3>
                  <ul className="mt-5 space-y-3">
                    {com.map((i) => (
                      <li key={i} className="flex items-start gap-3 text-ink-900 dark:text-white">
                        <Check /> {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* MUITO MAIS QUE UM CRM */}
        <section className="relative py-20 lg:py-28 bg-ink-900 overflow-hidden">
          <div aria-hidden className="absolute inset-0 opacity-50 gradient-mesh" />
          <div className="relative mx-auto max-w-6xl px-5">
            <Reveal className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-400">Muito mais que um CRM</p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
                Você não precisa de mais um CRM. Precisa fazer sua operação funcionar.
              </h2>
              <p className="mt-5 text-lg text-ink-200">
                Existem dezenas de CRMs no mercado, inclusive gratuitos. Mas contratar um sistema não significa
                resolver os problemas da sua operação.
              </p>
              <p className="mt-4 text-ink-200">
                No Nura, você não está simplesmente assinando uma ferramenta. Está contratando uma solução que combina
                tecnologia, consultoria de gestão de atendimento pelo WhatsApp, suporte especializado e customização
                para a realidade do seu negócio.
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {pilares.map(([t, d], i) => (
                <Reveal key={t} delay={i * 70}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full gradient-brand text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <h3 className="mt-4 font-semibold text-white">{t}</h3>
                    <p className="mt-2 text-sm text-ink-200">{d}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
              <Reveal>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-7">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-ink-400">CRM tradicional</h3>
                  <ul className="mt-5 space-y-3">
                    {crmTradicional.map((i) => (
                      <li key={i} className="flex items-start gap-3 text-ink-200">
                        <Check ok={false} /> {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div className="h-full rounded-2xl gradient-brand p-7 shadow-xl shadow-brand-600/20">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-white/90">Nura CRM</h3>
                  <ul className="mt-5 space-y-3">
                    {nuraParceria.map((i) => (
                      <li key={i} className="flex items-start gap-3 font-medium text-white">
                        <span aria-hidden className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-bold text-brand-600">✓</span>
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <Reveal className="mt-14 text-center">
              <p className="mx-auto max-w-3xl text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                Nosso objetivo não é apenas instalar um sistema.{" "}
                <span className="gradient-brand-text">É destravar a sua operação.</span>
              </p>
              <p className="mx-auto mt-5 max-w-2xl text-ink-200">
                Queremos que sua equipe trabalhe melhor, que sua supervisora tenha visibilidade e que nenhuma conversa
                importante fique esquecida por falta de organização.
              </p>
              <div className="mt-8">
                <WhatsCta
                  label="Quero destravar minha operação"
                  message="Olá! Tenho uma clínica de estética e quero destravar a operação de atendimento com o Nura CRM."
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* PARA QUEM */}
        <section className="py-20 lg:py-24 bg-ink-50 dark:bg-ink-950">
          <div className="mx-auto max-w-4xl px-5">
            <Reveal>
              <p className={eyebrow}>Para quem é o Nura CRM</p>
              <h2 className={h2}>
                Feito para clínicas que estão crescendo e precisam profissionalizar o atendimento.
              </h2>
              <ul className="mt-8 space-y-3">
                {perfil.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-ink-700 dark:text-ink-200">
                    <Check /> {p}
                  </li>
                ))}
              </ul>
              <p className="mt-8 rounded-2xl card-surface p-6 text-ink-700 dark:text-ink-200">
                Um exemplo de operação: <strong>6 ou mais atendentes, quatro departamentos e um único número de
                WhatsApp.</strong>
              </p>
            </Reveal>
          </div>
        </section>

        <NuraFaq title="Perguntas frequentes" items={faq} />

        {/* CTA FINAL */}
        <section className="relative py-20 lg:py-28 bg-ink-900 overflow-hidden">
          <div aria-hidden className="absolute inset-0 opacity-60 gradient-mesh" />
          <div className="relative mx-auto max-w-3xl px-5 text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-400">
              Um WhatsApp. Quatro departamentos. Seis ou mais atendentes. Uma clínica inteira sob controle.
            </p>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white">
              Sua clínica merece mais organização. Sua equipe merece trabalhar melhor.
            </h2>
            <p className="mt-5 text-lg text-ink-200">
              Centralize os atendimentos, organize os departamentos e tenha controle sobre o que acontece no WhatsApp da
              sua clínica.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <WhatsCta label="Quero conhecer o Nura CRM" />
              <DemoCta label="Solicitar uma demonstração" className="!bg-transparent !text-white !border-white/40" />
            </div>
            <p className="mt-8 text-sm text-ink-400">Nura CRM — Gestão inteligente de atendimentos.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
