// components/AboutImage.tsx
"use client";

import dynamic from "next/dynamic";

// Dynamically import the 3D Canvas so it never runs on the server
const AboutModelCanvas = dynamic(() => import("./AboutModelCanvas"), { ssr: false });

export default function AboutImage() {
  return (
    <div className="relative flex-shrink-0" style={{ width: 340, height: 420 }}>
      {/* Decorative Dots — top right */}
      <div className="translate-x-[-30px] absolute z-10" style={{ top: 0, right: 0 }}>
        <img src="/home/4th-row/Dots.png" alt="" width={110} height={88} style={{ objectFit: "contain", opacity: 0.7 }} />
      </div>
      
      {/* Decorative Dots — middle left */}
      <div className="translate-y-10 translate-x-[-60px] absolute z-30 pointer-events-none" style={{ top: 180, right: -10 }}>
        <img src="/home/4th-row/Dots.png" alt="" width={90} height={72} style={{ objectFit: "contain", opacity: 0.6 }} />
      </div>


      {/* ── 3D MODEL CANVAS ── */}
      <div 
        className="translate-y-[63px] translate-x-[25px] absolute z-20" 
        style={{ 
          top: 0, 
          left: 0, 
          width: "75%",   // Tweak this to reduce/increase width (e.g., 80%, 90%)
          height: "85%"   // Tweak this to reduce/increase height (e.g., 80%, 90%)
        }}
      >
        <AboutModelCanvas />
      </div>

      {/* Purple horizontal line — bottom */}
      <div className="absolute z-30 bg-[#C778DD]" style={{ bottom: 0, left: 20, right: 20, height: 2 }} />
    </div>
  );
}