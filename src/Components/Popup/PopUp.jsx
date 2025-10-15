import React, { useState, useEffect, useRef } from "react";
import closeicon from '../../assets/closeicon.svg'
import Step1 from "./Step1";

export default function Popup() {
  const [showPopup, setShowPopup] = useState(false);
  const popupRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setShowPopup(false);
      }
    };

    if (showPopup) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showPopup]);

  if (!showPopup) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        ref={popupRef}
        style={{
          position: "relative",
          background: "#F5F5F5",
          borderRadius: "5px",
          padding: "24px",
          width: "500px",
          height:'60vh',
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          animation: "fadeIn 0.3s ease-in-out",
        }}
      >
        <button
          onClick={() => setShowPopup(false)}
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            background: "transparent",
            border: "none",
            fontSize: "18px",
            cursor: "pointer",
            color: "#888",
          }}
          aria-label="Close popup"
        >
          <img src={closeicon} alt="close icon" />
        </button>

        <Step1 />


      </div>
    </div>
  );
}
