import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { UserContext } from "../contexts/UserContext";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

function DashboardPage() {
  const { user } = useContext(UserContext);
  const [appointments, setAppointments] = useState([]);
  const [labTests, setLabTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    // Fetch user's appointments and lab tests with patient_name filter
    Promise.all([
      axios.get(`${API_BASE}/appointment/`, { params: { patient_name: user } }),
      axios.get(`${API_BASE}/lab/`, { params: { patient_name: user } })
    ])
      .then(([apptRes, labRes]) => {
        setAppointments(apptRes.data);
        setLabTests(labRes.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, [user]);

  const upcomingAppointments = appointments;
  const pendingLabTests = labTests;
  const completedVisits = appointments.filter((a) => a.completed);
  const resultsReady = labTests.filter((t) => t.status === "Completed");

  if (loading)
    return <div className="container"><p>Loading your dashboard...</p></div>;

  if (!user) {
    return (
      <div>
        <section className="page-header">
          <h1>Dashboard</h1>
          <p>Please sign in to view your bookings</p>
        </section>
        <section className="container" style={{ textAlign: "center", padding: "60px 20px" }}>
          <p style={{ fontSize: "16px", color: "#666" }}>Sign in on the Book Doctor or Lab Tests pages to see your bookings here.</p>
        </section>
      </div>
    );
  }

  return (
    <div>
      <section className="page-header">
        <h1>Welcome back, {user}</h1>
        <p>Manage your appointments and lab bookings</p>
      </section>

      <section className="container">
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-content">
              <p className="stat-number">{upcomingAppointments.length}</p>
              <p className="stat-label">Upcoming Appointments</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-content">
              <p className="stat-number">{pendingLabTests.length}</p>
              <p className="stat-label">Pending Lab Tests</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <p className="stat-number">{completedVisits.length}</p>
              <p className="stat-label">Completed Visits</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-content">
              <p className="stat-number">{resultsReady.length}</p>
              <p className="stat-label">Results Ready</p>
            </div>
          </div>
        </div>

        <div className="dashboard-tabs">
          <div className="tab-buttons">
            <button className="tab-btn active">Overview</button>
            <button className="tab-btn">Appointments</button>
            <button className="tab-btn">Lab Tests</button>
          </div>

          <div className="tab-content">
            <div className="dashboard-grid">
              <div className="dashboard-section">
                <h2>📅 Upcoming Appointments</h2>
                {upcomingAppointments.length === 0 ? (
                  <p>No upcoming appointments. <a href="/book-doctor">Book one now</a></p>
                ) : (
                  <div className="appointments-list">
                    {upcomingAppointments.map((apt, idx) => (
                      <div key={idx} className="appointment-item">
                        <div className="appointment-avatar">👨‍⚕️</div>
                        <div className="appointment-info">
                          <h3>{apt.doctor_name}</h3>
                          <p>{apt.department}</p>
                          <p className="appointment-date">
                            📅 {apt.date} at {apt.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="dashboard-section">
                <h2>🧪 Pending Lab Tests</h2>
                {pendingLabTests.length === 0 ? (
                  <p>No pending lab tests. <a href="/lab-tests">Book one now</a></p>
                ) : (
                  <div className="tests-list">
                    {pendingLabTests.map((test, idx) => (
                      <div key={idx} className="test-item">
                        <div className="test-icon">🧪</div>
                        <div className="test-info">
                          <h3>{test.test_name}</h3>
                          <p className="test-status">
                            <span className="pending-badge">⏳ Pending</span>
                          </p>
                          <p className="test-date">
                            📅 {test.date} at {test.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
