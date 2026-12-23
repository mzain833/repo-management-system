import React, { useEffect, useMemo, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  FaBars,
  FaBell,
  FaChartLine,
  FaClipboardCheck,
  FaFileAlt,
  FaFolderOpen,
  FaHandsHelping,
  FaHome,
  FaPlus,
  FaSignOutAlt,
  FaTasks,
  FaTrophy,
  FaUser,
  FaUsers,
  FaTimes,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { notifications } from "../services/all";
import { connectSocket } from "../socket";
import { FILE_URL } from "../config";

const navigation = {
  student: [
    { label: "Overview", to: "/student/dashboard", icon: FaHome, section: "Workspace" },
    { label: "Discover projects", to: "/projects", icon: FaFolderOpen, section: "Workspace" },
    { label: "My projects", to: "/student/projects", icon: FaHandsHelping, section: "Workspace" },
    { label: "My tasks", to: "/student/tasks", icon: FaTasks, section: "Workspace" },
    { label: "Leaderboard", to: "/leaderboard", icon: FaTrophy, section: "Community" },
    { label: "Notifications", to: "/student/notifications", icon: FaBell, section: "Community" },
  ],
  manager: [
    { label: "Overview", to: "/manager/dashboard", icon: FaHome, section: "Workspace" },
    { label: "My projects", to: "/manager/projects", icon: FaFolderOpen, section: "Workspace" },
    { label: "Create project", to: "/manager/projects/new", icon: FaPlus, section: "Workspace" },
    { label: "Applications", to: "/manager/applications", icon: FaClipboardCheck, section: "Workspace" },
    { label: "Task board", to: "/manager/tasks", icon: FaTasks, section: "Workspace" },
    { label: "Project analytics", to: "/manager/analytics", icon: FaChartLine, section: "Insights" },
    { label: "Notifications", to: "/notifications", icon: FaBell, section: "Insights" },
  ],
  admin: [
    { label: "Overview", to: "/admin/dashboard", icon: FaHome, section: "Platform" },
    { label: "User management", to: "/admin/users", icon: FaUsers, section: "Platform" },
    { label: "All projects", to: "/admin/projects", icon: FaFolderOpen, section: "Platform" },
    { label: "Reports", to: "/admin/reports", icon: FaFileAlt, section: "Insights" },
    { label: "Notifications", to: "/notifications", icon: FaBell, section: "Insights" },
  ],
};

const pageTitles = [
  [/\/student\/dashboard/, "Overview"], [/\/student\/projects/, "My projects"],
  [/\/student\/tasks/, "My tasks"], [/\/student\/notifications/, "Notifications"],
  [/\/leaderboard/, "Leaderboard"], [/\/manager\/dashboard/, "Overview"],
  [/\/manager\/projects\/new/, "Create project"], [/\/manager\/projects\/[^/]+\/edit/, "Edit project"],
  [/\/manager\/projects/, "My projects"], [/\/manager\/applications/, "Applications"],
  [/\/manager\/tasks/, "Task board"], [/\/manager\/analytics/, "Project analytics"],
  [/\/admin\/dashboard/, "Platform overview"], [/\/admin\/users/, "User management"],
  [/\/admin\/projects/, "Project approvals"], [/\/admin\/reports/, "Reports"], [/\/notifications/, "Notifications"], [/\/profile/, "Your profile"],
  [/\/projects\/[^/]+/, "Project details"], [/\/projects/, "Discover projects"],
];

function getInitials(name = "Member") {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function UserAvatar({ user, className = "" }) {
  return (
    <span className={`avatar ${className}`}>
      {user?.profilePicture ? <img src={FILE_URL(user.profilePicture)} alt="" /> : getInitials(user?.name)}
    </span>
  );
}

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const role = user?.role || "student";
  const items = navigation[role] || navigation.student;
  const currentTitle = useMemo(
    () => pageTitles.find(([pattern]) => pattern.test(location.pathname))?.[1] || "Workspace",
    [location.pathname]
  );
  const groupedItems = useMemo(
    () => items.reduce((groups, item) => {
      (groups[item.section] ||= []).push(item);
      return groups;
    }, {}),
    [items]
  );

  useEffect(() => {
    let active = true;
    notifications.list()
      .then((response) => {
        if (active) setUnread(response.data.filter((item) => !item.read).length);
      })
      .catch(() => {});

    const socket = connectSocket(user?._id);
    const handleNotification = () => setUnread((count) => count + 1);
    socket?.on("notification", handleNotification);
    return () => {
      active = false;
      socket?.off("notification", handleNotification);
    };
  }, [user?._id]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [drawerOpen]);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <div className="app-shell">
      <aside id="app-sidebar" className={`sidebar ${drawerOpen ? "open" : ""}`} aria-label="Main navigation">
        <div className="sidebar-head">
          <NavLink to="/" className="brand brand-sidebar" onClick={closeDrawer}>
            <span className="brand-mark"><FaHandsHelping /></span>
            <span>Impact<span className="brand-accent">Hub</span></span>
          </NavLink>
          <button className="sidebar-close" type="button" onClick={closeDrawer} aria-label="Close navigation"><FaTimes /></button>
        </div>

        <div className="sidebar-profile">
          <UserAvatar user={user} className="avatar-sidebar" />
          <div className="sidebar-profile-copy">
            <strong title={user?.name}>{user?.name || "Community member"}</strong>
            <span>{role === "manager" ? "Project manager" : role === "admin" ? "Platform admin" : "Student / volunteer"}</span>
          </div>
          <span className="presence-dot" aria-label="Account active" />
        </div>

        <nav className="sidebar-nav">
          {Object.entries(groupedItems).map(([section, links]) => (
            <div className="nav-section" key={section}>
              <p className="nav-section-label">{section}</p>
              {links.map(({ label, to, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/manager/projects" || to === "/projects"}
                  onClick={closeDrawer}
                  className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
                >
                  <Icon className="sidebar-link-icon" aria-hidden="true" />
                  <span>{label}</span>
                  {label === "Notifications" && unread > 0 && <span className="nav-count">{unread > 9 ? "9+" : unread}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom-card">
          <div className="sidebar-bottom-icon"><FaHandsHelping /></div>
          <strong>Small actions. Lasting impact.</strong>
          <span>Every contribution moves a community forward.</span>
        </div>

        <div className="sidebar-footer">
          <NavLink to="/profile" className="sidebar-link profile-link" onClick={closeDrawer}>
            <FaUser className="sidebar-link-icon" /><span>My profile</span>
          </NavLink>
          <button className="sidebar-link logout-link" type="button" onClick={logout}>
            <FaSignOutAlt className="sidebar-link-icon" /><span>Sign out</span>
          </button>
          <span className="sidebar-version">IMPACTHUB · COMMUNITY PLATFORM</span>
        </div>
      </aside>

      {drawerOpen && <button className="sidebar-backdrop" type="button" onClick={closeDrawer} aria-label="Close navigation" />}

      <div className="main-shell">
        <header className="topbar">
          <div className="topbar-leading">
            <button className="mobile-menu" type="button" onClick={() => setDrawerOpen(true)} aria-label="Open navigation" aria-controls="app-sidebar" aria-expanded={drawerOpen}>
              <FaBars />
            </button>
            <div className="topbar-heading">
              <span className="topbar-kicker">YOUR COMMUNITY WORKSPACE</span>
              <h1>{currentTitle}</h1>
            </div>
          </div>
          <div className="top-actions">
            <span className="workspace-status"><span /> Workspace active</span>
            <NavLink
              to={role === "student" ? "/student/notifications" : "/notifications"}
              className="notification-button"
              aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
            >
              <FaBell />
              {unread > 0 && <span className="notification-count">{unread > 9 ? "9+" : unread}</span>}
            </NavLink>
            <NavLink to="/profile" className="topbar-user" aria-label="Open your profile">
              <UserAvatar user={user} className="avatar-topbar" />
              <span className="topbar-user-copy"><strong>{user?.name || "Member"}</strong><small>{role}</small></span>
            </NavLink>
          </div>
        </header>
        <main className="content page-content" key={location.pathname}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
