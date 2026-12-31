import { useState, useEffect, useRef } from "react";
import { streamChat } from "../services/chatService";

const STORAGE_KEY = "ai_chatbot_messages";

export function useChat() {
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isStreaming) return;

    setError(null);
    const userMessage = { id: Date.now(), role: "user", content: trimmed };
    const assistantId = Date.now() + 1;
    const updatedHistory = [...messages, userMessage];

    // Add user message + empty assistant placeholder for live streaming
    setMessages([
      ...updatedHistory,
      { id: assistantId, role: "assistant", content: "" },
    ]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const payload = updatedHistory.map(({ role, content }) => ({
        role,
        content,
      }));

      await streamChat({
        messages: payload,
        signal: controller.signal,
        onChunk: (chunkText) => {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantId
                ? { ...msg, content: msg.content + chunkText }
                : msg
            )
          );
        },
      });
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "Something went wrong. Check your server.");
        setMessages((prev) => prev.filter((msg) => msg.id !== assistantId));
      }
    } finally {
      setIsStreaming(false);
      abortControllerRef.current = null;
    }
  };

  const stopStreaming = () => {
    abortControllerRef.current?.abort();
  };

  const clearChat = () => {
    stopStreaming();
    setMessages([]);
    setError(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return { messages, isStreaming, error, sendMessage, stopStreaming, clearChat };
}