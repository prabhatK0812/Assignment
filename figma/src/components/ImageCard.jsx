import { useState } from "react";

export default function ImageCard({ src }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative w-42 h-42 rounded-2xl overflow-hidden flex-shrink-0 cursor-pointer 
        transition-all duration-300 ease-out
        ${hovered 
          ? "scale-[1.08] shadow-[0_10px_25px_rgba(255,255,255,0.15),0_4px_20px_rgba(0,0,0,0.4)] brightness-110" 
          : "shadow-[inset_4px_4px_10px_#0c0e13,inset_-4px_-4px_10px_#2b2e38]"
        }`}
      style={{ backgroundColor: "transparent" }}
    >
      <img
        src={src}
        alt="gallery"
        className={`w-full h-full object-cover rounded-2xl transition-all duration-500 ease-out
          ${hovered ? "scale-110" : "scale-100"}`}
      />
    </div>
  );
}

