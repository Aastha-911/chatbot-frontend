// import "./Chat.scss";

// const SideDrawer = ({ open, chatHistory, onClose, onOpenChat }) => {
//   return (
//     <>
//       {open && <div className="side-drawer-backdrop" onClick={onClose} />}

//       <div className={`side-drawer ${open ? "open" : ""}`}>
//         {/* Header */}
//         <div className="drawer-header">
//           <h3>Chat History</h3>

//           <button
//             className="drawer-close-btn"
//             onClick={onClose}
//             aria-label="Close drawer"
//           >
//             ✕
//           </button>
//         </div>

//         {/* Body */}
//         {chatHistory.length === 0 && (
//           <p className="empty">No conversations yet</p>
//         )}

//         {chatHistory.map((chat) => (
//           <div
//             key={chat.id}
//             className="history-item"
//             onClick={() => onOpenChat(chat)}
//           >
//             {chat.title}
//           </div>
//         ))}
//       </div>
//     </>
//   );
// };

// export default SideDrawer;
import { useNavigate } from "react-router-dom";
import "./Chat.scss";

const SideDrawer = ({ open, chatHistory, onClose }) => {
  const navigate = useNavigate();

  const handleOpenChat = (chat) => {
    navigate(`/chat/${chat.id}`); // 🔥 URL update
    onClose();
  };

  return (
    <>
      {open && <div className="side-drawer-backdrop" onClick={onClose} />}

      <div className={`side-drawer ${open ? "open" : ""}`}>
        <div className="drawer-header">
          <h3>Chat History</h3>
          <button className="drawer-close-btn" onClick={onClose}>✕</button>
        </div>

        {chatHistory.length === 0 && (
          <p className="empty">No conversations yet</p>
        )}

        {chatHistory.map((chat) => (
          <div
            key={chat.id}
            className="history-item"
            onClick={() => handleOpenChat(chat)}
          >
            {chat.title}
          </div>
        ))}
      </div>
    </>
  );
};

export default SideDrawer;
