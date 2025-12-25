import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { UserContext } from "../contexts/UserContext";
import SignInModal from "../components/SignInModal";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

function BookDoctorPage() {
  const { user } = useContext(UserContext);
  const [doctors, setDoctors] = useState([]);
  const [bookedAppointments, setBookedAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showSignIn, setShowSignIn] = useState(!user);
  const [form, setForm] = useState({
    patient_name: user || "",
    doctor_name: "",
    department: "",
    date: "",
    time: ""
  });

  // Update form patient_name when user context changes
  useEffect(() => {
    if (user) {
      setForm((prev) => ({ ...prev, patient_name: user }));
      setShowSignIn(false);
      fetchBookedAppointments();
    }
  }, [user]);

  useEffect(() => {
    // Fetch doctors list
    axios
      .get(`${API_BASE}/appointment/doctors/`)
      .then((res) => {
        setDoctors(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching doctors:", err);
        setLoading(false);
      });
  }, []);

  const fetchBookedAppointments = async () => {
    if (!user) return;
    try {
      const res = await axios.get(`${API_BASE}/appointment/`, {
        params: { patient_name: user }
      });
      setBookedAppointments(res.data);
    } catch (err) {
      console.error("Error fetching appointments:", err);
    }
  };

  const handleSelectDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setForm({
      ...form,
      doctor_name: doctor.name,
      department: doctor.specialty
    });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async () => {
    try {
      await axios.post(`${API_BASE}/appointment/`, form);
      alert("Doctor Appointment Booked Successfully!");
      setForm({
        ...form,
        doctor_name: "",
        department: "",
        date: "",
        time: ""
      });
      setSelectedDoctor(null);
      // Refresh appointments
      await fetchBookedAppointments();
    } catch (err) {
      alert("Error booking appointment");
    }
  };

  if (loading) return <div className="container"><p>Loading doctors...</p></div>;

  // Show sign-in modal if no user
  if (showSignIn) {
    return (
      <div>
        <section className="page-header">
          <h1>Book a Doctor</h1>
          <p>Find and book appointments with our expert physicians</p>
        </section>
        <section className="container">
          <div style={{
            maxWidth: "400px",
            margin: "60px auto",
            padding: "40px",
            backgroundColor: "#f9f9f9",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            textAlign: "center"
          }}>
            <h2 style={{ marginBottom: "30px", color: "#333" }}>Enter Your Name</h2>
            <p style={{ color: "#999", marginBottom: "20px" }}>Sign in through the header button to access booking features</p>
          </div>
        </section>

        <SignInModal isOpen={showSignIn} onClose={() => setShowSignIn(false)} />
      </div>
    );
  }

  return (
    <div>
      <section className="page-header">
        <h1>Book a Doctor</h1>
        <p>Find and book appointments with our expert physicians</p>
      </section>

      <section className="container">
        <div className="doctors-layout">
          <div className="doctors-grid">
            <div className="search-bar">
              <input type="text" placeholder="Search by doctor name or specialty..." />
              <select>
                <option>All</option>
                <option>Cardiology</option>
                <option>Neurology</option>
                <option>Orthopedics</option>
                <option>General Medicine</option>
              </select>
            </div>

            <div className="doctors-list">
              {doctors.map((doctor) => (
                <div
                  key={doctor.id}
                  className={`doctor-card ${selectedDoctor?.id === doctor.id ? "selected" : ""}`}
                  onClick={() => handleSelectDoctor(doctor)}
                >
                  <div className="doctor-avatar">{doctor.image}</div>
                  <div className="doctor-info">
                    <h3>{doctor.name}</h3>
                    <p className="specialty">{doctor.specialty}</p>
                    <p className="experience">⏱️ {doctor.experience}</p>
                    <p className="location">📍 {doctor.location}</p>
                    <div className="doctor-footer">
                      <span className="rating">⭐ {doctor.rating} ({doctor.reviews})</span>
                      <span className="fee">{doctor.fee}</span>
                    </div>
                  </div>
                  {selectedDoctor?.id === doctor.id && (
                    <div className="checkmark">✓</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="booking-sidebar">
            <div className="booking-card">
              <h2>Book Appointment</h2>
              {selectedDoctor && (
                <div className="selected-doctor-info">
                  <p><strong>Selected:</strong> {selectedDoctor.name}</p>
                  <p className="specialty">{selectedDoctor.specialty}</p>
                </div>
              )}


              <label className="mc-label">Patient Name</label>
              <input
                className="mc-input"
                name="patient_name"
                placeholder="Enter your name"
                value={form.patient_name}
                onChange={handleChange}
                disabled
              />

              <label className="mc-label">Date</label>
              <input
                className="mc-input"
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
              />

              <label className="mc-label">Time</label>
              <input
                className="mc-input"
                name="time"
                type="time"
                value={form.time}
                onChange={handleChange}
              />

              <button className="mc-primary large" onClick={submitForm}>
                📅 Book Now
              </button>
            </div>
          </div>
        </div>

        {/* My Appointments Section */}
        {bookedAppointments.length > 0 && (
          <div style={{ marginTop: "60px", paddingTop: "40px", borderTop: "2px solid #f0f0f0" }}>
            <h2 style={{ marginBottom: "30px", color: "#333" }}>Your Booked Appointments</h2>
            <div className="appointments-grid" style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "20px"
            }}>
              {bookedAppointments.map((apt, idx) => (
                <div key={idx} className="appointment-card" style={{
                  padding: "20px",
                  backgroundColor: "#f9f9f9",
                  borderRadius: "8px",
                  border: "1px solid #e0e0e0",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
                }}>
                  <h3 style={{ margin: "0 0 12px 0", color: "#19a57a", fontSize: "16px" }}>
                    Dr. {apt.doctor_name}
                  </h3>
                  <p style={{ margin: "8px 0", fontSize: "14px", color: "#666" }}>
                    🏥 <strong>{apt.department}</strong>
                  </p>
                  <p style={{ margin: "8px 0", fontSize: "14px", color: "#666" }}>
                    📅 <strong>{apt.date}</strong>
                  </p>
                  <p style={{ margin: "8px 0", fontSize: "14px", color: "#666" }}>
                    🕐 <strong>{apt.time}</strong>
                  </p>
                  <p style={{ margin: "8px 0", fontSize: "13px", color: "#999" }}>
                    Patient: {apt.patient_name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default BookDoctorPage;
