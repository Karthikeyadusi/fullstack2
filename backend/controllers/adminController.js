const User = require("../models/User");
const Internship = require("../models/Internship");

exports.getStats = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: "student" });
    const totalInternships = await Internship.countDocuments();
    const internshipData = await Internship.find().select("title applicants");

    res.json({
      totalStudents,
      totalInternships,
      internshipData: internshipData.map((i) => ({
        title: i.title,
        applicants: i.applicants.length,
      })),
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching stats", error: err.message });
  }
};
