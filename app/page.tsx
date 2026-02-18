"use client";

import { useState } from "react";

export default function Home() {
  const swissSpots = [
    {
      id: 1,
      title: "Interlaken",
      desc: "เมืองสวยท่ามกลางสองทะเลสาบ",
      img: "/interlaken.jpg",
      location: "รัฐเบิร์น, สวิตเซอร์แลนด์",
      altitude: "568 เมตร",
      bestTime: "มิ.ย. – ก.ย.",
      details:
        "Interlaken ตั้งอยู่ระหว่างทะเลสาบทูน (Thunersee) และทะเลสาบเบรียนซ์ (Brienzersee) ล้อมรอบด้วยเทือกเขาแอลป์ที่สวยงาม เป็นศูนย์กลางของกิจกรรมกลางแจ้ง ทั้งพาราไกลด์ดิ้ง สกี และเดินป่า สามารถนั่งรถไฟขึ้นไปชม Jungfraujoch ยอดเขาที่สูงที่สุดในยุโรปได้",
      highlights: ["ยอดเขา Jungfraujoch", "ทะเลสาบทูน", "พาราไกลด์ดิ้ง", "Harder Kulm"],
    },
    {
      id: 2,
      title: "Zermatt",
      desc: "ยอดเขา Matterhorn ที่โด่งดัง",
      img: "/zermatt.jpg",
      location: "รัฐวาเลส์, สวิตเซอร์แลนด์",
      altitude: "1,620 เมตร",
      bestTime: "ธ.ค. – เม.ย. / ก.ค. – ส.ค.",
      details:
        "Zermatt เป็นหมู่บ้านปลอดรถยนต์ที่มีชื่อเสียงจากยอดเขา Matterhorn รูปปิรามิดอันเป็นสัญลักษณ์ เป็นรีสอร์ทสกีระดับโลก พร้อมลานสกีที่เปิดให้ใช้ตลอดทั้งปีบน Glacier Paradise ที่ระดับ 3,883 เมตร บ้านไม้สไตล์สวิสดั้งเดิมเรียงรายตลอดถนน",
      highlights: ["Matterhorn", "Gornergrat Railway", "Glacier Paradise", "5-Seenweg Trail"],
    },
    {
      id: 3,
      title: "Lucerne",
      desc: "สะพานไม้เก่าแก่และวิวยอดเขา",
      img: "/lucerne.jpg",
      location: "รัฐลูเซิร์น, สวิตเซอร์แลนด์",
      altitude: "436 เมตร",
      bestTime: "พ.ค. – ต.ค.",
      details:
        "Lucerne เมืองเก่าริมทะเลสาบที่สวยที่สุดในสวิตเซอร์แลนด์ มีสะพานไม้ Kapellbrücke ที่เก่าแก่ที่สุดในยุโรป (สร้างปี ค.ศ. 1333) พร้อมหอคอยน้ำกลางแม่น้ำ Reuss วิวภูเขา Pilatus และ Rigi ที่งดงาม เหมาะสำหรับล่องเรือชมทะเลสาบ",
      highlights: ["สะพาน Kapellbrücke", "ยอดเขา Pilatus", "ทะเลสาบลูเซิร์น", "Lion Monument"],
    },
  ];

  const [activeSpot, setActiveSpot] = useState<number | null>(null);

  const handleClick = (name: string) => {
    alert(`กำลังเตรียมตั๋วเดินทางไป ${name} ให้คุณ... ✈️🏔️`);
  };

  return (
    <div className="min-h-screen bg-[#fcfdfa] text-[#2d4a22] font-sans">
      {/* ส่วนหัว Header */}
      <nav className="p-6 flex justify-between items-center bg-white/70 backdrop-blur-xl sticky top-0 z-50 shadow-sm">
        <div className="text-2xl font-bold tracking-tighter text-red-600">
          SWISS<span className="text-[#2d4a22]">.mew</span>
        </div>
        <ul className="flex gap-6 text-sm font-medium">
          <li className="hover:text-red-500 cursor-pointer transition-colors duration-300">Nature</li>
          <li className="hover:text-red-500 cursor-pointer transition-colors duration-300">Travel</li>
          <li className="hover:text-red-500 cursor-pointer transition-colors duration-300">About</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[520px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-alps.jpg"
            alt="Swiss Alps"
            className="w-full h-full object-cover brightness-[0.65]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 z-[1]" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-sm md:text-base uppercase tracking-[0.3em] mb-4 opacity-80 font-light">
            Discover Switzerland
          </p>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-5 drop-shadow-2xl leading-tight">
            Breathe the Alps
          </h1>
          <p className="text-lg md:text-xl font-light opacity-90 max-w-xl mx-auto">
            สัมผัสความบริสุทธิ์ของธรรมชาติที่สวิตเซอร์แลนด์
          </p>
          <a
            href="#spots"
            className="inline-block mt-8 px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-600/30"
          >
            เริ่มต้นการเดินทาง →
          </a>
        </div>
      </section>

      {/* Main Content - Gallery */}
      <main id="spots" className="max-w-6xl mx-auto py-20 px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-4">
          <div>
            <span className="text-red-600 font-bold tracking-widest uppercase text-xs">
              Recommended Spots
            </span>
            <h2 className="text-4xl font-semibold mt-2">สถานที่ยอดนิยม</h2>
          </div>
          <p className="max-w-md text-gray-500 text-sm leading-relaxed">
            กดเลือกสถานที่ที่คุณสนใจ เพื่อเริ่มต้นการเดินทางแบบ Exclusives ในแบบของคุณ 
          </p>
        </div>

        {/* Grid ของรูปภาพที่กดคลิกได้ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {swissSpots.map((spot) => (
            <div
              key={spot.id}
              onClick={() => handleClick(spot.title)}
              className="group cursor-pointer relative bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100/80 hover:-translate-y-3"
            >
              <div className="h-[320px] overflow-hidden relative">
                <img
                  src={spot.img}
                  alt={spot.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold group-hover:text-red-600 transition-colors duration-300">
                  {spot.title}
                </h3>
                <p className="text-gray-400 text-sm mt-2 font-light">{spot.desc}</p>
                <div className="mt-4 flex items-center gap-2 text-xs font-bold text-red-600 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1">
                  EXPLORE NOW
                  <span className="text-base">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* ========================================= */}
      {/* รายละเอียดสถานที่ - Location Details */}
      {/* ========================================= */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-red-600 font-bold tracking-widest uppercase text-xs">
              Explore In Detail
            </span>
            <h2 className="text-4xl font-semibold mt-3 text-[#2d4a22]">
              รายละเอียดสถานที่
            </h2>
            <p className="text-gray-400 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
              เรียนรู้เพิ่มเติมเกี่ยวกับแต่ละสถานที่ ตำแหน่งที่ตั้ง ความสูง และสิ่งที่น่าสนใจ
            </p>
          </div>

          {/* Location Cards - Alternating Layout */}
          <div className="flex flex-col gap-20">
            {swissSpots.map((spot, index) => (
              <div
                key={spot.id}
                className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } gap-10 items-center`}
              >
                {/* รูปภาพ */}
                <div className="w-full md:w-1/2 relative group">
                  <div className="rounded-3xl overflow-hidden shadow-xl">
                    <img
                      src={spot.img}
                      alt={spot.title}
                      className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  {/* Badge ตำแหน่ง */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md rounded-full px-4 py-2 shadow-lg flex items-center gap-2 text-xs font-semibold text-[#2d4a22]">
                    <svg
                      className="w-3.5 h-3.5 text-red-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {spot.location}
                  </div>
                </div>

                {/* รายละเอียด */}
                <div className="w-full md:w-1/2">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-bold text-red-600 tracking-widest uppercase">
                      0{spot.id}
                    </span>
                    <div className="h-px w-10 bg-red-600/40" />
                  </div>
                  <h3 className="text-3xl font-bold text-[#2d4a22] mb-4">
                    {spot.title}
                  </h3>

                  {/* Info Pills */}
                  <div className="flex flex-wrap gap-3 mb-5">
                    <span className="inline-flex items-center gap-1.5 bg-[#f0f5ed] text-[#3d6b2e] text-xs font-medium px-3 py-1.5 rounded-full">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                      </svg>
                      {spot.altitude}
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#fef2f2] text-red-600 text-xs font-medium px-3 py-1.5 rounded-full">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      ช่วงเวลาแนะนำ: {spot.bestTime}
                    </span>
                  </div>

                  <p className="text-gray-500 leading-relaxed text-sm mb-6">
                    {spot.details}
                  </p>

                  {/* Highlights */}
                  <div className="mb-6">
                    <h4 className="text-xs font-bold text-[#2d4a22] uppercase tracking-widest mb-3">
                      สิ่งที่ห้ามพลาด
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {spot.highlights.map((h) => (
                        <span
                          key={h}
                          className="text-xs bg-[#2d4a22]/5 text-[#2d4a22] border border-[#2d4a22]/10 px-3 py-1.5 rounded-full font-medium hover:bg-[#2d4a22] hover:text-white transition-colors duration-300 cursor-default"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => handleClick(spot.title)}
                    className="inline-flex items-center gap-2 bg-[#2d4a22] hover:bg-[#3d6b2e] text-white text-sm font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#2d4a22]/20"
                  >
                    วางแผนเที่ยว {spot.title}
                    <span>→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a2e14] text-white py-14 text-center">
        <div className="text-lg font-bold tracking-tighter mb-2">
          SWISS<span className="text-red-500">.mew</span>
        </div>
        <p className="opacity-50 font-light text-sm">
          Project by MEW • Switzerland UI 2026
        </p>
      </footer>
    </div>
  );
}