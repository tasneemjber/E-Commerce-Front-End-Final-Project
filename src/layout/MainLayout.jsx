import React from "react";
import { Outlet } from "react-router-dom";
import CustomNavbar from "../components/user/navbar/Navbar.jsx"; 
import Footer from "../components/user/footer/Footer.jsx"; 

export default function MainLayout() {
  return (
    <>
      <CustomNavbar />
      <main>
        <Outlet />
      </main>
      <Footer/>
    </>
  );
}
