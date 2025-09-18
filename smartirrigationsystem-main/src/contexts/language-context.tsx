import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'hi' | 'ne' | 'gu' | 'bn';

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Header
    siteTitle: "SIH-2025",
    heroTitle: "Smart Irrigation System",
    heroSubtitle: "by Hydro Harvesters",
    heroTagline: "Smart Water. Smart Crops. Smart Farmers.",
    heroDescription: "Empowering Indian farmers with real-time monitoring, weather forecasts, and automated irrigation for sustainable agriculture in hilly regions.",
    viewDashboard: "View Dashboard",
    
    // Dashboard
    dashboardTitle: "Real-Time Farm Monitoring",
    dashboardSubtitle: "Monitor your farm's vital signs, control irrigation, and get smart recommendations",
    
    // Sensor Cards
    temperature: "Temperature",
    humidity: "Humidity",
    soilMoisture: "Soil Moisture",
    waterTankLevel: "Water Tank Level",
    
    // Pump Control
    pumpControl: "Pump Control",
    pumpStatus: "Pump Status",
    mode: "Mode",
    manual: "Manual",
    auto: "Auto",
    turnOn: "Turn On",
    turnOff: "Turn Off",
    
    // Alerts
    alerts: "Alerts",
    noAlerts: "No active alerts",
    soilMoistureLow: "Soil moisture low, irrigation needed",
    waterTankLow: "Water tank 20% – refill soon",
    pumpRunning: "Pump ON for 30 mins",
    
    // Weather
    weather: "Weather Forecast",
    today: "Today",
    tomorrow: "Tomorrow",
    dayAfter: "Day After",
    
    // Charts
    sensorData: "Sensor Data Overview",
    last24Hours: "Last 24 Hours",
    
    // FAQ
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Common questions about our smart irrigation system",
    
    // Footer
    aboutUs: "About Us",
    quickLinks: "Quick Links",
    supportTeam: "Support Team",
    contactUs: "Contact Us",
    name: "Name",
    email: "Email",
    message: "Message",
    sendMessage: "Send Message",
    
    // Navigation
    home: "Home",
    dashboard: "Dashboard",
    login: "Login",
    register: "Register",
    profile: "Profile",
    settings: "Settings",
    logout: "Logout"
  },
  hi: {
    // Header
    siteTitle: "SIH-2025",
    heroTitle: "स्मार्ट सिंचाई प्रणाली",
    heroSubtitle: "हाइड्रो हार्वेस्टर्स द्वारा",
    heroTagline: "स्मार्ट पानी। स्मार्ट फसल। स्मार्ट किसान।",
    heroDescription: "पहाड़ी क्षेत्रों में टिकाऊ कृषि के लिए रीयल-टाइम निगरानी, मौसम पूर्वानुमान और स्वचालित सिंचाई के साथ भारतीय किसानों को सशक्त बनाना।",
    viewDashboard: "डैशबोर्ड देखें",
    
    // Dashboard
    dashboardTitle: "रीयल-टाइम फार्म निगरानी",
    dashboardSubtitle: "अपने खेत के महत्वपूर्ण संकेतकों की निगरानी करें, सिंचाई को नियंत्रित करें और स्मार्ट सुझाव प्राप्त करें",
    
    // Sensor Cards
    temperature: "तापमान",
    humidity: "आर्द्रता",
    soilMoisture: "मिट्टी की नमी",
    waterTankLevel: "पानी की टंकी का स्तर",
    
    // Pump Control
    pumpControl: "पंप नियंत्रण",
    pumpStatus: "पंप की स्थिति",
    mode: "मोड",
    manual: "मैनुअल",
    auto: "स्वचालित",
    turnOn: "चालू करें",
    turnOff: "बंद करें",
    
    // Alerts
    alerts: "अलर्ट",
    noAlerts: "कोई सक्रिय अलर्ट नहीं",
    soilMoistureLow: "मिट्टी की नमी कम है, सिंचाई की आवश्यकता",
    waterTankLow: "पानी की टंकी 20% – जल्द भरें",
    pumpRunning: "पंप 30 मिनट से चालू है",
    
    // Weather
    weather: "मौसम पूर्वानुमान",
    today: "आज",
    tomorrow: "कल",
    dayAfter: "परसों",
    
    // Charts
    sensorData: "सेंसर डेटा अवलोकन",
    last24Hours: "पिछले 24 घंटे",
    
    // FAQ
    faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
    faqSubtitle: "हमारी स्मार्ट सिंचाई प्रणाली के बारे में सामान्य प्रश्न",
    
    // Footer
    aboutUs: "हमारे बारे में",
    quickLinks: "त्वरित लिंक",
    supportTeam: "सहायता टीम",
    contactUs: "संपर्क करें",
    name: "नाम",
    email: "ईमेल",
    message: "संदेश",
    sendMessage: "संदेश भेजें",
    
    // Navigation
    home: "होम",
    dashboard: "डैशबोर्ड",
    login: "लॉग इन",
    register: "रजिस्टर",
    profile: "प्रोफाइल",
    settings: "सेटिंग्स",
    logout: "लॉग आउट"
  },
  ne: {
    // Header
    siteTitle: "SIH-2025",
    heroTitle: "स्मार्ट सिंचाई प्रणाली",
    heroSubtitle: "हाइड्रो हार्भेस्टर्स द्वारा",
    heroTagline: "स्मार्ट पानी। स्मार्ट बाली। स्मार्ट किसान।",
    heroDescription: "पहाडी क्षेत्रहरूमा दिगो कृषिका लागि रियल-टाइम निगरानी, मौसम पूर्वानुमान र स्वचालित सिंचाइका साथ भारतीय किसानहरूलाई सशक्त बनाउँदै।",
    viewDashboard: "ड्यासबोर्ड हेर्नुहोस्",
    
    // Dashboard
    dashboardTitle: "रियल-टाइम फार्म निगरानी",
    dashboardSubtitle: "तपाईंको खेतका महत्वपूर्ण संकेतकहरूको निगरानी गर्नुहोस्, सिंचाइ नियन्त्रण गर्नुहोस् र स्मार्ट सुझावहरू प्राप्त गर्नुहोस्",
    
    // Sensor Cards
    temperature: "तापक्रम",
    humidity: "आर्द्रता",
    soilMoisture: "माटोको चिस्यान",
    waterTankLevel: "पानीको ट्याङ्कीको स्तर",
    
    // Pump Control
    pumpControl: "पम्प नियन्त्रण",
    pumpStatus: "पम्पको स्थिति",
    mode: "मोड",
    manual: "म्यानुअल",
    auto: "स्वचालित",
    turnOn: "खोल्नुहोस्",
    turnOff: "बन्द गर्नुहोस्",
    
    // Alerts
    alerts: "चेतावनी",
    noAlerts: "कुनै सक्रिय चेतावनी छैन",
    soilMoistureLow: "माटोको चिस्यान कम छ, सिंचाइ आवश्यक",
    waterTankLow: "पानीको ट्याङ्की २०% – चाँडो भर्नुहोस्",
    pumpRunning: "पम्प ३० मिनेटदेखि चलिरहेको छ",
    
    // Weather
    weather: "मौसम पूर्वानुमान",
    today: "आज",
    tomorrow: "भोली",
    dayAfter: "पर्सी",
    
    // Charts
    sensorData: "सेन्सर डाटा अवलोकन",
    last24Hours: "पछिल्लो २४ घण्टा",
    
    // FAQ
    faqTitle: "बारम्बार सोधिने प्रश्नहरू",
    faqSubtitle: "हाम्रो स्मार्ट सिंचाइ प्रणालीका बारेमा सामान्य प्रश्नहरू",
    
    // Footer
    aboutUs: "हाम्रो बारेमा",
    quickLinks: "द्रुत लिङ्कहरू",
    supportTeam: "सहायता टोली",
    contactUs: "सम्पर्क गर्नुहोस्",
    name: "नाम",
    email: "इमेल",
    message: "सन्देश",
    sendMessage: "सन्देश पठाउनुहोस्",
    
    // Navigation
    home: "होम",
    dashboard: "ड्यासबोर्ड",
    login: "लग इन",
    register: "दर्ता गर्नुहोस्",
    profile: "प्रोफाइल",
    settings: "सेटिङहरू",
    logout: "लग आउट"
  },
  gu: {
    // Header
    siteTitle: "SIH-2025",
    heroTitle: "સ્માર્ટ સિંચાઈ સિસ્ટમ",
    heroSubtitle: "હાઈડ્રો હાર્વેસ્ટર્સ દ્વારા",
    heroTagline: "સ્માર્ટ પાણી. સ્માર્ટ પાક. સ્માર્ટ ખેડૂત.",
    heroDescription: "પર્વતીય વિસ્તારોમાં ટકાઉ કૃષિ માટે રીયલ-ટાઈમ મોનિટરિંગ, હવામાન પૂર્વાનુમાન અને સ્વચાલિત સિંચાઈ સાથે ભારતીય ખેડૂતોને સશક્ત બનાવવું.",
    viewDashboard: "ડેશબોર્ડ જુઓ",
    
    // Dashboard
    dashboardTitle: "રીયલ-ટાઈમ ફાર્મ મોનિટરિંગ",
    dashboardSubtitle: "તમારા ખેતરના મહત્વપૂર્ણ સંકેતકોનું નિરીક્ષણ કરો, સિંચાઈ નિયંત્રિત કરો અને સ્માર્ટ સૂચનાઓ મેળવો",
    
    // Sensor Cards
    temperature: "તાપમાન",
    humidity: "ભેજ",
    soilMoisture: "માટીની ભેજ",
    waterTankLevel: "પાણીની ટાંકીનું સ્તર",
    
    // Pump Control
    pumpControl: "પંપ નિયંત્રણ",
    pumpStatus: "પંપની સ્થિતિ",
    mode: "મોડ",
    manual: "મેન્યુઅલ",
    auto: "સ્વચાલિત",
    turnOn: "ચાલુ કરો",
    turnOff: "બંધ કરો",
    
    // Alerts
    alerts: "અલર્ટ",
    noAlerts: "કોઈ સક્રિય અલર્ટ નથી",
    soilMoistureLow: "માટીની ભેજ ઓછી છે, સિંચાઈ જરૂરી",
    waterTankLow: "પાણીની ટાંકી ૨૦% – જલ્દી ભરો",
    pumpRunning: "પંપ ૩૦ મિનિટથી ચાલુ છે",
    
    // Weather
    weather: "હવામાન પૂર્વાનુમાન",
    today: "આજ",
    tomorrow: "કાલે",
    dayAfter: "પરસું",
    
    // Charts
    sensorData: "સેન્સર ડેટા વિહંગાવલોકન",
    last24Hours: "છેલ્લા ૨૪ કલાક",
    
    // FAQ
    faqTitle: "વારંવાર પૂછાતા પ્રશ્નો",
    faqSubtitle: "અમારી સ્માર્ટ સિંચાઈ સિસ્ટમ વિશે સામાન્ય પ્રશ્નો",
    
    // Footer
    aboutUs: "અમારા વિશે",
    quickLinks: "ઝડપી લિંક",
    supportTeam: "સહાય ટીમ",
    contactUs: "સંપર્ક કરો",
    name: "નામ",
    email: "ઈમેઈલ",
    message: "સંદેશ",
    sendMessage: "સંદેશ મોકલો",
    
    // Navigation
    home: "હોમ",
    dashboard: "ડેશબોર્ડ",
    login: "લોગ ઇન",
    register: "રજિસ્ટર",
    profile: "પ્રોફાઇલ",
    settings: "સેટિંગ્સ",
    logout: "લોગ આઉટ"
  },
  bn: {
    // Header
    siteTitle: "SIH-2025",
    heroTitle: "স্মার্ট সেচ ব্যবস্থা",
    heroSubtitle: "হাইড্রো হার্ভেস্টার্স দ্বারা",
    heroTagline: "স্মার্ট পানি। স্মার্ট ফসল। স্মার্ট কৃষক।",
    heroDescription: "পাহাড়ি অঞ্চলে টেকসই কৃষির জন্য রিয়েল-টাইম পর্যবেক্ষণ, আবহাওয়ার পূর্বাভাস এবং স্বয়ংক্রিয় সেচের মাধ্যমে ভারতীয় কৃষকদের ক্ষমতায়ন।",
    viewDashboard: "ড্যাশবোর্ড দেখুন",
    
    // Dashboard
    dashboardTitle: "রিয়েল-টাইম খামার পর্যবেক্ষণ",
    dashboardSubtitle: "আপনার খামারের গুরুত্বপূর্ণ সূচকগুলি পর্যবেক্ষণ করুন, সেচ নিয়ন্ত্রণ করুন এবং স্মার্ট পরামর্শ পান",
    
    // Sensor Cards
    temperature: "তাপমাত্রা",
    humidity: "আর্দ্রতা",
    soilMoisture: "মাটির আর্দ্রতা",
    waterTankLevel: "পানির ট্যাংকের স্তর",
    
    // Pump Control
    pumpControl: "পাম্প নিয়ন্ত্রণ",
    pumpStatus: "পাম্পের অবস্থা",
    mode: "মোড",
    manual: "ম্যানুয়াল",
    auto: "স্বয়ংক্রিয়",
    turnOn: "চালু করুন",
    turnOff: "বন্ধ করুন",
    
    // Alerts
    alerts: "সতর্কতা",
    noAlerts: "কোনো সক্রিয় সতর্কতা নেই",
    soilMoistureLow: "মাটির আর্দ্রতা কম, সেচের প্রয়োজন",
    waterTankLow: "পানির ট্যাংক ২০% – শীঘ্রই ভরুন",
    pumpRunning: "পাম্প ৩০ মিনিট ধরে চালু আছে",
    
    // Weather
    weather: "আবহাওয়ার পূর্বাভাস",
    today: "আজ",
    tomorrow: "কাল",
    dayAfter: "পরশু",
    
    // Charts
    sensorData: "সেন্সর ডেটা ওভারভিউ",
    last24Hours: "গত ২৪ ঘন্টা",
    
    // FAQ
    faqTitle: "প্রায়শই জিজ্ঞাসিত প্রশ্নাবলী",
    faqSubtitle: "আমাদের স্মার্ট সেচ ব্যবস্থা সম্পর্কে সাধারণ প্রশ্ন",
    
    // Footer
    aboutUs: "আমাদের সম্পর্কে",
    quickLinks: "দ্রুত লিংক",
    supportTeam: "সহায়তা দল",
    contactUs: "যোগাযোগ করুন",
    name: "নাম",
    email: "ইমেইল",
    message: "বার্তা",
    sendMessage: "বার্তা পাঠান",
    
    // Navigation
    home: "হোম",
    dashboard: "ড্যাশবোর্ড",
    login: "লগ ইন",
    register: "নিবন্ধন",
    profile: "প্রোফাইল",
    settings: "সেটিংস",
    logout: "লগ আউট"
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  const setLanguage = (language: Language) => {
    setCurrentLanguage(language);
  };

  const t = (key: string): string => {
    return translations[currentLanguage][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}