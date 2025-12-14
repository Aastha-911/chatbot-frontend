const BASE_URL = import.meta.env.VITE_BACKEND_URL;

export const loginApi = async (payload) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
};

export const signupApi = async (payload) => {
  const res = await fetch(`${BASE_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
};

export const startChatApi = async (userId, message) => {
  const res = await fetch(`${BASE_URL}/chat/start`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_id: userId,
      message,
    }),
  });
  if (!res.ok) {
    throw new Error("Failed to start chat");
  }
  return res.json();
};

export const sendMessageApi = async (session_id, message) => {
  const res = await fetch(`${BASE_URL}/chat/message`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id, message }),
  });
  return res.json();
};

export const getSessionsApi = async (userId) => {
  if (!userId) throw new Error("userId is required");
  const res = await fetch(`${BASE_URL}/chat/sessions?user_id=${userId}`);
  if (!res.ok) {
    throw new Error("Failed to fetch sessions");
  }
  return res.json();
};

export const getChatMessagesApi = async (sessionId) => {
  const res = await fetch(`${BASE_URL}/chat/messages/${sessionId}`);

  if (!res.ok) {
    throw new Error("Failed to fetch messages");
  }

  return res.json();
};
