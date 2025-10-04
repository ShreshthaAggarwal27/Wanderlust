import express from "express";
import {
  createUserJournal,
  createTripJournal,
  getUserJournals,
  getTripJournals,
  updateJournal,
  deleteJournal,
} from "../controllers/journal.controllers.js";

const router = express.Router();

router.post("/user/:userId", createUserJournal);
router.post("/trip-journal", createTripJournal);
router.get("/user/:userId", getUserJournals);
router.get("/trip/:tripId", getTripJournals);
router.put("/:journalId", updateJournal);
router.delete("/:journalId", deleteJournal);

export default router;