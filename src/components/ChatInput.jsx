import { useState } from "react";
import { Send, Square } from "lucide-react";

export default function ChatInput({ onSend, onStop, isStreaming }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isStreaming) return;
    onSend(input);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 border-t border-slate-800 bg-slate-900/80 backdrop-blur"
    >
      <div className="max-w-3xl mx-auto flex items-end gap-2 bg-slate-800 border border-slate-700 rounded-xl p-2 focus-within:border-indigo-500 transition">
        <textarea
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything... (Shift+Enter for new line)"
          className="flex-1 bg-transparent text-slate-100 placeholder-slate-400 text-sm px-2 py-1.5 resize-none focus:outline-none max-h-36"
        />

        {isStreaming ? (
          <button
            type="button"
            onClick={onStop}
            className="p-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white transition cursor-pointer"
            title="Stop generating"
          >
            <Square className="w-4 h-4 fill-current" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!input.trim()}
            className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white transition cursor-pointer"
            title="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        )}
      </div>
    </form>
  );
}