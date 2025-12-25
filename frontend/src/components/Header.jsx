import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";
import SignInModal from "./SignInModal";
import "../App.css";

function Header() {
  const { user, signOut } = useContext(UserContext);
  const [showSignIn, setShowSignIn] = useState(false);

  return (
    <>
      <header className="mc-header">
        <div className="mc-header-inner">
          <Link to="/" className="mc-brand">
            <div className="mc-logo">🩺</div>
            <div className="mc-title">MediConnect</div>
          </Link>

          <nav className="mc-nav">
            <Link to="/" className="mc-nav-link active">Home</Link>
            <Link to="/book-doctor" className="mc-nav-link">Book Doctor</Link>
            <Link to="/lab-tests" className="mc-nav-link">Lab Tests</Link>
            <Link to="/dashboard" className="mc-nav-link">Dashboard</Link>
          </nav>

          <div className="mc-actions">
            {user ? (
              <>
                <span style={{ color: "#666", marginRight: "12px", fontSize: "14px" }}>
                  👤 {user}
                </span>
                <button className="mc-ghost" onClick={signOut}>
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <button className="mc-ghost" onClick={() => setShowSignIn(true)}>Sign In</button>
                <button className="mc-primary" onClick={() => setShowSignIn(true)}>Get Started</button>
              </>
            )}
          </div>
        </div>
      </header>
      
      <SignInModal isOpen={showSignIn} onClose={() => setShowSignIn(false)} />
    </>
  );
}

export default Header;
