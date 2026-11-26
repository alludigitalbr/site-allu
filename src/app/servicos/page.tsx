import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Services from "@/components/home/Services";

export const metadata: Metadata = {
  title: "Serviços — Allu Digital",
  description: "Consultoria de IA, consultoria em desenvolvimento, infraestrutura e manutenção de rede, plataforma Nura e parcerias.",
  alternates: { canonical: "/servicos" },
};

export default function ServicosPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-20">
        <h1 className="sr-only">Serviços</h1>
        <Services />
      </main>
      <Footer />
    </>
  );
}
