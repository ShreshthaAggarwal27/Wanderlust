import mongoose from "mongoose";

// const BudgetSchema = new mongoose.Schema({
// 	category: { 
//     type: String, 
//     required: true 
//   },
// 	amount: { 
//     type: Number, 
//     required: true 
//   },
// });

// const TripAnalyticsSchema = new mongoose.Schema({
// 	totalBudget: { 
//     type: Number, 
//     required: true 
//   },
// 	budgetBreakdown: [
//     BudgetSchema
//   ], 
// 	distanceCovered: { 
//     type: Number, 
//     required: true
//   }, 
// });

const InteractiveMapSchema = new mongoose.Schema({
	startLocation: {
		lat: { type: Number, required: true },
		lng: { type: Number, required: true },
	},
	endLocation: {
		lat: { type: Number, required: true },
		lng: { type: Number, required: true },
	},
	route: [
		{
			lat: { type: Number, required: true },
			lng: { type: Number, required: true },
		},
	], 
	markers: [
		{
			name: { type: String },
			lat: { type: Number, required: true },
			lng: { type: Number, required: true },
		},
	],
});

const TripSchema = new mongoose.Schema({
	userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true
  },
	title: { 
    type: String, 
    required: true 
  },
	destination: { 
    type: String, 
    required: true 
  },
	startDate: { 
    type: Date, 
    required: true 
  },
	endDate: { 
    type: Date, 
    required: true
  },
  	location: {
	lat: { type: Number, required: true },
	lng: { type: Number, required: true },
  },
	notes: { 
    type: String,
  },
	// analytics: TripAnalyticsSchema, 
	// map: InteractiveMapSchema, 
	// journals: [{ type: mongoose.Schema.Types.ObjectId, ref: "Journal" }], 
});

export default mongoose.model("Trip", TripSchema);
