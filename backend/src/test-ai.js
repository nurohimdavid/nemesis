require("dotenv").config();

const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function test() {
  const res = await client.chat.completions.create({
    model: "gpt-4o-mini", // 🔥 FIX DI SINI
    messages: [
      { role: "user", content: "Jawab singkat: AI aktif?" }
    ],
  });

  console.log(res.choices[0].message.content);
}

test();