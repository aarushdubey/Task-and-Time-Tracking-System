import React, { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, CheckSquare, LogOut } from 'lucide-react';

const Navbar = () => {
  const { logout, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItemClass = ({ isActive }) =>
    [
      "app-shell__nav-link",
      isActive ? "app-shell__nav-link--active" : "app-shell__nav-link--inactive",
    ].join(" ");

  return (
    <header className="app-shell__header content-panel">
      <div className="app-shell__header-inner">
        <div className="app-shell__brand-group">
          <Link to="/" className="app-shell__brand hover:opacity-80 transition block">TaskTrackPro</Link>

          <nav className="app-shell__nav app-shell__nav--desktop">
            <NavLink to="/dashboard" className={navItemClass} end>
              <LayoutDashboard className="app-shell__icon" />
              Dashboard
            </NavLink>
            <NavLink to="/tasks" className={navItemClass}>
              <CheckSquare className="app-shell__icon" />
              Tasks
            </NavLink>
          </nav>
        </div>

        <div className="app-shell__user-bar">
          <p className="app-shell__greeting">
            Hi, <span className="app-shell__greeting-name">{user?.username}</span>
          </p>

          <button
            type="button"
            className="button button--primary app-shell__logout-button"
            onClick={handleLogout}
          >
            <LogOut className="app-shell__icon" />
            Logout
          </button>
        </div>
      </div>

      <nav className="app-shell__nav app-shell__nav--mobile">
        <NavLink to="/dashboard" className={navItemClass} end>
          <LayoutDashboard className="app-shell__icon" />
          Dashboard
        </NavLink>
        <NavLink to="/tasks" className={navItemClass}>
          <CheckSquare className="app-shell__icon" />
          Tasks
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
