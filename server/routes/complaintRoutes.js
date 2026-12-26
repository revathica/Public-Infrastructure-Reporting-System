const express = require("express");
const Complaint = require("../models/Complaint");
const { authMiddleware, adminMiddleware } = require("../middleware/authMiddleware");

const router = express.Router();

// Submit new complaint
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, category, description, photo, location, latitude, longitude } = req.body;

    const complaint = await Complaint.create({
      title,
      category,
      description,
      photo,
      location,
      latitude,
      longitude,
      citizen: req.user.id,
    });

    res.status(201).json({
      message: "Complaint submitted successfully",
      complaint,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get citizen's complaints
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const complaints = await Complaint.find({
      citizen: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Get all complaints
router.get("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("citizen", "name email")
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Update complaint status
router.put("/:id/status", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["Pending", "Confirmed", "Processing", "Completed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      {
        status,
        notification:
          status === "Completed"
            ? "Your complaint has been completed."
            : `Your complaint status is now ${status}.`,
      },
      { new: true }
    );

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.json({
      message: "Status updated successfully",
      complaint,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;