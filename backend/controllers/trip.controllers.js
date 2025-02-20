import Trip from "../models/trip.model.js";

// Create a new trip
export const createTrip = async (req, res) => {
  try {
    console.log("Request Body:", req.body);
    console.log("Request User:", req.user); // Debugging line

    if (!req.user || !req.user.userId) { // Fix this line
      return res.status(401).json({ message: "Unauthorized: User ID missing" });
    }

    const { title, destination, startDate, endDate, location } = req.body;
    if (!title || !destination || !startDate || !endDate || !location) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newTrip = await Trip.create({
      title,
      destination,
      startDate,
      endDate,
      location,
      userId: req.user.userId, // ✅ Use req.user.userId instead of req.user.id
    });

    res.status(201).json(newTrip);
  } catch (error) {
    console.error("Error creating trip:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};


// Get all trips
export const getAllTrips = async (req, res) => {
  try {

    if (!req.user || !req.user.userId) { // Fix this line
      return res.status(401).json({ message: "Unauthorized: User ID missing" });
    }

    const trips = await Trip.find({userId: req.user.userId});

    console.log(trips);

    res.status(200).json({success: true, trips});
  } catch (error) {
    res.status(500).json({ error: "Error fetching trips" });
  }
};


// Update a trip
export const updateTrip = async (req, res) => {
  try {
    const updatedTrip = await Trip.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedTrip) return res.status(404).json({ error: "Trip not found" });
    res.status(200).json(updatedTrip);
  } catch (error) {
    res.status(500).json({ error: "Error updating trip" });
  }
};

// Delete a trip
export const deleteTrip = async (req, res) => {
  try {
    const deletedTrip = await Trip.findByIdAndDelete(req.params.id);
    if (!deletedTrip) return res.status(404).json({ error: "Trip not found" });
    res.status(200).json({ message: "Trip deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error deleting trip" });
  }
};
