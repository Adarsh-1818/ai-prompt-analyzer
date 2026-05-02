import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// 🔥 FORCE correct file loading
dotenv.config({ path: path.join(__dirname, ".env") });

import express from "express";
import cors from "cors";
import analyzeRoute from "./routes/analyze.js";

console.log("ENV KEY:", process.env.OPENAI_API_KEY); // DEBUG

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/analyze", analyzeRoute);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});