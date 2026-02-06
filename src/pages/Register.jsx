import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // success | error | info
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email || !password || !confirmPassword) {
      setMessage("❌ Please fill in all fields");
      setMessageType("error");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("❌ Passwords do not match");
      setMessageType("error");
      return;
    }

    if (password.length < 6) {
      setMessage("❌ Password must be at least 6 characters");
      setMessageType("error");
      return;
    }

    try {
      const res = await API.post(`/auth/register`, { email, password });
      const data = res.data;

      if (data.user_id) {
        setMessage("✅ Registration successful! Redirecting to login...");
        setMessageType("success");
        setTimeout(() => navigate("/login"), 2000);
      }
    } catch (err) {
      let errorMsg = "❌ Registration failed";
      if (err.response?.data?.detail) {
        errorMsg = err.response.data.detail;
      }
      setMessage(errorMsg);
      setMessageType("error");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Create Account</h1>
        <p style={styles.subtitle}>Join Financial Health AI</p>

        <form onSubmit={handleRegister}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email Address</label>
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
              placeholder="Enter password (min 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
            Register
          </button>
        </form>

        <p style={styles.link}>
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            style={{ color: "#667eea", cursor: "pointer", fontWeight: "600" }}
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
}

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
    marginBottom: "10px",
    fontSize: "24px",
    fontWeight: "600"
  },
  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: "30px",
    fontSize: "14px"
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
    backgroundColor: "#8b5cf6",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.3s"
  },
  link: {
    textAlign: "center",
    fontSize: "14px",
    color: "#666",
    marginTop: "20px"
  }
};

export default Register;
