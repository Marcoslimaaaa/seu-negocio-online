import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Seu Negócio Online | Automação Inteligente por WhatsApp",
  description:
    "Automatize seu atendimento com inteligência artificial. Atenda seus clientes 24h por dia, 7 dias por semana, sem perder nenhuma oportunidade de venda.",
  keywords:
    "automação whatsapp, chatbot, atendimento automático, inteligência artificial, bot whatsapp",
  openGraph: {
    title: "Seu Negócio Online | Automação Inteligente por WhatsApp",
    description:
      "Automatize seu atendimento com inteligência artificial. Atenda 24/7 sem perder vendas.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
