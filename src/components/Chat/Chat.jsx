// import { useState, useEffect, useRef } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { v4 as uuidv4 } from "uuid";
// import SideDrawer from "./SideDrawer";
// import ChatHeader from "./ChatHeader";
// import Message from "./Message";
// import {
//   startChatApi,
//   sendMessageApi,
//   getSessionsApi,
//   getChatMessagesApi,
// } from "../../api/api";
// import "./Chat.scss";

// /* ---------------- MOCK RESPONSES ---------------- */

// const MOCK_RESPONSES = [
//   "That's an interesting question. Let me explain.",
//   "Here’s a simplified breakdown of the topic.",
//   "This can be approached step by step for clarity.",
//   "There are multiple factors involved in this.",
//   "Let me summarize this in an easy way.",
//   "Based on common patterns, this is the answer.",
//   "Here’s a high-level overview before details.",
//   "This is a frequently discussed concept in system design.",
// ];

// const getRandomResponse = () =>
//   MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)];

// /* ---------------- CHAT COMPONENT ---------------- */

// const Chat = ({ userId, onLogout }) => {
//   // const [sessionId, setSessionId] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [chatHistory, setChatHistory] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const { sessionId } = useParams();

//   const messagesEndRef = useRef(null);
//   const inputRef = useRef(null);

//   const navigate = useNavigate();

//   useEffect(() => {
//     if (!sessionId) return;

//     const loadChat = async () => {
//       try {
//         const rawMessages = await getChatMessagesApi(sessionId);

//         const normalized = rawMessages.map((m) => ({
//           id: m.id,
//           role: m.role,
//           text: m.content,
//           time: m.created_at,
//         }));

//         setMessages(normalized);
//       } catch (err) {
//         console.error("Failed to load chat", err);
//         setMessages([]);
//       }
//     };

//     loadChat();
//   }, [sessionId]);

//   /* ---------------- AUTO SCROLL ---------------- */

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages, loading]);

//   /* ---------------- AUTO FOCUS ---------------- */

//   useEffect(() => {
//     inputRef.current?.focus();
//   }, []);

//   /* ---------------- LOAD CHAT SESSIONS ---------------- */

//   useEffect(() => {
//     if (!userId) {
//       console.warn("No userId → skipping session fetch");
//       return;
//     }

//     const fetchSessions = async () => {
//       try {
//         const sessions = await getSessionsApi(userId);
//         setChatHistory(sessions || []);
//       } catch (err) {
//         console.warn("Failed to fetch sessions:", err);
//       }
//     };

//     fetchSessions();
//   }, [userId]);

//   /* ---------------- SEND MESSAGE ---------------- */

//   const sendMessage = async () => {
//     if (!userId || !input.trim() || loading) return;

//     const userText = input;
//     setInput("");

//     const userMsg = {
//       role: "user",
//       text: userText,
//       time: new Date(),
//     };

//     setMessages((prev) => [...prev, userMsg]);
//     setLoading(true);

//     try {
//       let botMsg;
//       let activeSessionId = sessionId;

//       /* -------- NEW SESSION -------- */
//       if (!sessionId) {
//         try {
//           const res = await startChatApi(userId, userText);

//           activeSessionId = res.session_id;

//           botMsg = {
//             role: "bot",
//             text: res?.response || getRandomResponse(),
//             time: new Date(),
//           };
//         } catch (err) {
//           console.warn("startChatApi failed, using mock", err);

//           activeSessionId = uuidv4();

//           botMsg = {
//             role: "bot",
//             text: getRandomResponse(),
//             time: new Date(),
//           };
//         }

//         // 🔑 UPDATE URL INSTEAD OF setSessionId
//         navigate(`/chat/${activeSessionId}`, { replace: true });

//         // update sidebar history
//         setChatHistory((prev) => [
//           {
//             id: activeSessionId,
//             title: userText.slice(0, 30) + "...",
//             messages: [userMsg, botMsg],
//           },
//           ...prev,
//         ]);
//       } else {
//         /* -------- EXISTING SESSION -------- */
//         try {
//           const res = await sendMessageApi(sessionId, userText);

//           botMsg = {
//             role: "bot",
//             text: res?.response || getRandomResponse(),
//             time: new Date(),
//           };
//         } catch (err) {
//           console.warn("sendMessageApi failed, using mock", err);

//           botMsg = {
//             role: "bot",
//             text: getRandomResponse(),
//             time: new Date(),
//           };
//         }

//         setChatHistory((prev) =>
//           prev.map((chat) =>
//             chat.id === sessionId
//               ? { ...chat, messages: [...chat.messages, userMsg, botMsg] }
//               : chat
//           )
//         );
//       }

//       setMessages((prev) => [...prev, botMsg]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ---------------- RESET CURRENT SESSION ---------------- */

//   const resetSession = () => {
//     setMessages([]);
//     setDrawerOpen(false);
//     navigate("/chat");
//   };

//   return (
//     <div className="chat-wrapper">
//       <SideDrawer
//         open={drawerOpen}
//         chatHistory={chatHistory}
//         onClose={() => setDrawerOpen(false)}
//       />

//       <div className="chat-container">
//         <ChatHeader
//           onToggleDrawer={() => setDrawerOpen((prev) => !prev)}
//           onNewChat={resetSession}
//           onLogout={onLogout}
//         />

