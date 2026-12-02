import type { Metadata } from "next";

export const SITE_URL = "https://www.alludigital.com.br";
export const OG_IMAGE = "/og.png";

export function pageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    siteName: "Allu Digital",
    locale: "pt_BR",
    type: "website",
    images: [
      { url: OG_IMAGE, width: 1200, height: 630, alt: "Allu Digital" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [OG_IMAGE],
  },
  };
}
