import React from 'react';
import Calender from "../assets/Calender.png";
import JamPagi from "../assets/JamPagi.png";
import JamSore from "../assets/JamSore.png";
import Career from "../assets/Career.png";
import Classes from "../assets/Classes.png";
import Project from "../assets/Project.png";
import Mentoring from "../assets/Mentoring.png";

export default function Jadwal() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">

        {/* TITLE */}
        <h2 className="text-3xl font-bold text-center">
          Jadwal & <span className="text-blue-500">Program Kegiatan</span>
        </h2>
        <p className="text-center text-gray-600 mt-2 mb-10">
          Program terstruktur yang dirancang untuk mengoptimalkan <br />
          pembelajaran dan pengembangan skill Setiap Sabtu
        </p>

        {/* CARD BESAR */}
        <div className="bg-white p-8 rounded-2xl shadow-xl mb-14">
          <div className="flex items-center justify-center mb-6">
            <img src={Calender} alt="kalender" className="text-blue-500 mr-2" />
            <h3 className="text-xl font-semibold text-blue-600">Setiap Sabtu</h3>
          </div>

          {/* 2 SESI */}
          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-[85%]">      
              {/* Sesi Pagi */}
              <div className="p-6 rounded-xl bg-linear-to-r from-yellow-200 to-green-200 shadow-md border-l-4 border-blue-400">
                <div className="flex items-center mb-3">
                  <img src={JamPagi} alt="morning" className="w-10 h-10 mr-3" />
                  <div>
                    <h4 className="font-semibold text-lg">Sesi Pagi</h4>
                    <p className="font-medium text-blue-800">09.00 – 12.00 WIB</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  Workshop, Career Talks, dan Extra Classes intensif
                </p>
              </div>

              {/* Sesi Sore */}
              <div className="p-6 rounded-xl bg-linear-to-r from-yellow-200 to-green-200 shadow-md border-l-4 border-blue-400">
                <div className="flex items-center mb-3">
                  <img src={JamSore} alt="evening" className="w-10 h-10 mr-3" />
                  <div>
                    <h4 className="font-semibold text-lg">Sesi Sore</h4>
                    <p className="font-medium text-blue-800">16.00 – 19.00 WIB</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  Project Work, Mentoring, dan Collaboration Session
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* GRID PROGRAM */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Career Talks */}
          <div className="bg-yellow-200 p-6 rounded-xl text-center border border-yellow-400">
            <img src={Career} className="w-14 h-16 mx-auto mb-3" />
            <h4 className="text-lg font-semibold mb-2">Career Talks</h4>
            <p className="text-gray-600">
              Sesi sharing dari praktisi industri dan alumni sukses
            </p>
          </div>

          {/* Extra Classes */}
          <div className="bg-green-200 p-6 rounded-xl text-center border border-green-400">
            <img src={Classes} className=" w-14 h-16 mx-auto mb-3" />
            <h4 className="text-lg font-semibold mb-2">Extra Classes</h4>
            <p className="text-gray-600">
              Kelas tambahan skill development dan workshop teknis
            </p>
          </div>

          {/* Project Work */}
          <div className="bg-blue-200 p-6 rounded-xl text-center border border-blue-400">
            <img src={Project} className="w-14 h-16 mx-auto mb-3" />
            <h4 className="text-lg font-semibold mb-2">Project Work</h4>
            <p className="text-gray-600">
              Mengerjakan project nyata dengan bimbingan mentor
            </p>
          </div>

          {/* Mentoring */}
          <div className="bg-pink-200 p-6 rounded-xl text-center border border-pink-400">
            <img src={Mentoring} className="w-14 h-16 mx-auto mb-3" />
            <h4 className="text-lg font-semibold mb-2">Mentoring</h4>
            <p className="text-gray-600">
              Sesi konsultasi personal dengan mentor berpengalaman
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}