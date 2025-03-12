import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { createTrip, updateTrip, deleteTrip, getAllTrips, getTrip } from "../controllers/trip.controllers.js";
import multer from "multer";
import { uploadToCloudinary } from "../utils/cloudinary.js";

const upload = multer({ dest: "uploads/" });


const router = express.Router();

router.post("/create-trip", verifyToken, createTrip);
router.put("/:id", verifyToken, updateTrip);
router.delete("/:id", verifyToken, deleteTrip);
router.get("/my-trips", verifyToken, getAllTrips);
router.get("/my-trips/:id", verifyToken, getTrip);


// Endpoint to upload images
router.post("/my-trip/upload-images", upload.array("images"), async (req, res) => {
    try {
      const files = req.files; // Array of uploaded files
      const urls = [];
  
      for (const file of files) {
        const url = await uploadToCloudinary(file); // Upload to Cloudinary
        urls.push(url);
      }
  
      res.json({ urls }); // Return the image URLs
    } catch (error) {
      console.error("Error uploading images:", error);
      res.status(500).json({ error: "Failed to upload images" });
    }
  });

export default router;
