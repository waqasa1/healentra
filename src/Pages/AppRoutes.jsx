import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./Layout/Layout";
import ScrollToTop from './ScrollToTop'
import Dashboard from "./Dashboard/Dashboard";


const AppRoutes = () => {
  return (
    <>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Layout />}>
      <Route index element={<Dashboard/>}/>
      </Route>
    </Routes>
    </>
  );
};

export default AppRoutes;
