"use client"

import { useState } from "react"
import { Palette, ChevronDown, ChevronUp, Paintbrush, Layers, Sparkles, CircleDot, Flame, Skull, Droplets, Sun } from "lucide-react"
import { cn } from "@/lib/utils"
import { useSound } from "@/hooks/use-sound"

export type EnergyPreset = "none" | "demonic" | "cursed" | "mana" | "ether"

export interface SheetAppearance {
  accentColor: string
  cardStyle: "default" | "glass" | "solid" | "minimal" | "neon"
  borderRadius: "sharp" | "rounded" | "pill"
  cornerGlow: string
  headerStyle: "default" | "gradient" | "bordered" | "floating"
  energyPreset: EnergyPreset
}

export const defaultAppearance: SheetAppearance = {
  accentColor: "rose",
  cardStyle: "default",
  borderRadius: "rounded",
  cornerGlow: "rose",
  headerStyle: "default",
  energyPreset: "none",
}

const ENERGY_PRESETS: {
  value: EnergyPreset
  label: string
  subtitle: string
  icon: React.ReactNode
  borderColor: string
  bgColor: string
  textColor: string
  glowColor: string
  iconBg: string
  previewGradient: string
  appliedSettings: Partial<SheetAppearance>
}[] = [
  {
    value: "demonic",
    label: "Energia Demoniaca",
    subtitle: "Chamas infernais e poder sombrio",
    icon: <Flame className="h-5 w-5" />,
    borderColor: "border-red-600/40",
    bgColor: "bg-red-950/30",
    textColor: "text-red-400",
    glowColor: "shadow-red-600/20",
    iconBg: "bg-red-600/20",
    previewGradient: "from-red-600/20 via-orange-600/10 to-red-900/20",
    appliedSettings: { accentColor: "red", cornerGlow: "rose", cardStyle: "neon" },
  },
  {
    value: "cursed",
    label: "Energia Amaldicoada",
    subtitle: "Maldicoes ancestrais e trevas",
    icon: <Skull className="h-5 w-5" />,
    borderColor: "border-violet-600/40",
    bgColor: "bg-violet-950/30",
    textColor: "text-violet-400",
    glowColor: "shadow-violet-600/20",
    iconBg: "bg-violet-600/20",
    previewGradient: "from-violet-600/20 via-purple-600/10 to-fuchsia-900/20",
    appliedSettings: { accentColor: "violet", cornerGlow: "fuchsia", cardStyle: "glass" },
  },
  {
    value: "mana",
    label: "Mana",
    subtitle: "Fluxo arcano e sabedoria mistica",
    icon: <Droplets className="h-5 w-5" />,
    borderColor: "border-blue-500/40",
    bgColor: "bg-blue-950/30",
    textColor: "text-blue-400",
    glowColor: "shadow-blue-500/20",
    iconBg: "bg-blue-500/20",
    previewGradient: "from-blue-500/20 via-cyan-500/10 to-blue-900/20",
    appliedSettings: { accentColor: "blue", cornerGlow: "cyan", cardStyle: "default" },
  },
  {
    value: "ether",
    label: "Ether",
    subtitle: "Magia divina e luz celestial",
    icon: <Sun className="h-5 w-5" />,
    borderColor: "border-amber-400/40",
    bgColor: "bg-amber-950/20",
    textColor: "text-amber-300",
    glowColor: "shadow-amber-400/20",
    iconBg: "bg-amber-400/20",
    previewGradient: "from-amber-400/20 via-yellow-300/10 to-amber-900/15",
    appliedSettings: { accentColor: "amber", cornerGlow: "amber", cardStyle: "glass" },
  },
]

const ACCENT_COLORS = [
  { value: "rose", label: "Rosa", swatch: "bg-rose-500" },
  { value: "blue", label: "Azul", swatch: "bg-blue-500" },
  { value: "emerald", label: "Esmeralda", swatch: "bg-emerald-500" },
  { value: "violet", label: "Violeta", swatch: "bg-violet-500" },
  { value: "amber", label: "Ambar", swatch: "bg-amber-500" },
  { value: "cyan", label: "Ciano", swatch: "bg-cyan-500" },
  { value: "fuchsia", label: "Fuchsia", swatch: "bg-fuchsia-500" },
  { value: "orange", label: "Laranja", swatch: "bg-orange-500" },
  { value: "lime", label: "Lima", swatch: "bg-lime-500" },
  { value: "red", label: "Vermelho", swatch: "bg-red-600" },
  { value: "sky", label: "Celeste", swatch: "bg-sky-500" },
  { value: "pink", label: "Pink", swatch: "bg-pink-500" },
]

