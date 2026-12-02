import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import Footer from "@/components/Footer";
import Cta from "@/components/home/Cta";
import Diagnostico from "@/components/home/Diagnostico";

export const metadata: Metadata = pageMeta({
    title: "Consultoria de IA para apps criados com Claude Code e ChatGPT — Allu Digital",
    description: "Seu app funciona no seu computador. E com clientes reais? Segurança, LGPD, backup e servidor para apps criados com Claude Code ou ChatGPT.",
    path: "/",
});

const entregas = [
  {
    titulo: "Proteger",
    texto: "Revisamos quem acessa o quê e onde os dados dos seus clientes podem vazar, com os cuidados técnicos da LGPD.",
  },
  {
    titulo: "Não perder",
    texto: "Backup configurado e restauração testada. Backup que nunca foi restaurado é só uma esperança.",
  },
  {
    titulo: "Colocar no ar",
    texto: "Servidor e banco de dados estruturados para a sua equipe e os seus clientes usarem de verdade.",
  },
  {
    titulo: "Acompanhar",
    texto: "Governança sobre quem desenvolve: alerta de riscos e boas práticas, sem tirar o app das suas mãos.",
  },
];

const dezHoras = [
  "Diagnóstico dos riscos do seu app",
  "Backup configurado e testado",
  "Plano para levar o app à produção",
];

const titulo = "text-3xl sm:text-4xl font-bold text-ink-900 dark:text-white";
const cartao = "rounded-2xl bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 p-6";

export default function Home() {
  return (
    <>
      <JsonLd data={{"@context":"https://schema.org","@type":"ProfessionalService","@id":"https://www.alludigital.com.br/#organization","name":"Allu Digital","url":"https://www.alludigital.com.br","logo":"https://www.alludigital.com.br/images/brand/allu-logo.png","image":"https://www.alludigital.com.br/og.png","description":"Consultoria de IA com governança técnica para PMEs que criam apps com Claude Code ou ChatGPT: segurança, LGPD, backup, servidor e banco de dados.","telephone":"+55 11 91437-3505","email":"contato@alludigital.com.br","areaServed":"BR","sameAs":["https://www.linkedin.com/company/allu-digitalbr","https://www.instagram.com/allu_digital/"]}} />
      <Header />
      <main className="flex-1">
        <section className="relative pt-36 pb-20 lg:pt-48 lg:pb-28 overflow-hidden">
          <div aria-hidden className="absolute inset-0 -z-10 gradient-mesh bg-white dark:bg-ink-950" />
          <div className="mx-auto max-w-4xl px-5 text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
              Para quem cria apps com Claude Code ou ChatGPT
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-900 dark:text-white">
              Seu app funciona no seu computador.{" "}
              <span className="gradient-brand-text">E com clientes reais?</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-ink-500 dark:text-ink-400 max-w-2xl mx-auto">
              Você cuida do negócio. Nós cuidamos da infraestrutura, da segurança e da governança do
              seu app.
            </p>
            <Cta className="mt-9 justify-center" />
            <p className="mt-5 text-sm text-ink-500 dark:text-ink-400">
              Do protótipo à produção, sem susto.
            </p>
          </div>
        </section>

        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-3xl px-5 text-center">
            <h2 className={titulo}>Você já fez a parte difícil</h2>
            <p className="mt-5 text-lg text-ink-500 dark:text-ink-400">
              Você conhece o negócio, as regras e o que o sistema precisa fazer. Criou seu CRM, ERP ou
              app com IA, sem depender de programador. Agora quer abrir para uma área, para a empresa
              toda ou para clientes, e aparece o que não está na tela: servidor, banco de dados,
              segurança, backup e LGPD.
            </p>
          </div>
        </section>

        <Diagnostico />

        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className={titulo}>O que cuidamos para você</h2>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {entregas.map((e) => (
                <div key={e.titulo} className={cartao}>
                  <h3 className="text-lg font-semibold text-ink-900 dark:text-white">{e.titulo}</h3>
                  <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">{e.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-24 bg-ink-50 dark:bg-ink-950">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className={titulo}>Quem já está nesse caminho</h2>
            <div className="mt-10 grid md:grid-cols-2 gap-5">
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

        <section id="oferta" className="py-20 lg:py-24 scroll-mt-20">
          <div className="mx-auto max-w-3xl px-5">
            <div className="rounded-3xl gradient-brand p-8 sm:p-12 text-white text-center">
              <h2 className="text-3xl sm:text-4xl font-bold">A partir de 10 horas por R$ 1.500</h2>
              <p className="mt-3 text-white/90">Nas primeiras 10 horas você recebe:</p>
              <ul className="mt-6 space-y-2 text-lg font-medium">
                {dezHoras.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-white/85">
                Precisa de mais? Horas avulsas por R$ 200 cada.
              </p>
            </div>
            <div className="mt-12 text-center">
              <h2 className={titulo}>Vamos olhar seu app?</h2>
              <p className="mt-3 text-ink-500 dark:text-ink-400">
                A primeira conversa é gratuita e tem 15 minutos. WhatsApp (11) 91437-3505.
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
