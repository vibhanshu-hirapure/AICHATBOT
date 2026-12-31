import { Sparkles, Trash2 } from "lucide-react";

export default function ChatHeader({ onClear, hasMessages }) {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/80 backdrop-blur">
      <div className="flex items-center gap-2.5">
        <div className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-base font-semibold text-slate-100">AI Chatbot</h1>
          <p className="text-xs text-slate-400">Powered by Gemini</p>
        </div>
      </div>

      {hasMessages && (
        <button
          onClick={onClear}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg transition cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear
        </button>
      )}
    </header>
  );
}