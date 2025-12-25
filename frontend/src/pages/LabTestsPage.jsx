import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { UserContext } from "../contexts/UserContext";
import SignInModal from "../components/SignInModal";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

function LabTestsPage() {
  const { user } = useContext(UserContext);
  const [tests, setTests] = useState([]);
  const [bookedTests, setBookedTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTests, setSelectedTests] = useState([]);
  const [showSignIn, setShowSignIn] = useState(!user);
  const [form, setForm] = useState({
    patient_name: user || "",
    test_name: "",
    date: "",
    time: ""
  });

  // Update form patient_name when user context changes
  useEffect(() => {
    if (user) {
      setForm((prev) => ({ ...prev, patient_name: user }));
      setShowSignIn(false);
      fetchBookedTests();
    }
  }, [user]);

  useEffect(() => {
    // Fetch available lab tests
    axios
      .get(`${API_BASE}/lab/tests/`)
      .then((res) => {
        setTests(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching lab tests:", err);
        setLoading(false);
      });
  }, []);

  const fetchBookedTests = async () => {
    if (!user) return;
    try {
      const res = await axios.get(`${API_BASE}/lab/`, {
        params: { patient_name: user }
      });
      setBookedTests(res.data);
    } catch (err) {
      console.error("Error fetching booked tests:", err);
    }
  };

  const handleSelectTest = (test) => {
    if (selectedTests.find((t) => t.id === test.id)) {
      setSelectedTests(selectedTests.filter((t) => t.id !== test.id));
    } else {
      setSelectedTests([...selectedTests, test]);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async () => {
    if (selectedTests.length === 0) {
      alert("Please select at least one test");
      return;
    }

    try {
      for (let test of selectedTests) {
        await axios.post(`${API_BASE}/lab/`, {
          patient_name: form.patient_name,
          test_name: test.name,
          date: form.date,
          time: form.time
        });
      }
      alert("Lab Tests Booked Successfully!");
      setForm({ ...form, test_name: "", date: "", time: "" });
      setSelectedTests([]);
      // Refresh booked tests list
      await fetchBookedTests();
    } catch (err) {
      alert("Error booking lab tests");
    }
  };

  if (loading) return <div className="container"><p>Loading lab tests...</p></div>;

  // Show sign-in modal if no user
  if (showSignIn) {
    return (
      <div>
        <section className="page-header">
          <h1>Book Lab Tests</h1>
          <p>Schedule diagnostic tests and get accurate results</p>
        </section>

        <SignInModal isOpen={showSignIn} onClose={() => setShowSignIn(false)} />
      </div>
    );
  }

  const categories = ["All", ...new Set(tests.map((t) => t.category))];
  const totalPrice = selectedTests.reduce(
    (sum, t) => sum + parseInt(t.price.replace(/\D/g, "")),
    0
  );

  return (
    <div>
      <section className="page-header">
        <h1>Book Lab Tests</h1>
        <p>Schedule diagnostic tests and get accurate results</p>
      </section>

      <section className="container">
        <div className="lab-layout">
          <div className="lab-tests-grid">
            <div className="lab-filters">
              <input type="text" placeholder="Search for tests..." />
              <div className="category-buttons">
                {categories.map((cat) => (
                  <button key={cat} className="category-btn">
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="tests-list">
              {tests.map((test) => (
                <div
                  key={test.id}
                  className={`test-card ${
                    selectedTests.find((t) => t.id === test.id) ? "selected" : ""
                  }`}
                  onClick={() => handleSelectTest(test)}
                >
                  <div className="test-checkbox">
                    {selectedTests.find((t) => t.id === test.id) && "✓"}
                  </div>
                  <div className="test-icon">{test.icon}</div>
                  <div className="test-content">
                    <h3>{test.name}</h3>
                    <p className="category">{test.category}</p>
                    <p className="description">{test.description}</p>
                    <div className="test-meta">
                      <span>⏱️ {test.timing}</span>
                      <span>{test.preparation}</span>
                    </div>
                  </div>
                  <div className="test-price">{test.price}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lab-sidebar">
            <div className="selected-tests-card">
              <h2>Selected Tests</h2>
              {selectedTests.length === 0 ? (
                <p>No tests selected. Click on tests to add them.</p>
              ) : (
                <div className="selected-list">
                  {selectedTests.map((test) => (
                    <div key={test.id} className="selected-item">
                      <span>{test.name}</span>
                      <span className="price">{test.price}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="total-section">
                <div className="total">
                  <span>Total</span>
                  <span className="total-price">${totalPrice}</span>
                </div>
              </div>

              <div className="booking-form">
                <label className="mc-label">Patient Name</label>
                <input
                  className="mc-input"
                  name="patient_name"
                  placeholder="Your name"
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

                <button
                  className="mc-primary large"
                  onClick={submitForm}
                  disabled={selectedTests.length === 0}
                >
                  Proceed to Book
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* My Bookings Section */}
        {bookedTests.length > 0 && (
          <div style={{ marginTop: "60px", paddingTop: "40px", borderTop: "2px solid #f0f0f0" }}>
            <h2 style={{ marginBottom: "30px", color: "#333" }}>Your Booked Tests</h2>
            <div className="bookings-grid" style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "20px"
            }}>
              {bookedTests.map((booking, idx) => (
                <div key={idx} className="booking-card" style={{
                  padding: "20px",
                  backgroundColor: "#f9f9f9",
                  borderRadius: "8px",
                  border: "1px solid #e0e0e0",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
                }}>
                  <h3 style={{ margin: "0 0 12px 0", color: "#19a57a", fontSize: "16px" }}>
                    {booking.test_name}
                  </h3>
                  <p style={{ margin: "8px 0", fontSize: "14px", color: "#666" }}>
                    📅 <strong>{booking.date}</strong>
                  </p>
                  <p style={{ margin: "8px 0", fontSize: "14px", color: "#666" }}>
                    🕐 <strong>{booking.time}</strong>
                  </p>
                  <p style={{ margin: "8px 0", fontSize: "13px", color: "#999" }}>
                    Patient: {booking.patient_name}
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


export default LabTestsPage;
