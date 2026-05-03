import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import vision from "@google-cloud/vision";

import { connectDB } from "./lib/mongodb.js";
import authRoutes from "./routes/auth.js";
import scanRoutes from "./routes/scan.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

connectDB();

const client = new vision.ImageAnnotatorClient();


app.post("/api/ocr", async (req, res) => {
  try {
    const { image } = req.body;

    if (!image) {
      return res.status(400).json({ message: "No image provided" });
    }

    const [result] = await client.textDetection({
      image: { content: image },
    });

    const detections = result.textAnnotations;
    const text = detections?.[0]?.description || "";

    res.json({ text });
  } catch (error) {
    console.error("OCR Error:", error);
    res.status(500).json({ message: "OCR failed" });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/scan", scanRoutes);

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});