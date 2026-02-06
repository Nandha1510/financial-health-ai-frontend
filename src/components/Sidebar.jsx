import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { path: "/dashboard", label: "📊 Dashboard", icon: "📊" },
    { path: "/upload", label: "📁 Upload Data", icon: "📁" },
    { path: "/credit-scoring", label: "💳 Credit Scoring", icon: "💳" },
    { path: "/working-capital", label: "💼 Working Capital", icon: "💼" },
    { path: "/analytics", label: "📊 Analytics & Tax", icon: "📊" },
    { path: "/banking", label: "🏦 Banking Products", icon: "🏦" },
    { path: "/payment", label: "💰 Payment Gateway", icon: "💰" },
    { path: "/bookkeeping", label: "📚 Bookkeeping", icon: "📚" },
  ];

  return (
    <div style={styles.sidebar}>
      <div style={styles.logo}>
        💰 FinHealth AI
      </div>
      <div style={styles.menu}>
        {menuItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            style={{
              ...styles.link,
              background: isActive(item.path) ? "#4f46e5" : "transparent",
              color: isActive(item.path) ? "#fff" : "#d1d5db",
              borderLeft: isActive(item.path) ? "3px solid #fbbf24" : "3px solid transparent",
              paddingLeft: "17px"
            }}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "240px",
    background: "#1f2937",
    color: "#fff",
    height: "100vh",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    position: "sticky",
    top: 0,
    overflowY: "auto"
  },
  logo: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "20px",
    paddingBottom: "15px",
    borderBottom: "1px solid #374151",
    color: "#fbbf24"
  },
  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    flex: 1
  },
  link: {
    textDecoration: "none",
    padding: "12px 15px",
    borderRadius: "6px",
    transition: "all 0.2s",
    display: "block",
    fontSize: "14px"
  }
};

export default Sidebar;

