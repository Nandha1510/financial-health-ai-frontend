import React, { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { getTranslation } from "../i18n/translations.js";
import API from "../services/api";

const AIInsights = () => {
  const { lang } = useLanguage();
  const t = (key) => getTranslation(key, lang);

  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState("");
  const [recommendations, setRecommendations] = useState("");

  const fetchInsights = async () => {
    setLoading(true);
    try {
      // Minimal payload – backend will synthesize based on values provided
      const payload = {
        expense_ratio: 0.35,
        industry: "small_business",
        health_score: 70,
        risks: ["late_payments"],
        credit_metrics: { utilization: 0.4 },
        language: lang
      };

      const res = await API.post("/reports/generate", payload);
      setInsights(res.data.ai_summary || t("noInsights"));
      setRecommendations(
        Array.isArray(res.data.recommendations)
          ? res.data.recommendations.join("\n- ")
          : res.data.recommendations || "No recommendations"
      );
    } catch (err) {
      // Handle CORS / network errors more clearly
      if (err.request && !err.response) {
        setInsights(
          t("unableToReachBackend") + " Ensure backend allows requests from http://localhost:5173 and is running. " +
            (err.message || "")
        );
      } else {
        setInsights("Unable to generate insights: " + (err?.response?.data?.detail || err.message));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.card}>
      <h3>{t("aiInsights")}</h3>
      <p style={styles.small}>{t("quickSummary")}</p>
      <div style={{ minHeight: 80, whiteSpace: "pre-wrap" }}>{insights || t("noInsights")}</div>

      {recommendations && (
        <div style={{ marginTop: 12 }}>
          <strong>{t("recommendations")}</strong>
          <div style={{ whiteSpace: "pre-wrap", marginTop: 6 }}>{recommendations}</div>
        </div>
      )}

      <div style={{ marginTop: 12 }}>
        <button style={styles.button} onClick={fetchInsights} disabled={loading}>
          {loading ? t("generating") : t("generateInsights")}
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: "#fff",
    padding: 16,
    borderRadius: 8,
    boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
    minHeight: 160
  },
  small: { color: "#666", fontSize: 12 },
  button: {
    padding: "8px 12px",
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer"
  }
};

export default AIInsights;

   


