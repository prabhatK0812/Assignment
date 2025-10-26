


import { useState, useRef } from "react";
import ImageCard from "./ImageCard";

export default function GalleryWidget() {
  const [images, setImages] = useState([
    "/images/img1.png",
    "/images/img1.png",
    "/images/img1.png",
  ]);

  const scrollRef = useRef(null);

  // handle file upload
  const handleAddImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages((prev) => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    }
  };


  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -200, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 200, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#22252e] rounded-2xl p-6 border border-[#2d3038]/70 shadow-[6px_6px_16px_#0e1015,-6px_-6px_16px_#2e323c] transition-all duration-300">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <img src="/images/window.png" alt="info" className="w-5 opacity-80" />
          <button className="px-6 py-2 bg-[#070707] text-white rounded-2xl text-sm font-medium shadow-[inset_3px_3px_6px_#0c0e13,inset_-3px_-3px_6px_#2b2e38]">
            Gallery
          </button>
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="fileInput"
            className="px-6 py-2 bg-[#535354] rounded-full text-xs text-gray-300 cursor-pointer shadow-[3px_3px_6px_#0c0e13,-3px_-3px_6px_#2b2e38] hover:scale-105 hover:text-white transition-all"
          >
            + Add Image
          </label>
          <input id="fileInput" type="file" onChange={handleAddImage} className="hidden" />

          {/* ← Scroll Left */}
          <button
            onClick={scrollLeft}
            className="w-10 h-10 flex items-center justify-center bg-[#1e2129] rounded-full shadow-[inset_4px_4px_8px_#0c0e13,inset_-4px_-4px_8px_#2b2e38] hover:scale-110 transition"
          >
            ←
          </button>

          {/* → Scroll Right */}
          <button
            onClick={scrollRight}
            className="w-10 h-10 flex items-center justify-center bg-[#1e2129] rounded-full shadow-[inset_4px_4px_8px_#0c0e13,inset_-4px_-4px_8px_#2b2e38] hover:scale-110 transition"
          >
            →
          </button>
        </div>
      </div>


      <div ref={scrollRef} className="flex gap-5 overflow-x-auto pb-2 no-scrollbar pl-4">
        {images.map((src, i) => (
          <ImageCard key={i} src={src} />
        ))}
      </div>
    </div>
  );
}