const GLOW_COLORS = [
  { value: "rose", label: "Rosa", swatch: "bg-rose-500" },
  { value: "blue", label: "Azul", swatch: "bg-blue-500" },
  { value: "teal", label: "Teal", swatch: "bg-teal-500" },
  { value: "violet", label: "Violeta", swatch: "bg-violet-500" },
  { value: "amber", label: "Ambar", swatch: "bg-amber-500" },
  { value: "emerald", label: "Esmeralda", swatch: "bg-emerald-500" },
  { value: "cyan", label: "Ciano", swatch: "bg-cyan-500" },
  { value: "fuchsia", label: "Fuchsia", swatch: "bg-fuchsia-500" },
  { value: "none", label: "Nenhum", swatch: "bg-secondary/50" },
]

const CARD_STYLES: { value: SheetAppearance["cardStyle"]; label: string; desc: string }[] = [
  { value: "default", label: "Padrao", desc: "Estilo original" },
  { value: "glass", label: "Glass", desc: "Vidro translucido" },
  { value: "solid", label: "Solido", desc: "Fundo opaco" },
  { value: "minimal", label: "Minimal", desc: "Bordas finas" },
  { value: "neon", label: "Neon", desc: "Brilho intenso" },
]

const BORDER_RADIUS: { value: SheetAppearance["borderRadius"]; label: string }[] = [
  { value: "sharp", label: "Reto" },
  { value: "rounded", label: "Arredondado" },
  { value: "pill", label: "Pilula" },
]

const HEADER_STYLES: { value: SheetAppearance["headerStyle"]; label: string }[] = [
  { value: "default", label: "Padrao" },
  { value: "gradient", label: "Gradiente" },
  { value: "bordered", label: "Bordado" },
  { value: "floating", label: "Flutuante" },
]



interface SheetAppearancePanelProps {
  appearance: SheetAppearance
  onAppearanceChange: (appearance: SheetAppearance) => void
}

