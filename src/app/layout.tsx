import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.alludigital.com.br"),
  verification: {
    other: { "business-profile-verification": "jMXjf2lzfkrz-_GW7JL0hBHw_V-ER-KelCgB5ekTAg8" },
  },
  title: "Seu sistema funciona. E com clientes reais? — Allu Digital",
  description:
    "Consultoria de IA com governança técnica para PMEs que criam sistemas e aplicativos com Claude Code ou ChatGPT: segurança, LGPD, backup, servidor e banco de dados, do protótipo à produção.",
  keywords: [
    "consultoria de IA para PMEs",
    "sistema criado com IA em produção",
    "governança de desenvolvimento com IA",
    "Claude Code",
    "ChatGPT",
    "LGPD",
    "backup e segurança de aplicativos",
    "agentes de IA",
    "automação",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Seu sistema funciona. E com clientes reais? — Allu Digital",
    description:
      "Consultoria de IA com governança técnica para PMEs que criam sistemas e aplicativos com Claude Code ou ChatGPT: segurança, LGPD, backup, servidor e banco de dados, do protótipo à produção.",
    url: "https://alludigital.com.br",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f)}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");oaiq("init",{pixelId:"EMci4DpJ8mZy7xgJvq4TPP",debug:true});`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans text-ink-900 dark:text-white bg-white dark:bg-ink-950 transition-colors">
        {children}
      </body>
    </html>
  );
}
