import React, { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { getTranslation } from "../i18n/translations.js";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import API from "../services/api";

const ForecastChart = () => {
  const { lang } = useLanguage();
  const t = (key) => getTranslation(key, lang);

  const [data, setData] = useState([
    { month: "M1", value: 1000 },
    { month: "M2", value: 1100 },
    { month: "M3", value: 1050 },
  ]);
  const [loading, setLoading] = useState(false);
  const [cashflow, setCashflow] = useState(1000);

  const runForecast = async () => {
    setLoading(true);
    try {
      const url = `/forecast/?current_cashflow=${encodeURIComponent(Number(cashflow))}`;
      const res = await API.post(url);
      const forecast = res.data.forecast || [];
      // transform forecast to chart friendly data (assume array of numbers)
      if (Array.isArray(forecast) && forecast.length) {
        const chart = forecast.map((v, i) => ({ month: `M${i + 1}`, value: Math.round(v) }));
        setData(chart);
      }
    } catch (err) {
      // ignore, keep sample data
      console.warn(err?.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.card}>
      <h3>{t("cashflowForecast")}</h3>
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
        <input style={styles.input} value={cashflow} onChange={(e) => setCashflow(e.target.value)} />
        <button style={styles.button} onClick={runForecast} disabled={loading}>
          {loading ? t("running") : t("forecast")}
        </button>
      </div>

      <div style={{ height: 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="#f5f5f5" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: "#fff",
    padding: 12,
    borderRadius: 8,
    boxShadow: "0 6px 18px rgba(0,0,0,0.06)"
  },
  input: { padding: 8, borderRadius: 6, border: "1px solid #ddd", width: 120 },
  button: { padding: "8px 10px", background: "#10b981", color: "#fff", border: "none", borderRadius: 6 }
};

export default ForecastChart;
