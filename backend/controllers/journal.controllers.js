import Journal from "../models/journal.model.js";

// Create a journal
export const createJournal = async (req, res) => {
  const { userId, tripId, type, title, content, tags = [], images = [] } = req.body;

  try {
    // Validate input
    if (!userId || !title || !content) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // For trip journals, ensure tripId is provided
    if (type === "trip" && !tripId) {
      return res.status(400).json({ message: "Trip ID is required for trip journals" });
    }

    // Create the journal
    const newJournal = new Journal({
      userId,
      tripId: type === "trip" ? tripId : null, // Set tripId only for trip journals
      type,
      title,
      content,
      tags: Array.isArray(tags) ? tags : [],
      images: Array.isArray(images) ? images : [],
    });

    await newJournal.save();
    res.status(201).json(newJournal);
  } catch (error) {
    console.error("Error creating journal:", error);
    res.status(500).json({ message: "Failed to create journal" });
  }
};

// Get all journals for a user
export const getUserJournals = async (req, res) => {
  const { userId } = req.params;

  try {
    // Fetch all journals for the user
    const journals = await Journal.find({ userId });

    // Separate trip-specific and common journals
    const tripJournals = journals.filter((journal) => journal.type === "trip");
    const commonJournals = journals.filter((journal) => journal.type === "common");

    res.status(200).json({ tripJournals, commonJournals });
  } catch (error) {
    console.error("Error fetching journals:", error);
    res.status(500).json({ message: "Failed to fetch journals" });
  }
};

// Get journals for a specific trip
export const getTripJournals = async (req, res) => {
  const { tripId } = req.params;

  try {
    const journals = await Journal.find({ tripId, type: "trip" });
    res.status(200).json(journals);
  } catch (error) {
    console.error("Error fetching trip journals:", error);
    res.status(500).json({ message: "Failed to fetch trip journals" });
  }
};

// Update a journal
export const updateJournal = async (req, res) => {
  const { journalId } = req.params;
  const { title, content, tags = [], images = [] } = req.body;

  try {
    const updatedJournal = await Journal.findByIdAndUpdate(
      journalId,
      { title, content, tags, images, lastUpdated: Date.now() },
      { new: true }
    );

    if (!updatedJournal) {
      return res.status(404).json({ message: "Journal not found" });
    }

    res.status(200).json(updatedJournal);
  } catch (error) {
    console.error("Error updating journal:", error);
    res.status(500).json({ message: "Failed to update journal" });
  }
};

// Delete a journal
export const deleteJournal = async (req, res) => {
  const { journalId } = req.params;

  try {
    const deletedJournal = await Journal.findByIdAndDelete(journalId);

    if (!deletedJournal) {
      return res.status(404).json({ message: "Journal not found" });
    }

    res.status(200).json({ message: "Journal deleted successfully" });
  } catch (error) {
    console.error("Error deleting journal:", error);
    res.status(500).json({ message: "Failed to delete journal" });
  }
};