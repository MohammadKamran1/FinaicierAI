import React from 'react'
import HeroVideo from "../../assets/HomeVideo.mp4"
import { NavLink } from 'react-router-dom'

const Hero = () => {
  return (
    <div className="bg-[#9FE870] mx-auto md:pb-4 pb-4">

        {/* Hero Section */}
        <div className="w-11/12 pt-8 pb-10 flex flex-col md:flex-row justify-center items-center p-2 gap-4 mx-auto">
          {/* left part */}
          <div className="w-full flex flex-col gap-2 p-6 min-h-52">

            <p className="text-sm opacity-60">Welcome!</p>
            <h1 className="text-4xl md:text-6xl font-extrabold z-10">TAKE CONTROL OF</h1>
            <h1 className="text-4xl md:text-6xl font-extrabold z-10">YOUR FINANCE</h1>
            <p className="opacity-80 italic z-10 max-w-xl">An AI-driven platform that helps you manage inventory, track sales, 
              generate invoices, and make smarter business decisions — all from one powerful 
              dashboard
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-2">

              <p className="text-sm">Please take a tour, No login required</p>

              <NavLink to="/app/dashboard">
                <button className="font-semibold border bg-[#163300] text-[#9FE870] animate-bounce 
                text-lg rounded-full px-4 py-2">Try as Guest</button>
              </NavLink>

            </div>
          </div>
          {/* right part */}
          <div className="w-full md:w-1/2 h-64 sm:h-80">
            <video src={HeroVideo}
            autoPlay
            loop
            muted
            playsInline
            alt=""
            className="w-full h-full object-cover shadow-lg rounded-xl"
            ></video>
          </div>
        </div>

      </div>
  )
}

export default Hero
