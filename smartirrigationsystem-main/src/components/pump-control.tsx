import { useState } from "react"
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Power, Droplets, Settings } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useLanguage } from "@/contexts/language-context"
import { useAuth } from "@/contexts/auth-context"
import { pumpAPI } from "@/lib/api"

export function PumpControl() {
  const [isPumpOn, setIsPumpOn] = useState(false)
  const [isAutoMode, setIsAutoMode] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()
  const { t } = useLanguage()
  const { isAuthenticated, user } = useAuth()

  const handlePumpToggle = async () => {
    if (!isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please login to control the pump",
        variant: "destructive",
      })
      return;
    }

    setIsLoading(true);
    try {
      const action = isPumpOn ? 'OFF' : 'ON';
      await pumpAPI.control(action);
      
      setIsPumpOn(!isPumpOn)
      toast({
        title: isPumpOn ? "Pump Turned Off" : "Pump Turned On",
        description: isPumpOn ? "Water pump has been stopped" : "Water pump is now running",
      })
    } catch (error) {
      toast({
        title: "Pump Control Failed",
        description: "Unable to control pump. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false);
    }
  }

  const handleAutoModeToggle = () => {
    setIsAutoMode(!isAutoMode)
    toast({
      title: isAutoMode ? "Manual Mode Enabled" : "Auto Mode Enabled",
      description: isAutoMode 
        ? "You can now control the pump manually" 
        : "Pump will automatically turn on based on soil moisture",
    })
  }

  return (
    <GlassCard className="hover:scale-105 transition-transform">
      <GlassCardHeader>
        <div className="flex items-center justify-between">
          <GlassCardTitle className="flex items-center gap-2">
            <Droplets className="h-5 w-5 text-secondary" />
            {t('pumpControl')}
          </GlassCardTitle>
          <Badge variant={isPumpOn ? "default" : "secondary"}>
            {isPumpOn ? t('pumpRunning').split(' ').slice(0,2).join(' ') : "Stopped"}
          </Badge>
        </div>
      </GlassCardHeader>
      <GlassCardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">{t('auto')} {t('mode')}</span>
          </div>
          <Switch
            checked={isAutoMode}
            onCheckedChange={handleAutoModeToggle}
          />
        </div>
        
        <Button
          onClick={handlePumpToggle}
          disabled={isAutoMode || isLoading || !isAuthenticated}
          className={`w-full h-12 text-lg font-semibold transition-all ${
            isPumpOn 
              ? "bg-destructive hover:bg-destructive/90" 
              : "bg-gradient-water hover:opacity-90"
          }`}
        >
          <Power className="h-5 w-5 mr-2" />
          {isLoading ? 'Processing...' : (isPumpOn ? t('turnOff') : t('turnOn'))}
        </Button>
        
        {isAutoMode && (
          <p className="text-xs text-muted-foreground text-center">
            Pump will automatically activate when soil moisture drops below 30%
          </p>
        )}
      </GlassCardContent>
    </GlassCard>
  )
}