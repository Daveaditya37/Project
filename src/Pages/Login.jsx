import { useDispatch, useSelector } from "react-redux";
import { login } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../App.css"
export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, token } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    username: "kminchelle",
    password: "0lelplR",
  });

  // ✅ Redirect after login success
  useEffect(() => {
    if (token) {
      navigate("/products");
    }
  }, [token, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(form));
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2>Welcome Back</h2>
          <p>Sign in to your account</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="login-form"
          id="loginForm"
        >
          {/* USERNAME */}
          <div className="form-group">
            <div className="input-wrapper">
              <input
                type="text"
                id="username"
                name="username"
                placeholder="Username"
                value={form.username}
                onChange={(e) =>
                  setForm({ ...form, username: e.target.value })
                }
              />
              <span className="focus-border"></span>
            </div>
            <span className="error-message" id="emailError"></span>
          </div>

          {/* PASSWORD */}
          <div className="form-group">
            <div className="input-wrapper password-wrapper">
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Password"
                autoComplete="current-password"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />

              <button
                type="button"
                className="password-toggle"
                id="passwordToggle"
                aria-label="Toggle password visibility"
              >
                <span className="eye-icon"></span>
              </button>

              <span className="focus-border"></span>
            </div>
            <span className="error-message" id="passwordError"></span>
          </div>

          <div className="form-options">
            <label className="remember-wrapper">
              <input type="checkbox" id="remember" name="remember" />
              <span className="checkbox-label">
                <span className="checkmark"></span>
                Remember me
              </span>
            </label>
            <a className="forgot-password">Forgot password?</a>
          </div>

          <button type="submit" className="login-btn btn">
            <span className="btn-text">
              {loading ? "Loading..." : "Login"}
            </span>
            <span className="btn-loader"></span>
          </button>

          {error && <p style={{ color: "red" }}>{error}</p>}
        </form>

        <div className="divider">
          <span>or continue with</span>
        </div>

        <div className="social-login">
          <button type="button" className="social-btn google-btn">
            <span className="social-icon google-icon"></span>
            Google
          </button>
          <button type="button" className="social-btn github-btn">
            <span className="social-icon github-icon"></span>
            GitHub
          </button>
        </div>

        <div className="signup-link">
          <p>
            Don't have an account? <a href="#">Sign up</a>
          </p>
        </div>

        <div className="success-message" id="successMessage">
          <div className="success-icon">✓</div>
          <h3>Login Successful!</h3>
          <p>Redirecting to your dashboard...</p>
        </div>
      </div>
    </div>
  );
}
