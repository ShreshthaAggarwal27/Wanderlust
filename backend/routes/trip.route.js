import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { createTrip, updateTrip, deleteTrip, getAllTrips } from "../controllers/trip.controllers.js";

const router = express.Router();

router.post("/create-trip", verifyToken, createTrip);
router.put("/:id", verifyToken, updateTrip);
router.delete("/:id", verifyToken, deleteTrip);
router.get("/my-trips", verifyToken, getAllTrips);


export default router;
