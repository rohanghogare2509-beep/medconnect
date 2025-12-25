import React, { useState, useContext } from "react";
import { UserContext } from "../contexts/UserContext";
import "../styles/SignInModal.css";

function SignInModal({ isOpen, onClose }) {
  const { signIn } = useContext(UserContext);
  const [name, setName] = useState("");

  const handleSignIn = () => {
    if (name.trim()) {
      signIn(name);
      setName("");
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <div className="modal-inner">
          <div className="modal-image">
            <div className="medical-hero">
              🏥
            </div>
          </div>
          
          <div className="modal-form">
            <h2>Welcome to MediConnect</h2>
            <p>Enter your name to get started</p>
            
            <input
              type="text"
              placeholder="Your Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSignIn()}
              autoFocus
              className="signin-input"
            />
            
            <button
              className="signin-button"
              onClick={handleSignIn}
              disabled={!name.trim()}
            >
              Sign In & Continue
            </button>
            
            <p className="modal-footer">
              Secure • Private • Easy Access
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignInModal;
