import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/home/Contact";

export const metadata: Metadata = pageMeta({
    title: "Contato — Allu Digital",
    description: "Fale com a Allu Digital por WhatsApp ou e-mail.",
    path: "/contato",
});

export default function ContatoPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-20">
        <h1 className="sr-only">Contato</h1>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
