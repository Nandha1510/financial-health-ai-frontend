import React, { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { getTranslation } from "../i18n/translations.js";
import API from "../services/api";

const HealthGauge = () => {
  const { lang } = useLanguage();
  const t = (key) => getTranslation(key, lang);

  const [revenue, setRevenue] = useState(10000);
  const [expenses, setExpenses] = useState(7000);
  const [assets, setAssets] = useState(15000);
  const [liabilities, setLiabilities] = useState(5000);
  const [cashflow, setCashflow] = useState(2000);
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);

  const calculate = async () => {
    setLoading(true);
    try {
      const url = `/analytics/health-score?revenue=${encodeURIComponent(Number(revenue))}` +
        `&expenses=${encodeURIComponent(Number(expenses))}` +
        `&assets=${encodeURIComponent(Number(assets))}` +
        `&liabilities=${encodeURIComponent(Number(liabilities))}` +
        `&cashflow=${encodeURIComponent(Number(cashflow))}`;
      const res = await API.post(url);
      setScore(res.data.financial_health_score ?? null);
    } catch (err) {
      console.warn(err?.response?.data || err.message);
      setScore(null);
    } finally {
      setLoading(false);
    }
  };

  const colorFor = (s) => {
    if (s == null) return "#94a3b8";
    if (s >= 75) return "#16a34a";
    if (s >= 50) return "#f59e0b";
    return "#dc2626";
  };

  return (
    <div style={styles.card}>
      <h3>{t("financialHealth")}</h3>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <input style={styles.input} value={revenue} onChange={(e) => setRevenue(e.target.value)} placeholder="Revenue" />
            <input style={styles.input} value={expenses} onChange={(e) => setExpenses(e.target.value)} placeholder="Expenses" />
            <input style={styles.input} value={assets} onChange={(e) => setAssets(e.target.value)} placeholder="Assets" />
            <input style={styles.input} value={liabilities} onChange={(e) => setLiabilities(e.target.value)} placeholder="Liabilities" />
            <input style={styles.input} value={cashflow} onChange={(e) => setCashflow(e.target.value)} placeholder="Cashflow" />
          </div>
          <div style={{ marginTop: 8 }}>
            <button style={styles.button} onClick={calculate} disabled={loading}>
              {loading ? t("calculating") : t("calculateHealth")}
            </button>
          </div>
        </div>

        <div style={{ width: 140, textAlign: "center" }}>
          <div style={{
            height: 120,
            width: 120,
            borderRadius: 999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: score != null ? `${colorFor(score)}22` : "#f1f5f9",
            border: `6px solid ${score != null ? colorFor(score) : '#e2e8f0'}`
          }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{score != null ? `${score}` : "--"}</div>
              <div style={{ fontSize: 12, color: "#64748b" }}>{t("score")}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: { background: "#fff", padding: 12, borderRadius: 8, boxShadow: "0 6px 18px rgba(0,0,0,0.06)" },
  input: { padding: 8, borderRadius: 6, border: "1px solid #ddd" },
  button: { padding: "8px 12px", background: "#3b82f6", color: "#fff", border: "none", borderRadius: 6, marginTop: 8 }
};

export default HealthGauge;
      