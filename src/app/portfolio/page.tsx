import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Portfolio from "@/components/home/Portfolio";

export const metadata: Metadata = pageMeta({
    title: "Portfólio — Allu Digital",
    description: "Cases reais de automações e plataformas digitais usando IA.",
    path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-20">
        <h1 className="sr-only">Portfólio</h1>
        <Portfolio />
      </main>
      <Footer />
    </>
  );
}
