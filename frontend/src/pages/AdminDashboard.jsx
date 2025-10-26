import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("https://fullstack2-9ldj.onrender.com/api/admin/stats");
        setStats(res.data || []); // Ensure it's always an array
      } catch (err) {
        console.error("Error fetching stats:", err);
        setStats([]); // fallback to empty array
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h1>Admin Dashboard</h1>
      {stats.length === 0 ? (
        <p>No stats available.</p>
      ) : (
        <ul>
          {stats.map((stat, index) => (
            <li key={index}>
              {stat.name}: {stat.value}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AdminDashboard;
