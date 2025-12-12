import React from "react";
import Navbar from "./componen/Navbar.jsx";
import HeroSection from "./componen/HeroSection.jsx";
import PilarSection from "./componen/PilarSection.jsx";
import Jadwal from "./componen/Jadwal.jsx";
import Galeri from "./componen/galeri.jsx";
import TestimoniData from "./componen/TestimoniData.jsx"; // <-- benar
import Footer from "./componen/footersection.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <PilarSection />
      <Jadwal />
      <Galeri />
      <TestimoniData />   {/* panggil yg benar */}
      <Footer />
    </>
  );
}

