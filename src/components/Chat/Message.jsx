import "./Message.scss";

const Message = ({ role, text, time }) => {
  // ✅ normalize time safely
  const messageTime = time instanceof Date ? time : new Date(time);

  return (
    <div className={`message-row ${role}`}>
      <div className={`message ${role}`}>
        <div className="message-text">{text}</div>
        <div className="message-time">
          {messageTime.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
    </div>
  );
};

export default Message;
