import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(''), 4000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError('');
      await login(formData);
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-page__card">
        <div className="auth-page__brand-panel">
          <Link to="/" className="auth-page__eyebrow hover:text-white transition inline-block">TaskTrackPro</Link>
          <h1 className="auth-page__headline">
            Track tasks, time, and progress in one simple place.
          </h1>
          <p className="auth-page__description">
            Log in to manage tasks, record time spent, and monitor your work through a clean
            dashboard.
          </p>
        </div>

        <div className="auth-page__content">
          <Link to="/" className="auth-page__mobile-brand hover:opacity-80 transition block mb-4">TaskTrackPro</Link>
          <h2 className="auth-page__title">Login</h2>
          <p className="auth-page__subtitle">Enter your email and password to continue.</p>

          {error && (
            <div className="auth-page__message message-banner message-banner--error">
              {error}
            </div>
          )}

          <form className="auth-page__form" onSubmit={handleSubmit}>
            <div>
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="auth-page__submit button button--primary"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="auth-page__footer">
            Don't have an account?{" "}
            <Link to="/register" className="auth-page__footer-link">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
