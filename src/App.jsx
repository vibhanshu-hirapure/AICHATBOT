import { useEffect, useRef } from "react";
import { useChat } from "./hooks/useChat";
import ChatHeader from "./components/ChatHeader";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";

export default function App() {
  const { messages, isStreaming, error, sendMessage, stopStreaming, clearChat } =
    useChat();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100">
      <ChatHeader onClear={clearChat} hasMessages={messages.length > 0} />

      <main className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-3xl mx-auto space-y-5">
          {messages.length === 0 ? (
            <div className="text-center mt-24 space-y-2">
              <h2 className="text-xl font-semibold text-slate-200">
                How can I help you today?
              </h2>
              <p className="text-sm text-slate-400">
                Start a conversation below—your chat history is saved locally.
              </p>
            </div>
          ) : (
            messages.map((msg) => <ChatMessage key={msg.id} message={msg} />)
          )}

          {error && (
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm">
              {error}
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </main>

      <ChatInput
        onSend={sendMessage}
        onStop={stopStreaming}
        isStreaming={isStreaming}
      />
    </div>
  );
}