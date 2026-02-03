import path from "path";
import express from "express";
import serverless from "serverless-http";
import { createServer } from "./index";

const app = createServer();

// -------------------------------
// Static SPA handling
// -------------------------------
const __dirname = import.meta.dirname;
const distPath = path.join(__dirname, "../spa");

app.use(express.static(distPath));

// React Router fallback (non-API routes)
app.get("*", (req, res) => {
  if (req.path.startsWith("/api/") || req.path.startsWith("/health")) {
    return res.status(404).json({ error: "API endpoint not found" });
  }

  res.sendFile(path.join(distPath, "index.html"));
});

// -------------------------------
// EXPORT FOR VERCEL (IMPORTANT)
// -------------------------------
export default serverless(app);
