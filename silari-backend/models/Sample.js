const mongoose = require("mongoose");

const sampleSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  sampleName: { type: String, required: true },
  location: { type: String, required: true },
  soilType: { type: String },
  parameters: [{ type: String }],
  estimatedCost: { type: Number, default: 0 },
  status: { 
    type: String, 
    enum: ["Menunggu pembayaran", "Menunggu sampel", "Dalam pengujian", "Selesai"], 
    default: "Menunggu pembayaran" 
  },
  result: String
}, { timestamps: true });

module.exports = mongoose.model("Sample", sampleSchema);
