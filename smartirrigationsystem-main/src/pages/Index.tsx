import { SensorCard } from "@/components/sensor-card";
import { PumpControl } from "@/components/pump-control";
import { WeatherWidget } from "@/components/weather-widget";
import { AlertsPanel } from "@/components/alerts-panel";
import { LanguageSelector } from "@/components/language-selector";
import { DashboardStats } from "@/components/dashboard-stats";
import { NavigationMenu } from "@/components/navigation-menu";
import { EnhancedAlerts } from "@/components/enhanced-alerts";
import { DashboardCharts } from "@/components/dashboard-charts";
import { Footer } from "@/components/footer";
import { FAQSection } from "@/components/faq-section";
import { Button } from "@/components/ui/button";
import { Thermometer, Droplets, Gauge, Database, Leaf } from "lucide-react";
import heroImage from "@/assets/hero-farmland.jpg";
import { useThingSpeak } from "@/hooks/use-thingspeak";
import { useBackendSensors } from "@/hooks/use-backend-sensors";
import { useAuth } from "@/contexts/auth-context";
import { useLanguage } from "@/contexts/language-context";

const Index = () => {
  const { isAuthenticated } = useAuth();
  
  // Always fetch both data sources to ensure smooth transitions
  const { data: thingSpeakData } = useThingSpeak();
  const { data: backendData, loading: backendLoading } = useBackendSensors();
  
  // Use appropriate data source but maintain consistency
  const sensorData = isAuthenticated ? backendData : thingSpeakData;
  const loading = isAuthenticated ? backendLoading : false;
  
  const { t } = useLanguage();
  return <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat" style={{
      backgroundImage: `url(${heroImage})`
    }}>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-secondary/60"></div>
        
        {/* Header */}
        <header className="absolute top-0 left-0 right-0 z-10 p-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Leaf className="h-8 w-8 text-white" />
              <h1 className="text-xl font-bold text-white">{t('siteTitle')}</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <LanguageSelector />
              <EnhancedAlerts />
              <NavigationMenu />
            </div>
          </div>
        </header>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <h1 className="text-5xl lg:text-7xl font-bold mb-6">
            {t('heroTitle')}
          </h1>
          <p className="text-xl lg:text-2xl mb-4 opacity-90">
            {t('heroSubtitle')}
          </p>
          <p className="text-lg lg:text-xl mb-8 max-w-2xl mx-auto opacity-80">
            {t('heroTagline')}
          </p>
          <p className="text-md mb-12 max-w-3xl mx-auto opacity-75">
            {t('heroDescription')}
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-3 h-auto">
            {t('viewDashboard')}
          </Button>
        </div>
      </section>

      {/* Dashboard Section */}
      <section className="py-16 px-6 bg-gradient-to-br from-background to-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              {t('dashboardTitle')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('dashboardSubtitle')}
            </p>
          </div>

          {/* Dashboard Stats */}
          <div className="mb-8">
            <DashboardStats />
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Sensor Cards */}
            <SensorCard title={t('temperature')} value={sensorData.temperature.value} unit={sensorData.temperature.unit} status={sensorData.temperature.status} icon={<Thermometer className="h-5 w-5" />} />
            
            <SensorCard title={t('humidity')} value={sensorData.humidity.value} unit={sensorData.humidity.unit} status={sensorData.humidity.status} icon={<Droplets className="h-5 w-5" />} />
            
            <SensorCard title={t('soilMoisture')} value={sensorData.soilMoisture.value} unit={sensorData.soilMoisture.unit} status={sensorData.soilMoisture.status} icon={<Gauge className="h-5 w-5" />} />
            
            <SensorCard title={t('waterTankLevel')} value={sensorData.waterTank.value} unit={sensorData.waterTank.unit} status={sensorData.waterTank.status} icon={<Database className="h-5 w-5" />} />

            {/* Pump Control */}
            <PumpControl />

            {/* Alerts Panel */}
            <AlertsPanel />
          </div>

          {/* Weather Widget - Full Width */}
          <div className="mt-6">
            <WeatherWidget />
          </div>

          {/* Charts Section */}
          <div className="mt-6">
            <DashboardCharts />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Footer */}
      <Footer />
    </div>;
};
export default Index;