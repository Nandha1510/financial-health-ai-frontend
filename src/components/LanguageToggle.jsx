import React from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";

const LanguageToggle = () => {
  const { lang, setLang } = useLanguage();

  const toggleLanguage = () => {
    setLang(lang === "en" ? "hi" : "en");
  };

  return (
    <div style={styles.wrapper}>
      <button
        onClick={toggleLanguage}
        style={styles.button}
        title="Toggle language"
      >
        {lang === "en" ? "🇬🇧 EN" : "🇮🇳 HI"}
      </button>
    </div>
  );
};

const styles = {
  wrapper: { display: "flex", alignItems: "center" },
  button: { background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,0.3)", padding: "6px 12px", borderRadius: 6, cursor: "pointer", fontSize: "13px", fontWeight: "500", transition: "all 0.2s" }
};

export default LanguageToggle;
