




export default function TabButton({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 rounded-xl font-medium transition-all duration-300
        // ${active

        
  // ? "bg-gradient-to-b from-[#1f2230] to-[#11141b] text-white shadow-[inset_1px_1px_2px_#0a0c10,inset_-1px_-1px_2px_#1e212a]"
  // : "bg-transparent text-gray-400 hover:text-white"
            ? "bg-[#1c1f29] text-[#d1d4dc] shadow-[0_0_8px_#2e323c]" // active = soft gray
            : "bg-transparent text-gray-400 hover:text-white hover:brightness-125"

        }`}
    >
      {label}
    </button>
  );
}
