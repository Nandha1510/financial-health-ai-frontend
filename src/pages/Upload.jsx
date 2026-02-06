import React, { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";

const Upload = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const validTypes = [".csv", ".xlsx", ".pdf"];
      const fileExt = "." + selectedFile.name.split(".").pop().toLowerCase();
      
      if (!validTypes.includes(fileExt)) {
        setMessage("Invalid file type. Please upload CSV, XLSX, or PDF");
        setMessageType("error");
        setFile(null);
        return;
      }
      
      setFile(selectedFile);
      setMessage(`Selected: ${selectedFile.name}`);
      setMessageType("info");
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file first");
      setMessageType("error");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await API.post("/upload/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      
      setMessage("✅ File uploaded and parsed successfully!");
      setMessageType("success");
      setPreview(response.data.preview || "File processed");
    } catch (error) {
      const errorMsg = error.response?.data?.detail || error.message || "Upload failed";
      setMessage(`❌ Error: ${errorMsg}`);
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Navbar />
        <div style={{ padding: 20 }}>
          <h2>📤 Upload Financial Data</h2>
          <p style={{ color: "#666" }}>
            Upload CSV, XLSX, or PDF files containing your financial statements
          </p>

          <div style={{
            marginTop: 20,
            background: "#f9f9f9",
            padding: 30,
            borderRadius: 8,
            border: "2px dashed #3b82f6",
            textAlign: "center"
          }}>
            <div style={{ marginBottom: 20 }}>
              <input
                type="file"
                onChange={handleFileChange}
                accept=".csv,.xlsx,.pdf"
                style={{
                  padding: 10,
                  border: "1px solid #ddd",
                  borderRadius: 6,
                  width: "100%"
                }}
              />
            </div>

            <button
              onClick={handleUpload}
              disabled={loading || !file}
              style={{
                padding: "12px 24px",
                background: loading ? "#999" : "#3b82f6",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: loading ? "not-allowed" : "pointer",
                fontSize: "16px",
                fontWeight: "bold"
              }}
            >
              {loading ? "⏳ Uploading..." : "📤 Upload"}
            </button>
          </div>

          {message && (
            <div style={{
              marginTop: 20,
              padding: 15,
              borderRadius: 6,
              background: messageType === "success" ? "#d4edda" : messageType === "error" ? "#f8d7da" : "#e7f3ff",
              color: messageType === "success" ? "#155724" : messageType === "error" ? "#721c24" : "#004085",
              border: `1px solid ${messageType === "success" ? "#c3e6cb" : messageType === "error" ? "#f5c6cb" : "#bee5eb"}`
            }}>
              {message}
            </div>
          )}

          {preview && (
            <div style={{
              marginTop: 20,
              background: "#fff",
              padding: 15,
              borderRadius: 8,
              border: "1px solid #ddd"
            }}>
              <h4>📋 File Preview:</h4>
              <pre style={{
                background: "#f5f5f5",
                padding: 10,
                borderRadius: 4,
                maxHeight: 300,
                overflow: "auto",
                whiteSpace: "pre-wrap",
                wordWrap: "break-word"
              }}>
                {typeof preview === "string" ? preview : JSON.stringify(preview, null, 2)}
              </pre>
            </div>
          )}

          <div style={{ marginTop: 30, background: "#f0f7ff", padding: 15, borderRadius: 8 }}>
            <h4>📝 Supported Formats:</h4>
            <ul style={{ marginLeft: 20, color: "#666" }}>
              <li><strong>CSV:</strong> Comma-separated values (Excel export)</li>
              <li><strong>XLSX:</strong> Excel spreadsheet files</li>
              <li><strong>PDF:</strong> Text-based PDF documents</li>
            </ul>
            <p style={{ color: "#999", fontSize: "12px", marginTop: 10 }}>
              💡 Tip: Ensure your file contains financial data like revenue, expenses, assets, and liabilities
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;
