import "./Chat.scss";

const ChatHeader = ({
  onToggleDrawer,
  onNewChat,
  onLogout,
}) => {
  return (
    <div className="chat-header">
      <button
        className="menu-btn"
        onClick={onToggleDrawer}
        aria-label="Open menu"
      >
        ☰
      </button>

      <h3>RAG Chat</h3>

      <div className="header-actions">
        <button className="reset-btn" onClick={onNewChat}>
          New Chat
        </button>

        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;
