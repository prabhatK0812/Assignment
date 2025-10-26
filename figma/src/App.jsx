


import AboutMeWidget from "./components/AboutMeWidget";
import GalleryWidget from "./components/GalleryWidget";
import "./index.css";

export default function App() {
  return (
    <div className="min-h-screen flex justify-center items-start py-10 bg-[#0f1117]">
      <div className="w-[90%] max-w-7xl grid grid-cols-2 gap-10">
        {/* Left half (empty but responsive) */}
        <div className="hidden lg:block"></div>

        {/* Right half (widgets) */}
        <div className="flex flex-col gap-6 w-full max-w-[700px]">
          <AboutMeWidget />
          <GalleryWidget />
        </div>
      </div>
    </div>
  );
}




