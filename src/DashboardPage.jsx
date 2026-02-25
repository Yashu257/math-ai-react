// src/DashboardPage.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaBars, FaTimes, FaRobot, FaCog, FaUser, FaSignOutAlt, FaIdBadge } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const team = [
  {
    name: "K.Yashwanth",
    role: "Frontend & Backend Developer",
    github: "https://github.com/Yashu257",
    linkedin: "https://www.linkedin.com/in/yashwanth-k-172776299/",
    twitter: "",
    avatar: "/assets/my.jpg",
  },
  {
    name: "Prabhu Teja",
    role: "Backend Developer",
    github: "",
    linkedin: "https://www.linkedin.com/in/prabhu-teja-29a484338/",
    twitter: "",
    avatar: "/assets/prabhu.jpg",
  },
  {
    name: "Navkesh",
    role: "Backend Developer",
    github: "",
    linkedin: "https://www.linkedin.com/in/navkesh-marani-bb4765211",
    twitter: "https://x.com/navkeshm?t=1B-rboqKH9jymgkhNaWqvw&s=09",
    avatar: "/assets/navkesh.jpg",
  },
  {
    name: "Sri Vaishnavi",
    role: "Machine Learning Engineer",
    github: "https://github.com/srivaishnavi-943",
    linkedin: "https://www.linkedin.com/in/sri-vaishnavi-reddy-8342b2215/",
    twitter: "",
    avatar: "/assets/23.jpg",
  },
  {
    name: "Vineeth",
    role: "Machine Learning Engineer",
    github: "https://github.com/sesha-vineeth-1",
    linkedin: "https://www.linkedin.com/in/sesha-vineeth-yenduri-0b6bb7269?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    twitter: "https://x.com/vinee887?t=Ms1mDIP6qvas0E7IeGcPiA&s=08 ",
    avatar: "/assets/vinnet.jpg",
  },
];

