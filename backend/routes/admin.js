const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Internship = require("../models/Internship");

// GET admin stats
router.get("/stats", async (req, res) => {
  try {
    // Count total users and internships
    const totalUsers = await User.countDocuments();
    const totalInternships = await Internship.countDocuments();

    res.json([
      { name: "Users", value: totalUsers },
      { name: "Internships", value: totalInternships }
    ]);
  } catch (err) {
    console.error("Error fetching admin stats:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
