import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// app.use(cors({ origin: "http://localhost:5173" }));

const allowedOrigins = [
    "http://localhost:5173",
    process.env.CLIENT_URL?.replace(/\/$/,""),

].filter(Boolean);
app.use(
    cors({origin: allowedOrigins,})

);


app.use(express.json());

const groq = new OpenAI({
    baseURL: "https://api.groq.com/openai/v1",
    apiKey: process.env.GROQ_API_KEY,
});

const MODELS = [
    "openai/gpt-oss-20b",
    "openai/gpt-oss-120b",
    "qwen/qwen3.8-27b",
];
async function getStreamWithFallback(messages) {
    let lastError;

    for (const model of MODELS) {
        try {
            return await groq.chat.completions.create({
                model,
                messages,
                stream: true,
                max_tokens: 1024,
            });
        } catch (err) {
            lastError = err;
            if (err.status === 404 || err.status === 429 || err.status === 503) {
                console.warn(`${model} failed (${err.status}), trying fallback...`);
                continue;
            }
            throw err;
        }
    }

    throw lastError;
}

app.get("/", (req, res) => {
    res.send("AI Chatbot API (Groq) is running.");
});

app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

app.post("/api/chat", async (req, res) => {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: "Messages array is required." });
    }

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders();

    try {
        const recentMessages = messages.slice(-12);

        const chatMessages = [
            {
                role: "system",
                content:
                    "You are a helpful, concise AI assistant. Use Markdown and fenced code blocks when sharing code.",
            },
            ...recentMessages.map((msg) => ({
                role: msg.role,
                content: msg.content,
            })),
        ];

        const startTime = Date.now();
        const stream = await getStreamWithFallback(chatMessages);

        let firstChunkLogged = false;
        for await (const chunk of stream) {
            const text = chunk.choices[0]?.delta?.content || "";
            if (text) {
                if (!firstChunkLogged) {
                    console.log(`First token in ${Date.now() - startTime}ms`);
                    firstChunkLogged = true;
                }
                res.write(`data: ${JSON.stringify({ text })}\n\n`);
            }
        }

        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        res.end();
    } catch (error) {
        console.error("Groq API Error:", error);
        res.write(
            `data: ${JSON.stringify({ error: error.message || "Failed to generate response." })}\n\n`
        );
        res.end();
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});