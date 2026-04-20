import dotenv from "dotenv"
dotenv.config();

import openai from "openai";
import express from "express";

const app = express();
const port = process.env.PORT || 3000;
const client = new openai({
  apiKey: process.env.AI_KEY,
  baseUrl: process.env.AI_URL,
});

app.use(express.json());

app.post("/response", async (req, res) => {
  const { startingText, targetLanguage } = req.body;

  if (!startingText || !targetLanguage) {
    return res.status(400).json({
      error: "Both startingText and targetLanguage are required.",
    });
  }

  try {
    const response = await client.responses.create({
      model: process.env.AI_MODEL,
      instructions: `You are a translator. From any language you support to: ${targetLanguage}`,
      input: startingText,
    });

    return res.json({
      translation: response.output_text,
    });
  } catch (error) {
    console.error("OpenAI translation request failed:", error);
    return res.status(500).json({
      error: "Translation request failed.",
    });
  }
});

app.listen(port, () => {
  console.log(`Express server listening on http://localhost:${port}`);
});
