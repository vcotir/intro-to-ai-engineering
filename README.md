# Getting Started

Install the dependencies and run the project

```
npm install
npm start
```

# Intro

This is a language translator that leverages an OpenAI SDK compatible LLM to translate between any language to Japanese, English, Spanish.
This is a final project for the Scrimba - ["Intro to AI Engineering" course](https://scrimba.com/intro-to-ai-engineering-c032)

# Current Status of Project

1. LLM request is happening on browser-side. Should happen on backend for secrets obfuscation and better telemetry.

# Envvars
1. `AI_URL`: URL for LLM provider. e.g. `https://api.openai.com/v1`
2. `AI_MODEL`: AI model id. e.g. `gpt-5-nano`
3. `AI_KEY`: AI provider API key. e.g. `sk-proj-fake1234567890abcdefGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890` 

# Start up
Replace the below envvars with your own then run the command:
```
AI_URL="https://api.openai.com/v1" \
AI_MODEL="gpt-5-nano" \
AI_KEY="sk-proj-fake1234567890abcdefGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890" \
npm start
```