export function SheetAppearancePanel({ appearance, onAppearanceChange }: SheetAppearancePanelProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const { play } = useSound()

  const update = (partial: Partial<SheetAppearance>) => {
    play("click")
    onAppearanceChange({ ...appearance, ...partial })
  }

  return (
    <div className="rounded-2xl border border-pink-500/20 bg-pink-500/5 p-4 transition-all">
      {/* Header */}
      <button
        type="button"
        onClick={() => {
          play("toggle")
          setIsExpanded(!isExpanded)
        }}
        className="flex w-full items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-500/10">
            <Palette className="h-5 w-5 text-pink-400" />
          </div>
          <div className="text-left">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Aparencia da Ficha
            </h3>
            <span className="text-xs text-muted-foreground/50">
              Personalize cores e estilo
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-border/30 bg-secondary/30 px-2 py-1 text-xs text-muted-foreground">
          {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </div>
      </button>

      {/* Content */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-500",
          isExpanded ? "mt-4 max-h-[3000px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="space-y-4">
          {/* Accent Color */}
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Paintbrush className="h-3.5 w-3.5 text-pink-400" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">
                Cor de Destaque
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {ACCENT_COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => update({ accentColor: color.value })}
                  className={cn(
                    "group relative flex h-8 w-8 items-center justify-center rounded-lg border-2 transition-all active:scale-90",
                    appearance.accentColor === color.value
                      ? "border-foreground/60 scale-110 shadow-lg"
                      : "border-transparent hover:border-foreground/20 hover:scale-105"
                  )}
                  title={color.label}
                >
                  <div className={cn("h-5 w-5 rounded-md", color.swatch)} />
                </button>
              ))}
            </div>
          </div>

          {/* Corner Glow Color */}
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-pink-400" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">
                Cor do Brilho dos Cantos
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {GLOW_COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => update({ cornerGlow: color.value })}
                  className={cn(
                    "group relative flex h-8 w-8 items-center justify-center rounded-lg border-2 transition-all active:scale-90",
                    appearance.cornerGlow === color.value
                      ? "border-foreground/60 scale-110 shadow-lg"
                      : "border-transparent hover:border-foreground/20 hover:scale-105"
                  )}
                  title={color.label}
                >
                  <div className={cn("h-5 w-5 rounded-md", color.swatch)} />
                </button>
              ))}
            </div>
          </div>

          {/* Card Style */}
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-pink-400" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">
                Estilo do Card
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CARD_STYLES.map((style) => (
                <button
                  key={style.value}
                  type="button"
                  onClick={() => update({ cardStyle: style.value })}
                  className={cn(
                    "flex flex-col items-start rounded-lg border px-3 py-2 text-left transition-all active:scale-95",
                    appearance.cardStyle === style.value
                      ? "border-pink-500/40 bg-pink-500/15 text-pink-300"
                      : "border-border/30 bg-secondary/20 text-muted-foreground hover:bg-secondary/40"
                  )}
                >
                  <span className="text-xs font-bold">{style.label}</span>
                  <span className="text-[9px] text-muted-foreground/60">{style.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Border Radius */}
          <div>
            <div className="mb-2 flex items-center gap-2">
              <CircleDot className="h-3.5 w-3.5 text-pink-400" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">
                Bordas
              </span>
            </div>
            <div className="flex gap-1.5">
              {BORDER_RADIUS.map((br) => (
                <button
                  key={br.value}
                  type="button"
                  onClick={() => update({ borderRadius: br.value })}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 text-xs font-bold transition-all active:scale-95",
                    appearance.borderRadius === br.value
                      ? "border-pink-500/40 bg-pink-500/15 text-pink-300"
                      : "border-border/30 bg-secondary/20 text-muted-foreground hover:bg-secondary/40"
                  )}
                >
                  {br.label}
                </button>
              ))}
            </div>
          </div>

          {/* Header Style */}
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-pink-400" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">
                Estilo do Cabecalho
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {HEADER_STYLES.map((hs) => (
                <button
                  key={hs.value}
                  type="button"
                  onClick={() => update({ headerStyle: hs.value })}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 text-xs font-bold transition-all active:scale-95",
                    appearance.headerStyle === hs.value
                      ? "border-pink-500/40 bg-pink-500/15 text-pink-300"
                      : "border-border/30 bg-secondary/20 text-muted-foreground hover:bg-secondary/40"
                  )}
                >
                  {hs.label}
                </button>
              ))}
            </div>
          </div>

          {/* Energy Presets */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-pink-400" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">
                Tipo de Energia
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {ENERGY_PRESETS.map((preset) => {
                const isActive = appearance.energyPreset === preset.value
                return (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => {
                      play("click")
                      onAppearanceChange({
                        ...appearance,
                        ...preset.appliedSettings,
                        energyPreset: preset.value,
                      })
                    }}
                    className={cn(
                      "group relative flex items-start gap-3 overflow-hidden rounded-xl border p-3 text-left transition-all active:scale-[0.98]",
                      isActive
                        ? cn(preset.borderColor, preset.bgColor, "shadow-lg", preset.glowColor, "ring-1 ring-inset", preset.borderColor)
                        : "border-border/30 bg-secondary/20 hover:bg-secondary/40"
                    )}
                  >
                    {/* Background gradient */}
                    <div className={cn(
                      "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300",
                      preset.previewGradient,
                      isActive && "opacity-100"
                    )} />

                    {/* Icon */}
                    <div className={cn(
                      "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-all",
                      isActive ? cn(preset.iconBg, preset.textColor) : "bg-secondary/40 text-muted-foreground"
                    )}>
                      {preset.icon}
                    </div>

                    {/* Text */}
                    <div className="relative z-10 flex flex-col gap-0.5">
                      <span className={cn(
                        "text-xs font-bold transition-colors",
                        isActive ? preset.textColor : "text-muted-foreground"
                      )}>
                        {preset.label}
                      </span>
                      <span className="text-[10px] leading-tight text-muted-foreground/50">
                        {preset.subtitle}
                      </span>
                    </div>

                    {/* Active indicator dot */}
                    {isActive && (
                      <div className={cn(
                        "absolute right-2 top-2 h-2 w-2 rounded-full",
                        preset.value === "demonic" && "bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.6)]",
                        preset.value === "cursed" && "bg-violet-500 shadow-[0_0_6px_rgba(139,92,246,0.6)]",
                        preset.value === "mana" && "bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.6)]",
                        preset.value === "ether" && "bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.6)]",
                      )} />
                    )}
                  </button>
                )
              })}
            </div>
            {/* Clear preset button */}
            {appearance.energyPreset !== "none" && (
              <button
                type="button"
                onClick={() => {
                  play("click")
                  onAppearanceChange({ ...appearance, energyPreset: "none" })
                }}
                className="mt-2 w-full rounded-lg border border-dashed border-border/30 py-1.5 text-[10px] font-bold text-muted-foreground/50 transition-all hover:border-border/50 hover:text-muted-foreground/70"
              >
                Remover Tipo de Energia
              </button>
            )}
          </div>

          {/* Reset */}
          <button
            type="button"
            onClick={() => {
              play("click")
              onAppearanceChange({ ...defaultAppearance })
            }}
            className="w-full rounded-xl border border-dashed border-pink-500/20 py-2.5 text-xs font-bold text-pink-400/60 transition-all hover:border-pink-500/40 hover:bg-pink-500/5 hover:text-pink-400"
          >
            Restaurar Padrao
          </button>
        </div>
      </div>
    </div>
  )
}

