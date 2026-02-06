import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";

const Analytics = () => {
  const [activeTab, setActiveTab] = useState("tax");
  const [income, setIncome] = useState("");
  const [result, setResult] = useState(null);

  const calculateTax = (annualIncome) => {
    try {
      const income = Number(annualIncome) || 0;
      let tax = 0;
      if (income > 1000000) tax = (income - 1000000) * 0.30 + 250000;
      else if (income > 500000) tax = (income - 500000) * 0.20 + 100000;
      else if (income > 250000) tax = (income - 250000) * 0.05;
      
      const gstSlab = income > 5000000 ? 28 : income > 1000000 ? 18 : 5;
      
      return {
        annual_income: income,
        estimated_tax: Math.round(tax),
        itr_required: income > 250000,
        filing_deadline: "July 31, 2026",
        gst_slab: gstSlab,
        gst_filing: gstSlab > 5 ? "Quarterly" : "Annual",
        common_deductions: ["Professional Expenses", "Office Rent & Utilities", "Employee Salaries", "Travel & Conveyance", "Business Supplies", "Interest on Loans"]
      };
    } catch (err) {
      console.error("Tax calculation error:", err);
      return null;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!income) {
      alert("Please enter an income amount");
      return;
    }
    const result = calculateTax(income);
    if (result) {
      setResult(result);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Navbar />
        <div style={{ padding: 20, maxWidth: 1200 }}>
          <h2>📊 Analytics & Tax Compliance</h2>
          <p style={{ color: "#666" }}>View tax requirements and compliance status</p>

          {/* Tabs */}
          <div style={{
            display: "flex",
            gap: 10,
            marginTop: 20,
            borderBottom: "2px solid #e0e0e0"
          }}>
            <button
              onClick={() => setActiveTab("tax")}
              style={{
                padding: "10px 20px",
                background: activeTab === "tax" ? "#6366f1" : "transparent",
                color: activeTab === "tax" ? "white" : "#666",
                border: "none",
                borderRadius: "4px 4px 0 0",
                cursor: "pointer",
                fontWeight: 500
              }}
            >
              💰 Tax Compliance
            </button>
            <button
              onClick={() => setActiveTab("gst")}
              style={{
                padding: "10px 20px",
                background: activeTab === "gst" ? "#6366f1" : "transparent",
                color: activeTab === "gst" ? "white" : "#666",
                border: "none",
                borderRadius: "4px 4px 0 0",
                cursor: "pointer",
                fontWeight: 500
              }}
            >
              📝 GST & Deductions
            </button>
            <button
              onClick={() => setActiveTab("metrics")}
              style={{
                padding: "10px 20px",
                background: activeTab === "metrics" ? "#6366f1" : "transparent",
                color: activeTab === "metrics" ? "white" : "#666",
                border: "none",
                borderRadius: "4px 4px 0 0",
                cursor: "pointer",
                fontWeight: 500
              }}
            >
              📈 Key Metrics
            </button>
          </div>

          {/* Tax Tab */}
          {activeTab === "tax" && (
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
              marginTop: 20
            }}>
              <div style={{
                background: "#f8f9fa",
                padding: 20,
                borderRadius: 8,
                border: "1px solid #e0e0e0"
              }}>
                <h3>Income Tax Calculator</h3>
                <form onSubmit={handleSubmit}>
                  <div style={{ marginBottom: 15 }}>
                    <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                      Annual Income (₹)
                    </label>
                    <input
                      type="number"
                      value={income}
                      onChange={(e) => setIncome(e.target.value)}
                      placeholder="6000000"
                      style={{
                        width: "100%",
                        padding: 10,
                        border: "1px solid #ccc",
                        borderRadius: 4,
                        boxSizing: "border-box"
                      }}
                    />
                  </div>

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
                    Calculate Tax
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
                {result ? (
                  <>
                    <h3>Tax Assessment</h3>
                    
                    <div style={{
                      marginBottom: 15,
                      padding: 12,
                      background: "#f0fdf4",
                      borderLeft: "3px solid #10b981",
                      borderRadius: 4
                    }}>
                      <strong>ITR Filing Required: </strong>
                      {result.itr_required ? "✅ Yes" : "❌ No"}
                    </div>

                    <div style={{
                      marginBottom: 15,
                      padding: 12,
                      background: "#fef3c7",
                      borderLeft: "3px solid #f59e0b",
                      borderRadius: 4
                    }}>
                      <strong>Filing Deadline:</strong>
                      <br />
                      📅 {result.filing_deadline}
                    </div>

                    <div style={{
                      padding: 12,
                      background: "#eff6ff",
                      borderLeft: "3px solid #3b82f6",
                      borderRadius: 4
                    }}>
                      <strong>Estimated Tax Liability:</strong>
                      <br />
                      <span style={{ fontSize: 24, fontWeight: "bold", color: "#ef4444" }}>
                        ₹{result.estimated_tax.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </>
                ) : (
                  <p style={{ color: "#999", textAlign: "center" }}>
                    Enter your income and click "Calculate Tax"
                  </p>
                )}
              </div>
            </div>
          )}

          {/* GST Tab */}
          {activeTab === "gst" && (
            <div style={{
              background: "white",
              padding: 20,
              borderRadius: 8,
              border: "1px solid #e0e0e0",
              marginTop: 20
            }}>
              <h3>📝 GST & Deduction Calculator</h3>
              
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 15,
                marginTop: 20
              }}>
                <div style={{
                  padding: 15,
                  background: "#f0fdf4",
                  borderRadius: 8,
                  borderLeft: "3px solid #10b981"
                }}>
                  <strong>📌 GST Slab</strong>
                  <p style={{ margin: "5px 0 0 0", color: "#666" }}>Based on your annual turnover</p>
                  <div style={{ fontSize: 20, fontWeight: "bold", color: "#10b981", marginTop: 10 }}>
                    {result ? result.gst_slab + "%" : "—"}
                  </div>
                </div>

                <div style={{
                  padding: 15,
                  background: "#fef3c7",
                  borderRadius: 8,
                  borderLeft: "3px solid #f59e0b"
                }}>
                  <strong>📊 Filing Frequency</strong>
                  <p style={{ margin: "5px 0 0 0", color: "#666" }}>Monthly/Quarterly</p>
                  <div style={{ fontSize: 20, fontWeight: "bold", color: "#f59e0b", marginTop: 10 }}>
                    {result ? result.gst_filing : "—"}
                  </div>
                </div>

                <div style={{
                  padding: 15,
                  background: "#eff6ff",
                  borderRadius: 8,
                  borderLeft: "3px solid #3b82f6",
                  gridColumn: "1 / -1"
                }}>
                  <strong>✅ Common Deductions</strong>
                  <ul style={{ marginTop: 10, paddingLeft: 20 }}>
                    {result && result.common_deductions.map((item, i) => <li key={i}>{item}</li>)}
                    <li>Interest on borrowed capital</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Metrics Tab */}
          {activeTab === "metrics" && (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 15,
              marginTop: 20
            }}>
              <div style={{
                padding: 20,
                background: "#f0fdf4",
                borderRadius: 8,
                borderLeft: "3px solid #10b981"
              }}>
                <h4>💰 Revenue</h4>
                <div style={{ fontSize: 28, fontWeight: "bold", marginTop: 10 }}>
                  ₹60,00,000
                </div>
                <p style={{ color: "#666", marginTop: 5, fontSize: 12 }}>Last 12 months</p>
              </div>

              <div style={{
                padding: 20,
                background: "#fef3c7",
                borderRadius: 8,
                borderLeft: "3px solid #f59e0b"
              }}>
                <h4>📊 Profit Margin</h4>
                <div style={{ fontSize: 28, fontWeight: "bold", marginTop: 10 }}>
                  35%
                </div>
                <p style={{ color: "#666", marginTop: 5, fontSize: 12 }}>Growth: +5% YoY</p>
              </div>

              <div style={{
                padding: 20,
                background: "#eff6ff",
                borderRadius: 8,
                borderLeft: "3px solid #3b82f6"
              }}>
                <h4>📈 Tax Efficiency</h4>
                <div style={{ fontSize: 28, fontWeight: "bold", marginTop: 10 }}>
                  87%
                </div>
                <p style={{ color: "#666", marginTop: 5, fontSize: 12 }}>Excellent</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
