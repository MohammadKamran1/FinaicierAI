import { useEffect, useState } from "react";
import { testimonialData } from "../../data";
import TestCard from "./TestCard";
import { FaChevronCircleLeft, FaChevronCircleRight  } from "react-icons/fa";

const Testimonials = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  // 1️⃣ Handle screen size
  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1); // mobile
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2); // tablet
      } else {
        setVisibleCount(3); // laptop / desktop
      }
    };

    updateVisibleCount(); // run on mount
    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  // 2️⃣ Derived values
  const maxIndex = testimonialData.length - visibleCount;

  const visibleCards = testimonialData.slice(
    startIndex,
    startIndex + visibleCount
  );

  // 3️⃣ Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex(prev => (prev < maxIndex ? prev + 1 : 0));
    }, 3000);

    return () => clearInterval(interval);
  }, [maxIndex]);

  // 4️⃣ Manual controls
  const next = () => {
    if (startIndex < maxIndex) {
      setStartIndex(prev => prev + 1);
    }
  };

  const prev = () => {
    if (startIndex > 0) {
      setStartIndex(prev => prev - 1);
    }
  };

  return (
    <div className="mt-6 py-6">
      <h1 className="text-center text-xl md:text-5xl font-extrabold text-[#163300]">Reviews from other Users</h1>
        <div className="flex items-center w-full gap-4 py-10 mx-auto md:w-10/12">
        <button onClick={prev} className="px-3 rounded">
          <FaChevronCircleLeft size={22}/>
        </button>

        <div
          className={`grid gap-4 place-items-center w-full
            ${visibleCount === 1 ? "grid-cols-1" : ""}
            ${visibleCount === 2 ? "grid-cols-2" : ""}
            ${visibleCount === 3 ? "grid-cols-3" : ""}
          `}
        >
          {visibleCards.map(data => (
            <TestCard key={data.id} {...data} />
          ))}
        </div>

        <button onClick={next} className="px-3 py-1 rounded">
          <FaChevronCircleRight size={22}/>
        </button>
      </div>
    </div>
  );
};

export default Testimonials;
