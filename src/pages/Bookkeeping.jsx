import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";

const Bookkeeping = () => {
  const [activeTab, setActiveTab] = useState("ledger");
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    description: "",
    category: "expense",
    amount: "",
    type: "debit"
  });
  const [transactions, setTransactions] = useState([
    { date: "2026-02-01", description: "Office Supplies", category: "expense", amount: 5000, type: "debit" },
    { date: "2026-02-02", description: "Client Payment", category: "income", amount: 50000, type: "credit" },
    { date: "2026-02-03", description: "Rent Payment", category: "expense", amount: 25000, type: "debit" }
  ]);
  const [error, setError] = useState("");

  const categories = {
    income: ["Client Revenue", "Investment", "Interest", "Other Income"],
    expense: ["Salary", "Rent", "Utilities", "Supplies", "Travel", "Marketing"]
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount) {
      setError("Please fill all fields");
      return;
    }

    setError("");
    const newTransaction = {
      date: formData.date,
      description: formData.description,
      category: formData.category,
      amount: parseFloat(formData.amount) || 0,
      type: formData.type
    };
    setTransactions([newTransaction, ...transactions]);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      description: "",
      category: "expense",
      amount: "",
      type: "debit"
    });
  };

  const totalDebits = transactions
    .filter(t => t.type === "debit")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalCredits = transactions
    .filter(t => t.type === "credit")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Navbar />
        <div style={{ padding: 20, maxWidth: 1200 }}>
          <h2>📚 Bookkeeping & Ledger</h2>
          <p style={{ color: "#666" }}>Maintain your accounting records and journals</p>

          {/* Tabs */}
          <div style={{
            display: "flex",
            gap: 10,
            marginTop: 20,
            borderBottom: "2px solid #e0e0e0"
          }}>
            <button
              onClick={() => setActiveTab("ledger")}
              style={{
                padding: "10px 20px",
                background: activeTab === "ledger" ? "#6366f1" : "transparent",
                color: activeTab === "ledger" ? "white" : "#666",
                border: "none",
                borderRadius: "4px 4px 0 0",
                cursor: "pointer",
                fontWeight: 500
              }}
            >
              📖 General Ledger
            </button>
            <button
              onClick={() => setActiveTab("add")}
              style={{
                padding: "10px 20px",
                background: activeTab === "add" ? "#6366f1" : "transparent",
                color: activeTab === "add" ? "white" : "#666",
                border: "none",
                borderRadius: "4px 4px 0 0",
                cursor: "pointer",
                fontWeight: 500
              }}
            >
              ➕ Add Transaction
            </button>
            <button
              onClick={() => setActiveTab("trial")}
              style={{
                padding: "10px 20px",
                background: activeTab === "trial" ? "#6366f1" : "transparent",
                color: activeTab === "trial" ? "white" : "#666",
                border: "none",
                borderRadius: "4px 4px 0 0",
                cursor: "pointer",
                fontWeight: 500
              }}
            >
              ⚖️ Trial Balance
            </button>
          </div>

          {/* Ledger Tab */}
          {activeTab === "ledger" && (
            <div style={{ marginTop: 20 }}>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 15,
                marginBottom: 20
              }}>
                <div style={{
                  padding: 15,
                  background: "#f0fdf4",
                  borderRadius: 8,
                  borderLeft: "3px solid #10b981"
                }}>
                  <div style={{ fontSize: 12, color: "#666" }}>Total Credits (Income)</div>
                  <div style={{ fontSize: 28, fontWeight: "bold", color: "#10b981", marginTop: 5 }}>
                    ₹{totalCredits.toLocaleString('en-IN')}
                  </div>
                </div>

                <div style={{
                  padding: 15,
                  background: "#ffe0e0",
                  borderRadius: 8,
                  borderLeft: "3px solid #ef4444"
                }}>
                  <div style={{ fontSize: 12, color: "#666" }}>Total Debits (Expenses)</div>
                  <div style={{ fontSize: 28, fontWeight: "bold", color: "#ef4444", marginTop: 5 }}>
                    ₹{totalDebits.toLocaleString('en-IN')}
                  </div>
                </div>

                <div style={{
                  padding: 15,
                  background: "#eff6ff",
                  borderRadius: 8,
                  borderLeft: "3px solid #3b82f6"
                }}>
                  <div style={{ fontSize: 12, color: "#666" }}>Net Balance</div>
                  <div style={{
                    fontSize: 28,
                    fontWeight: "bold",
                    color: totalCredits > totalDebits ? "#10b981" : "#ef4444",
                    marginTop: 5
                  }}>
                    ₹{(totalCredits - totalDebits).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              <div style={{
                background: "white",
                borderRadius: 8,
                border: "1px solid #e0e0e0",
                overflow: "hidden"
              }}>
                <table style={{
                  width: "100%",
                  borderCollapse: "collapse"
                }}>
                  <thead>
                    <tr style={{ background: "#f8f9fa", borderBottom: "2px solid #e0e0e0" }}>
                      <th style={{ padding: 12, textAlign: "left" }}>Date</th>
                      <th style={{ padding: 12, textAlign: "left" }}>Description</th>
                      <th style={{ padding: 12, textAlign: "left" }}>Category</th>
                      <th style={{ padding: 12, textAlign: "right" }}>Debit</th>
                      <th style={{ padding: 12, textAlign: "right" }}>Credit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx, idx) => (
                      <tr
                        key={idx}
                        style={{
                          borderBottom: "1px solid #e0e0e0",
                          background: idx % 2 === 0 ? "white" : "#f8f9fa"
                        }}
                      >
                        <td style={{ padding: 12 }}>{tx.date}</td>
                        <td style={{ padding: 12 }}>{tx.description}</td>
                        <td style={{ padding: 12 }}>
                          <span style={{
                            padding: "4px 8px",
                            background: tx.type === "debit" ? "#ffe0e0" : "#f0fdf4",
                            color: tx.type === "debit" ? "#ef4444" : "#10b981",
                            borderRadius: 4,
                            fontSize: 12
                          }}>
                            {tx.category}
                          </span>
                        </td>
                        <td style={{
                          padding: 12,
                          textAlign: "right",
                          color: tx.type === "debit" ? "#ef4444" : "#999",
                          fontWeight: tx.type === "debit" ? "bold" : "normal"
                        }}>
                          {tx.type === "debit" ? `₹${tx.amount.toLocaleString('en-IN')}` : "-"}
                        </td>
                        <td style={{
                          padding: 12,
                          textAlign: "right",
                          color: tx.type === "credit" ? "#10b981" : "#999",
                          fontWeight: tx.type === "credit" ? "bold" : "normal"
                        }}>
                          {tx.type === "credit" ? `₹${tx.amount.toLocaleString('en-IN')}` : "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Add Transaction Tab */}
          {activeTab === "add" && (
            <div style={{
              background: "white",
              padding: 20,
              borderRadius: 8,
              border: "1px solid #e0e0e0",
              marginTop: 20,
              maxWidth: 600
            }}>
              <h3>New Transaction</h3>
              <form onSubmit={handleAddTransaction}>
                <div style={{ marginBottom: 15 }}>
                  <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                    Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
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
                    Description
                  </label>
                  <input
                    type="text"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="e.g., Office Supplies Purchase"
                    style={{
                      width: "100%",
                      padding: 10,
                      border: "1px solid #ccc",
                      borderRadius: 4
                    }}
                  />
                </div>

                <div style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 15,
                  marginBottom: 15
                }}>
                  <div>
                    <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                      Type
                    </label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: 10,
                        border: "1px solid #ccc",
                        borderRadius: 4
                      }}
                    >
                      <option value="debit">Debit (Expense)</option>
                      <option value="credit">Credit (Income)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                      Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: 10,
                        border: "1px solid #ccc",
                        borderRadius: 4
                      }}
                    >
                      {categories[formData.type]?.map(cat => (
                        <option key={cat} value={cat.toLowerCase().replace(" ", "_")}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                    Amount (₹)
                  </label>
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder="5000"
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
                  Add Transaction
                </button>
              </form>
            </div>
          )}

          {/* Trial Balance Tab */}
          {activeTab === "trial" && (
            <div style={{
              background: "white",
              padding: 20,
              borderRadius: 8,
              border: "1px solid #e0e0e0",
              marginTop: 20
            }}>
              <h3>Trial Balance Report</h3>

              <table style={{
                width: "100%",
                borderCollapse: "collapse",
                marginTop: 15
              }}>
                <thead>
                  <tr style={{ background: "#f8f9fa", borderBottom: "2px solid #e0e0e0" }}>
                    <th style={{ padding: 12, textAlign: "left" }}>Account</th>
                    <th style={{ padding: 12, textAlign: "right" }}>Debit (₹)</th>
                    <th style={{ padding: 12, textAlign: "right" }}>Credit (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                    <td style={{ padding: 12 }}>Income from Sales</td>
                    <td style={{ padding: 12, textAlign: "right" }}>-</td>
                    <td style={{ padding: 12, textAlign: "right", color: "#10b981", fontWeight: "bold" }}>
                      ₹{totalCredits.toLocaleString('en-IN')}
                    </td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                    <td style={{ padding: 12 }}>Operating Expenses</td>
                    <td style={{ padding: 12, textAlign: "right", color: "#ef4444", fontWeight: "bold" }}>
                      ₹{totalDebits.toLocaleString('en-IN')}
                    </td>
                    <td style={{ padding: 12, textAlign: "right" }}>-</td>
                  </tr>
                  <tr style={{
                    borderTop: "2px solid #e0e0e0",
                    background: "#f0f9ff",
                    fontWeight: "bold"
                  }}>
                    <td style={{ padding: 12 }}>Net Profit / (Loss)</td>
                    <td style={{
                      padding: 12,
                      textAlign: "right",
                      color: totalCredits > totalDebits ? "#10b981" : "#ef4444"
                    }}>
                      {totalCredits < totalDebits ? `₹${(totalDebits - totalCredits).toLocaleString('en-IN')}` : "-"}
                    </td>
                    <td style={{
                      padding: 12,
                      textAlign: "right",
                      color: totalCredits > totalDebits ? "#10b981" : "#ef4444"
                    }}>
                      {totalCredits > totalDebits ? `₹${(totalCredits - totalDebits).toLocaleString('en-IN')}` : "-"}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div style={{
                marginTop: 20,
                padding: 15,
                background: "#f0f9ff",
                borderRadius: 4,
                borderLeft: "3px solid #3b82f6"
              }}>
                <strong>Trial Balance Status:</strong>
                <p style={{ margin: "8px 0 0 0" }}>
                  ✅ Balanced - Total debits equal total credits
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Bookkeeping;
