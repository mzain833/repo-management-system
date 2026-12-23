import React, { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { FaArrowRight, FaBars, FaHandsHelping, FaSignOutAlt, FaTimes } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

export default function PublicLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const dashboardPath = user?.role === "admin" ? "/admin/dashboard" : user?.role === "manager" ? "/manager/dashboard" : "/student/dashboard";

  useEffect(() => setMenuOpen(false), [location.pathname]);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <div className="public-site">
      <header className="public-header">
        <div className="public-header-inner">
          <Link className="brand" to="/" aria-label="ImpactHub home">
            <span className="brand-mark"><FaHandsHelping /></span>
            <span>Impact<span className="brand-accent">Hub</span></span>
          </Link>
          <button className="public-menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
          <nav className={`public-nav ${menuOpen ? "is-open" : ""}`} aria-label="Public navigation">
            <NavLink to="/projects" className={({ isActive }) => `public-nav-link${isActive ? " active" : ""}`}>Explore projects</NavLink>
            {user ? (
              <>
                <Link className="public-nav-link" to={dashboardPath}>Workspace</Link>
                <button className="public-signout" type="button" onClick={logout}><FaSignOutAlt /> Sign out</button>
              </>
            ) : (
              <>
                <Link className="public-nav-link" to="/login">Sign in</Link>
                <Link className="btn btn-primary public-join-btn" to="/register">Join the community <FaArrowRight /></Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <Outlet />
      <footer className="public-footer">
        <div className="container public-footer-inner">
          <div className="footer-brand-wrap">
            <Link className="brand footer-brand" to="/"><span className="brand-mark"><FaHandsHelping /></span><span>Impact<span className="brand-accent">Hub</span></span></Link>
            <p>Helping people turn shared purpose into measurable community impact.</p>
          </div>
          <div className="footer-meta">
            <span>Saylani Community Impact Platform</span>
            <small>Built for collaboration, service and growth.</small>
          </div>
        </div>
      </footer>
      {menuOpen && <button type="button" className="public-menu-backdrop" onClick={() => setMenuOpen(false)} aria-label="Close menu" />}
    </div>
  );
}
