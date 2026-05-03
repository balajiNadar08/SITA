import mongoose from "mongoose";

const ScanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  image: String,
  detectedIngredients: Array,
  overallSafety: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Scan || mongoose.model("Scan", ScanSchema);
