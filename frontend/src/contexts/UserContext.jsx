import React, { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("medconnect_patient_name");
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  const signIn = (patientName) => {
    setUser(patientName);
    localStorage.setItem("medconnect_patient_name", patientName);
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem("medconnect_patient_name");
  };

  return (
    <UserContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </UserContext.Provider>
  );
}
