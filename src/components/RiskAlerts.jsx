import React, { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { getTranslation } from "../i18n/translations.js";
import API from "../services/api";

const RiskAlerts = () => {
  const { lang } = useLanguage();
  const t = (key) => getTranslation(key, lang);

  const [revenue, setRevenue] = useState(10000);
  const [expenses, setExpenses] = useState(8000);
  const [receivables, setReceivables] = useState(45);
  const [risks, setRisks] = useState([]);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    setLoading(true);
    setRisks([]); // Reset risks before analysis
    try {
      const params = new URLSearchParams({
        revenue: Number(revenue),
        expenses: Number(expenses),
        receivables_days: Number(receivables)
      });
      
      const url = `/risk/detect?${params.toString()}`;
      console.log("Calling:", url);
      
      const res = await API.post(url);
      console.log("Response:", res.data);
      
      const risksList = res.data.risks || [];
      // Convert string risks to objects for display
      const formattedRisks = risksList.map((risk, idx) => ({
        id: idx,
        message: typeof risk === "string" ? risk : risk.message || JSON.stringify(risk),
        level: "warning"
      }));
      
      setRisks(formattedRisks);
    } catch (err) {
      console.error("Risk analysis error:", err?.response?.data || err.message);
      setRisks([{ 
        id: 0, 
        message: `Error: ${err?.response?.data?.detail || err.message || "Unable to analyze"}`, 
        level: "error" 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.card}>
      <h3>{t("riskAlerts")}</h3>
      <div style={{ display: "flex", gap: 8 }}>
        <input style={styles.input} value={revenue} onChange={(e) => setRevenue(e.target.value)} placeholder="Revenue" />
        <input style={styles.input} value={expenses} onChange={(e) => setExpenses(e.target.value)} placeholder="Expenses" />
        <input style={styles.input} value={receivables} onChange={(e) => setReceivables(e.target.value)} placeholder="Days" />
        <button style={styles.button} onClick={analyze} disabled={loading}>{loading ? t("analyzing") : t("analyze")}</button>
      </div>

      <div style={{ marginTop: 10 }}>
        {risks.length === 0 && <div style={{ color: "#64748b" }}>{t("noRisksDetected")}</div>}
        {risks.map((r) => (
          <div key={r.id} style={{ padding: 10, background: r.level === "error" ? "#fecaca" : "#fef08a", borderLeft: `4px solid ${r.level === "error" ? "#f87171" : "#fcd34d"}`, borderRadius: 6, marginTop: 8 }}>
            <strong style={{ color: r.level === "error" ? "#7f1d1d" : "#78350f" }}>{r.level === "error" ? "⚠️ Error" : "⚡ Risk"}</strong>
            <div style={{ color: r.level === "error" ? "#7f1d1d" : "#92400e", marginTop: 4 }}>{r.message}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  card: { background: "#fff", padding: 12, borderRadius: 8, boxShadow: "0 6px 18px rgba(0,0,0,0.06)" },
  input: { padding: 8, borderRadius: 6, border: "1px solid #ddd", width: 100 },
  button: { padding: "8px 12px", background: "#ef4444", color: "#fff", border: "none", borderRadius: 6 }
};

export default RiskAlerts;

