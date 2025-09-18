import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Cloud, CloudRain, Sun, Wind, Droplets, Thermometer } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
const weatherData = [{
  day: "Today",
  temp: "32°C",
  icon: Sun,
  condition: "Sunny",
  rain: "5%"
}, {
  day: "Tomorrow",
  temp: "28°C",
  icon: CloudRain,
  condition: "Rain",
  rain: "85%"
}, {
  day: "Thu",
  temp: "25°C",
  icon: Cloud,
  condition: "Cloudy",
  rain: "20%"
}, {
  day: "Fri",
  temp: "29°C",
  icon: Sun,
  condition: "Sunny",
  rain: "10%"
}, {
  day: "Sat",
  temp: "27°C",
  icon: CloudRain,
  condition: "Rain",
  rain: "70%"
}];
export function WeatherWidget() {
  const { t } = useLanguage();
  return <GlassCard className="col-span-full hover:scale-[1.02] transition-transform">
      <GlassCardHeader>
        <div className="flex items-center justify-between">
          <GlassCardTitle className="flex items-center gap-2">
            <Cloud className="h-5 w-5 text-secondary" />
            {t('weather')}
          </GlassCardTitle>
          <Badge variant="secondary">Modasa,Gujarat</Badge>
        </div>
      </GlassCardHeader>
      <GlassCardContent>
        <div className="grid grid-cols-5 gap-4 mb-4">
          {weatherData.map((day, index) => {
          const IconComponent = day.icon;
          return <div key={index} className="text-center space-y-2">
                <p className="text-sm font-medium">{day.day}</p>
                <IconComponent className="h-8 w-8 mx-auto text-secondary" />
                <p className="text-lg font-bold">{day.temp}</p>
                <p className="text-xs text-muted-foreground">{day.condition}</p>
                <div className="flex items-center justify-center gap-1">
                  <Droplets className="h-3 w-3 text-secondary" />
                  <span className="text-xs">{day.rain}</span>
                </div>
              </div>;
        })}
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2">
            <Wind className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Wind: 12 km/h</span>
          </div>
          <div className="flex items-center gap-2">
            <Thermometer className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Feels like: 35°C</span>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-secondary/10 rounded-lg">
          <p className="text-sm font-medium text-secondary">
            💡 Recommendation: Rain expected tomorrow - skip irrigation today to save water!
          </p>
        </div>
      </GlassCardContent>
    </GlassCard>;
}