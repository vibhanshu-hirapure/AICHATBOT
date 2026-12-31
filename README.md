# AI Chatbot (React + Node.js + Groq)

A full-stack AI chatbot with real-time token streaming, GitHub Flavored Markdown rendering, and automatic model fallback—built with React, Vite, Tailwind CSS, and Node.js/Express.

## Features

- **Real-Time Streaming (SSE):** Tokens stream live from the Express backend to the React UI using Server-Sent Events, with a button to abort generation mid-response.
- **Automatic Model Fallback:** Uses the OpenAI SDK pointed at Groq's API (`openai/gpt-oss-20b` → `openai/gpt-oss-120b` → `qwen/qwen3.8-27b`) to recover automatically from rate limits or model errors.
- **Rich Markdown Rendering:** Supports fenced code blocks, lists, and GitHub Flavored Markdown (GFM) tables via `react-markdown` and `remark-gfm`.
- **Context-Aware Conversations:** Sends the last 12 messages for multi-turn context while keeping token usage low.
- **Local Persistence:** Automatically saves and restores chat history in `localStorage`, with one-click chat clearing.

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS, `react-markdown`, `remark-gfm`, `lucide-react` |
| **Backend** | Node.js, Express, `cors`, `dotenv`, `openai` SDK |
| **AI Provider** | Groq API (OpenAI-compatible endpoint) |

## Project Structure

```text
ai-chatbot/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatHeader.jsx
│   │   │   ├── ChatInput.jsx
│   │   │   └── ChatMessage.jsx
│   │   ├── hooks/
│   │   │   └── useChat.js
│   │   ├── services/
│   │   │   └── chatService.js
│   │   ├── App.jsx
│   │   └── index.css
│   └── vite.config.js
└── server/
    ├── index.js
    ├── .env.example
    └── package.json
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- A free API key from [Groq Console](https://console.groq.com/keys)

### 1. Clone the Repository

```bash
git clone [https://github.com/vibhanshu-hirapure/ai-chatbot.git](https://github.com/vibhanshu-hirapure/ai-chatbot.git)
cd ai-chatbot
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside `server/`:

```env
PORT=8000
GROQ_API_KEY=your_groq_api_key_here
```

Start the server:

```bash
npm run dev
```

The API will run at `http://localhost:8000`.

### 3. Frontend Setup

Open a second terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Returns `{ "status": "ok" }` to verify server health |
| `GET` | `/api/models` | Lists currently available model IDs on your Groq key |
| `POST` | `/api/chat` | Accepts `{ messages }` and streams assistant tokens via SSE |

## License

ISC