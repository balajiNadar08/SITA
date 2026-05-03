import express from "express";
import Scan from "../models/Scan.js";

const router = express.Router();

router.post("/save", async (req, res) => {
  const scan = await Scan.create(req.body);
  res.json(scan);
});

router.get("/:userId", async (req, res) => {
  const scans = await Scan.find({ userId: req.params.userId }).sort({
    createdAt: -1,
  });

  res.json(scans);
});

export default router;