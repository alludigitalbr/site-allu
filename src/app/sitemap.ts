import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const baseUrl = "https://www.alludigital.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1 },
    { path: "/sobre", priority: 0.6 },
    { path: "/servicos", priority: 0.7 },
    { path: "/portfolio", priority: 0.7 },
    { path: "/contato", priority: 0.5 },
    { path: "/nura", priority: 0.8 },
    { path: "/servicos/consultoria-ti-ia", priority: 0.8 },
    { path: "/servicos/consultoria-desenvolvimento", priority: 0.8 },
    { path: "/servicos/infraestrutura-manutencao-rede", priority: 0.7 },
    { path: "/nura/crm-whatsapp", priority: 0.8 },
    { path: "/nura/recursos", priority: 0.8 },
    { path: "/nura/ia", priority: 0.7 },
    { path: "/nura/clinicas-de-estetica", priority: 0.8 },
    { path: "/nura/afiliados", priority: 0.6 },
    { path: "/nura/sobre", priority: 0.5 },
    { path: "/nura/privacidade", priority: 0.3 },
    { path: "/nura/termos", priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    priority: route.priority,
  }));
}
