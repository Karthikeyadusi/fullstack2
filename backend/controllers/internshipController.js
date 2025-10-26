const Internship = require("../models/Internship");

// Add internship
exports.addInternship = async (req, res) => {
  try {
    const newInternship = new Internship({
      ...req.body,
      studentId: req.user.id,
    });
    const savedInternship = await newInternship.save();
    res.status(201).json(savedInternship);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all internships (for admin)
exports.getAllInternships = async (req, res) => {
  try {
    const internships = await Internship.find().populate("studentId", "name email");
    res.status(200).json(internships);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get internships for logged-in user
exports.getUserInternships = async (req, res) => {
  try {
    const internships = await Internship.find({ studentId: req.user.id });
    res.status(200).json(internships);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
