import { useState } from "react";
import axios from "axios";

function LabBooking() {
  const [form, setForm] = useState({
    patient_name: "",
    test_name: "",
    date: "",
    time: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async () => {
    try {
      await axios.post("http://127.0.0.1:8000/lab/", form);
      alert("Lab Test Booked Successfully");
      setForm({ patient_name: "", test_name: "", date: "", time: "" });
    } catch (err) {
      alert("Error booking lab test");
    }
  };

  return (
    <div className="card">
      <h2>🧪 Lab Test Booking</h2>

      <label className="mc-label">Patient</label>
      <input className="mc-input" name="patient_name" placeholder="Patient Name" value={form.patient_name} onChange={handleChange} />

      <label className="mc-label">Test</label>
      <input className="mc-input" name="test_name" placeholder="Test Name" value={form.test_name} onChange={handleChange} />

      <div className="mc-row">
        <input className="mc-input" name="date" type="date" value={form.date} onChange={handleChange} />
        <input className="mc-input" name="time" type="time" value={form.time} onChange={handleChange} />
      </div>

      <button className="mc-primary" onClick={submitForm}>Book Lab Test</button>
    </div>
  );
}

export default LabBooking;
