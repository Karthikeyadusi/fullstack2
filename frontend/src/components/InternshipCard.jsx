import React from "react";
import "./InternshipCard.css";

function InternshipCard({ intern }) {
  return (
    <div className="card">
      <h3>{intern.company}</h3>
      <p><strong>Role:</strong> {intern.role}</p>
      <p><strong>Duration:</strong> {intern.duration}</p>
      <p><strong>Stipend:</strong> {intern.stipend}</p>
      <p><strong>Location:</strong> {intern.location}</p>
      <p><strong>Description:</strong> {intern.description}</p>
    </div>
  );
}

export default InternshipCard;
