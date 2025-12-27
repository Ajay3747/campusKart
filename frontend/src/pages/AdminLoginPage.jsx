import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000/api/auth";
const ADMIN_USERNAME = "admin@kongu";
const ADMIN_PASSWORD = "kongu_admin_012";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success" or "error"
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const login = async () => {
    if (!username || !password) {
      setMessageType("error");
      setMessage("Please enter username and password");
      return;
    }

    // Client-side validation for admin credentials
    if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
      setMessageType("error");
      setMessage("Invalid Username or Password");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, userType: "admin" })
      });

      const data = await response.json();

      if (response.ok) {
        setMessageType("success");
        setMessage("Admin Login Successful!");
        localStorage.setItem("token", data.token);
        localStorage.setItem("userId", data.userId);
        localStorage.setItem("isAdmin", "true");

        // Fetch and store user data after login
        const userResponse = await fetch(`${API_URL.replace('/auth', '')}/user/${data.userId}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${data.token}`
          }
        }).catch(() => null);

        if (userResponse?.ok) {
          const userData = await userResponse.json();
          localStorage.setItem('userData', JSON.stringify(userData));
        }

        setTimeout(() => navigate("/admin-dashboard"), 700);
      } else {
        setMessageType("error");
        setMessage(data.message || "Invalid Username or Password");
      }
    } catch (error) {
      setMessageType("error");
      setMessage("Server Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const hasValue = (val) => val && val.length > 0;

  const renderInputField = (label, value, setter, type = "text") => (
    <div key={label} className="mb-4 relative">
      <input
        type={type}
        value={value}
        onChange={(e) => setter(e.target.value)}
        onKeyPress={(e) => e.key === "Enter" && login()}
        placeholder=""
        className="w-full p-3 rounded-xl bg-white/10 border border-white/10 text-white focus:outline-none peer"
      />
      <label
        className={`absolute left-4 top-1/2 -translate-y-1/2 text-white/60 transition-all duration-200 pointer-events-none
          ${hasValue(value) ? "opacity-0" : ""}`}
      >
        {label}
      </label>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#070b18] text-white">
      <div className="w-[400px] bg-white/5 border border-white/10 p-10 rounded-2xl backdrop-blur-md shadow-2xl animate-fadeIn">

        {/* Admin Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🔐</div>
          <h1 className="text-3xl font-bold text-[#facc15]">Admin Portal</h1>
          <p className="text-white/50 text-sm mt-2">Authorized Access Only</p>
        </div>

        {/* Input Fields */}
        {renderInputField("Username", username, setUsername)}
        {renderInputField("Password", password, setPassword, "password")}

        {/* Login Button */}
        <button
          onClick={login}
          disabled={loading}
          className="w-full p-3 mt-6 text-lg font-bold bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 transition disabled:opacity-50 shadow-lg"
        >
          {loading ? "Processing..." : "Admin Login"}
        </button>

        {/* Message */}
        {message && (
          <p className={`text-center mt-4 font-medium ${messageType === "success" ? "text-green-400" : "text-red-400"}`}>
            {message}
          </p>
        )}

        {/* Back to User Login */}
        <div className="mt-6 pt-6 border-t border-white/10">
          <p className="text-center text-white/60 text-sm mb-3">Not an admin?</p>
          <button
            onClick={() => navigate("/")}
            className="w-full p-2 text-white/70 hover:text-white transition font-semibold border border-white/20 rounded-lg hover:bg-white/5"
          >
            Back to User Login
          </button>
        </div>
      </div>
    </div>
  );
}
