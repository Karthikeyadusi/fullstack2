// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Check token and redirect if not logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/"); // redirect to login
    } else {
      fetchInternships(token);
    }
  }, [navigate]);

  // Fetch internships with token
  const fetchInternships = async (token) => {
    try {
      const res = await fetch("https://fullstack2-9ldj.onrender.com/api/internships", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to fetch internships");
        setLoading(false);
        return;
      }

      setInternships(data); // assuming backend returns array
      setLoading(false);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Something went wrong. Please try again later.");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-grow container mx-auto p-4">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

        {loading && <p>Loading internships...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {!loading && !error && internships.length === 0 && (
          <p>No internships available.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {!loading &&
            internships.length > 0 &&
            internships.map((internship) => (
              <div
                key={internship._id}
                className="border rounded-lg shadow-md p-4 hover:shadow-xl transition-shadow duration-300 bg-white"
              >
                <h3 className="text-xl font-semibold mb-2">
                  {internship.company} - {internship.role}
                </h3>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Duration:</span>{" "}
                  {internship.duration}
                </p>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Start:</span>{" "}
                  {new Date(internship.startDate).toLocaleDateString()}
                </p>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">End:</span>{" "}
                  {new Date(internship.endDate).toLocaleDateString()}
                </p>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Stipend:</span>{" "}
                  {internship.stipend || "N/A"}
                </p>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Location:</span>{" "}
                  {internship.location || "N/A"}
                </p>
                <p className="text-gray-700 mt-2">
                  <span className="font-semibold">Description:</span>{" "}
                  {internship.description || "N/A"}
                </p>
              </div>
            ))}
        </div>
      </div>

      {/* Footer always at bottom */}
      <footer className="bg-gray-800 text-white p-4 text-center">
        &copy; {new Date().getFullYear()} Internship Tracker
      </footer>
    </div>
  );
};

export default Dashboard;
