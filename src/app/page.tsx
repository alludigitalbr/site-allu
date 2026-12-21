import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import Footer from "@/components/Footer";
import Cta from "@/components/home/Cta";
import Diagnostico from "@/components/home/Diagnostico";
import Link from "next/link";
import Image from "next/image";
import { contact, whatsappLink } from "@/lib/site-data";
import LeadLink from "@/components/home/LeadLink";

export const metadata: Metadata = pageMeta({
    title: "Consultoria de IA para sistemas e aplicativos criados com Claude Code e ChatGPT — Allu Digital",
    description: "Seu sistema funciona no seu computador. E com clientes reais? Segurança, LGPD, backup e servidor para sistemas e aplicativos criados com Claude Code, ChatGPT, Replit ou Adapta Skip.",
    path: "/",
});

const depoimentos = [
  {
    nome: "Roberto Carlos",
    texto:
      "Ótima ferramenta para nós empreendedores. Diminuí atendimento humano e alimentou o fluxo de serviços. Parabéns.",
  },
  {
    nome: "Odair Queiroz",
    texto: "Atendimento excelente, muito atencioso, responde muito rápido e resolveu minha solicitação.",
  },
  {
    nome: "Eliezer Dias",
    texto:
      "Empresa super séria, comprometida, dedicada, mega profissional, fazem um trabalho incrível! Super recomendo!",
  },
];

const ofertas = [
  {
    nome: "Diagnóstico",
    preco: "R$ 200",
    detalhe: "1 hora",
    texto:
      "Analisamos o sistema que você construiu: segurança, dados expostos, backup e custo mensal. Você sai com a lista do que corrigir primeiro, mesmo que não feche com a gente.",
    pacote: "",
    mensagem: "Olá! Quero agendar o Diagnóstico de 1 hora (R$ 200) do meu sistema.",
    destaque: false,
  },
  {
    nome: "Consultoria de IA",
    preco: "",
    detalhe: "pacote de 10 horas",
    texto:
      "Montagem do servidor, criação do banco de dados, configuração de DNS, políticas de segurança, boas práticas de desenvolvimento e políticas de backup.",
    pacote: "pacote de 10 horas · horas extras a R$\u00a0200/h",
    mensagem: "Olá! Quero o pacote de 10 horas de Consultoria de IA da Allu.",
    destaque: true,
  },
  {
    nome: "Sustentação",
    preco: "Sob consulta",
    detalhe: "mensal",
    texto:
      "Monitoramento, backup testado e correção quando algo quebra.",
    pacote: "",
    mensagem: "Olá! Quero saber como funciona a Sustentação mensal do meu sistema.",
    destaque: false,
  },
];

const faq = [
  {
    p: "Vocês ficam com o meu código?",
    r: "Não. O código, o servidor e os dados são seus. A gente trabalha na sua infraestrutura e documenta o que fez.",
  },
  {
    p: "Preciso trocar de ferramenta?",
    r: "Não necessariamente. Claude Code, ChatGPT, Replit, Adapta Skip, n8n: a gente parte do que você já construiu.",
  },
  {
    p: "E se eu já publiquei?",
    r: "Sem problema. O Diagnóstico mostra o que está exposto hoje e o que corrigir primeiro, sem parar a sua operação.",
  },
  {
    p: "Quanto custa o servidor por mês?",
    r: "Depende do uso, e no Diagnóstico você sai com uma estimativa do custo mensal.",
  },
  {
    p: "Vocês atendem quem vende pelo WhatsApp e não tem sistema próprio?",
    r: "Sim. É o Nura, a partir de R$ 350/mês, com implantação acompanhada.",
  },
];

const titulo = "text-3xl sm:text-4xl font-bold text-ink-900 dark:text-white";
const cartao = "rounded-2xl bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 p-6";
const botaoPrimario =
  "inline-flex items-center justify-center rounded-lg gradient-brand px-7 py-4 text-base font-semibold text-white shadow-lg shadow-brand-600/25 hover:-translate-y-0.5 transition-transform";
const botaoSecundario =
  "inline-flex items-center justify-center rounded-lg border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 px-7 py-4 text-base font-semibold text-ink-900 dark:text-white hover:border-brand-600 transition-colors";

