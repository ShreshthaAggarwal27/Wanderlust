import mongoose from "mongoose";

const InteractiveMapSchema = new mongoose.Schema({
  startLocation: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    notes: { type: String },
    expenses: [
      {
        amount: { type: Number, required: true },
        expenseType: { type: String, required: true },
      },
    ],
    images: [{ type: String }], // Array of image URLs
  },
  route: [
    {
      place: { type: String },
      lat: { type: Number },
      lng: { type: Number },
      notes: { type: String },
      expenses: [
        {
          amount: { type: Number },
          expenseType: { type: String },
        },
      ],
      images: [{ type: String }], // Array of image URLs
      createdLocation: { type: Date, default: Date.now },
    },
  ],
});

const TripSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    destination: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    budget: { type: Number, required: true },
    created: { type: Date, default: Date.now },
    map: InteractiveMapSchema,
  },
  { timestamps: true }
);

export default mongoose.model("Trip", TripSchema);