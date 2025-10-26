// src/pages/Profile.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/"); // redirect to login if not logged in
      return;
    }
    fetchProfile(token);
  }, [navigate]);

  const fetchProfile = async (token) => {
    try {
      const res = await fetch("https://fullstack2-9ldj.onrender.com/api/auth/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (res.status === 401) {
        navigate("/"); // token invalid, redirect to login
        return;
      }

      if (!res.ok) {
        throw new Error("Failed to fetch profile");
      }

      const data = await res.json();
      setProfile(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Unable to fetch profile.");
      setLoading(false);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading profile...</p>;
  if (error) return <p className="text-center text-red-600 mt-10">{error}</p>;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <div className="flex-grow container mx-auto p-4">
        <h2 className="text-2xl font-bold mb-6">My Profile</h2>

        <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
          <p className="mb-2">
            <span className="font-semibold">Name:</span> {profile.name}
          </p>
          <p className="mb-2">
            <span className="font-semibold">Email:</span> {profile.email}
          </p>
          {profile.role && (
            <p className="mb-2">
              <span className="font-semibold">Role:</span> {profile.role}
            </p>
          )}
          {profile.department && (
            <p className="mb-2">
              <span className="font-semibold">Department:</span> {profile.department}
            </p>
          )}
          {profile.year && (
            <p className="mb-2">
              <span className="font-semibold">Year:</span> {profile.year}
            </p>
          )}
        </div>
      </div>

      <footer className="bg-gray-800 text-white p-4 text-center">
        &copy; {new Date().getFullYear()} Internship Tracker
      </footer>
    </div>
  );
};

export default Profile;
