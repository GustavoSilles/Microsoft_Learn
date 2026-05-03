"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Início" },
  { href: "/dashboard", label: "Minha trilha" },
  { href: "/impacto", label: "Impacto" },
  { href: "/sobre", label: "IA Responsável" },
];

export function Header() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-ink-100">
      {/* Linha principal: logo + nav (desktop) */}
      <div className="container mx-auto px-4 h-16 flex items-center gap-6">
        <Link
          href="/"
          aria-label="Página inicial Microsoft Learn Inclusivo"
          className="flex items-center gap-2 text-brand-dark font-semibold flex-shrink-0"
        >
          <span
            className="bg-brand text-white rounded-lg p-1.5 inline-flex"
            aria-hidden
          >
            <GraduationCap size={18} />
          </span>
          <span>ML Inclusivo</span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-1 ml-auto"
        >
          {NAV.map((item) => {
            const active = path === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm font-medium transition",
                  active
                    ? "bg-brand-light text-brand-dark"
                    : "text-ink-700 hover:bg-ink-100"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Nav mobile em linha separada para nao aglomerar */}
      <nav
        aria-label="Navegação principal mobile"
        className="md:hidden border-t border-ink-100 overflow-x-auto"
      >
        <div className="flex gap-1 px-3 py-2">
          {NAV.map((item) => {
            const active = path === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap",
                  active
                    ? "bg-brand-light text-brand-dark"
                    : "text-ink-700 hover:bg-ink-100"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