function Estrelas() {
  return (
    <span aria-hidden className="text-amber-400 tracking-tight">
      ★★★★★
    </span>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={{"@context":"https://schema.org","@type":"ProfessionalService","@id":"https://www.alludigital.com.br/#organization","name":"Allu Digital","url":"https://www.alludigital.com.br","logo":"https://www.alludigital.com.br/images/brand/allu-logo.png","image":"https://www.alludigital.com.br/og.png","description":"Consultoria de IA com governança técnica para PMEs que criam sistemas e aplicativos com Claude Code ou ChatGPT: segurança, LGPD, backup, servidor e banco de dados.","telephone":"+55 11 91437-3505","email":"contato@alludigital.com.br","areaServed":"BR","sameAs":["https://www.linkedin.com/company/allu-digitalbr","https://www.instagram.com/allu_digital/"]}} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.p,
            acceptedAnswer: { "@type": "Answer", text: f.r },
          })),
        }}
      />
      <Header />
      <main className="flex-1">
        {/* 1. Hero */}
        <section className="relative pt-36 pb-20 lg:pt-48 lg:pb-28 overflow-hidden">
          <div aria-hidden className="absolute inset-0 -z-10 gradient-mesh bg-white dark:bg-ink-950" />
          <div className="mx-auto max-w-4xl px-5 text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
              Você construiu com IA. Agora precisa operar sem risco.
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-900 dark:text-white">
              Seu sistema funciona no seu computador.{" "}
              <span className="gradient-brand-text">E com clientes reais?</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-ink-500 dark:text-ink-400 max-w-2xl mx-auto">
              Você criou com ChatGPT, Claude Code, Replit ou Adapta Skip. A Allu transforma seu
              projeto em uma solução pronta para produção, cuidando da infraestrutura, hospedagem,
              segurança, backups e LGPD. E, se precisar, continuamos ao seu lado na sustentação e
              evolução da aplicação.
            </p>
            <div className="mt-9 flex flex-wrap gap-4 justify-center">
              <a href="#app-com-ia" className={botaoPrimario}>
                Criei um sistema com IA
              </a>
              <a href="#whatsapp" className={botaoSecundario}>
                Perco cliente no WhatsApp
              </a>
            </div>
            <p className="mt-6 text-sm text-ink-500 dark:text-ink-400">
              <Estrelas /> <strong className="text-ink-900 dark:text-white">5,0 no Google</strong>, 6
              avaliações
            </p>
          </div>
        </section>

        {/* 2. As duas portas de entrada */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-5 grid lg:grid-cols-5 gap-6">
            <div id="app-com-ia" className={`${cartao} lg:col-span-3 p-8 scroll-mt-28`}>
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
                Criei um sistema com IA
              </p>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-ink-900 dark:text-white">
                Seu sistema está pronto para clientes?
              </h2>
              <p className="mt-4 text-ink-500 dark:text-ink-400">
                Ele funciona nos testes, mas você ainda não sabe se está seguro, quanto vai custar por
                mês e quem resolve se ele cair. A gente revisa, coloca no ar e, se você quiser,
                fazemos a sustentação pra você.
              </p>
              <a href="#oferta" className={`${botaoPrimario} mt-6 py-3`}>
                Ver como funciona
              </a>
            </div>
            <div
              id="whatsapp"
              className={`${cartao} lg:col-span-2 p-8 scroll-mt-28 bg-ink-50 dark:bg-ink-950`}
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-accent-500">
                Perco cliente no WhatsApp
              </p>
              <p className="mt-3 text-ink-500 dark:text-ink-400">
                Conversas sem resposta, histórico no celular do vendedor, ninguém sabe quem fez
                follow-up. O Nura organiza o atendimento da equipe no WhatsApp, Instagram e
                Messenger, com IA para resumir conversas, criar chatbots e disponibilizar a agenda
                de consultas para leads.
              </p>
              <p className="mt-4 font-semibold text-ink-900 dark:text-white">A partir de R$ 350/mês</p>
              <Link href="/nura" className={`${botaoSecundario} mt-5 py-3`}>
                Conhecer o Nura
              </Link>
            </div>
          </div>
        </section>

        {/* 3. Antes de publicar */}
        <Diagnostico />

        {/* 4. Prova */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className={titulo}>Quem já trabalha com a Allu</h2>
            <p className="mt-3 text-ink-500 dark:text-ink-400">
              <Estrelas /> <strong className="text-ink-900 dark:text-white">5,0 no Google</strong>,
              com 6 avaliações de 5 estrelas.
            </p>
            <div className="mt-10 grid md:grid-cols-3 gap-5">
              {depoimentos.map((d) => (
                <figure key={d.nome} className={cartao}>
                  <Estrelas />
                  <blockquote className="mt-3 text-ink-700 dark:text-ink-200">“{d.texto}”</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-ink-900 dark:text-white">
                    {d.nome}
                    <span className="block font-normal text-ink-500 dark:text-ink-400">
                      Avaliação no Google
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-5 grid md:grid-cols-2 gap-5">
              <div className={cartao}>
                <h3 className="font-semibold text-ink-900 dark:text-white">Transportadora</h3>
                <p className="mt-3 text-sm text-ink-500 dark:text-ink-400">
                  Tinha um sistema operacional criado no Replit, sem histórico de versões e publicado à
                  mão. Organizamos o código, automatizamos a publicação em servidor próprio e as
                  demandas do time.
                </p>
              </div>
              <div className={cartao}>
                <h3 className="font-semibold text-ink-900 dark:text-white">
                  Indústria de instrumentos musicais
                </h3>
                <p className="mt-3 text-sm text-ink-500 dark:text-ink-400">
                  O time organizava tudo em planilhas do Excel. Com a base real dessas planilhas,
                  criou do zero o próprio ERP no Claude Code. A Allu está na consultoria da parte
                  técnica, e eles seguem como donos do produto.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Escada de oferta */}
        <section id="oferta" className="py-20 lg:py-24 bg-ink-50 dark:bg-ink-950 scroll-mt-20">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className={titulo}>Investimento</h2>
            <div className="mt-10 grid lg:grid-cols-3 gap-5">
              {ofertas.map((o) => (
                <div
                  key={o.nome}
                  className={
                    o.destaque
                      ? "rounded-2xl gradient-brand p-7 text-white shadow-lg shadow-brand-600/25 flex flex-col"
                      : `${cartao} p-7 flex flex-col`
                  }
                >
                  <h3 className={`text-lg font-semibold ${o.destaque ? "" : "text-ink-900 dark:text-white"}`}>
                    {o.nome}
                  </h3>
                  {o.preco && (
                    <p className={`mt-3 text-3xl font-bold ${o.destaque ? "" : "text-ink-900 dark:text-white"}`}>
                      {o.preco}
                    </p>
                  )}
                  <p className={`text-sm ${o.destaque ? "text-white/85" : "text-ink-500 dark:text-ink-400"}`}>
                    {o.detalhe}
                  </p>
                  <p className={`mt-4 text-sm flex-1 ${o.destaque ? "text-white/95" : "text-ink-500 dark:text-ink-400"}`}>
                    {o.texto}
                  </p>
                  {o.pacote ? (
                    <details className="mt-6 group">
                      <summary className="cursor-pointer list-none inline-flex w-full items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50 transition-colors">
                        <span className="group-open:hidden">Ver pacotes</span>
                        <span className="hidden group-open:inline">Ocultar pacotes</span>
                      </summary>
                      <div className="mt-4 rounded-lg bg-white/15 p-4">
                        <p className="text-2xl font-bold">R$ 1.500</p>
                        <p className="text-sm text-white/90">{o.pacote}</p>
                        <LeadLink
                          href={whatsappLink(o.mensagem)}
                          className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50 transition-colors"
                        >
                          Quero esse pacote
                        </LeadLink>
                      </div>
                    </details>
                  ) : (
                  <LeadLink
                    href={whatsappLink(o.mensagem)}
                    className={`mt-6 inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-colors ${
                      o.destaque
                        ? "bg-white text-brand-700 hover:bg-brand-50"
                        : "border border-ink-200 dark:border-ink-800 text-ink-900 dark:text-white hover:border-brand-600"
                    }`}
                  >
                    {o.preco === "Sob consulta" ? "Fale com a gente" : "Quero esse"}
                  </LeadLink>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-ink-500 dark:text-ink-400">
              A primeira conversa é gratuita e tem 15 minutos. WhatsApp (11) 91437-3505.
            </p>
            <Cta className="mt-6 justify-center" />
          </div>
        </section>

        {/* 6. Quem faz */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-4xl px-5 flex flex-col sm:flex-row gap-8 items-center sm:items-start">
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0"
              aria-label="Marcelo Viviani Junior no LinkedIn"
            >
              <Image
                src="/images/marcelo-viviani.jpg"
                alt="Marcelo Viviani Junior, fundador da Allu Digital"
                width={400}
                height={400}
                className="h-36 w-36 rounded-full object-cover ring-4 ring-brand-100 dark:ring-ink-800 hover:ring-brand-400 transition"
              />
            </a>
            <div>
              <h2 className={titulo}>Quem faz</h2>
              <p className="mt-5 text-lg text-ink-500 dark:text-ink-400">
                Sou{" "}
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-ink-900 dark:text-white hover:text-brand-600 underline decoration-brand-400 underline-offset-4"
                >
                  Marcelo Viviani Junior
                </a>
                , fundador da Allu Digital, com mais de 20 anos de experiência em tecnologia. Minha
                trajetória passa por desenvolvimento, infraestrutura, DevOps/SRE e gestão de produtos,
                unindo visão técnica e estratégica.
              </p>
              <p className="mt-4 text-lg text-ink-500 dark:text-ink-400">
                Hoje, meu trabalho é ajudar empresas a transformar aplicações criadas com IA em
                soluções seguras, estruturadas e prontas para operar no mundo real.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Image
                  src="/images/brand/meta-tech-provider.png"
                  alt="Meta Tech Provider, parceiro certificado"
                  width={640}
                  height={407}
                  className="h-20 w-auto"
                />
                <a
                  href="https://academy.claude.com/verify/4fd6ea66d08579735f70084c31e21cd8"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Verificar na Claude Academy"
                >
                  <Image
                    src="/images/brand/claude-code-101-badge.png"
                    alt="Selo Claude Code 101, Claude Academy (verificável)"
                    width={865}
                    height={589}
                    className="h-20 w-auto rounded-lg hover:opacity-90 transition-opacity"
                  />
                </a>
                <a
                  href="https://academy.claude.com/verify/98c7d7808cbbc40f035edb920ba7b93a"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Verificar na Claude Academy"
                >
                  <Image
                    src="/images/brand/claude-cowork-badge.png"
                    alt="Selo Introduction to Claude Cowork, Claude Academy (verificável)"
                    width={865}
                    height={590}
                    className="h-20 w-auto rounded-lg hover:opacity-90 transition-opacity"
                  />
                </a>
              </div>
              <Link
                href="/sobre"
                className="mt-6 inline-block text-sm font-semibold text-brand-600 hover:underline"
              >
                Conheça a Allu
              </Link>
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section className="py-20 lg:py-24 bg-ink-50 dark:bg-ink-950">
          <div className="mx-auto max-w-3xl px-5">
            <h2 className={titulo}>Perguntas frequentes</h2>
            <div className="mt-8 space-y-3">
              {faq.map((f) => (
                <details key={f.p} className={`${cartao} p-5 group`}>
                  <summary className="cursor-pointer list-none flex justify-between gap-4 font-semibold text-ink-900 dark:text-white">
                    {f.p}
                    <span aria-hidden className="text-brand-600 group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-ink-500 dark:text-ink-400">{f.r}</p>
                </details>
              ))}
            </div>
            <div className="mt-12 text-center">
              <h2 className={titulo}>Vamos olhar seu sistema?</h2>
              <p className="mt-3 text-ink-500 dark:text-ink-400">
                A primeira conversa é gratuita e tem 15 minutos.
              </p>
              <Cta className="mt-7 justify-center" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
