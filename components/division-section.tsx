"use client"

import { FadeIn } from "@/components/fade-in"
import { Globe, Bot, BarChart3, GraduationCap } from "lucide-react"

const iconMap = {
  globe: Globe,
  bot: Bot,
  "bar-chart": BarChart3,
  "graduation-cap": GraduationCap,
}

interface DivisionSectionProps {
  id: string
  badge: string
  title: string
  description: string
  imagePlaceholder: string
  imagePosition: "left" | "right"
  iconName: keyof typeof iconMap
}

export function DivisionSection({
  id,
  badge,
  title,
  description,
  imagePlaceholder,
  imagePosition,
  iconName,
}: DivisionSectionProps) {
  const Icon = iconMap[iconName]
  const textBlock = (
    <FadeIn
      delay={0.1}
      className="flex flex-1 flex-col justify-center"
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg border border-border/60 bg-secondary/50">
          <Icon className="size-5 text-accent" />
        </div>
        <span className="font-mono text-xs tracking-wider text-accent uppercase">
          {badge}
        </span>
      </div>

      <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
        {title}
      </h2>

      <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
        {description}
      </p>
    </FadeIn>
  )

  const imageBlock = (
    <FadeIn
      delay={0.25}
      className="flex flex-1 items-center justify-center"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border/40 bg-secondary/30">
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-8">
          <div className="size-12 rounded-xl border border-border/40 bg-secondary/50 flex items-center justify-center">
            <Icon className="size-6 text-accent/60" />
          </div>
          <p className="text-center text-sm leading-relaxed text-muted-foreground/70">
            {imagePlaceholder}
          </p>
        </div>
      </div>
    </FadeIn>
  )

  return (
    <section
      id={id}
      className="px-6 py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row lg:gap-20">
        {imagePosition === "left" ? (
          <>
            <div className="w-full lg:w-1/2">{imageBlock}</div>
            <div className="w-full lg:w-1/2">{textBlock}</div>
          </>
        ) : (
          <>
            <div className="w-full lg:w-1/2">{textBlock}</div>
            <div className="w-full lg:w-1/2">{imageBlock}</div>
          </>
        )}
      </div>
    </section>
  )
}
