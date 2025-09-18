import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface StatCardProps {
  title: string
  value: string
  change: string
  trend: "up" | "down" | "neutral"
  color: string
}

function StatCard({ title, value, change, trend, color }: StatCardProps) {
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus
  const trendColor = trend === "up" ? "text-green-500" : trend === "down" ? "text-red-500" : "text-gray-500"

  return (
    <GlassCard className="hover:scale-105 transition-transform">
      <GlassCardHeader className="pb-2">
        <GlassCardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </GlassCardTitle>
      </GlassCardHeader>
      <GlassCardContent className="pt-0">
        <div className="flex items-center justify-between">
          <span className={`text-2xl font-bold ${color}`}>{value}</span>
          <Badge variant="secondary" className="flex items-center gap-1">
            <TrendIcon className={`h-3 w-3 ${trendColor}`} />
            <span className="text-xs">{change}</span>
          </Badge>
        </div>
      </GlassCardContent>
    </GlassCard>
  )
}

export function DashboardStats() {
  const stats = [
    {
      title: "Water Saved This Week",
      value: "450L",
      change: "+12%",
      trend: "up" as const,
      color: "text-secondary"
    },
    {
      title: "Crop Health Score",
      value: "92%",
      change: "+5%",
      trend: "up" as const,
      color: "text-primary"
    },
    {
      title: "Energy Usage",
      value: "38kWh",
      change: "-8%",
      trend: "down" as const,
      color: "text-accent"
    },
    {
      title: "System Uptime",
      value: "99.2%",
      change: "0%",
      trend: "neutral" as const,
      color: "text-primary"
    }
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  )
}