import { useState, useEffect } from 'react';

interface ThingSpeakFeed {
  field1: string;
  field2: string;
  field3: string;
  field4: string;
  created_at: string;
}

interface ChartDataPoint {
  time: string;
  temperature: number;
  humidity: number;
  soilMoisture: number;
  waterLevel: number;
}

const THINGSPEAK_FEEDS_URL = 'https://api.thingspeak.com/channels/3073103/feeds.json?api_key=PMIAI4UZ2CG5RJFL&results=24';

export const useThingSpeakHistory = () => {
  const [hourlyData, setHourlyData] = useState<ChartDataPoint[]>([]);
  const [dailyAverages, setDailyAverages] = useState<ChartDataPoint[]>([]);
  const [waterUsageData, setWaterUsageData] = useState([
    { name: 'Irrigation', value: 65, fill: 'hsl(var(--primary))' },
    { name: 'Evaporation', value: 20, fill: 'hsl(var(--secondary))' },
    { name: 'System Loss', value: 15, fill: 'hsl(var(--accent))' }
  ]);
  const [loading, setLoading] = useState(false);

  const fetchHistoryData = async () => {
    try {
      setLoading(true);
      const response = await fetch(THINGSPEAK_FEEDS_URL);
      
      if (!response.ok) {
        throw new Error('Failed to fetch history data');
      }
      
      const data = await response.json();
      const feeds: ThingSpeakFeed[] = data.feeds || [];
      
      // Process hourly data (last 24 entries) with persistence
      setHourlyData(prevHourlyData => {
        const processedHourlyData = feeds.slice(-24).map((feed, index) => {
          const date = new Date(feed.created_at);
          const newTemp = parseFloat(feed.field1);
          const newHumidity = parseFloat(feed.field2);
          const newSoilMoisture = parseFloat(feed.field3);
          const newWaterLevel = parseFloat(feed.field4);
          
          // Get previous values for this time slot if available
          const prevDataPoint = prevHourlyData[index];
          
          return {
            time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            temperature: (!isNaN(newTemp) && newTemp > 0) ? newTemp : (prevDataPoint?.temperature || 0),
            humidity: (!isNaN(newHumidity) && newHumidity > 0) ? newHumidity : (prevDataPoint?.humidity || 0),
            soilMoisture: (!isNaN(newSoilMoisture) && newSoilMoisture > 0) ? newSoilMoisture : (prevDataPoint?.soilMoisture || 0),
            waterLevel: (!isNaN(newWaterLevel) && newWaterLevel > 0) ? newWaterLevel : (prevDataPoint?.waterLevel || 0),
          };
        });
        
        return processedHourlyData;
      });
      
      // Calculate daily averages (group by day and average) with persistence
      const dailyGroups: { [key: string]: ThingSpeakFeed[] } = {};
      feeds.forEach(feed => {
        const date = new Date(feed.created_at);
        const dayKey = date.toDateString();
        if (!dailyGroups[dayKey]) {
          dailyGroups[dayKey] = [];
        }
        dailyGroups[dayKey].push(feed);
      });
      
      setDailyAverages(prevDailyData => {
        const processedDailyData = Object.entries(dailyGroups)
          .slice(-7) // Last 7 days
          .map(([day, dayFeeds], index) => {
            // Filter out invalid values before calculating averages
            const validTemps = dayFeeds.map(feed => parseFloat(feed.field1)).filter(val => !isNaN(val) && val > 0);
            const validHumidity = dayFeeds.map(feed => parseFloat(feed.field2)).filter(val => !isNaN(val) && val > 0);
            const validSoilMoisture = dayFeeds.map(feed => parseFloat(feed.field3)).filter(val => !isNaN(val) && val > 0);
            const validWaterLevel = dayFeeds.map(feed => parseFloat(feed.field4)).filter(val => !isNaN(val) && val > 0);
            
            // Calculate averages only from valid data
            const avgTemp = validTemps.length > 0 ? validTemps.reduce((sum, val) => sum + val, 0) / validTemps.length : 0;
            const avgHumidity = validHumidity.length > 0 ? validHumidity.reduce((sum, val) => sum + val, 0) / validHumidity.length : 0;
            const avgSoilMoisture = validSoilMoisture.length > 0 ? validSoilMoisture.reduce((sum, val) => sum + val, 0) / validSoilMoisture.length : 0;
            const avgWaterLevel = validWaterLevel.length > 0 ? validWaterLevel.reduce((sum, val) => sum + val, 0) / validWaterLevel.length : 0;
            
            // Get previous values for this day if available
            const prevDataPoint = prevDailyData[index];
            
            return {
              time: new Date(day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
              temperature: avgTemp > 0 ? Math.round(avgTemp * 10) / 10 : (prevDataPoint?.temperature || 0),
              humidity: avgHumidity > 0 ? Math.round(avgHumidity * 10) / 10 : (prevDataPoint?.humidity || 0),
              soilMoisture: avgSoilMoisture > 0 ? Math.round(avgSoilMoisture * 10) / 10 : (prevDataPoint?.soilMoisture || 0),
              waterLevel: avgWaterLevel > 0 ? Math.round(avgWaterLevel * 10) / 10 : (prevDataPoint?.waterLevel || 0),
            };
          });
        
        return processedDailyData;
      });
      
    } catch (error) {
      console.error('Error fetching ThingSpeak history:', error);
      // Keep existing data on error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistoryData();
    const interval = setInterval(fetchHistoryData, 60000); // Refresh every minute for history
    
    return () => clearInterval(interval);
  }, []);

  return { hourlyData, dailyAverages, waterUsageData, loading };
};
