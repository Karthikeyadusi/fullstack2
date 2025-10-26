const mongoose = require("mongoose");

const InternshipSchema = new mongoose.Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  duration: { type: String, required: true },
  stipend: { type: String, required: false },
  location: { type: String, required: false },
  description: { type: String, required: false },
});

module.exports = mongoose.model("Internship", InternshipSchema);
