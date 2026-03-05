"use client"

import { motion } from "framer-motion"
import { Globe, Bot, BarChart3, GraduationCap } from "lucide-react"

const navButtons = [
  { label: "Desarrollo Web", href: "#web", icon: Globe },
  { label: "Agentes IA", href: "#ia", icon: Bot },
  { label: "Plataforma RADIX", href: "#radix", icon: BarChart3 },
  { label: "Academia Dropshipping", href: "#academia", icon: GraduationCap },
]

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20">
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="mb-6 inline-block rounded-full border border-border/60 bg-secondary/50 px-4 py-1.5 font-mono text-xs tracking-wider text-accent">
            HOLDING DIGITAL 360
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl"
        >
          Tu Agencia Digital 360.{" "}
          <span className="text-muted-foreground">
            Escalamos tu negocio de principio a fin.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          Desde la creacion de tu web y agentes de IA, hasta el software
          logistico y la educacion para dominar el E-commerce.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3 md:gap-4"
        >
          {navButtons.map((btn) => {
            const Icon = btn.icon
            return (
              <a
                key={btn.href}
                href={btn.href}
                className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-secondary/40 px-5 py-3 text-sm font-medium text-foreground transition-all hover:border-accent/40 hover:bg-secondary/70"
              >
                <Icon className="size-4 text-accent" />
                {btn.label}
              </a>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
