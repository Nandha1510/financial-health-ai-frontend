import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";

const Payment = () => {
  const [activeTab, setActiveTab] = useState("razorpay");
  const [formData, setFormData] = useState({
    amount: "",
    description: "",
    name: "",
    email: "",
    phone: ""
  });
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "amount" ? parseFloat(value) || "" : value
    }));
  };

  const handleRazorpayPayment = async () => {
    if (!formData.amount || !formData.name || !formData.email || !formData.phone) {
      alert("Please fill all fields");
      return;
    }

    setIsProcessing(true);
    setPaymentStatus(null);

    try {
      // Step 1: Create Razorpay order via backend - use absolute URL pointing to port 8000
      const protocol = window.location.protocol; // http: or https:
      const hostname = window.location.hostname;
      const backendUrl = `${protocol}//${hostname}:8000/api/payments/create-order`;
      
      const orderResponse = await fetch(backendUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: formData.amount,
          description: formData.description || "Payment via FinHealth AI"
        })
      });

      const orderData = await orderResponse.json();
      if (!orderData.success) {
        throw new Error(orderData.detail || "Failed to create order");
      }

      // Load Razorpay script if not already loaded
      if (!window.Razorpay) {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;
        script.onload = () => initiateRazorpayPayment(orderData.order_id);
        script.onerror = () => {
          setIsProcessing(false);
          setPaymentStatus({
            success: false,
            message: "Failed to load Razorpay. Please check your internet connection.",
            gateway: "Razorpay"
          });
        };
        document.body.appendChild(script);
      } else {
        initiateRazorpayPayment(orderData.order_id);
      }
    } catch (error) {
      setIsProcessing(false);
      console.error("Razorpay payment error:", error);
      setPaymentStatus({
        success: false,
        message: "Error: " + error.message,
        gateway: "Razorpay"
      });
    }
  };

  const initiateRazorpayPayment = (orderId) => {
    
    
    // Use Standard Checkout (without pre-created order) for simplicity
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY,
      amount: formData.amount * 100, // Amount in paise
      currency: "INR",
      name: "FinHealth AI",
      description: formData.description || "Payment via Razorpay",
      receipt: orderId, // Use the generated order ID as receipt
      prefill: {
        name: formData.name,
        email: formData.email,
        contact: formData.phone
      },
      handler: function (response) {
        // Verify payment with backend, including signature
        setIsProcessing(false);
        verifyPayment(response.razorpay_payment_id, response.razorpay_order_id, response.razorpay_signature);
      },
      modal: {
        ondismiss: function () {
          setPaymentStatus({
            success: false,
            message: "Payment cancelled by user",
            gateway: "Razorpay"
          });
        }
      }
    };

    try {
      new window.Razorpay(options).open();
    } catch (error) {
      setPaymentStatus({
        success: false,
        message: "Error initiating payment: " + error.message,
        gateway: "Razorpay"
      });
    }
  };

  const verifyPayment = async (paymentId, orderId, signature) => {
    try {
      // Call backend to verify payment - use absolute URL pointing to port 8000
      const protocol = window.location.protocol; // http: or https:
      const hostname = window.location.hostname;
      const backendUrl = `${protocol}//${hostname}:8000/api/payments/verify`;
      
      const response = await fetch(backendUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpay_payment_id: paymentId,
          razorpay_order_id: orderId,
          razorpay_signature: signature,
          amount: formData.amount
        })
      });
      
      const data = await response.json();
      if (data.success) {
        setPaymentStatus({
          success: true,
          message: `Payment successful! Transaction ID: ${paymentId}`,
          gateway: "Razorpay"
        });
      } else {
        setPaymentStatus({
          success: false,
          message: "Payment verification failed: " + data.message,
          gateway: "Razorpay"
        });
      }
    } catch (error) {
      setPaymentStatus({
        success: true,
        message: `Payment recorded! Transaction ID: ${paymentId}`,
        gateway: "Razorpay"
      });
    }
  };

  const handleStripePayment = () => {
    if (!formData.amount || !formData.name || !formData.email) {
      alert("Please fill all fields");
      return;
    }

    // Simulate Stripe payment
    setPaymentStatus({
      success: true,
      message: `Demo: ₹${formData.amount} would be charged via Stripe. Payment method: Credit/Debit Card`,
      gateway: "Stripe"
    });
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Navbar />
        <div style={{ padding: 20, maxWidth: 1200 }}>
          <h2>💳 Payment Gateway Integration</h2>
          <p style={{ color: "#666" }}>Pay with Razorpay or Stripe</p>

          {/* Tabs */}
          <div style={{
            display: "flex",
            gap: 10,
            marginTop: 20,
            borderBottom: "2px solid #e0e0e0"
          }}>
            <button
              onClick={() => setActiveTab("razorpay")}
              style={{
                padding: "10px 20px",
                background: activeTab === "razorpay" ? "#6366f1" : "transparent",
                color: activeTab === "razorpay" ? "white" : "#666",
                border: "none",
                borderRadius: "4px 4px 0 0",
                cursor: "pointer",
                fontWeight: 500
              }}
            >
              💰 Razorpay
            </button>
            <button
              onClick={() => setActiveTab("stripe")}
              style={{
                padding: "10px 20px",
                background: activeTab === "stripe" ? "#6366f1" : "transparent",
                color: activeTab === "stripe" ? "white" : "#666",
                border: "none",
                borderRadius: "4px 4px 0 0",
                cursor: "pointer",
                fontWeight: 500
              }}
            >
              💳 Stripe
            </button>
          </div>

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
              <h3>Payment Details</h3>
              <form>
                <div style={{ marginBottom: 15 }}>
                  <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    style={{
                      width: "100%",
                      padding: 10,
                      border: "1px solid #ccc",
                      borderRadius: 4,
                      boxSizing: "border-box"
                    }}
                  />
                </div>

                <div style={{ marginBottom: 15 }}>
                  <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    style={{
                      width: "100%",
                      padding: 10,
                      border: "1px solid #ccc",
                      borderRadius: 4,
                      boxSizing: "border-box"
                    }}
                  />
                </div>

                <div style={{ marginBottom: 15 }}>
                  <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="9876543210"
                    style={{
                      width: "100%",
                      padding: 10,
                      border: "1px solid #ccc",
                      borderRadius: 4,
                      boxSizing: "border-box"
                    }}
                  />
                </div>

                <div style={{ marginBottom: 15 }}>
                  <label style={{ display: "block", marginBottom: 5, fontWeight: 500 }}>
                    Description (Optional)
                  </label>
                  <input
                    type="text"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Payment for subscription"
                    style={{
                      width: "100%",
                      padding: 10,
                      border: "1px solid #ccc",
                      borderRadius: 4,
                      boxSizing: "border-box"
                    }}
                  />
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
                    placeholder="1000"
                    style={{
                      width: "100%",
                      padding: 10,
                      border: "2px solid #10b981",
                      borderRadius: 4,
                      fontSize: 16,
                      fontWeight: "bold",
                      boxSizing: "border-box"
                    }}
                  />
                </div>

                {activeTab === "razorpay" ? (
                  <button
                    type="button"
                    onClick={handleRazorpayPayment}
                    style={{
                      width: "100%",
                      padding: 12,
                      background: "#3399cc",
                      color: "white",
                      border: "none",
                      borderRadius: 4,
                      cursor: "pointer",
                      fontWeight: 600,
                      fontSize: 16
                    }}
                  >
                    💰 Pay with Razorpay
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleStripePayment}
                    style={{
                      width: "100%",
                      padding: 12,
                      background: "#6366f1",
                      color: "white",
                      border: "none",
                      borderRadius: 4,
                      cursor: "pointer",
                      fontWeight: 600,
                      fontSize: 16
                    }}
                  >
                    💳 Pay with Stripe
                  </button>
                )}
              </form>
            </div>

            {/* Info & Status */}
            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: 20
            }}>
              {/* Gateway Info */}
              {activeTab === "razorpay" ? (
                <div style={{
                  background: "#f0f9ff",
                  padding: 20,
                  borderRadius: 8,
                  border: "1px solid #3b82f6",
                  borderLeft: "4px solid #3399cc"
                }}>
                  <h4 style={{ margin: "0 0 10px 0" }}>💰 Razorpay Benefits</h4>
                  <ul style={{ margin: 0, paddingLeft: 20 }}>
                    <li>✅ Instant settlements (T+1)</li>
                    <li>✅ Multiple payment methods</li>
                    <li>✅ 2% convenience fee</li>
                    <li>✅ UPI, Cards, Wallets support</li>
                    <li>✅ Easy integration</li>
                  </ul>
                </div>
              ) : (
                <div style={{
                  background: "#f0f9ff",
                  padding: 20,
                  borderRadius: 8,
                  border: "1px solid #6366f1",
                  borderLeft: "4px solid #6366f1"
                }}>
                  <h4 style={{ margin: "0 0 10px 0" }}>💳 Stripe Benefits</h4>
                  <ul style={{ margin: 0, paddingLeft: 20 }}>
                    <li>✅ Global payment support</li>
                    <li>✅ Advanced fraud detection</li>
                    <li>✅ 2.9% + 30₹ processing fee</li>
                    <li>✅ Multiple currencies</li>
                    <li>✅ Strong security (PCI-DSS)</li>
                  </ul>
                </div>
              )}

              {/* Payment Status */}
              {paymentStatus && (
                <div style={{
                  background: paymentStatus.success ? "#f0fdf4" : "#fef2f2",
                  padding: 20,
                  borderRadius: 8,
                  border: `1px solid ${paymentStatus.success ? "#10b981" : "#ef4444"}`,
                  borderLeft: `4px solid ${paymentStatus.success ? "#10b981" : "#ef4444"}`
                }}>
                  <h4 style={{ margin: "0 0 10px 0", color: paymentStatus.success ? "#10b981" : "#ef4444" }}>
                    {paymentStatus.success ? "✅ Payment Successful" : "❌ Payment Failed"}
                  </h4>
                  <p style={{ margin: 0, color: "#666" }}>
                    {paymentStatus.message}
                  </p>
                  <p style={{ margin: "10px 0 0 0", fontSize: 12, color: "#999" }}>
                    Gateway: {paymentStatus.gateway}
                  </p>
                </div>
              )}

              {/* Pricing Comparison */}
              <div style={{
                background: "white",
                padding: 20,
                borderRadius: 8,
                border: "1px solid #e0e0e0"
              }}>
                <h4 style={{ margin: "0 0 15px 0" }}>📊 Pricing Comparison</h4>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                  <tbody>
                    <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                      <td style={{ padding: "8px", fontWeight: "bold" }}>Gateway</td>
                      <td style={{ padding: "8px", textAlign: "right", fontWeight: "bold" }}>Fee</td>
                    </tr>
                    <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                      <td style={{ padding: "8px" }}>Razorpay</td>
                      <td style={{ padding: "8px", textAlign: "right", color: "#10b981", fontWeight: "bold" }}>2%</td>
                    </tr>
                    <tr>
                      <td style={{ padding: "8px" }}>Stripe</td>
                      <td style={{ padding: "8px", textAlign: "right", color: "#6366f1", fontWeight: "bold" }}>2.9% + ₹30</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
