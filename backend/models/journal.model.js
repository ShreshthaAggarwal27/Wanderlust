import mongoose from "mongoose";

const JournalSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    tripId: { type: mongoose.Schema.Types.ObjectId, ref: "Trip", default: null }, // Optional for common journals
    type: { type: String, enum: ["trip", "common"], default: "trip" }, // "trip" or "common"
    title: { type: String, required: true },
    content: { type: String, required: true, minlength: 10, maxlength: 10000 },
    tags: [{ type: String }],
    images: [{ type: String }], 
    createdOn: { type: Date, default: Date.now } 
  },
  { timestamps: true } 
);

export default mongoose.model("Journal", JournalSchema);
