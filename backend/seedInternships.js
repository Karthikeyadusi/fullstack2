// seedInternships.js
const mongoose = require("mongoose");
const Internship = require("./models/Internship");
require("dotenv").config();

mongoose
  .connect(process.env.MONGO_URI, {})
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

const sampleInternships = [
  {
    studentId: "68fb96d10619a7d45f5a2170", // V Charitha
    company: "Google",
    role: "Software Engineering Intern",
    duration: "3 months",
    startDate: new Date("2025-06-01"),
    endDate: new Date("2025-08-31"),
    stipend: "$3000",
    location: "Mountain View, CA",
    description: "Worked on developing internal tools for data analysis.",
  },
  {
    studentId: "68fdf4a7e9b12fc558f54509", // charitha
    company: "Microsoft",
    role: "AI Research Intern",
    duration: "6 months",
    startDate: new Date("2025-07-01"),
    endDate: new Date("2025-12-31"),
    stipend: "$3500",
    location: "Redmond, WA",
    description: "Worked on natural language processing projects.",
  },
  {
    studentId: "68fdf571e9b12fc558f5450c", // satyasri
    company: "Amazon",
    role: "Frontend Developer Intern",
    duration: "3 months",
    startDate: new Date("2025-05-01"),
    endDate: new Date("2025-07-31"),
    stipend: "$2800",
    location: "Seattle, WA",
    description: "Developed React components for e-commerce platform.",
  },
];

async function seed() {
  try {
    await Internship.deleteMany(); // optional: clear existing internships
    const inserted = await Internship.insertMany(sampleInternships);
    console.log("Inserted internships:", inserted);
    mongoose.connection.close();
  } catch (err) {
    console.error("Error inserting internships:", err);
    mongoose.connection.close();
  }
}

seed();
