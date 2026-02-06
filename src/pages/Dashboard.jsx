import React from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { getTranslation } from "../i18n/translations.js";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import HealthGauge from "../components/HealthGauge.jsx";
import ForecastChart from "../components/ForecastChart.jsx";
import AIInsights from "../components/AIInsights.jsx";
import RiskAlerts from "../components/RiskAlerts.jsx";
import GSTChecklist from "../components/GSTChecklist.jsx";


const Dashboard = () => {
  const { lang } = useLanguage();
  const t = (key) => getTranslation(key, lang);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Navbar />
        <div style={{ padding: 20 }}>
          <h2 style={{ marginBottom: 6 }}>{t("welcome")}</h2>
          <p style={{ color: "#475569", marginTop: 0 }}>{t("subtitle")}</p>

          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginTop: 16 }}>
            <div style={{ display: "grid", gap: 12 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <HealthGauge />
                <ForecastChart />
              </div>

              <AIInsights />
            </div>

            <div style={{ display: "grid", gap: 12 }}>
              <RiskAlerts />
              <GSTChecklist />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

    
export default Dashboard;
