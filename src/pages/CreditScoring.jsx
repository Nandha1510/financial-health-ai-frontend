import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";

const CreditScoring = () => {
  const [formData, setFormData] = useState({
    monthly_revenue: "",
    monthly_expenses: "",
    total_assets: "",
    total_liabilities: ""
  });
  const [score, setScore] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateScore = (data) => {
    try {
      const rev = Number(data.monthly_revenue) || 0;
      const exp = Number(data.monthly_expenses) || 0;
      const assets = Number(data.total_assets) || 0;
      const liab = Number(data.total_liabilities) || 0;
      
      const profitMargin = rev > 0 ? ((rev - exp) / rev) * 100 : 0;
      const assetToDebtRatio = assets > 0 && liab > 0 ? assets / liab : 1;
      
      let baseScore = 300;
      baseScore += Math.min(Math.max(profitMargin * 2, 0), 150);
      baseScore += Math.min(Math.max(assetToDebtRatio * 50, 0), 200);
      baseScore += 150;
      baseScore = Math.min(baseScore, 900);
      
      let rating = "D";
      if (baseScore >= 750) rating = "AAA";
      else if (baseScore >= 700) rating = "AA";
      else if (baseScore >= 650) rating = "A";
      else if (baseScore >= 550) rating = "BBB";
      
      const maxLoan = Math.max((assets * 2) - liab, 100000);
      const recommendedProducts = [];
      if (baseScore >= 750) {
        recommendedProducts.push("Premium Business Loan (7.5%-9.5%)");
        recommendedProducts.push("Working Capital Loan (8.5%-10.5%)");
        recommendedProducts.push("Business Line of Credit (9%-11%)");
      } else if (baseScore >= 700) {
        recommendedProducts.push("Working Capital Loan (8.5%-10.5%)");
        recommendedProducts.push("Equipment Finance (6.5%-8.5%)");
      } else {
        recommendedProducts.push("Business Overdraft (7%-9%)");
        recommendedProducts.push("Invoice Discounting (8%-10%)");
      }
      
      return {
        credit_score: Math.round(baseScore),
        rating: rating,
        max_loan_amount: Math.round(maxLoan),
        recommended_products: recommendedProducts
      };
    } catch (err) {
      console.error("Calculation error:", err);
      return null;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.monthly_revenue || !formData.monthly_expenses || !formData.total_assets || !formData.total_liabilities) {
      setError("Please fill all fields");
      return;
    }
    setError("");
    try {
      const rev = parseFloat(formData.monthly_revenue);
      const exp = parseFloat(formData.monthly_expenses);
      const assets = parseFloat(formData.total_assets);
      const liab = parseFloat(formData.total_liabilities);
      
      const result = calculateScore({ monthly_revenue: rev, monthly_expenses: exp, total_assets: assets, total_liabilities: liab });
      if (result) {
        setScore(result);
      }
    } catch (err) {
      setError("Error: " + err.message);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 750) return "#10b981"; // Green
    if (score >= 650) return "#f59e0b"; // Amber
    return "#ef4444"; // Red
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Navbar />
        <div style={{ padding: 20, maxWidth: 1200 }}>
          <h2>💳 Credit Scoring & Loan Products</h2>
          <p style={{ color: "#666" }}>Calculate your creditworthiness (300-900 scale)</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 20 }}>
            {/* Form */}
            <div style={{
              background: "#f8f9fa",
              padding: 20,
              borderRadius: 8,
              border: "1px solid #e0e0e0"
            }}>
              <h3>Financial Details</h3>
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: 15 }}>
                  <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                    Monthly Revenue (₹)
                  </label>
                  <input
                    type="number"
                    name="monthly_revenue"
                    value={formData.monthly_revenue}
                    onChange={handleChange}
                    placeholder="500000"
                    style={{
                      width: "100%",
                      padding: 10,
                      border: "1px solid #ccc",
                      borderRadius: 4
                    }}
                  />
                </div>

                <div style={{ marginBottom: 15 }}>
                  <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                    Monthly Expenses (₹)
                  </label>
                  <input
                    type="number"
                    name="monthly_expenses"
                    value={formData.monthly_expenses}
                    onChange={handleChange}
                    placeholder="350000"
                    style={{
                      width: "100%",
                      padding: 10,
                      border: "1px solid #ccc",
                      borderRadius: 4
                    }}
                  />
                </div>

                <div style={{ marginBottom: 15 }}>
                  <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                    Total Assets (₹)
                  </label>
                  <input
                    type="number"
                    name="total_assets"
                    value={formData.total_assets}
                    onChange={handleChange}
                    placeholder="2000000"
                    style={{
                      width: "100%",
                      padding: 10,
                      border: "1px solid #ccc",
                      borderRadius: 4
                    }}
                  />
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                    Total Liabilities (₹)
                  </label>
                  <input
                    type="number"
                    name="total_liabilities"
                    value={formData.total_liabilities}
                    onChange={handleChange}
                    placeholder="500000"
                    style={{
                      width: "100%",
                      padding: 10,
                      border: "1px solid #ccc",
                      borderRadius: 4
                    }}
                  />
                </div>

                {error && <p style={{ color: "red", marginBottom: 15 }}>❌ {error}</p>}

                <button
                  type="submit"
                  style={{
                    width: "100%",
                    padding: 12,
                    background: "#6366f1",
                    color: "white",
                    border: "none",
                    borderRadius: 4,
                    cursor: "pointer",
                    fontWeight: 500
                  }}
                >
                  Calculate Score
                </button>
              </form>
            </div>

            {/* Results */}
            <div style={{
              background: "white",
              padding: 20,
              borderRadius: 8,
              border: "1px solid #e0e0e0"
            }}>
              {score ? (
                <>
                  <h3>Your Credit Profile</h3>
                  
                  <div style={{
                    textAlign: "center",
                    marginBottom: 20,
                    padding: 20,
                    background: "#f0f9ff",
                    borderRadius: 8
                  }}>
                    <div style={{
                      fontSize: 48,
                      fontWeight: "bold",
                      color: getScoreColor(score.credit_score),
                      marginBottom: 10
                    }}>
                      {score.credit_score}
                    </div>
                    <div style={{
                      fontSize: 18,
                      color: "#666",
                      marginBottom: 5
                    }}>
                      Rating: <strong style={{ color: getScoreColor(score.credit_score) }}>
                        {score.rating}
                      </strong>
                    </div>
                    <div style={{ fontSize: 12, color: "#999" }}>
                      Score Range: 300-900
                    </div>
                  </div>

                  <div style={{ marginBottom: 20 }}>
                    <h4 style={{ marginBottom: 10 }}>Recommended Loan Products</h4>
                    {score.recommended_products.map((product, i) => (
                      <div
                        key={i}
                        style={{
                          padding: 10,
                          background: "#f0f9ff",
                          marginBottom: 8,
                          borderRadius: 4,
                          borderLeft: "3px solid #3b82f6"
                        }}
                      >
                        ✅ {product}
                      </div>
                    ))}
                  </div>

                  <div style={{
                    padding: 12,
                    background: "#f0fdf4",
                    borderRadius: 4,
                    borderLeft: "3px solid #10b981"
                  }}>
                    <strong>Max Loan Amount:</strong>
                    <br />
                    ₹{score.max_loan_amount.toLocaleString('en-IN')}
                  </div>
                </>
              ) : (
                <p style={{ color: "#999", textAlign: "center", marginTop: 40 }}>
                  Fill in your financial details and click "Calculate Score" to see results
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditScoring;
