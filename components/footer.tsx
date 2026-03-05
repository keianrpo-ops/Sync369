"use client"

import { FadeIn } from "@/components/fade-in"

const footerLinks = [
  { label: "Desarrollo Web", href: "#web" },
  { label: "Agentes IA", href: "#ia" },
  { label: "Plataforma RADIX", href: "#radix" },
  { label: "Academia", href: "#academia" },
]

export function Footer() {
  return (
    <footer className="border-t border-border/40 px-6 py-12">
      <FadeIn>
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <a
            href="#"
            className="font-mono text-lg font-bold tracking-tight text-foreground"
          >
            Sync<span className="text-accent">369</span>
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-muted-foreground/60">
            {"2026 Sync369. Todos los derechos reservados."}
          </p>
        </div>
      </FadeIn>
    </footer>
  )
}
