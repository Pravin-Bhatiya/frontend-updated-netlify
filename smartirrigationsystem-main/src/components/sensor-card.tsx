import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { cn } from "@/lib/utils"

interface SensorCardProps {
  title: string
  value: string | number
  unit: string
  icon: React.ReactNode
  status?: "normal" | "warning" | "critical"
  className?: string
}

export function SensorCard({ title, value, unit, icon, status = "normal", className }: SensorCardProps) {
  const statusColors = {
    normal: "text-primary",
    warning: "text-amber-500",
    critical: "text-destructive"
  }

  const statusGlow = {
    normal: "",
    warning: "animate-pulse-glow",
    critical: "animate-pulse-glow"
  }

  return (
    <GlassCard className={cn("p-0 hover:scale-105 transition-transform", statusGlow[status], className)}>
      <GlassCardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <GlassCardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </GlassCardTitle>
          <div className={cn("p-2 rounded-lg bg-primary/10", statusColors[status])}>
            {icon}
          </div>
        </div>
      </GlassCardHeader>
      <GlassCardContent className="pt-0">
        <div className="flex items-baseline gap-1">
          <span className={cn("text-2xl font-bold", statusColors[status])}>
            {value}
          </span>
          <span className="text-sm text-muted-foreground">{unit}</span>
        </div>
      </GlassCardContent>
    </GlassCard>
  )
}