import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { createTrip, updateTrip, deleteTrip, getAllTrips, getTrip } from "../controllers/trip.controllers.js";

const router = express.Router();

router.post("/create-trip", verifyToken, createTrip);
router.put("/:id", verifyToken, updateTrip);
router.delete("/:id", verifyToken, deleteTrip);
router.get("/my-trips", verifyToken, getAllTrips);
router.get("/my-trips/:id", verifyToken, getTrip);


export default router;
