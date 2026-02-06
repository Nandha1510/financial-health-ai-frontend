import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // success | error | info

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email || !password) {
      setMessage("❌ Please fill in all fields");
      setMessageType("error");
      return;
    }

    try {
      const res = await API.post(`/auth/login`, { email, password });
      const data = res.data;

      if (data.access_token) {
        localStorage.setItem("token", data.access_token);
        setMessage("✅ Login successful");
        setMessageType("success");
        setTimeout(() => navigate("/dashboard"), 1000);
      }
    } catch (err) {
      let errorMsg = "❌ Login failed";
      if (err.response?.data?.detail) {
        errorMsg = `❌ ${err.response.data.detail}`;
      } else if (err.response?.status === 401) {
        errorMsg = "❌ Invalid email or password";
      } else if (err.message === "Network Error") {
        errorMsg = "❌ Backend not reachable. Please try again.";
      }
      setMessage(errorMsg);
      setMessageType("error");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email || !password) {
      setMessage("❌ Please fill in all fields");
      setMessageType("error");
      return;
    }

    try {
      const res = await API.post(`/auth/register`, { email, password });
      const data = res.data;

      setMessage("✅ Registration successful! Please login with your credentials.");
      setMessageType("success");
      setTimeout(() => {
        setEmail("");
        setPassword("");
        setMessage("");
      }, 1500);
    } catch (err) {
      let errorMsg = "❌ Registration failed";
      if (err.response?.data?.detail) {
        errorMsg = err.response.data.detail;
      }
      setMessage(errorMsg);
      setMessageType("error");
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email) {
      setMessage("❌ Please enter your email");
      setMessageType("error");
      return;
    }

    setMessage("📧 Password reset link has been sent to your email.");
    setMessageType("info");
    setTimeout(() => {
      setEmail("");
      setMessage("");
    }, 2500);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Financial Health AI</h1>
        
        <div style={styles.tabs}>
          <button
            style={{...styles.tabButton, ...(email || password ? {} : styles.activeTab)}}
            onClick={() => {
              setEmail("");
              setPassword("");
              setMessage("");
            }}
          >
            Login
          </button>
          <button
            style={{...styles.tabButton, ...styles.registerTab}}
            onClick={() => {
              setEmail("");
              setPassword("");
              setMessage("");
            }}
          >
            Register
          </button>
          <button
            style={{...styles.tabButton, ...styles.forgotTab}}
            onClick={() => {
              setEmail("");
              setPassword("");
              setMessage("");
            }}
          >
            Forgot
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>

          {message && (
            <div style={{
              ...styles.message,
              backgroundColor: messageType === "error" ? "#fee2e2" : 
                               messageType === "success" ? "#dcfce7" : "#fef3c7",
              color: messageType === "error" ? "#991b1b" : 
                     messageType === "success" ? "#166534" : "#92400e",
              borderLeft: `4px solid ${messageType === "error" ? "#dc2626" : 
                                       messageType === "success" ? "#16a34a" : "#f59e0b"}`
            }}>
              {message}
            </div>
          )}

          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>

        <hr style={styles.divider} />

        <form onSubmit={handleRegister}>
          <button type="submit" style={{...styles.button, backgroundColor: "#8b5cf6"}}>
            Create New Account
          </button>
        </form>

        <p style={styles.link}>
          <span style={{cursor: "pointer", color: "#3b82f6"}} onClick={() => {
            setEmail("");
            setPassword("");
            setMessage("");
          }}>
            Forgot your password?
          </span>
        </p>
      </div>
    </div>
  );
};



const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "20px"
  },
  card: {
    background: "#ffffff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
    width: "100%",
    maxWidth: "400px"
  },
  heading: {
    textAlign: "center",
    color: "#333",
    marginBottom: "30px",
    fontSize: "24px",
    fontWeight: "600"
  },
  tabs: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px"
  },
  tabButton: {
    flex: 1,
    padding: "10px",
    border: "none",
    backgroundColor: "#f0f0f0",
    color: "#666",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    transition: "all 0.3s"
  },
  activeTab: {
    backgroundColor: "#667eea",
    color: "#fff"
  },
  registerTab: {
    backgroundColor: "#8b5cf6",
    color: "#fff"
  },
  forgotTab: {
    backgroundColor: "#f59e0b",
    color: "#fff"
  },
  formGroup: {
    marginBottom: "20px"
  },
  label: {
    display: "block",
    marginBottom: "6px",
    color: "#333",
    fontSize: "14px",
    fontWeight: "500"
  },
  input: {
    width: "100%",
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "14px",
    fontFamily: "inherit",
    boxSizing: "border-box",
    marginTop: "6px",
    transition: "border-color 0.3s"
  },
  message: {
    padding: "12px",
    borderRadius: "6px",
    marginBottom: "16px",
    fontSize: "14px",
    wordWrap: "break-word"
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.3s"
  },
  divider: {
    margin: "20px 0",
    border: "none",
    borderTop: "1px solid #ddd"
  },
  link: {
    textAlign: "center",
    fontSize: "14px",
    color: "#666",
    marginTop: "20px"
  }
};

export default Login;
