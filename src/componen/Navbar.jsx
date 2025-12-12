import React, { useState } from "react";
import Logo from "../assets/Logo.png";
import TeksRE from "../assets/TeksRE.png";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">

        {/* FLEX UTAMA */}
        <div className="flex justify-between items-center">

          {/* BAGIAN KIRI - LOGO LOGO */}
          <div className="flex items-center space-x-4">
            <img
              src={Logo}
              alt="Logo 1"
              className="h-10 w-auto object-contain"
            />
            <img
              src={TeksRE}
              alt="Logo 2"
              className="h-10 w-auto object-contain"
            />
          </div>

          {/* BAGIAN KANAN - MENU */}
            <ul className="hidden md:flex items-center gap-6 text-gray-700 font-medium">
              <li className="hover:text-blue-600 cursor-pointer">Home</li>
              <li className="hover:text-blue-600 cursor-pointer">About</li>
              <li className="hover:text-blue-600 cursor-pointer">Program</li>
              <li className="hover:text-blue-600 cursor-pointer">Project</li>
              <li className="hover:text-blue-600 cursor-pointer">Testimonials</li>
              <li className="hover:text-blue-600 cursor-pointer">Contact</li>
            </ul>

        </div>

      </div>
    </nav>
  );
}
