import React, { useState } from "react";
import parisImg from "./assets/Paris.jpg";
import tokyoImg from "./assets/Tokyo.jpg";
import newyorkImg from "./assets/NewYork.jpg";

export default function TripExplorer() {
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    people: 1,
  });

  const destinations = [
    { id: 1, name: "Paris", image: parisImg },
    { id: 2, name: "Tokyo", image: tokyoImg },
    { id: 3, name: "New York", image: newyorkImg },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const confirmBooking = (e) => {
    e.preventDefault();
    alert(
      `🎉 Thank you ${formData.name}! Your trip to ${selectedPlace.name} is booked for ${formData.people} person(s) on ${formData.date}.`
    );
    setSelectedPlace(null);
    setFormData({ name: "", email: "", date: "", people: 1 });
  };

  return (
    <div 
      style={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        backgroundColor: "#fce7f3",
        boxSizing: "border-box",
        margin: 0,
        position: "relative"
      }}
    >
      <div 
        style={{
          backgroundColor: "white",
          width: "100%",
          maxWidth: "1200px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "32px",
          borderRadius: "16px",
          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
          boxSizing: "border-box"
        }}
      >
        {/* Centered heading */}
        <h1 
          style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            color: "#be185d",
            marginBottom: "32px",
            textAlign: "center",
            margin: "0 0 32px 0"
          }}
        >
          ✈️ Welcome To TripMate
        </h1>

        {/* Show destinations */}
        {!selectedPlace && (
          <div 
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
              width: "100%",
              justifyItems: "center"
            }}
          >
            {destinations.map((place) => (
              <div
                key={place.id}
                style={{
                  backgroundColor: "#fce7f3",
                  borderRadius: "16px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  overflow: "hidden",
                  transition: "transform 0.2s ease",
                  width: "100%",
                  maxWidth: "350px",
                  cursor: "pointer"
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
              >
                <img
                  src={place.image}
                  alt={place.name}
                  style={{
                    width: "100%",
                    height: "224px",
                    objectFit: "cover"
                  }}
                />
                <div style={{ padding: "16px", textAlign: "center" }}>
                  <h2 
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: "600",
                      color: "#be185d",
                      margin: "0 0 16px 0"
                    }}
                  >
                    {place.name}
                  </h2>
                  <button
                    onClick={() => setSelectedPlace(place)}
                    style={{
                      backgroundColor: "#ec4899",
                      color: "white",
                      padding: "8px 16px",
                      borderRadius: "8px",
                      fontWeight: "bold",
                      border: "none",
                      cursor: "pointer",
                      transition: "background-color 0.2s ease"
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = "#db2777"}
                    onMouseLeave={(e) => e.target.style.backgroundColor = "#ec4899"}
                  >
                    Select
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Booking form */}
        {selectedPlace && (
          <div 
            style={{
              backgroundColor: "#fdf2f8",
              borderRadius: "16px",
              boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
              padding: "24px",
              width: "100%",
              maxWidth: "512px",
              boxSizing: "border-box"
            }}
          >
            <h2 
              style={{
                fontSize: "1.5rem",
                fontWeight: "bold",
                textAlign: "center",
                color: "#be185d",
                marginBottom: "24px",
                margin: "0 0 24px 0"
              }}
            >
              Book your trip to {selectedPlace.name}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                style={{
                  width: "100%",
                  border: "1px solid #d1d5db",
                  padding: "12px",
                  borderRadius: "8px",
                  fontSize: "16px",
                  boxSizing: "border-box"
                }}
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                style={{
                  width: "100%",
                  border: "1px solid #d1d5db",
                  padding: "12px",
                  borderRadius: "8px",
                  fontSize: "16px",
                  boxSizing: "border-box"
                }}
              />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  border: "1px solid #d1d5db",
                  padding: "12px",
                  borderRadius: "8px",
                  fontSize: "16px",
                  boxSizing: "border-box"
                }}
              />
              <input
                type="number"
                name="people"
                min="1"
                value={formData.people}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  border: "1px solid #d1d5db",
                  padding: "12px",
                  borderRadius: "8px",
                  fontSize: "16px",
                  boxSizing: "border-box"
                }}
              />
              <button
                onClick={confirmBooking}
                style={{
                  width: "100%",
                  backgroundColor: "#ec4899",
                  color: "white",
                  padding: "12px",
                  borderRadius: "8px",
                  fontWeight: "bold",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "16px",
                  transition: "background-color 0.2s ease"
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = "#db2777"}
                onMouseLeave={(e) => e.target.style.backgroundColor = "#ec4899"}
              >
                Confirm Booking
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}