// src/ChatbotPage.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FaPlus,
  FaSearch,
  FaRegStar,
  FaStar,
  FaTrashAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

// localStorage keys
const LS_CHATS = "mathai_chats_v1";
const LS_LIBRARY = "mathai_library_v1";
const LS_SIDEBAR = "mathai_sidebar_collapsed_v1";

const ChatbotPage = ({ darkMode = true }) => {
  // load from localStorage or defaults
  const [chats, setChats] = useState(() => {
    try {
      const raw = localStorage.getItem(LS_CHATS);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      {
        id: Date.now(),
        name: "New Chat 1",
        createdAt: Date.now(),
        messages: [{ from: "bot", text: "Welcome to Math AI — ask me anything!" }],
      },
    ];
  });

  const [library, setLibrary] = useState(() => {
    try {
      const raw = localStorage.getItem(LS_LIBRARY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try {
      const raw = localStorage.getItem(LS_SIDEBAR);
      return raw ? JSON.parse(raw) : false;
    } catch {
      return false;
    }
  });

  const [activeChatId, setActiveChatId] = useState(() =>
    chats.length ? chats[chats.length - 1].id : null
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [inputText, setInputText] = useState("");
  const messagesRef = useRef(null);

  // autosave
  useEffect(() => {
    localStorage.setItem(LS_CHATS, JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    localStorage.setItem(LS_LIBRARY, JSON.stringify(library));
  }, [library]);

  useEffect(() => {
    localStorage.setItem(LS_SIDEBAR, JSON.stringify(sidebarCollapsed));
  }, [sidebarCollapsed]);

  // active chat
  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeChatId) || chats[0] || null,
    [chats, activeChatId]
  );

  // scroll down on new messages
  useEffect(() => {
    if (messagesRef.current)
      messagesRef.current.scrollTo({
        top: messagesRef.current.scrollHeight,
        behavior: "smooth",
      });
  }, [activeChat?.messages?.length, confirmDeleteId]);

  const gradientStyle = useMemo(
    () =>
      darkMode
        ? "linear-gradient(90deg,#00ffff,#0077ff)"
        : "linear-gradient(90deg,#a855f7,#ec4899)",
    [darkMode]
  );

  // ----- actions -----
  const createNewChat = () => {
    const newChat = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      name: `New Chat ${chats.length + 1}`,
      createdAt: Date.now(),
      messages: [],
    };
    setChats((s) => [...s, newChat]);
    setActiveChatId(newChat.id);
    setSearchTerm("");
    setShowSearchInput(false);
  };

  const handleSendMessage = async (e) => {
  e?.preventDefault?.();
  if (!inputText.trim()) return;

  const userMessage = inputText.trim();
  const msg = { from: "user", text: userMessage, ts: Date.now() };

  // Show user message immediately
  setChats((prev) =>
    prev.map((c) =>
      c.id === activeChatId ? { ...c, messages: [...c.messages, msg] } : c
    )
  );
  setInputText("");

  try {
    // Send to backend
    const res = await fetch("http://127.0.0.1:8000/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: userMessage }),
    });

    const data = await res.json();

    const botMsg = {
      from: "bot",
      text: data.answer || "No response from backend.",
      ts: Date.now(),
    };

    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChatId ? { ...c, messages: [...c.messages, botMsg] } : c
      )
    );
  } catch (err) {
    console.error("Error fetching from backend:", err);
    const botMsg = {
      from: "bot",
      text: "⚠️ Error: Could not connect to backend.",
      ts: Date.now(),
    };
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChatId ? { ...c, messages: [...c.messages, botMsg] } : c
      )
    );
  }
};


 

  const toggleLibrary = (chatId) => {
    const exists = library.find((c) => c.id === chatId);
    if (exists)
      setLibrary((prev) => prev.filter((c) => c.id !== chatId));
    else {
      const chat = chats.find((c) => c.id === chatId);
      if (chat) setLibrary((prev) => [chat, ...prev]);
    }
  };

  const requestDeleteChat = (chatId) => setConfirmDeleteId(chatId);
  const cancelDelete = () => setConfirmDeleteId(null);

  const deleteChat = (chatId) => {
    setChats((prev) => {
      const next = prev.filter((c) => c.id !== chatId);
      if (next.length === 0) {
        const fresh = {
          id: Date.now(),
          name: "New Chat 1",
          createdAt: Date.now(),
          messages: [],
        };
        setActiveChatId(fresh.id);
        return [fresh];
      } else {
        if (chatId === activeChatId) {
          setTimeout(() => {
            setActiveChatId(next[next.length - 1].id);
          }, 0);
        }
        return next;
      }
    });
    setLibrary((prev) => prev.filter((c) => c.id !== chatId));
    setConfirmDeleteId(null);
  };

  const filteredChats = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return q ? chats.filter((c) => c.name.toLowerCase().includes(q)) : chats;
  }, [searchTerm, chats]);

  const selectChat = (chatId) => setActiveChatId(chatId);
  const toggleSidebar = () => setSidebarCollapsed((s) => !s);
  const fmtTime = (ts) => new Date(ts).toLocaleString();

  // ----- render -----
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        background: darkMode ? "#060617" : "#f5f8ff",
        color: darkMode ? "#e9f0ff" : "#091125",
        fontFamily: "Poppins, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Sidebar */}
      <motion.aside
        animate={{ width: sidebarCollapsed ? 72 : 320 }}
        transition={{ type: "spring", stiffness: 240, damping: 28 }}
        style={{
          height: "100%",
          background: darkMode
            ? "rgba(255,255,255,0.02)"
            : "rgba(2,6,23,0.02)",
          borderRight: darkMode
            ? "1px solid rgba(255,255,255,0.03)"
            : "1px solid rgba(0,0,0,0.06)",
          padding: 12,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            onClick={toggleSidebar}
            style={{
              background: "transparent",
              border: "none",
              color: "inherit",
              fontSize: 18,
              cursor: "pointer",
              padding: 8,
            }}
          >
            {sidebarCollapsed ? <FaChevronRight /> : <FaChevronLeft />}
          </button>
          {!sidebarCollapsed && (
            <div style={{ fontWeight: 700, fontSize: 16 }}>Math AI</div>
          )}
        </div>

        {/* Sidebar actions */}
        <div style={{ marginTop: 12 }}>
          <SidebarAction
            collapsed={sidebarCollapsed}
            label="New Chat"
            icon={<FaPlus />}
            gradient={gradientStyle}
            onClick={createNewChat}
          />
          <SidebarAction
            collapsed={sidebarCollapsed}
            label="Search Chat"
            icon={<FaSearch />}
            gradient={gradientStyle}
            onClick={() => setShowSearchInput((s) => !s)}
          />
        </div>

        {showSearchInput && !sidebarCollapsed && (
          <input
            id="chat-search-input"
            placeholder="Search chats..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              marginTop: 10,
              padding: "8px 10px",
              borderRadius: 10,
              border: "none",
              background: darkMode ? "#0f1724" : "#eef2ff",
              color: darkMode ? "#fff" : "#111827",
            }}
          />
        )}

        <div style={{ flex: 1, overflowY: "auto", marginTop: 12 }}>
          {filteredChats.map((c) => {
            const isActive = c.id === activeChatId;
            const starred = !!library.find((x) => x.id === c.id);
            return (
              <div
                key={c.id}
                onClick={() => selectChat(c.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px",
                  borderRadius: 10,
                  cursor: "pointer",
                  background: isActive
                    ? darkMode
                      ? "rgba(0,118,255,0.1)"
                      : "rgba(0,118,255,0.06)"
                    : "transparent",
                  marginBottom: 6,
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 8,
                    background: darkMode ? "#071127" : "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: 13,
                    color: darkMode ? "#00e5ff" : "#0077ff",
                    flexShrink: 0,
                  }}
                >
                  {c.name.split(" ").slice(0, 2).map((s) => s[0]).join("")}
                </div>
                {!sidebarCollapsed && (
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>{c.name}</div>
                    <div style={{ fontSize: 12, opacity: 0.7 }}>
                      {fmtTime(c.createdAt)}
                    </div>
                  </div>
                )}
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLibrary(c.id);
                    }}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: starred
                        ? "#ffd700"
                        : darkMode
                        ? "#a8b4c9"
                        : "#6b7280",
                      cursor: "pointer",
                    }}
                  >
                    {starred ? <FaStar /> : <FaRegStar />}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      requestDeleteChat(c.id);
                    }}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "#ff6b6b",
                      cursor: "pointer",
                    }}
                  >
                    <FaTrashAlt />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </motion.aside>

      {/* Main chat area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: 20,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>
              {activeChat?.name || "Chat"}
            </div>
            <div style={{ fontSize: 13, opacity: 0.7 }}>
              {activeChat ? fmtTime(activeChat.createdAt) : ""}
            </div>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={createNewChat}
              style={smallHeaderBtnStyle(darkMode)}
            >
              <FaPlus />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={messagesRef}
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "12px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            borderRadius: 12,
            background: darkMode
              ? "linear-gradient(180deg,#071025,#06101b)"
              : "#ffffff",
          }}
        >
          {activeChat?.messages?.length === 0 ? (
            <div style={{ textAlign: "center", opacity: 0.6 }}>
              No messages yet — start the conversation.
            </div>
          ) : (
            activeChat.messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf:
                    m.from === "user" ? "flex-end" : "flex-start",
                  background:
                    m.from === "user"
                      ? darkMode
                        ? "linear-gradient(90deg,#00e5ff,#0077ff)"
                        : "#0077ff"
                      : darkMode
                      ? "#0f1724"
                      : "#f1f5f9",
                  color:
                    m.from === "user"
                      ? darkMode
                        ? "#021026"
                        : "#fff"
                      : darkMode
                      ? "#e9f0ff"
                      : "#091125",
                  padding: "10px 14px",
                  borderRadius: 12,
                  maxWidth: "74%",
                  whiteSpace: "pre-wrap",
                }}
              >
                {m.text}
              </div>
            ))
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={handleSendMessage}
          style={{ display: "flex", gap: 10, marginTop: 14 }}
        >
          <input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder='Ask Math AI — e.g. "Integrate x^2"'
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: 12,
              border: "none",
              background: darkMode ? "#0b1220" : "#f1f5f9",
              color: darkMode ? "#fff" : "#111827",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "12px 18px",
              borderRadius: 12,
              border: "none",
              background: gradientStyle,
              color: darkMode ? "#021026" : "#fff",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Send
          </button>
        </form>
      </div>

      {/* Delete confirmation */}
      {confirmDeleteId && (
        <div style={modalOverlayStyle()}>
          <div style={modalBoxStyle(darkMode)}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>
              Delete chat?
            </div>
            <div style={{ marginBottom: 16, opacity: 0.86 }}>
              This will permanently remove the chat from your history and
              library.
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button
                onClick={() => deleteChat(confirmDeleteId)}
                style={{
                  padding: "8px 14px",
                  borderRadius: 8,
                  border: "none",
                  background: "#ef4444",
                  color: "#fff",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
              <button
                onClick={cancelDelete}
                style={{
                  padding: "8px 14px",
                  borderRadius: 8,
                  border: "none",
                  background: darkMode ? "#334155" : "#e5e7eb",
                  color: darkMode ? "#fff" : "#111827",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ----- small subcomponents & styles -----
function SidebarAction({ collapsed, label, icon, onClick, gradient }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: collapsed ? "center" : "flex-start",
        gap: collapsed ? 0 : 10,
        width: "100%",
        padding: collapsed ? "10px 0" : "10px 14px",
        borderRadius: 10,
        border: "none",
        background: "transparent",
        color: "inherit",
        fontWeight: 600,
        cursor: "pointer",
        transition: "background 0.2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = gradient)}
      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
    >
      {icon}
      {!collapsed && <span>{label}</span>}
    </button>
  );
}

const smallHeaderBtnStyle = (darkMode) => ({
  background: darkMode ? "#0b1220" : "#f1f5f9",
  color: darkMode ? "#e9f0ff" : "#091125",
  border: "none",
  borderRadius: 8,
  padding: "8px 10px",
  cursor: "pointer",
});

const modalOverlayStyle = () => ({
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
});

const modalBoxStyle = (darkMode) => ({
  background: darkMode ? "#0f172a" : "#fff",
  color: darkMode ? "#fff" : "#111",
  padding: 24,
  borderRadius: 12,
  width: 300,
  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
});

export default ChatbotPage;
