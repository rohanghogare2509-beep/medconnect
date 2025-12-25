import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import BookDoctorPage from "./pages/BookDoctorPage";
import LabTestsPage from "./pages/LabTestsPage";
import DashboardPage from "./pages/DashboardPage";
import { UserProvider } from "./contexts/UserContext";
import "./App.css";

function App() {
  return (
    <UserProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/book-doctor" element={<BookDoctorPage />} />
          <Route path="/lab-tests" element={<LabTestsPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;
