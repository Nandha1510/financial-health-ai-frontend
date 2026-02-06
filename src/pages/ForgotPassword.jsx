import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // success | error | info
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email) {
      setMessage("❌ Please enter your email address");
      setMessageType("error");
      return;
    }

    // In a real app, this would call your backend
    // For now, we'll simulate the password reset flow
    setMessage("📧 Password reset link has been sent to your email. Please check your inbox and spam folder.");
    setMessageType("success");
    setSubmitted(true);

    setTimeout(() => {
      navigate("/login");
    }, 3000);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Reset Password</h1>
        <p style={styles.subtitle}>Enter your email to receive a password reset link</p>

        {!submitted ? (
          <form onSubmit={handleReset}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Email Address</label>
              <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
              Send Reset Link
            </button>
          </form>
        ) : (
          <div style={{...styles.message, backgroundColor: "#dcfce7", color: "#166534", borderLeft: "4px solid #16a34a", textAlign: "center"}}>
            <p style={{marginBottom: "10px"}}>✅ {message}</p>
            <p style={{fontSize: "12px"}}>Redirecting to login...</p>
          </div>
        )}

        <p style={styles.link}>
          <span
            onClick={() => navigate("/login")}
            style={{ color: "#667eea", cursor: "pointer", fontWeight: "600" }}
          >
            ← Back to Login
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
    backgroundColor: "#f59e0b",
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

export default ForgotPassword;
