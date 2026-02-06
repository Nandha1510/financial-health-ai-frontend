import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";

const Banking = () => {
  const [activeTab, setActiveTab] = useState("products");
  const [appliedProducts, setAppliedProducts] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [comparisonResults, setComparisonResults] = useState(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const bankProducts = [
    {
      name: "Premium Business Loan",
      rate: "7.5% - 9.5%",
      amount: "₹5,00,000 - ₹50,00,000",
      tenure: "1 - 7 years",
      eligibility: "Turnover > ₹20L",
      bank: "ICICI Bank",
      icon: "🏦"
    },
    {
      name: "Working Capital Loan",
      rate: "8.5% - 10.5%",
      amount: "₹1,00,000 - ₹20,00,000",
      tenure: "6 months - 3 years",
      eligibility: "Turnover > ₹5L",
      bank: "HDFC Bank",
      icon: "💼"
    },
    {
      name: "Business Line of Credit",
      rate: "9% - 11%",
      amount: "₹50,000 - ₹10,00,000",
      tenure: "Revolving",
      eligibility: "Turnover > ₹10L",
      bank: "Axis Bank",
      icon: "📊"
    },
    {
      name: "Equipment Finance",
      rate: "6.5% - 8.5%",
      amount: "₹2,00,000 - ₹1,00,00,000",
      tenure: "2 - 5 years",
      eligibility: "Active business",
      bank: "Yes Bank",
      icon: "🏭"
    },
    {
      name: "Invoice Discounting",
      rate: "8% - 10%",
      amount: "Up to 90% of invoice value",
      tenure: "30 - 90 days",
      eligibility: "B2B business",
      bank: "IndusInd Bank",
      icon: "📝"
    },
    {
      name: "Business Overdraft",
      rate: "7% - 9%",
      amount: "₹50,000 - ₹5,00,000",
      tenure: "Ongoing",
      eligibility: "Bank account holder",
      bank: "SBI",
      icon: "💳"
    }
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Navbar />
        <div style={{ padding: 20, maxWidth: 1200 }}>
          <h2>🏦 Banking & Loan Products</h2>
          <p style={{ color: "#666" }}>Explore personalized loan options from leading banks</p>

          {/* Tabs */}
          <div style={{
            display: "flex",
            gap: 10,
            marginTop: 20,
            borderBottom: "2px solid #e0e0e0"
          }}>
            <button
              onClick={() => setActiveTab("products")}
              style={{
                padding: "10px 20px",
                background: activeTab === "products" ? "#6366f1" : "transparent",
                color: activeTab === "products" ? "white" : "#666",
                border: "none",
                borderRadius: "4px 4px 0 0",
                cursor: "pointer",
                fontWeight: 500
              }}
            >
              📋 Loan Products
            </button>
            <button
              onClick={() => setActiveTab("approved")}
              style={{
                padding: "10px 20px",
                background: activeTab === "approved" ? "#6366f1" : "transparent",
                color: activeTab === "approved" ? "white" : "#666",
                border: "none",
                borderRadius: "4px 4px 0 0",
                cursor: "pointer",
                fontWeight: 500
              }}
            >
              ✅ Approved for You
            </button>
            <button
              onClick={() => setActiveTab("compare")}
              style={{
                padding: "10px 20px",
                background: activeTab === "compare" ? "#6366f1" : "transparent",
                color: activeTab === "compare" ? "white" : "#666",
                border: "none",
                borderRadius: "4px 4px 0 0",
                cursor: "pointer",
                fontWeight: 500
              }}
            >
              ⚖️ Compare
            </button>
          </div>

          {/* Products Tab */}
          {activeTab === "products" && (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: 20,
              marginTop: 20
            }}>
              {bankProducts.map((product, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "white",
                    border: "1px solid #e0e0e0",
                    borderRadius: 8,
                    padding: 20,
                    transition: "all 0.3s",
                    cursor: "pointer"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
                    <span style={{ fontSize: 28, marginRight: 10 }}>
                      {product.icon}
                    </span>
                    <div>
                      <h4 style={{ margin: 0 }}>{product.name}</h4>
                      <p style={{ margin: "3px 0 0 0", fontSize: 12, color: "#666" }}>
                        {product.bank}
                      </p>
                    </div>
                  </div>

                  <div style={{
                    background: "#f0fdf4",
                    padding: 12,
                    borderRadius: 4,
                    marginBottom: 12,
                    borderLeft: "3px solid #10b981"
                  }}>
                    <div style={{ fontSize: 12, color: "#666" }}>Interest Rate</div>
                    <div style={{ fontSize: 18, fontWeight: "bold", color: "#10b981" }}>
                      {product.rate}
                    </div>
                  </div>

                  <div style={{ fontSize: 13, marginBottom: 8 }}>
                    <strong>💰 Amount:</strong> {product.amount}
                  </div>
                  <div style={{ fontSize: 13, marginBottom: 8 }}>
                    <strong>⏱️ Tenure:</strong> {product.tenure}
                  </div>
                  <div style={{
                    fontSize: 13,
                    marginBottom: 12,
                    padding: 8,
                    background: "#fef3c7",
                    borderRadius: 4
                  }}>
                    <strong>✅ Eligibility:</strong> {product.eligibility}
                  </div>

                  <button
                    onClick={() => {
                      setSelectedProduct(product);
                      setShowApplicationModal(true);
                    }}
                    style={{
                      width: "100%",
                      padding: 10,
                      background: "#6366f1",
                      color: "white",
                      border: "none",
                      borderRadius: 4,
                      cursor: "pointer",
                      fontWeight: 500
                    }}
                  >
                    Apply Now →
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Approved For You Tab */}
          {activeTab === "approved" && (
            <div style={{ marginTop: 20 }}>
              <div style={{
                background: "#f0fdf4",
                border: "1px solid #10b981",
                borderRadius: 8,
                padding: 20,
                marginBottom: 20
              }}>
                <h3 style={{ color: "#10b981", marginTop: 0 }}>✅ Pre-Approved Products</h3>
                <p>Based on your credit profile and financial metrics, you're eligible for:</p>
              </div>

              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                gap: 20
              }}>
                {bankProducts.slice(0, 3).map((product, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: "white",
                      border: "2px solid #10b981",
                      borderRadius: 8,
                      padding: 20
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
                      <span style={{ fontSize: 28, marginRight: 10 }}>
                        {product.icon}
                      </span>
                      <div>
                        <h4 style={{ margin: 0 }}>{product.name}</h4>
                        <p style={{ margin: "3px 0 0 0", fontSize: 12, color: "#10b981" }}>
                          ✅ Pre-Approved
                        </p>
                      </div>
                    </div>

                    <div style={{
                      background: "#f0fdf4",
                      padding: 12,
                      borderRadius: 4,
                      marginBottom: 12,
                      borderLeft: "3px solid #10b981"
                    }}>
                      <div style={{ fontSize: 12, color: "#666" }}>Interest Rate</div>
                      <div style={{ fontSize: 18, fontWeight: "bold", color: "#10b981" }}>
                        {product.rate}
                      </div>
                    </div>

                    <div style={{ fontSize: 13, marginBottom: 12 }}>
                      <strong>Estimated Limit:</strong> ₹{Math.floor(Math.random() * 30) + 10}L
                    </div>

                    <button
                      style={{
                        width: "100%",
                        padding: 10,
                        background: "#10b981",
                        color: "white",
                        border: "none",
                        borderRadius: 4,
                        cursor: "pointer",
                        fontWeight: 500
                      }}
                    >
                      Proceed to Application
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Compare Tab */}
          {activeTab === "compare" && (
            <div style={{ marginTop: 20 }}>
              <table style={{
                width: "100%",
                borderCollapse: "collapse",
                background: "white",
                borderRadius: 8,
                overflow: "hidden",
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
              }}>
                <thead>
                  <tr style={{ background: "#6366f1", color: "white" }}>
                    <th style={{ padding: 12, textAlign: "left" }}>Product</th>
                    <th style={{ padding: 12, textAlign: "left" }}>Bank</th>
                    <th style={{ padding: 12, textAlign: "left" }}>Rate</th>
                    <th style={{ padding: 12, textAlign: "left" }}>Amount</th>
                    <th style={{ padding: 12, textAlign: "left" }}>Tenure</th>
                    <th style={{ padding: 12, textAlign: "center" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bankProducts.map((product, idx) => (
                    <tr
                      key={idx}
                      style={{
                        borderBottom: "1px solid #e0e0e0",
                        background: idx % 2 === 0 ? "#f8f9fa" : "white"
                      }}
                    >
                      <td style={{ padding: 12 }}>
                        <strong>{product.name}</strong>
                      </td>
                      <td style={{ padding: 12 }}>{product.bank}</td>
                      <td style={{
                        padding: 12,
                        color: "#10b981",
                        fontWeight: "bold"
                      }}>
                        {product.rate}
                      </td>
                      <td style={{ padding: 12 }}>{product.amount}</td>
                      <td style={{ padding: 12 }}>{product.tenure}</td>
                      <td style={{ padding: 12, textAlign: "center" }}>
                        <input
                          type="checkbox"
                          checked={selectedProducts.includes(product.name)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedProducts([...selectedProducts, product.name]);
                            } else {
                              setSelectedProducts(selectedProducts.filter(p => p !== product.name));
                            }
                          }}
                          style={{ cursor: "pointer", width: 18, height: 18 }}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {selectedProducts.length > 0 && (
                <button
                  onClick={() => {
                    const selected = bankProducts.filter(p => selectedProducts.includes(p.name));
                    setComparisonResults(selected);
                  }}
                  style={{
                    marginTop: 20,
                    padding: 12,
                    background: "#10b981",
                    color: "white",
                    border: "none",
                    borderRadius: 4,
                    cursor: "pointer",
                    fontWeight: 500,
                    fontSize: 16
                  }}
                >
                  Compare Selected ({selectedProducts.length})
                </button>
              )}

              {comparisonResults && (
                <div style={{ marginTop: 30 }}>
                  <h3>Comparison Results</h3>
                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                    gap: 20
                  }}>
                    {comparisonResults.map((product, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: "white",
                          border: "2px solid #3b82f6",
                          borderRadius: 8,
                          padding: 20
                        }}
                      >
                        <h4 style={{ marginTop: 0, color: "#3b82f6" }}>{product.name}</h4>
                        <div style={{ marginBottom: 12 }}>
                          <strong>🏦 Bank:</strong> {product.bank}
                        </div>
                        <div style={{ marginBottom: 12, background: "#eff6ff", padding: 12, borderRadius: 4 }}>
                          <div style={{ fontSize: 12, color: "#666" }}>Interest Rate</div>
                          <div style={{ fontSize: 20, fontWeight: "bold", color: "#3b82f6" }}>
                            {product.rate}
                          </div>
                        </div>
                        <div style={{ marginBottom: 8 }}>
                          <strong>💰 Amount:</strong> {product.amount}
                        </div>
                        <div style={{ marginBottom: 8 }}>
                          <strong>⏱️ Tenure:</strong> {product.tenure}
                        </div>
                        <div style={{ marginBottom: 12, background: "#fef3c7", padding: 8, borderRadius: 4 }}>
                          <strong>✅ Eligibility:</strong> {product.eligibility}
                        </div>
                        <button
                          onClick={() => {
                            setSelectedProduct(product);
                            setShowApplicationModal(true);
                          }}
                          style={{
                            width: "100%",
                            padding: 10,
                            background: "#3b82f6",
                            color: "white",
                            border: "none",
                            borderRadius: 4,
                            cursor: "pointer",
                            fontWeight: 500
                          }}
                        >
                          Apply Now
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Application Modal */}
          {showApplicationModal && selectedProduct && (
            <div style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1000
            }}>
              <div style={{
                background: "white",
                borderRadius: 8,
                padding: 30,
                maxWidth: 500,
                width: "90%"
              }}>
                <h2 style={{ marginTop: 0 }}>Application Submitted ✅</h2>
                <div style={{ marginBottom: 20, fontSize: 16 }}>
                  <p><strong>Product:</strong> {selectedProduct.name}</p>
                  <p><strong>Bank:</strong> {selectedProduct.bank}</p>
                  <p><strong>Interest Rate:</strong> {selectedProduct.rate}</p>
                  <p style={{ color: "#10b981", fontWeight: "bold" }}>
                    Status: Application In Progress
                  </p>
                </div>
                <div style={{
                  background: "#f0fdf4",
                  border: "1px solid #10b981",
                  padding: 15,
                  borderRadius: 4,
                  marginBottom: 20
                }}>
                  <p style={{ margin: 0 }}>
                    ✅ Your application has been submitted successfully. You will receive updates via email and SMS.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setAppliedProducts([...appliedProducts, selectedProduct.name]);
                    setShowApplicationModal(false);
                    setSelectedProduct(null);
                  }}
                  style={{
                    width: "100%",
                    padding: 12,
                    background: "#10b981",
                    color: "white",
                    border: "none",
                    borderRadius: 4,
                    cursor: "pointer",
                    fontWeight: 500
                  }}
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Banking;
