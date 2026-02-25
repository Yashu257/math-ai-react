import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const IntroPage = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    const container = document.querySelector(".intro-container");
    container.classList.add("fade-out");
    setTimeout(() => {
      navigate("/auth");
    }, 800); // small fade-out delay
  };

  return (
    <div className="intro-container" style={styles.body}>
      {/* 🌌 Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="background-video"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
        }}
      >
        <source src="/assets/bg.mp4" type="video/mp4" />
      </video>

      {/* 🖤 Transparent overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0, 0, 0, 0.45)",
          zIndex: 1,
        }}
      ></div>

      {/* 💫 Floating gradient orbs */}
      <div style={{ ...styles.orb1, zIndex: 2 }}></div>
      <div style={{ ...styles.orb2, zIndex: 2 }}></div>

      {/* 🌈 Main animated text */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        style={{ ...styles.container, zIndex: 3, position: "relative" }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          style={styles.title}
        >
          Math AI – Your Smart Assistant
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          style={styles.subtitle}
        >
          Where AI meets mathematics
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          style={styles.button}
          onClick={handleStart}
        >
          Start
        </motion.button>
      </motion.div>

      {/* 🧠 Animations */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) scale(1); }
          100% { transform: translateY(-40px) scale(1.1); }
        }
        .fade-out {
          opacity: 0;
          transition: opacity 0.8s ease;
        }
      `}</style>
    </div>
  );
};

const styles = {
  body: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
    overflow: "hidden",
    position: "relative",
    flexDirection: "column",
    textAlign: "center",
  },
  container: { zIndex: 3 },
  orb1: {
    position: "absolute",
    width: "350px",
    height: "350px",
    background: "#ff00cc",
    borderRadius: "50%",
    top: "15%",
    left: "15%",
    filter: "blur(100px)",
    opacity: 0.3,
    animation: "float 10s ease-in-out infinite alternate",
  },
  orb2: {
    position: "absolute",
    width: "450px",
    height: "450px",
    background: "#00ffff",
    borderRadius: "50%",
    bottom: "10%",
    right: "10%",
    filter: "blur(120px)",
    opacity: 0.3,
    animation: "float 10s ease-in-out infinite alternate 2s",
  },
  title: {
    fontSize: "2.8rem",
    fontWeight: 700,
    color: "#ffffff",
    textShadow: "0 0 20px rgba(0,0,0,0.8)",
    marginBottom: "15px",
  },
  subtitle: {
    fontSize: "1.2rem",
    color: "#f0f0f0",
    marginBottom: "40px",
    textShadow: "0 0 15px rgba(0,0,0,0.8)",
  },
  button: {
    background: "linear-gradient(90deg, #ff00cc, #3333ff)",
    color: "#fff",
    border: "none",
    borderRadius: "40px",
    padding: "12px 50px",
    fontSize: "1.1rem",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 0 25px rgba(255, 0, 255, 0.4)",
    transition: "all 0.4s ease",
  },
};

export default IntroPage;
