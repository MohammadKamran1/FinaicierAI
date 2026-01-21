import React from 'react'
import SlideShow from './SlideShow'

const HowItWorks = () => {
  return (
    <div className="w-full py-6 bg-[#EDEFEB] md:py-14">
      
      <div className="w-4/5 md:w-2/3 mx-auto flex flex-col items-center gap-6">
        
        <h1 className="text-2xl md:text-5xl text-[#163300] font-extrabold">
          A Quick Tour
        </h1>

        {/* Slideshow Box */}
        <div className="w-full rounded-2xl overflow-hidden shadow-xl">
          <SlideShow />
        </div>

      </div>
    </div>
  )
}

export default HowItWorks
