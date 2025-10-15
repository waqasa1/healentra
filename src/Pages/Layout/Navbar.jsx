import React from "react";
import logo from "../../assets/logo.svg";
import bellicon from "../../assets/bellicon.svg";
import profilepic from "../../assets/profilepic.png";
import "../../styles/navbar.css";

export default function Navbar() {
  return (
    <header style={{ display: "flex", justifyContent: "space-between", padding: "10px 30px"}}>

      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <img src={logo} alt="Healentra Logo" style={{ height: "52px", width: "auto" }} />
      </div>


      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <div className="bell-icon">
          <img src={bellicon} alt="Notifications" style={{ height: "22px", width: "22px", cursor: "pointer", }} />
        </div>

        <div style={{
          display: "flex", alignItems: "center", gap: "8px", backgroundColor: "#F7F9FC", padding: "6px 12px",
          borderRadius: "10px", border: "1px solid #E0E4E7", cursor: "pointer",
        }}>
          <img src={profilepic} alt="Profile" style={{ height: "28px", width: "28px", borderRadius: "50%", objectFit: "cover", }} />
          <span style={{ fontWeight: "500", color: "#333" }}>Dr. Kim</span>
        </div>
      </div>
    </header>
  );
}
