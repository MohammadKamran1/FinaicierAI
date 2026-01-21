import React, { useState, useEffect } from 'react';

const slides = [
  "/slides/slide1.jpg",
  "/slides/slide2.jpg"
];

const SlideShow = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
      <div className="relative w-full h-64 sm:h-80 mx-auto rounded-xl overflow-hidden">
        {slides.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="Product preview"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 
              ${index === current ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
  );
};

export default SlideShow;
