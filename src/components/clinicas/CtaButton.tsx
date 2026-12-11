"use client";

import Link from "next/link";
import { whatsappLink } from "@/lib/site-data";
import { trackLead } from "@/lib/track";

const MSG = "Olá! Tenho uma clínica de estética e quero conhecer o Nura CRM para organizar o atendimento da minha equipe.";
const MSG_DEMO = "Olá! Tenho uma clínica de estética e quero solicitar uma demonstração do Nura CRM.";

const primary =
  "inline-flex items-center justify-center rounded-lg gradient-brand px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 hover:-translate-y-0.5 transition-transform";
const secondary =
  "inline-flex items-center justify-center rounded-lg border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 px-7 py-3.5 text-sm font-semibold text-ink-900 dark:text-white hover:border-brand-600 hover:text-brand-600 transition-colors";

export function WhatsCta({
  label,
  demo = false,
  message,
  className = "",
}: {
  label: string;
  demo?: boolean;
  message?: string;
  className?: string;
}) {
  return (
    <a
      href={whatsappLink(message ?? (demo ? MSG_DEMO : MSG))}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackLead}
      className={`${primary} ${className}`}
    >
      {label}
    </a>
  );
}

export function NuraLink({ label, className = "" }: { label: string; className?: string }) {
  return (
    <Link href="/nura" className={`${secondary} ${className}`}>
      {label}
    </Link>
  );
}

export function DemoCta({ label, className = "" }: { label: string; className?: string }) {
  return (
    <a
      href={whatsappLink(MSG_DEMO)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackLead}
      className={`${secondary} ${className}`}
    >
      {label}
    </a>
  );
}
