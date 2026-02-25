import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaUser, FaLock, FaEnvelope } from "react-icons/fa";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (isLogin) {
      navigate("/dashboard");
    } else {
      setIsLogin(true);
      setUsername("");
      setPassword("");
      setFullName("");
    }
  };

  return (
    <div style={styles.pageContainer}>
      {/* 🖼️ Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/assets/maxresdefault.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.6)",
          zIndex: 0,
        }}
      ></div>

      {/* Dark Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0, 0, 0, 0.65)",
          zIndex: 1,
        }}
      ></div>

      {/* 💠 Card */}
      <motion.div
        key={isLogin ? "login" : "signup"}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.5 }}
        style={styles.card}
      >
        <h2 style={styles.title}>
          {isLogin ? "Welcome Back " : "Create Account ✨"}
        </h2>

        <AnimatePresence mode="wait">
          <motion.form
            key={isLogin ? "loginForm" : "signupForm"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            style={styles.form}
            onSubmit={handleSubmit}
          >
            {!isLogin && (
              <div style={styles.inputWrapper}>
                <FaUser style={styles.icon} />
                <input
                  type="text"
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  style={styles.input}
                />
              </div>
            )}

            <div style={styles.inputWrapper}>
              <FaEnvelope style={styles.icon} />
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={styles.input}
              />
            </div>

            <div style={styles.inputWrapper}>
              <FaLock style={styles.icon} />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
              />
            </div>

            {error && <p style={styles.error}>{error}</p>}

            <button type="submit" style={styles.button}>
              {isLogin ? "Login" : "Sign Up"}
            </button>
          </motion.form>
        </AnimatePresence>

        <p style={styles.switchText}>
          {isLogin ? "Don’t have an account?" : "Already registered?"}{" "}
          <span
            onClick={() => setIsLogin(!isLogin)}
            style={styles.switchLink}
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
      </motion.div>
    </div>
  );
};

const styles = {
  pageContainer: {
    height: "100vh",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    fontFamily: "Poppins, sans-serif",
  },
  card: {
    width: "350px",
    padding: "40px 30px",
    borderRadius: "20px",
    background: "rgba(10, 10, 25, 0.8)",
    boxShadow: "0 0 25px rgba(0, 255, 255, 0.4)",
    backdropFilter: "blur(12px)",
    color: "#fff",
    zIndex: 2,
    textAlign: "center",
    boxSizing: "border-box",
  },
  title: {
    fontSize: "1.8rem",
    marginBottom: "25px",
    fontWeight: "600",
    background: "linear-gradient(90deg, #00ffff, #0077ff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "100%",
  },
  inputWrapper: {
    position: "relative",
    width: "100%",
  },
  icon: {
    position: "absolute",
    top: "50%",
    left: "12px",
    transform: "translateY(-50%)",
    color: "#00ffff",
  },
  input: {
    width: "100%",
    padding: "12px 15px 12px 40px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    background: "rgba(255, 255, 255, 0.1)",
    color: "#fff",
    fontSize: "1rem",
    transition: "0.3s",
    boxSizing: "border-box",
  },
  button: {
    background: "linear-gradient(90deg, #00ffff, #0077ff)",
    color: "#000",
    fontWeight: "600",
    border: "none",
    borderRadius: "30px",
    padding: "12px 0",
    cursor: "pointer",
    marginTop: "10px",
    transition: "0.4s",
    width: "100%",
  },
  switchText: { marginTop: "20px", color: "#ccc", fontSize: "0.9rem" },
  switchLink: {
    color: "#00ffff",
    cursor: "pointer",
    textDecoration: "underline",
  },
  error: {
    color: "#ff4d4d",
    fontSize: "0.9rem",
    marginTop: "5px",
  },
};

export default AuthPage;