// Helper functions to generate classes from appearance settings
export function getCardClasses(appearance: SheetAppearance): string {
  const classes: string[] = []

  // Border radius
  switch (appearance.borderRadius) {
    case "sharp": classes.push("rounded-lg"); break
    case "rounded": classes.push("rounded-3xl"); break
    case "pill": classes.push("rounded-[2rem]"); break
  }

  // Card style
  switch (appearance.cardStyle) {
    case "default":
      classes.push("border border-border/50 bg-card/80 backdrop-blur-sm")
      break
    case "glass":
      classes.push("border border-white/10 bg-card/40 backdrop-blur-xl shadow-2xl")
      break
    case "solid":
      classes.push("border border-border/60 bg-card shadow-lg")
      break
    case "minimal":
      classes.push("border border-border/20 bg-card/60")
      break
    case "neon":
      classes.push("border-2 bg-card/70 backdrop-blur-sm shadow-xl")
      break
  }

  return classes.join(" ")
}

export function getNeonBorderColor(accent: string): string {
  const map: Record<string, string> = {
    rose: "border-rose-500/50 shadow-rose-500/20",
    blue: "border-blue-500/50 shadow-blue-500/20",
    emerald: "border-emerald-500/50 shadow-emerald-500/20",
    violet: "border-violet-500/50 shadow-violet-500/20",
    amber: "border-amber-500/50 shadow-amber-500/20",
    cyan: "border-cyan-500/50 shadow-cyan-500/20",
    fuchsia: "border-fuchsia-500/50 shadow-fuchsia-500/20",
    orange: "border-orange-500/50 shadow-orange-500/20",
    lime: "border-lime-500/50 shadow-lime-500/20",
    red: "border-red-500/50 shadow-red-500/20",
    sky: "border-sky-500/50 shadow-sky-500/20",
    pink: "border-pink-500/50 shadow-pink-500/20",
  }
  return map[accent] || map.rose
}

export function getCornerGlowClasses(glow: string, position: "tl" | "br"): string {
  if (glow === "none") return "hidden"
  const colorMap: Record<string, string> = {
    rose: "from-rose-500/10",
    blue: "from-blue-500/10",
    teal: "from-teal-500/10",
    violet: "from-violet-500/10",
    amber: "from-amber-500/10",
    emerald: "from-emerald-500/10",
    cyan: "from-cyan-500/10",
    fuchsia: "from-fuchsia-500/10",
  }
  const color = colorMap[glow] || colorMap.rose
  if (position === "tl") return cn(color, "bg-gradient-to-br to-transparent")
  return cn(color, "bg-gradient-to-tl to-transparent")
}

