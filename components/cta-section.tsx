"use client"

import { FadeIn } from "@/components/fade-in"
import { ArrowRight } from "lucide-react"

export function CtaSection() {
  return (
    <section id="cta" className="px-6 py-24 md:py-32 lg:py-40">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-border/40 bg-secondary/20 px-8 py-20 md:px-16 md:py-28">
        {/* Accent glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/8 blur-[100px]" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <FadeIn>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
              {"Listo para sincronizar tu negocio con el exito?"}
            </h2>
          </FadeIn>

          <FadeIn delay={0.15}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
              Reserva una auditoria gratuita con nuestro equipo y descubre como
              escalar tu negocio al siguiente nivel.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <a
              href="#"
              className="mt-10 inline-flex items-center gap-3 rounded-xl bg-accent px-8 py-4 text-base font-semibold text-accent-foreground transition-all hover:opacity-90 hover:shadow-[0_0_40px_rgba(34,197,94,0.2)]"
            >
              Agendar Auditoria Gratuita
              <ArrowRight className="size-5" />
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
