import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import Footer from "@/components/Footer";
import NuraSubNav from "@/components/nura/NuraSubNav";
import NuraHero from "@/components/nura/NuraHero";
import NuraNaoPrecisaMaisFazer from "@/components/nura/NuraNaoPrecisaMaisFazer";
import NuraLiveSimulator from "@/components/nura/NuraLiveSimulator";
import NuraFeatures from "@/components/nura/NuraFeatures";
import NuraDashboards from "@/components/nura/NuraDashboards";
import NuraPricing from "@/components/nura/NuraPricing";
import NuraDifferentiators from "@/components/nura/NuraDifferentiators";
import NuraFinalCta from "@/components/nura/NuraFinalCta";

export const metadata: Metadata = pageMeta({
    title: "Nura - Atendimento WhatsApp, Instagram e IA centralizados",
    description: "CRM de atendimento com WhatsApp, Instagram e IA integrados, organização por tags e filas, e aceita customizações — a partir de R$350/mês.",
    path: "/nura",
});

export default function NuraPage() {
  return (
    <>
      <JsonLd data={{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Nura","applicationCategory":"BusinessApplication","operatingSystem":"Web","url":"https://www.alludigital.com.br/nura","description":"CRM de atendimento com WhatsApp, Instagram e IA integrados, organização por tags e filas.","publisher":{"@id":"https://www.alludigital.com.br/#organization"},"offers":{"@type":"Offer","price":"350","priceCurrency":"BRL","description":"A partir de R$350 por mês"}}} />
      <Header />
      <NuraSubNav />
      <main className="flex-1">
        <NuraHero />
        <NuraNaoPrecisaMaisFazer />
        <NuraLiveSimulator />
        <NuraFeatures />
        <NuraDashboards />
        <NuraPricing />
        <NuraDifferentiators />
        <NuraFinalCta />
      </main>
      <Footer />
    </>
  );
}
