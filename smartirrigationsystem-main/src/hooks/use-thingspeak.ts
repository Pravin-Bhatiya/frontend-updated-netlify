import { useState, useEffect } from 'react';

interface ThingSpeakData {
  field1: string; // Temperature
  field2: string; // Humidity
  field3: string; // Soil Moisture
  field4: string; // Water Tank Level
  created_at: string;
}

interface SensorData {
  temperature: {
    value: number;
    unit: string;
    status: "normal" | "warning" | "critical";
  };
  humidity: {
    value: number;
    unit: string;
    status: "normal" | "warning" | "critical";
  };
  soilMoisture: {
    value: number;
    unit: string;
    status: "normal" | "warning" | "critical";
  };
  waterTank: {
    value: number;
    unit: string;
    status: "normal" | "warning" | "critical";
  };
}

const THINGSPEAK_API_URL = 'https://api.thingspeak.com/channels/3073103/feeds/last.json?api_key=PMIAI4UZ2CG5RJFL';

const getStatus = (value: number, type: 'temperature' | 'humidity' | 'soilMoisture' | 'waterTank'): "normal" | "warning" | "critical" => {
  switch (type) {
    case 'temperature':
      if (value < 15 || value > 40) return 'critical';
      if (value < 20 || value > 35) return 'warning';
      return 'normal';
    case 'humidity':
      if (value < 30 || value > 90) return 'critical';
      if (value < 40 || value > 80) return 'warning';
      return 'normal';
    case 'soilMoisture':
      if (value < 20) return 'critical';
      if (value < 30) return 'warning';
      return 'normal';
    case 'waterTank':
      if (value < 20) return 'critical';
      if (value < 30) return 'warning';
      return 'normal';
    default:
      return 'normal';
  }
};

export const useThingSpeak = () => {
  const [data, setData] = useState<SensorData>({
    temperature: { value: 32, unit: "°C", status: "normal" },
    humidity: { value: 65, unit: "%", status: "normal" },
    soilMoisture: { value: 25, unit: "%", status: "warning" },
    waterTank: { value: 15, unit: "%", status: "critical" }
  });
  const [lastUpdated, setLastUpdated] = useState<{ [key: string]: number }>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(THINGSPEAK_API_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      
      const thingSpeakData: ThingSpeakData = await response.json();
      
      // Parse values and only update if we get valid (non-zero) data
      const newTemperature = parseFloat(thingSpeakData.field1);
      const newHumidity = parseFloat(thingSpeakData.field2);
      const newSoilMoisture = parseFloat(thingSpeakData.field3);
      const newWaterTank = parseFloat(thingSpeakData.field4);
      
      const now = Date.now();
      const maxAge = 3 * 60 * 1000; // 3 minutes in milliseconds
      
      // First update the timestamps for valid new values
      setLastUpdated(prevUpdated => {
        const newUpdated = { ...prevUpdated };
        
        if (!isNaN(newTemperature) && newTemperature > 0) newUpdated.temperature = now;
        if (!isNaN(newHumidity) && newHumidity > 0) newUpdated.humidity = now;
        if (!isNaN(newSoilMoisture) && newSoilMoisture > 0) newUpdated.soilMoisture = now;
        if (!isNaN(newWaterTank) && newWaterTank > 0) newUpdated.waterTank = now;
        
        return newUpdated;
      });
      
      // Then update the data using current lastUpdated state
      setData(prevData => {
        return {
          temperature: {
            value: (!isNaN(newTemperature) && newTemperature > 0) ? newTemperature : 
                   ((now - (lastUpdated.temperature || 0)) > maxAge ? prevData.temperature.value : prevData.temperature.value),
            unit: "°C",
            status: getStatus((!isNaN(newTemperature) && newTemperature > 0) ? newTemperature : prevData.temperature.value, 'temperature')
          },
          humidity: {
            value: (!isNaN(newHumidity) && newHumidity > 0) ? newHumidity : 
                   ((now - (lastUpdated.humidity || 0)) > maxAge ? prevData.humidity.value : prevData.humidity.value),
            unit: "%",
            status: getStatus((!isNaN(newHumidity) && newHumidity > 0) ? newHumidity : prevData.humidity.value, 'humidity')
          },
          soilMoisture: {
            value: (!isNaN(newSoilMoisture) && newSoilMoisture > 0) ? newSoilMoisture : 
                   ((now - (lastUpdated.soilMoisture || 0)) > maxAge ? prevData.soilMoisture.value : prevData.soilMoisture.value),
            unit: "%",
            status: getStatus((!isNaN(newSoilMoisture) && newSoilMoisture > 0) ? newSoilMoisture : prevData.soilMoisture.value, 'soilMoisture')
          },
          waterTank: {
            value: (!isNaN(newWaterTank) && newWaterTank > 0) ? newWaterTank : 
                   ((now - (lastUpdated.waterTank || 0)) > maxAge ? prevData.waterTank.value : prevData.waterTank.value),
            unit: "%",
            status: getStatus((!isNaN(newWaterTank) && newWaterTank > 0) ? newWaterTank : prevData.waterTank.value, 'waterTank')
          }
        };
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 20000); // Auto-refresh every 20 seconds
    
    return () => clearInterval(interval);
  }, []);

  return { data, loading, error, refetch: fetchData };
};