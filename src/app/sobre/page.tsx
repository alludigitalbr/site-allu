import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import About from "@/components/home/About";

export const metadata: Metadata = pageMeta({
    title: "Sobre Nós — Allu Digital",
    description: "Consultoria de Inteligência Artificial e automação de processos: quem somos, o que fazemos e como trabalhamos.",
    path: "/sobre",
});

export default function SobrePage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-20">
        <h1 className="sr-only">Sobre Nós</h1>
        <About />
      </main>
      <Footer />
    </>
  );
}
