import React from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { getTranslation } from "../i18n/translations.js";
import LanguageToggle from "./LanguageToggle.jsx";

const Navbar = () => {
  const { lang } = useLanguage();
  const t = (key) => getTranslation(key, lang);

  return (
    <div style={styles.nav}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <h2 style={{ margin: 0, fontSize: 18 }}>{t("appTitle")}</h2>
        <span style={{ color: "#94a3b8", fontSize: 13 }}>{t("dashboardLabel")}</span>
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <LanguageToggle />
      </div>
    </div>
  );
};

const styles = {
  nav: {
    height: "60px",
    background: "#0f172a",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px"
  }
};

export default Navbar;
