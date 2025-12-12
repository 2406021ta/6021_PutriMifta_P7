import React, { useState } from "react";
import { ShowcaseProjects } from "../Data/SoftcaseProject.js";

export default function Galeri() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? ShowcaseProjects.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === ShowcaseProjects.length - 1 ? 0 : prev + 1
    );
  };

  if (!ShowcaseProjects || ShowcaseProjects.length === 0) {
    return <div className="p-8 bg-red-100 text-red-700 text-center">Tidak ada data projects!</div>;
  }

  const project = ShowcaseProjects[currentIndex];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-2">
          Showcase <span className="text-blue-500">Student Projects</span>
        </h2>
        <p className="text-gray-600 text-center mb-12">
          Karya-karya inovatif yang telah dihasilkan oleh mahasiswa <br />
          dalam program Ruang Ekspresi
        </p>

        {/* CAROUSEL LAYOUT */}
        <div className="bg-blue-50 rounded-3xl shadow-lg p-8">
          <div className="flex flex-col md:flex-row gap-12 items-center justify-between">
            {/* LEFT - IMAGE WITH PREV ARROW */}
            <div className="md:w-2/5 flex items-center justify-center gap-4">
              {/* PREV ARROW */}
              <button 
                onClick={handlePrev} 
                className="bg-white shadow-lg p-7 rounded-full hover:shadow-xl hover:bg-gray-100 transition text-gray-700 text-5xl font-bold flex-shrink-0"
              >
                ‹
              </button>

              {/* IMAGE */}
              <img src={project.image} alt={project.title} className="rounded-2xl w-full h-80 object-cover shadow-md" />
            </div>

            {/* CENTER - INFO */}
            <div className="md:w-2/5">
              <div className="inline-block bg-blue-200 text-blue-800 px-4 py-1 rounded-full text-sm font-medium mb-4">
                {project.category}
              </div>
              <h3 className="text-3xl font-bold mb-3">{project.title}</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">{project.description}</p>
              
              <h4 className="font-semibold mb-3 text-lg">Tim Pengerjaya:</h4>
              <ul className="mb-6 space-y-2">
                {project.teamMembers.map((member, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <p className="font-semibold">{member.name}</p>
                      <p className="text-sm text-gray-500">{member.role}</p>
                    </div>
                  </li>
                ))}
              </ul>
              
              <a href={project.liveDemo} className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition inline-block">
                Live Demo
              </a>
            </div>

            {/* RIGHT - NEXT ARROW */}
            <div className="md:w-1/5 flex justify-end pr-8">
              <button 
                onClick={handleNext} 
                className="bg-white shadow-lg p-7 rounded-full hover:shadow-xl hover:bg-gray-100 transition text-gray-700 text-5xl font-bold"
              >
                ›
              </button>
            </div>
          </div>

          {/* COUNTER */}
          <div className="flex justify-center items-center mt-10">
            <span className="text-center text-gray-600 font-medium text-lg">
              {currentIndex + 1} / {ShowcaseProjects.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}