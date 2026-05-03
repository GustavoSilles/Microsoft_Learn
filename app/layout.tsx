import type { Metadata } from "next";
import "./globals.css";
import { AccessibilityProvider } from "@/lib/accessibility-context";
import { AccessibilityFloating } from "@/components/AccessibilityFloating";
import { AudioReader } from "@/components/AudioReader";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Microsoft Learn Inclusivo · Personalização com IA Responsável",
  description:
    "Protótipo acadêmico de jornada de aprendizagem personalizada com IA, projetado para públicos de baixa renda e baixa escolaridade, com transparência algorítmica e mitigação de viés.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <AccessibilityProvider>
          <a href="#conteudo" className="skip-link">
            Pular para o conteúdo principal
          </a>
          <Header />
          <AudioReader />
          <main
            id="conteudo"
            tabIndex={-1}
            className="container mx-auto px-4 py-8"
          >
            {children}
          </main>
          <Footer />
          <AccessibilityFloating />
        </AccessibilityProvider>
      </body>
    </html>
  );
}
