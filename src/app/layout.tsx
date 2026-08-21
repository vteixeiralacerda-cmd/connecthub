import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/layout/Providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "ConnectHub - Onde profissionais encontram oportunidades",
  description: "Plataforma de rede profissional e marketplace de freelancers. Encontre projetos, contrate profissionais e construa sua reputação.",
  keywords: ["freelancer", "rede profissional", "marketplace", "projetos", "contratar", "trabalho"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={inter.variable}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
