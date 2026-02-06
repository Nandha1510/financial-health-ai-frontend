export const translations = {
  en: {
    // Navbar
    appTitle: "Financial Health AI",
    dashboardLabel: "SME Dashboard",
    
    // Dashboard
    welcome: "Welcome to Financial Health Dashboard",
    subtitle: "AI-powered insights for SMEs",
    
    // HealthGauge
    financialHealth: "Financial Health",
    calculateHealth: "Calculate Health",
    calculating: "Calculating...",
    score: "Score",
    
    // ForecastChart
    cashflowForecast: "Cashflow Forecast",
    forecast: "Forecast",
    running: "Running...",
    
    // AIInsights
    aiInsights: "AI Insights",
    quickSummary: "Quick, AI-generated summary and recommendations",
    noInsights: "No insights yet.",
    recommendations: "Recommendations:",
    generateInsights: "Generate Insights",
    generating: "Generating...",
    unableToReachBackend: "Unable to reach backend. Possible CORS/network issue.",
    
    // RiskAlerts
    riskAlerts: "Risk Alerts",
    analyzing: "Analyzing...",
    analyze: "Analyze",
    noRisksDetected: "No risks detected.",
    
    // GSTChecklist
    gstChecklist: "GST Checklist",
    filedGSTR1: "File GSTR-1 (Sales)",
    filedGSTR3B: "File GSTR-3B (Monthly summary)",
    reconcileITC: "Reconcile Input Tax Credit",
    checkGSTIN: "Check GSTIN details",
    
    // Labels
    email: "Email",
    password: "Password",
    login: "Login",
    register: "Register",
    forgotPassword: "Forgot Password",
  },
  hi: {
    // Navbar
    appTitle: "वित्तीय स्वास्थ्य AI",
    dashboardLabel: "SME डैशबोर्ड",
    
    // Dashboard
    welcome: "वित्तीय स्वास्थ्य डैशबोर्ड में स्वागत है",
    subtitle: "SMEs के लिए AI-संचालित अंतर्दृष्टि",
    
    // HealthGauge
    financialHealth: "वित्तीय स्वास्थ्य",
    calculateHealth: "स्वास्थ्य की गणना करें",
    calculating: "गणना जारी है...",
    score: "स्कोर",
    
    // ForecastChart
    cashflowForecast: "नकदी प्रवाह पूर्वानुमान",
    forecast: "पूर्वानुमान",
    running: "चल रहा है...",
    
    // AIInsights
    aiInsights: "AI अंतर्दृष्टि",
    quickSummary: "त्वरित, AI-जनित सारांश और सिफारिशें",
    noInsights: "अभी कोई अंतर्दृष्टि नहीं।",
    recommendations: "सिफारिशें:",
    generateInsights: "अंतर्दृष्टि उत्पन्न करें",
    generating: "उत्पन्न किया जा रहा है...",
    unableToReachBackend: "बैकएंड तक पहुंचने में असमर्थ। संभावित CORS/नेटवर्क समस्या।",
    
    // RiskAlerts
    riskAlerts: "जोखिम सतर्कताएं",
    analyzing: "विश्लेषण जारी है...",
    analyze: "विश्लेषण करें",
    noRisksDetected: "कोई जोखिम नहीं पाया गया।",
    
    // GSTChecklist
    gstChecklist: "GST चेकलिस्ट",
    filedGSTR1: "GSTR-1 दाखिल करें (बिक्रय)",
    filedGSTR3B: "GSTR-3B दाखिल करें (मासिक सारांश)",
    reconcileITC: "इनपुट टैक्स क्रेडिट को सुलझाएं",
    checkGSTIN: "GSTIN विवरण जांचें",
    
    // Labels
    email: "ईमेल",
    password: "पासवर्ड",
    login: "लॉगिन करें",
    register: "पंजीकृत करें",
    forgotPassword: "पासवर्ड भूल गए",
  }
};

export const getTranslation = (key, lang = "en") => {
  return translations[lang]?.[key] || translations.en[key] || key;
};

export default translations;
