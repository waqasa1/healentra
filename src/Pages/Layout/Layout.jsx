import React from "react";
import Sidebar from './Sidebar'
import { Outlet } from "react-router-dom";
import "../../styles/layout.css"

const Layout = () => {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="dashboard-container">
        <Outlet /> 
      </main>
    </div>
  );
};

export default Layout;
