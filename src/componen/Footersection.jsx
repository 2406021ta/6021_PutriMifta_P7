import React from "react";
import footer from "../assets/footer.png"; 

export default function footersection() {
  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4">

        {/* GRID MAIN */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* LEFT COLUMN */}
          <div className="flex flex-col space-y-4">

            {/* LOGO */}
            <img 
              src={footer} 
              alt="Logo Ruang Ekspresi"
              className="w-120 h-auto"
            />

            <p className="text-white leading-relaxed">
              Wadah kreatif dan kompetitif untuk mahasiswa yang ingin 
              mengembangkan potensi melalui ideation, creation, collaboration, 
              dan guidance.
            </p>

            <p className="text-white text-sm">
              Jl. Ringroad Selatan, Kragilan, Tamantirto, Kec. Kasihan, 
              Bantul, Daerah Istimewa Yogyakarta 55184
            </p>

            <p className="text-white text-sm">ruang_ekspresi@webmail.uad.ac.id</p>
            <p className="text-white text-sm">(0274) 511830</p>
          </div>

          {/* QUICK LINKS */}
          <div className="flex flex-col">
            <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li><a className="text-white hover:text-white">Home</a></li>
              <li><a className="text-white hover:text-white">About</a></li>
              <li><a className="text-white hover:text-white">Program</a></li>
              <li><a className="text-white hover:text-white">Projects</a></li>
              <li><a className="text-white hover:text-white">Testimonials</a></li>
              <li><a className="text-white hover:text-white">Contact</a></li>
            </ul>
          </div>

          {/* PROGRAMS */}
          <div className="flex flex-col">
            <h4 className="font-semibold mb-4 text-lg">Programs</h4>
            <ul className="space-y-2">
              <li><a className="text-white hover:text-white">Career Talks</a></li>
              <li><a className="text-white hover:text-white">Extra Classes</a></li>
              <li><a className="text-white hover:text-white">Project Work</a></li>
              <li><a className="text-white hover:text-white">Mentoring</a></li>
            </ul>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-white mt-20 pt-10 text-center text-white text-sm">
          © 2025 Ruang Ekspresi | All Rights Reserved
        </div>

      </div>
    </footer>
  );
}