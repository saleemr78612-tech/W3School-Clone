import { useRef } from "react";

function Items() {
  const containerRef = useRef();
  const scrollLeft = () => {
    containerRef.current.scrollBy({
      left: -200,
      behavior: "smooth",
    });
  };
  const scrollRight = () => {
    containerRef.current.scrollBy({
      left: 200,
      behavior: "smooth",
    });
  };
  return (
    <div className="flex items-center bg-black text-white">
      {/* Left Button */}
      <button
        onClick={scrollLeft}
        className="px-3 py-2 text-xl hover:bg-gray-800"
      >
        ‹
      </button>
      {/* Items */}
      <div
        ref={containerRef}
        className="flex overflow-hidden whitespace-nowrap gap-6 px-2 py-2">
        <a href="#" className="hover:text-green-400"><i>Web Development</i></a>
        <a href="#" className="hover:text-green-400"><i>Frontend Development</i></a>
        <a href="#" className="hover:text-green-400"><i>Backend Development</i></a>
        <a href="#" className="hover:text-green-400"><i>Full Stack Development</i></a>
        <a href="#" className="hover:text-green-400"><i>Mobile App Development</i></a>
        <a href="#" className="hover:text-green-400"><i>Data Science</i></a>
        <a href="#" className="hover:text-green-400"><i>Data Science</i></a>
        <a href="#" className="hover:text-green-400"><i>Data Science</i></a>
        <a href="#" className="hover:text-green-400"><i>Data Science</i></a>
        <a href="#" className="hover:text-green-400"><i>Data Science</i></a>
        <a href="#" className="hover:text-green-400"><i>Data Science</i></a>
        <a href="#" className="hover:text-green-400"><i>Machine Learning</i></a>
        <a href="#" className="hover:text-green-400"><i>AI Courses</i></a>
        <a href="#" className="hover:text-green-400"><i>Cyber Security</i></a>
        <a href="#" className="hover:text-green-400"><i>Cloud Computing</i></a>
      </div>
      {/* Right Button */}
      <button
        onClick={scrollRight}
        className="px-3 py-2 text-xl hover:bg-gray-800"
      >
        ›
      </button>
    </div>
  );
}
export default Items;