export function getHeaderClasses(appearance: SheetAppearance): string {
  const accent = appearance.accentColor
  const headerBase = "relative z-10 mb-5 flex items-center gap-4"

  switch (appearance.headerStyle) {
    case "gradient": {
      const gradMap: Record<string, string> = {
        rose: "from-rose-500/10 via-transparent to-transparent",
        blue: "from-blue-500/10 via-transparent to-transparent",
        emerald: "from-emerald-500/10 via-transparent to-transparent",
        violet: "from-violet-500/10 via-transparent to-transparent",
        amber: "from-amber-500/10 via-transparent to-transparent",
        cyan: "from-cyan-500/10 via-transparent to-transparent",
        fuchsia: "from-fuchsia-500/10 via-transparent to-transparent",
        orange: "from-orange-500/10 via-transparent to-transparent",
        lime: "from-lime-500/10 via-transparent to-transparent",
        red: "from-red-500/10 via-transparent to-transparent",
        sky: "from-sky-500/10 via-transparent to-transparent",
        pink: "from-pink-500/10 via-transparent to-transparent",
      }
      return cn(headerBase, "rounded-2xl bg-gradient-to-r p-4", gradMap[accent] || gradMap.rose)
    }
    case "bordered": {
      const borderMap: Record<string, string> = {
        rose: "border-rose-500/20", blue: "border-blue-500/20", emerald: "border-emerald-500/20",
        violet: "border-violet-500/20", amber: "border-amber-500/20", cyan: "border-cyan-500/20",
        fuchsia: "border-fuchsia-500/20", orange: "border-orange-500/20", lime: "border-lime-500/20",
        red: "border-red-500/20", sky: "border-sky-500/20", pink: "border-pink-500/20",
      }
      return cn(headerBase, "rounded-xl border-b-2 pb-4", borderMap[accent] || borderMap.rose)
    }
    case "floating": {
      const bgMap: Record<string, string> = {
        rose: "bg-rose-500/5 border-rose-500/15", blue: "bg-blue-500/5 border-blue-500/15",
        emerald: "bg-emerald-500/5 border-emerald-500/15", violet: "bg-violet-500/5 border-violet-500/15",
        amber: "bg-amber-500/5 border-amber-500/15", cyan: "bg-cyan-500/5 border-cyan-500/15",
        fuchsia: "bg-fuchsia-500/5 border-fuchsia-500/15", orange: "bg-orange-500/5 border-orange-500/15",
        lime: "bg-lime-500/5 border-lime-500/15", red: "bg-red-500/5 border-red-500/15",
        sky: "bg-sky-500/5 border-sky-500/15", pink: "bg-pink-500/5 border-pink-500/15",
      }
      return cn(headerBase, "rounded-2xl border p-4 shadow-lg", bgMap[accent] || bgMap.rose)
    }
    default:
      return headerBase
  }
}

export function getAvatarBorderColor(accent: string): string {
  const map: Record<string, string> = {
    rose: "hover:border-rose-500/40 hover:shadow-rose-500/10",
    blue: "hover:border-blue-500/40 hover:shadow-blue-500/10",
    emerald: "hover:border-emerald-500/40 hover:shadow-emerald-500/10",
    violet: "hover:border-violet-500/40 hover:shadow-violet-500/10",
    amber: "hover:border-amber-500/40 hover:shadow-amber-500/10",
    cyan: "hover:border-cyan-500/40 hover:shadow-cyan-500/10",
    fuchsia: "hover:border-fuchsia-500/40 hover:shadow-fuchsia-500/10",
    orange: "hover:border-orange-500/40 hover:shadow-orange-500/10",
    lime: "hover:border-lime-500/40 hover:shadow-lime-500/10",
    red: "hover:border-red-500/40 hover:shadow-red-500/10",
    sky: "hover:border-sky-500/40 hover:shadow-sky-500/10",
    pink: "hover:border-pink-500/40 hover:shadow-pink-500/10",
  }
  return map[accent] || map.rose
}

export function getEnergyPresetClasses(preset: EnergyPreset): { borderClass: string; glowClass: string; overlayClass: string } {
  switch (preset) {
    case "demonic":
      return {
        borderClass: "border-red-600/20",
        glowClass: "shadow-red-600/10",
        overlayClass: "from-red-600/5 via-transparent to-orange-600/5",
      }
    case "cursed":
      return {
        borderClass: "border-violet-600/20",
        glowClass: "shadow-violet-600/10",
        overlayClass: "from-violet-600/5 via-transparent to-fuchsia-600/5",
      }
    case "mana":
      return {
        borderClass: "border-blue-500/20",
        glowClass: "shadow-blue-500/10",
        overlayClass: "from-blue-500/5 via-transparent to-cyan-500/5",
      }
    case "ether":
      return {
        borderClass: "border-amber-400/20",
        glowClass: "shadow-amber-400/10",
        overlayClass: "from-amber-400/5 via-transparent to-yellow-300/5",
      }
    default:
      return { borderClass: "", glowClass: "", overlayClass: "" }
  }
}
