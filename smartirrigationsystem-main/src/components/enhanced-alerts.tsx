import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { 
  Bell, 
  AlertTriangle, 
  Bug, 
  Droplets, 
  X,
  CheckCircle,
  Clock,
  Zap
} from "lucide-react"

interface Alert {
  id: string
  type: "warning" | "error" | "info" | "success"
  title: string
  message: string
  icon: React.ReactNode
  timestamp: string
  acknowledged: boolean
}

const alertsData: Alert[] = [
  {
    id: "1",
    type: "warning",
    title: "Soil moisture low",
    message: "Irrigation needed - current level at 25%",
    icon: <Droplets className="h-4 w-4" />,
    timestamp: "2 min ago",
    acknowledged: false
  },
  {
    id: "2",
    type: "error",
    title: "Water tank 20%",
    message: "Refill soon to avoid irrigation disruption",
    icon: <AlertTriangle className="h-4 w-4" />,
    timestamp: "15 min ago",
    acknowledged: false
  },
  {
    id: "3",
    type: "info",
    title: "Pump ON for 30 mins",
    message: "Automatic irrigation cycle started",
    icon: <Zap className="h-4 w-4" />,
    timestamp: "1 hour ago",
    acknowledged: true
  },
  {
    id: "4",
    type: "error",
    title: "Pest Detection",
    message: "Aphids detected on leaves - spray pesticide",
    icon: <Bug className="h-4 w-4" />,
    timestamp: "3 hours ago",
    acknowledged: false
  },
  {
    id: "5",
    type: "success",
    title: "System Update",
    message: "Weather forecast updated successfully",
    icon: <CheckCircle className="h-4 w-4" />,
    timestamp: "6 hours ago",
    acknowledged: true
  }
]

export function EnhancedAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>(alertsData)
  
  const unacknowledgedCount = alerts.filter(alert => !alert.acknowledged).length

  const handleAcknowledge = (id: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, acknowledged: true } : alert
    ))
  }

  const handleClear = (id: string) => {
    setAlerts(alerts.filter(alert => alert.id !== id))
  }

  const clearAllAcknowledged = () => {
    setAlerts(alerts.filter(alert => !alert.acknowledged))
  }

  const getAlertStyles = (type: Alert["type"]) => {
    switch (type) {
      case "error":
        return "border-l-4 border-l-destructive bg-destructive/5"
      case "warning":
        return "border-l-4 border-l-amber-500 bg-amber-500/5"
      case "info":
        return "border-l-4 border-l-secondary bg-secondary/5"
      case "success":
        return "border-l-4 border-l-green-500 bg-green-500/5"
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
      case "success":
        return "text-green-500"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 relative">
          <Bell className="h-4 w-4 mr-2" />
          Alerts
          {unacknowledgedCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs flex items-center justify-center"
            >
              {unacknowledgedCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-96 p-0" align="end">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Alerts & Notifications</h3>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{alerts.length}</Badge>
              {alerts.some(alert => alert.acknowledged) && (
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={clearAllAcknowledged}
                  className="text-xs"
                >
                  Clear All
                </Button>
              )}
            </div>
          </div>
        </div>
        
        <ScrollArea className="h-96">
          <div className="p-4 space-y-3">
            {alerts.length === 0 ? (
              <div className="flex items-center justify-center py-8 text-center">
                <div className="space-y-2">
                  <CheckCircle className="h-8 w-8 text-primary mx-auto" />
                  <p className="text-sm font-medium">All Good!</p>
                  <p className="text-xs text-muted-foreground">No alerts at this time</p>
                </div>
              </div>
            ) : (
              alerts.map((alert) => (
                <div key={alert.id}>
                  <div
                    className={`p-3 rounded-lg ${getAlertStyles(alert.type)} ${
                      alert.acknowledged ? 'opacity-60' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1">
                        <div className={`p-1 rounded ${getIconColor(alert.type)}`}>
                          {alert.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <h4 className="text-sm font-medium">{alert.title}</h4>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {alert.timestamp}
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            {alert.message}
                          </p>
                          {!alert.acknowledged && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="mt-2 h-7 px-3 text-xs"
                              onClick={() => handleAcknowledge(alert.id)}
                            >
                              Acknowledge
                            </Button>
                          )}
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleClear(alert.id)}
                        className="h-7 w-7 p-0"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  {alert !== alerts[alerts.length - 1] && <Separator className="my-2" />}
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  )
}