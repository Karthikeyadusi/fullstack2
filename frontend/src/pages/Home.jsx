import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Home.css"; // optional, for styling cards

function Home() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch all internships
    const fetchInternships = async () => {
      try {
        const response = await axios.get("https://fullstack2-9ldj.onrender.com/api/internships");
        setInternships(response.data); // assume response is an array of internships
      } catch (error) {
        console.error("Error fetching internships:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInternships();
  }, []);

  if (loading) return <p>Loading internships...</p>;
  if (internships.length === 0) return <p>No internships available.</p>;

  return (
    <div className="home-container">
      <h1>All Internships</h1>
      <div className="internship-grid">
        {internships.map((internship) => (
          <div key={internship._id} className="internship-card">
            <h2>{internship.company}</h2>
            <p><strong>Role:</strong> {internship.role}</p>
            <p><strong>Location:</strong> {internship.location}</p>
            <p><strong>Duration:</strong> {internship.duration}</p>
            <p><strong>Stipend:</strong> {internship.stipend}</p>
            <p>{internship.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
