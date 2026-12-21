"use client";

import { trackLead } from "@/lib/track";

export default function LeadLink(props: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a target="_blank" rel="noopener noreferrer" {...props} onClick={trackLead} />;
}
