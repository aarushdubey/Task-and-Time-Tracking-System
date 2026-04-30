import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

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
      setSuccessMessage('');
      const response = await register(formData);
      setSuccessMessage(response.message || 'Account created successfully!');
      setFormData({ username: "", email: "", password: "" });

      setTimeout(() => {
        navigate('/login');
      }, 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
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
            Create an account and start managing your work better.
          </h1>
          <p className="auth-page__description">
            Save tasks, record time spent, and follow progress using a simple dashboard.
          </p>
        </div>

        <div className="auth-page__content">
          <Link to="/" className="auth-page__mobile-brand hover:opacity-80 transition block mb-4">TaskTrackPro</Link>
          <h2 className="auth-page__title">Sign Up</h2>
          <p className="auth-page__subtitle">Create your account to begin using the system.</p>

          {error && (
            <div className="auth-page__message message-banner message-banner--error">
              {error}
            </div>
          )}

          {successMessage && (
            <div className="auth-page__message message-banner message-banner--success">
              {successMessage}
            </div>
          )}

          <form className="auth-page__form" onSubmit={handleSubmit}>
            <div>
              <label className="form-label">Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your username"
                required
              />
            </div>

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
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="auth-page__footer">
            Already have an account?{" "}
            <Link to="/login" className="auth-page__footer-link">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