const DashboardPage = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const navigate = useNavigate();

  const goChatbot = () => navigate("/chatbot");
  const themeStyles = darkMode ? darkTheme : lightTheme;

  return (
    <div style={{ ...styles.page, ...themeStyles.page }}>
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        style={{ ...styles.sidebar, ...themeStyles.sidebar }}
      >
        <div style={styles.sidebarTop}>
          <div style={styles.brand}>
            <div style={styles.logoCircle}>M</div>
            {!collapsed && <div style={{ marginLeft: 12, ...styles.brandText }}>Math AI</div>}
          </div>

          <button
            aria-label="toggle"
            onClick={() => setCollapsed(!collapsed)}
            style={styles.iconBtn}
          >
            {collapsed ? <FaBars /> : <FaTimes />}
          </button>
        </div>

        <nav style={styles.nav}>
          <SidebarButton icon={<FaIdBadge />} label="Dashboard" collapsed={collapsed} active />
          <SidebarButton icon={<FaRobot />} label="Chatbot" collapsed={collapsed} onClick={goChatbot} />
          <SidebarButton icon={<FaUser />} label="Profile" collapsed={collapsed} />
          <SidebarButton icon={<FaCog />} label="Settings" collapsed={collapsed} />
          <SidebarButton icon={<FaSignOutAlt />} label="Logout" collapsed={collapsed} onClick={() => navigate("/auth")} />
        </nav>

        <div style={{ marginTop: "auto", padding: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <label style={{ color: themeStyles.text.color, fontSize: 13 }}>
              {collapsed ? "Theme" : "Toggle theme"}
            </label>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
              style={{ transform: "scale(1.1)", cursor: "pointer" }}
            />
          </div>
        </div>
      </motion.aside>

      {/* Main content */}
      <main style={{ ...styles.main, ...themeStyles.main }}>
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={styles.header}
        >
          <div>
            <h2 style={{ margin: 0 }}>Welcome back, Yashwanth </h2>
            <p style={{ margin: 0, opacity: 0.8 }}>Ready to explore Math AI?</p>
          </div>

          <button onClick={goChatbot} style={{ ...styles.primaryBtn }}>
            Start Chatbot
          </button>
        </motion.header>

        <section style={styles.contentGrid}>
          {/* Profile Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ ...styles.card, ...themeStyles.card, flex: 1 }}
          >
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <img
                src="/assets/my.jpg"
                alt="avatar"
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  objectFit: "cover",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.4)",
                  border: "3px solid #00e5ff",
                }}
              />
              <div>
                <h3 style={{ margin: 0 }}>K. Yashwanth</h3>
                <p style={{ margin: 0, opacity: 0.8 }}>Frontend & Backend Developer</p>
                <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                  <a href="https://github.com/Yashu257" target="_blank" rel="noreferrer" style={styles.iconLink}>
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/yashwanth-k-172776299/"
                    target="_blank"
                    rel="noreferrer"
                    style={styles.iconLink}
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 18, display: "flex", gap: 8 }}>
              <button style={styles.ghostBtn}>Edit Profile</button>
              <button style={styles.ghostBtn}>Change Password</button>
            </div>
          </motion.div>

          {/* Team & Credentials Section (Scrollable with Sticky Header) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              ...styles.card,
              ...themeStyles.card,
              flex: 1.5,
              maxHeight: "400px",
              overflowY: "auto",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              scrollBehavior: "smooth",
              position: "relative",
            }}
          >
            <h4
              style={{
                marginTop: 0,
                textAlign: "center",
                position: "sticky",
                top: 0,
                background: "rgba(10,10,25,0.95)",
                padding: "10px 0",
                fontSize: "18px",
                fontWeight: "600",
                borderBottom: "2px solid rgba(0,255,255,0.3)",
                zIndex: 2,
                borderRadius: "8px 8px 0 0",
              }}
            >
              Team & Credentials
            </h4>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 20,
                paddingTop: 10,
              }}
            >
              {team.map((m, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    padding: 14,
                    borderRadius: 14,
                    background: themeStyles.panelBackground,
                    backdropFilter: "blur(8px)",
                    transition: "0.3s",
                  }}
                >
                  <img
                    src={m.avatar}
                    alt={m.name}
                    style={{
                      width: 110,
                      height: 110,
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "3px solid #00e5ff",
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 17 }}>{m.name}</div>
                    <div style={{ fontSize: 13, opacity: 0.8 }}>{m.role}</div>
                    <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                      {m.github ? (
                        <a href={m.github} target="_blank" rel="noreferrer" style={styles.linkBtn}>
                          GitHub
                        </a>
                      ) : (
                        <span style={styles.muted}>Git</span>
                      )}
                      {m.linkedin ? (
                        <a href={m.linkedin} target="_blank" rel="noreferrer" style={styles.linkBtn}>
                          LinkedIn
                        </a>
                      ) : (
                        <span style={styles.muted}>In</span>
                      )}
                      {m.twitter ? (
                        <a href={m.twitter} target="_blank" rel="noreferrer" style={styles.linkBtn}>
                          Twitter
                        </a>
                      ) : (
                        <span style={styles.muted}>Tw</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
};

const SidebarButton = ({ icon, label, collapsed, onClick, active }) => (
  <button
    onClick={onClick}
    style={{
      ...styles.sidebarButton,
      background: active ? "rgba(255,255,255,0.06)" : "transparent",
    }}
  >
    <div style={{ fontSize: 18 }}>{icon}</div>
    {!collapsed && <div style={{ marginLeft: 12 }}>{label}</div>}
  </button>
);

const darkTheme = {
  page: { background: "linear-gradient(180deg,#060617,#0b0b18)", color: "#e9f0ff" },
  sidebar: { background: "linear-gradient(180deg,#050416,#0b0b18)" },
  panelBackground: "rgba(255,255,255,0.05)",
  text: { color: "#e9f0ff" },
};

const lightTheme = {
  page: { background: "linear-gradient(180deg,#f6fafc,#eef8ff)", color: "#091125" },
  sidebar: { background: "linear-gradient(180deg,#ffffff,#f0f7ff)" },
  panelBackground: "rgba(0,0,0,0.03)",
  text: { color: "#091125" },
};

const styles = {
  page: { height: "100vh", display: "flex", width: "100%", fontFamily: "Poppins, sans-serif" },
  sidebar: { display: "flex", flexDirection: "column", padding: 16, minWidth: 72, boxSizing: "border-box" },
  sidebarTop: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  brand: { display: "flex", alignItems: "center" },
  brandText: { fontWeight: 700, fontSize: 18 },
  logoCircle: {
    width: 44,
    height: 44,
    borderRadius: 10,
    background: "linear-gradient(90deg,#7b00ff,#00e5ff)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    color: "#fff",
  },
  iconBtn: { background: "transparent", border: "none", color: "inherit", fontSize: 18, cursor: "pointer" },
  nav: { display: "flex", flexDirection: "column", gap: 8, marginTop: 8 },
  sidebarButton: { display: "flex", alignItems: "center", gap: 12, padding: "10px 8px", borderRadius: 10, color: "inherit", border: "none", cursor: "pointer", textAlign: "left" },
  main: { flex: 1, padding: 28, overflowY: "auto" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  contentGrid: { display: "flex", gap: 20, alignItems: "flex-start" },
  card: { padding: 20, borderRadius: 14, backdropFilter: "blur(8px)" },
  primaryBtn: { background: "linear-gradient(90deg,#00ffff,#0077ff)", border: "none", padding: "10px 18px", borderRadius: 10, color: "#031024", fontWeight: 700, cursor: "pointer" },
  ghostBtn: { background: "transparent", border: "1px solid rgba(255,255,255,0.1)", padding: "8px 12px", borderRadius: 10, color: "inherit", cursor: "pointer" },
  iconLink: { textDecoration: "none", color: "#00e5ff", fontWeight: 600 },
  linkBtn: { fontSize: 12, padding: "6px 8px", borderRadius: 6, background: "#0f1724", color: "#fff", textDecoration: "none" },
  muted: { opacity: 0.5, fontSize: 12 },
};

export default DashboardPage;
