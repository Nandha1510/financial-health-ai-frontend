import React from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { getTranslation } from "../i18n/translations.js";

const GSTChecklist = () => {
  const { lang } = useLanguage();
  const t = (key) => getTranslation(key, lang);

  const items = [
    { id: 1, labelKey: "filedGSTR1" },
    { id: 2, labelKey: "filedGSTR3B" },
    { id: 3, labelKey: "reconcileITC" },
    { id: 4, labelKey: "checkGSTIN" },
  ];

  return (
    <div style={styles.card}>
      <h3>{t("gstChecklist")}</h3>
      <ul style={styles.list}>
        {items.map((it) => (
          <li key={it.id} style={styles.item}>
            <input type="checkbox" /> <span style={{ marginLeft: 8 }}>{t(it.labelKey)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  card: { background: "#fff", padding: 12, borderRadius: 8, boxShadow: "0 6px 18px rgba(0,0,0,0.06)" },
  list: { paddingLeft: 16, marginTop: 8 },
  item: { marginBottom: 8 }
};

export default GSTChecklist;
