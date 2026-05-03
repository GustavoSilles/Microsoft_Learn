import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-white border-t border-ink-100 mt-12">
      <div className="container mx-auto px-4 py-8 grid gap-8 md:grid-cols-3">
        <div>
          <h2 className="text-sm font-semibold text-ink-900 mb-2">
            ML Inclusivo
          </h2>
          <p className="text-sm text-ink-600">
            Protótipo acadêmico de personalização inclusiva da jornada de
            aprendizagem com IA, projetado com transparência algorítmica e
            mitigação de viés.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-ink-900 mb-2">
            IA Responsável
          </h2>
          <ul className="space-y-1 text-sm text-ink-600">
            <li>
              <Link href="/sobre" className="hover:text-brand-dark underline">
                Princípios da Microsoft
              </Link>
            </li>
            <li>
              <Link href="/impacto" className="hover:text-brand-dark underline">
                Auditoria algorítmica
              </Link>
            </li>
            <li>
              <span>Recomendação UNESCO 2022</span>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-ink-900 mb-2">
            Alinhamento ODS
          </h2>
          <ul className="space-y-1 text-sm text-ink-600">
            <li>ODS 4 — Educação de qualidade</li>
            <li>ODS 9 — Inovação e infraestrutura</li>
            <li>ODS 10 — Redução das desigualdades</li>
            <li>ODS 16 — Instituições eficazes e inclusivas</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-100 py-4 text-center text-xs text-ink-500">
        Protótipo acadêmico · Dados simulados · Sem coleta real ·{" "}
        <Link href="/sobre" className="underline hover:text-brand-dark">
          Saiba mais
        </Link>
      </div>
    </footer>
  );
}
