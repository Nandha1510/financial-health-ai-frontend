import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";

const WorkingCapital = () => {
  const [formData, setFormData] = useState({
    annual_revenue: "",
    dso: "",
    dio: "",
    dpo: ""
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.annual_revenue || !formData.dso || !formData.dio || !formData.dpo) {
      setError("Please fill all fields");
      return;
    }

    try {
      const rev = Number(formData.annual_revenue) || 0;
      const dso = Number(formData.dso) || 0;
      const dio = Number(formData.dio) || 0;
      const dpo = Number(formData.dpo) || 0;
      
      const ccc = dso + dio - dpo;
      const dailyRevenue = rev / 365;
      const workingCapitalNeeded = dailyRevenue * ccc;
      
      let recommendation = "";
      if (ccc > 60) recommendation = "High working capital requirement. Consider negotiating longer payment terms with suppliers.";
      else if (ccc > 30) recommendation = "Moderate working capital. Try to improve inventory turnover.";
      else recommendation = "Efficient working capital management. Maintain current practices.";
      
      setError("");
      setResult({
        annual_revenue: rev,
        dso: dso,
        dio: dio,
        dpo: dpo,
        cash_conversion_cycle: ccc,
        working_capital_needed: Math.round(workingCapitalNeeded),
        recommendation: recommendation
      });
    } catch (err) {
      setError("Error analyzing working capital");
      console.error(err);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Navbar />
        <div style={{ padding: 20, maxWidth: 1200 }}>
          <h2>💼 Working Capital Optimization</h2>
          <p style={{ color: "#666" }}>Analyze and optimize your cash conversion cycle</p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
            marginTop: 20
          }}>
            {/* Form */}
            <div style={{
              background: "#f8f9fa",
              padding: 20,
              borderRadius: 8,
              border: "1px solid #e0e0e0"
            }}>
              <h3>Operational Metrics</h3>
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: 15 }}>
                  <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                    Annual Revenue (₹)
                  </label>
                  <input
                    type="number"
                    name="annual_revenue"
                    value={formData.annual_revenue}
                    onChange={handleChange}
                    placeholder="6000000"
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
                    Days Sales Outstanding (DSO)
                  </label>
                  <input
                    type="number"
                    name="dso"
                    value={formData.dso}
                    onChange={handleChange}
                    placeholder="30"
                    style={{
                      width: "100%",
                      padding: 10,
                      border: "1px solid #ccc",
                      borderRadius: 4,
                      boxSizing: "border-box"
                    }}
                  />
                  <p style={{ fontSize: 12, color: "#666", marginTop: 5 }}>
                    Time to collect receivables from customers
                  </p>
                </div>

                <div style={{ marginBottom: 15 }}>
                  <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                    Days Inventory Outstanding (DIO)
                  </label>
                  <input
                    type="number"
                    name="dio"
                    value={formData.dio}
                    onChange={handleChange}
                    placeholder="45"
                    style={{
                      width: "100%",
                      padding: 10,
                      border: "1px solid #ccc",
                      borderRadius: 4,
                    }}
                  />
                  <p style={{ fontSize: 12, color: "#666", marginTop: 5 }}>
                    Days inventory held before sale
                  </p>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                    Days Payable Outstanding (DPO)
                  </label>
                  <input
                    type="number"
                    name="dpo"
                    value={formData.dpo}
                    onChange={handleChange}
                    placeholder="20"
                    style={{
                      width: "100%",
                      padding: 10,
                      border: "1px solid #ccc",
                      borderRadius: 4,
                      boxSizing: "border-box"
                    }}
                  />
                  <p style={{ fontSize: 12, color: "#666", marginTop: 5 }}>
                    Days taken to pay suppliers
                  </p>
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
                  Analyze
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
                  <h3>Cash Conversion Analysis</h3>

                  <div style={{
                    marginBottom: 20,
                    padding: 15,
                    background: "#eff6ff",
                    borderRadius: 8,
                    borderLeft: "3px solid #3b82f6",
                    textAlign: "center"
                  }}>
                    <div style={{ fontSize: 12, color: "#666" }}>
                      Cash Conversion Cycle
                    </div>
                    <div style={{
                      fontSize: 36,
                      fontWeight: "bold",
                      color: "#3b82f6",
                      marginTop: 5
                    }}>
                      {result.cash_conversion_cycle || 0} days
                    </div>
                  </div>

                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 10,
                    marginBottom: 20
                  }}>
                    <div style={{
                      padding: 12,
                      background: "#f0f9ff",
                      borderRadius: 4
                    }}>
                      <div style={{ fontSize: 12, color: "#666" }}>DSO</div>
                      <div style={{ fontSize: 20, fontWeight: "bold", marginTop: 5 }}>
                        {result.dso} days
                      </div>
                    </div>

                    <div style={{
                      padding: 12,
                      background: "#f0f9ff",
                      borderRadius: 4
                    }}>
                      <div style={{ fontSize: 12, color: "#666" }}>DIO</div>
                      <div style={{ fontSize: 20, fontWeight: "bold", marginTop: 5 }}>
                        {result.dio} days
                      </div>
                    </div>

                    <div style={{
                      padding: 12,
                      background: "#f0f9ff",
                      borderRadius: 4
                    }}>
                      <div style={{ fontSize: 12, color: "#666" }}>DPO</div>
                      <div style={{ fontSize: 20, fontWeight: "bold", marginTop: 5 }}>
                        {result.dpo} days
                      </div>
                    </div>

                    <div style={{
                      padding: 12,
                      background: "#f0fdf4",
                      borderRadius: 4,
                      borderLeft: "3px solid #10b981"
                    }}>
                      <div style={{ fontSize: 12, color: "#666" }}>Potential Improvement</div>
                      <div style={{ fontSize: 14, fontWeight: "bold", marginTop: 5, color: "#10b981" }}>
                        {result.optimization_potential || "Optimize payables"}
                      </div>
                    </div>
                  </div>

                  <div style={{
                    padding: 12,
                    background: "#fef3c7",
                    borderRadius: 4,
                    fontSize: 12
                  }}>
                    <strong>💡 Recommendation:</strong>
                    <p style={{ margin: "5px 0 0 0" }}>
                      Reduce your CCC by extending payment terms with suppliers or accelerating collections from customers.
                    </p>
                  </div>
                </>
              ) : (
                <p style={{ color: "#999", textAlign: "center", marginTop: 40 }}>
                  Fill in your operational metrics to see analysis
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkingCapital;
