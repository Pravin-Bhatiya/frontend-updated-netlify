import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  AlertTriangle, 
  Bug, 
  Droplets, 
  X,
  CheckCircle
} from "lucide-react"
import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"

interface Alert {
  id: string
  type: "warning" | "error" | "info"
  title: string
  message: string
  icon: React.ReactNode
  actionable: boolean
}

const initialAlerts: Alert[] = [
  {
    id: "1",
    type: "warning",
    title: "Soil Too Dry",
    message: "Soil moisture at 25% - irrigation recommended",
    icon: <Droplets className="h-4 w-4" />,
    actionable: true
  },
  {
    id: "2",
    type: "error",
    title: "Pest Detection",
    message: "Aphids detected on leaves - spray pesticide",
    icon: <Bug className="h-4 w-4" />,
    actionable: true
  },
  {
    id: "3",
    type: "info",
    title: "Water Tank Low",
    message: "Tank level at 15% - consider refilling",
    icon: <AlertTriangle className="h-4 w-4" />,
    actionable: false
  }
]

export function AlertsPanel() {
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts)
  const { t } = useLanguage()

  const handleDismiss = (id: string) => {
    setAlerts(alerts.filter(alert => alert.id !== id))
  }

  const getAlertStyles = (type: Alert["type"]) => {
    switch (type) {
      case "error":
        return "border-l-4 border-l-destructive bg-destructive/5"
      case "warning":
        return "border-l-4 border-l-amber-500 bg-amber-500/5"
      case "info":
        return "border-l-4 border-l-secondary bg-secondary/5"
      default:
        return ""
    }
  }

  const getIconColor = (type: Alert["type"]) => {
    switch (type) {
      case "error":
        return "text-destructive"
      case "warning":
        return "text-amber-500"
      case "info":
        return "text-secondary"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <GlassCard className="hover:scale-105 transition-transform">
      <GlassCardHeader>
        <div className="flex items-center justify-between">
          <GlassCardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            {t('alerts')}
          </GlassCardTitle>
          <Badge variant="secondary">{alerts.length}</Badge>
        </div>
      </GlassCardHeader>
      <GlassCardContent className="space-y-3">
        {alerts.length === 0 ? (
          <div className="flex items-center justify-center py-8 text-center">
            <div className="space-y-2">
              <CheckCircle className="h-8 w-8 text-primary mx-auto" />
              <p className="text-sm font-medium">All Good!</p>
              <p className="text-xs text-muted-foreground">{t('noAlerts')}</p>
            </div>
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-3 rounded-lg ${getAlertStyles(alert.type)}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1">
                  <div className={`p-1 rounded ${getIconColor(alert.type)}`}>
                    {alert.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium">{alert.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {alert.message}
                    </p>
                    {alert.actionable && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="mt-2 h-7 px-3 text-xs"
                      >
                        Take Action
                      </Button>
                    )}
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleDismiss(alert.id)}
                  className="h-7 w-7 p-0"
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))
        )}
      </GlassCardContent>
    </GlassCard>
  )
}