import { useState } from "react";
import axios from "axios";

function DoctorAppointment() {
  const [form, setForm] = useState({
    patient_name: "",
    doctor_name: "",
    department: "",
    date: "",
    time: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async () => {
    try {
      await axios.post("http://127.0.0.1:8000/appointment/", form);
      alert("Doctor Appointment Booked");
      setForm({
        patient_name: "",
        doctor_name: "",
        department: "",
        date: "",
        time: ""
      });
    } catch (err) {
      alert("Error booking appointment");
    }
  };

  return (
    <div className="card">
      <h2>🩺 Doctor Appointment</h2>

      <label className="mc-label">Patient</label>
      <input className="mc-input" name="patient_name" placeholder="Patient Name" value={form.patient_name} onChange={handleChange} />

      <label className="mc-label">Doctor</label>
      <input className="mc-input" name="doctor_name" placeholder="Doctor Name" value={form.doctor_name} onChange={handleChange} />

      <label className="mc-label">Department</label>
      <input className="mc-input" name="department" placeholder="Department" value={form.department} onChange={handleChange} />

      <div className="mc-row">
        <input className="mc-input" name="date" type="date" value={form.date} onChange={handleChange} />
        <input className="mc-input" name="time" type="time" value={form.time} onChange={handleChange} />
      </div>

      <button className="mc-primary" onClick={submitForm}>Book Appointment</button>
    </div>
  );
}

export default DoctorAppointment;
