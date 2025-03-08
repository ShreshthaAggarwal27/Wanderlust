import mongoose from "mongoose";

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
	  amount: { type: Number },
	  notes: { type: String },
	//   filter: { type: String },
	},
	route:[
	  {
		place: { type: String },
		lat: { type: Number},
		lng: { type: Number },
		amount: { type: Number },
		notes: { type: String },
		// filter: { type: String },
	  },
	],
  });
  
  const TripSchema = new mongoose.Schema({
	userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
	title: { type: String, required: true },
	destination: { type: String, required: true },
	startDate: { type: Date, required: true },
	endDate: { type: Date, required: true },
	budget: { type: Number, required: true },
	// journals: [{ type: mongoose.Schema.Types.ObjectId, ref: "Journal" }], 
	map: InteractiveMapSchema,  
  });
  
  export default mongoose.model("Trip", TripSchema);
