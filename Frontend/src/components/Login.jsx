import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginService } from "../services/adminservices";
import "./login.css"; // 👈 create this CSS file in same folder

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

 const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const response = await loginService(email, password);

    // ✅ save token and user
    const token = response.data.token;  
    const user = response.data.user;

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    console.log("Saved token:", token);

    // ✅ Redirect based on role
    if (user.role === "admin") {
      navigate("/adminDashbord");
    } else if (user.role === "normaluser") {
      navigate("/userDashboard");
    } else if (user.role === "storeowner") {
      navigate("/storeDashboard");
    } else {
      navigate("/");
    }
  } catch (err) {
    setError(err.response?.data?.message || "Login failed ❌");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="login-wrapper">
      <div className="login-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
          <br />
          <p>
            <Link to="/signUpUser">SignUp</Link>
          </p>
        </form>

        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
};

export default Login;
