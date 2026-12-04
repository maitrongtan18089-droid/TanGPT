require("dotenv").config();
const express = require("express");
const OpenAI = require("openai");
const path = require("path");

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

app.post("/api/chat", async (req, res) => {
  try {
    if (!client) {
      return res.status(503).json({
        error: "Chưa cấu hình OPENAI_API_KEY trên máy chủ."
      });
    }
    const messages = Array.isArray(req.body.messages) ? req.body.messages : [];
    const safeMessages = messages
      .filter(m => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .slice(-20);

    if (!safeMessages.length) {
      return res.status(400).json({ error: "Bạn chưa nhập nội dung." });
    }

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: "Bạn là TanGPT, một trợ lý AI hữu ích. Trả lời rõ ràng, thân thiện và ưu tiên tiếng Việt khi người dùng viết tiếng Việt.",
      input: safeMessages.map(m => ({ role: m.role, content: m.content }))
    });

    res.json({ reply: response.output_text || "Mình chưa tạo được câu trả lời." });
  } catch (err) {
    console.error("Chat API error:", err.message);
    res.status(500).json({ error: "Có lỗi khi gọi AI. Hãy kiểm tra API key và cấu hình máy chủ." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`TanGPT đang chạy tại http://localhost:${port}`));