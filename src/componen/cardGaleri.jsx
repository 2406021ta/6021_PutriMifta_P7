import React, { useState } from "react";
import { ShowcaseProjects } from "../Data/ShowcaseProject.js";

export default function cardGalery() {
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


  const bgColor = {
    "UI/UX Design": "bg-orange-50",
    "Web Development": "bg-blue-50",
    "Mobile Development": "bg-orange-50",
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-9xl mx-auto px-4">

        {/* TITLE */}
        <h2 className="text-3xl font-bold text-center mb-2">
          Showcase <span className="text-blue-500">Student Projects</span>
        </h2>
        <p className="text-gray-600 text-center mb-10">
          Karya-karya inovatif yang telah dihasilkan oleh mahasiswa <br />
          dalam program Ruang Ekspresi
        </p>

        <div className="relative">

          {/* PREV BUTTON */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-lg p-3 rounded-full z-10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor">
              <path strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* NEXT BUTTON */}
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-lg p-3 rounded-full z-10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor">
              <path strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* CARD SLIDER */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {ShowcaseProjects.map((project) => (
                <div key={project.id} className="w-full shrink-0 px-6">
                  
                  <div
                    className={`rounded-3xl shadow-md flex flex-col md:flex-row p-8 gap-8 ${bgColor[project.category]}`}
                  >
                    
                    {/* LEFT CONTENT */}
                    <div className="md:w-1/2">

                      {/* CATEGORY BADGE */}
                      <div className="inline-block bg-white px-4 py-1 rounded-full text-sm mb-3 shadow">
                        {project.category}
                      </div>

                      {/* TITLE */}
                      <h3 className="text-2xl font-bold mb-2">
                        {project.title}
                      </h3>

                      {/* DESCRIPTION */}
                      <p className="text-gray-700 mb-4">
                        {project.description}
                      </p>

                      {/* TEAM */}
                      <h4 className="font-semibold mb-2">Tim Pembuat:</h4>

                      <ul className="mb-3 text-sm text-gray-700 space-y-3">
                        {project.teamMembers.map((member, index) => (
                          <li key={index} className="flex items-center gap-3">
                            <img
                              src={member.avatar}
                              alt={member.name}
                              className="w-10 h-10 rounded-full object-cover shadow"
                            />

                            <div>
                              <p className="font-bold leading-tight">{member.name}</p>
                              <p className="text-gray-500 text-xs">{member.role}</p>

                            </div>
                          </li>
                        ))}
                      </ul>

                      {/* BUTTON */}
                      <a
                        href={project.liveDemo}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                      >
                        Live Demo
                      </a>
                    </div>

                    {/* RIGHT IMAGE */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-[520px] h-[360px] rounded-2xl object-cover mx-auto"
                    />
                  </div>

                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}