//         <div className="chat-messages">
//           {messages.map((msg, i) => (
//             <Message key={i} role={msg.role} text={msg.text} time={msg.time} />
//           ))}

//           {loading && (
//             <Message role="bot" text="Bot is typing..." time={new Date()} />
//           )}

//           <div ref={messagesEndRef} />
//         </div>

//         <div className="chat-input">
//           <input
//             ref={inputRef}
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//             placeholder="Ask something..."
//           />
//           <button onClick={sendMessage} disabled={!input.trim() || loading}>
//             Send
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Chat;
import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import SideDrawer from "./SideDrawer";
import ChatHeader from "./ChatHeader";
import Message from "./Message";
import {
  startChatApi,
  sendMessageApi,
  getSessionsApi,
  getChatMessagesApi,
} from "../../api/api";
import "./Chat.scss";

/* ---------------- MOCK RESPONSES ---------------- */
const MOCK_RESPONSES = [
  "That's an interesting question. Let me explain.",
  "Here’s a simplified breakdown of the topic.",
  "This can be approached step by step for clarity.",
  "There are multiple factors involved in this.",
  "Let me summarize this in an easy way.",
  "Based on common patterns, this is the answer.",
  "Here’s a high-level overview before details.",
  "This is a frequently discussed concept in system design.",
];

const getRandomResponse = () =>
  MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)];

/* ---------------- CHAT COMPONENT ---------------- */
const Chat = ({ userId, onLogout }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const { sessionId } = useParams();
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  /* ---------------- LOAD CHAT SESSION ---------------- */
  useEffect(() => {
    if (!sessionId) {
      setMessages([]);
      return;
    }

    const loadChat = async () => {
      try {
        const rawMessages = await getChatMessagesApi(sessionId);
        const normalized = rawMessages.map((m) => ({
          id: m.id,
          role: m.role,
          text: m.content,
          time: m.created_at,
        }));
        setMessages(normalized);
      } catch (err) {
        console.error("Failed to load chat", err);
        setMessages([]);
      }
    };

    loadChat();
  }, [sessionId]);

  /* ---------------- AUTO SCROLL ---------------- */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  /* ---------------- AUTO FOCUS ---------------- */
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  /* ---------------- LOAD CHAT HISTORY ---------------- */
  useEffect(() => {
    if (!userId) return;

    const fetchSessions = async () => {
      try {
        const sessions = await getSessionsApi(userId);
        // Ensure messages array exists
        const safeSessions = (sessions || []).map((s) => ({
          ...s,
          messages: s.messages || [],
        }));
        setChatHistory(safeSessions);
      } catch (err) {
        console.warn("Failed to fetch sessions:", err);
      }
    };

    fetchSessions();
  }, [userId]);

  /* ---------------- SEND MESSAGE ---------------- */
  const sendMessage = async () => {
    if (!userId || !input.trim() || loading) return;

    const userText = input;
    setInput("");

    const userMsg = {
      role: "user",
      text: userText,
      time: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      let botMsg;
      let activeSessionId = sessionId;

      /* -------- NEW SESSION -------- */
      if (!sessionId) {
        try {
          const res = await startChatApi(userId, userText);
          activeSessionId = res.session_id;
          botMsg = {
            role: "bot",
            text: res?.response || getRandomResponse(),
            time: new Date(),
          };
        } catch (err) {
          console.warn("startChatApi failed, using mock", err);
          activeSessionId = uuidv4();
          botMsg = {
            role: "bot",
            text: getRandomResponse(),
            time: new Date(),
          };
        }

        // Update URL for the new chat session
        navigate(`/chat/${activeSessionId}`, { replace: true });

        // Update chat history safely
        setChatHistory((prev) => [
          {
            id: activeSessionId,
            title: userText.slice(0, 30) + "...",
            messages: [userMsg, botMsg],
          },
          ...prev,
        ]);
      } else {
        /* -------- EXISTING SESSION -------- */
        try {
          const res = await sendMessageApi(sessionId, userText);
          botMsg = {
            role: "bot",
            text: res?.response || getRandomResponse(),
            time: new Date(),
          };
        } catch (err) {
          console.warn("sendMessageApi failed, using mock", err);
          botMsg = {
            role: "bot",
            text: getRandomResponse(),
            time: new Date(),
          };
        }

        setChatHistory((prev) =>
          prev.map((chat) =>
            chat.id === sessionId
              ? {
                  ...chat,
                  messages: [...(chat.messages || []), userMsg, botMsg],
                }
              : chat
          )
        );
      }

      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- RESET SESSION ---------------- */
  const resetSession = () => {
    setMessages([]);
    setDrawerOpen(false);
    navigate("/chat"); // go to base chat URL
  };

  return (
    <div className="chat-wrapper">
      <SideDrawer
        open={drawerOpen}
        chatHistory={chatHistory}
        onClose={() => setDrawerOpen(false)}
      />

      <div className="chat-container">
        <ChatHeader
          onToggleDrawer={() => setDrawerOpen((prev) => !prev)}
          onNewChat={resetSession}
          onLogout={onLogout}
        />

        <div className="chat-messages">
          {(messages || []).map((msg, i) => (
            <Message key={i} role={msg.role} text={msg.text} time={msg.time} />
          ))}

          {loading && (
            <Message role="bot" text="Bot is typing..." time={new Date()} />
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Ask something..."
          />
          <button onClick={sendMessage} disabled={!input.trim() || loading}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
