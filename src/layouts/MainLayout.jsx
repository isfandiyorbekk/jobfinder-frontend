import React from "react";
import NavBar from "../companets/NavBar";
import { Outlet } from "react-router-dom";
import Footer from "../companets/Footer";
import ScrollToTop from "../companets/ScrollToTop";

function MainLayout() {
  return (
    <>
      <ScrollToTop />
      <NavBar />
      <Outlet />
      <Footer />
    </>
  );
}

export default MainLayout;
