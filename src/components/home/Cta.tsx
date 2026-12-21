"use client";

import { bookingUrl, whatsappLink } from "@/lib/site-data";
import { trackLead } from "@/lib/track";
import { WhatsappIcon } from "@/components/SocialIcons";

export default function Cta({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      <a
        href={whatsappLink("Olá! Criei um sistema com IA e quero colocá-lo em produção com segurança.")}
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackLead}
        className="inline-flex items-center justify-center gap-2 rounded-lg gradient-brand px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand-600/25 hover:-translate-y-0.5 transition-transform"
      >
        <WhatsappIcon className="h-5 w-5" />
        Fale aqui
      </a>
      {bookingUrl && (
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackLead}
          className="inline-flex items-center justify-center rounded-lg border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 px-8 py-4 text-base font-semibold text-ink-900 dark:text-white hover:border-brand-600 transition-colors"
        >
          Agendar conversa gratuita
        </a>
      )}
    </div>
  );
}
