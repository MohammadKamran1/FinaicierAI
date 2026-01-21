// import React from 'react'
// import Logo from "../assets/Logo.png"
// import { useState } from 'react';
// import Login from '../components/Login';
// import SignUp from '../components/SignUp';
// import { FaArrowRightLong } from "react-icons/fa6";
// import { IoReturnDownBack } from "react-icons/io5";
// import { NavLink } from 'react-router-dom';

// const Navbar = () => {

//   const [form, setShowForm] = useState(null); 

//   return (
//     <div className="w-full bg-[#9FE870] sticky top-0 z-40">

//       <div className="w-11/12 z-40 mx-auto px-6 py-3 flex justify-between">
//           <div>
//             <p className="text-[#163300] text-4xl italic font-extrabold">Financier</p>
//           </div>

//           <div className="space-x-3 font-semibold">
//              <NavLink to="/">
//               <button className="border-b-2 border-[#163300] px-3 py-2 rounded-sm">Home</button>
//              </NavLink>
//               <button className="border-b-2 border-[#163300] px-3 py-2 rounded-sm">Contact Us</button>
//           </div>
              
//           <div className="space-x-3 text-lg font-semibold">
//               <button onClick={() => setShowForm("login")} className="px-4 py-1 bg-[#163300] rounded-full text-[#9FE870]">Login</button>
//               <button onClick={() => setShowForm("signup")} className="px-4 py-1 bg-[#163300] rounded-full text-[#9FE870]">Signup</button>
//           </div>
//       </div>

//       {
//         form && (
//           <div className="z-50 flex flex-col justify-center items-center bg-black/30 fixed inset-0">
//             <div className="relative md:w-1/3 z-60">
//               {form === "login" && (<Login setShowForm={setShowForm}/>)}
//               {form === "signup" && (<SignUp setShowForm={setShowForm}/>)}
//               <div onClick={() => setShowForm(null)} className="z-60 text-black cursor-pointer opacity-60 flex space-x-1">
//                 <button><IoReturnDownBack/></button>
//                 <p>Back</p>
//               </div>
//             </div>
//           </div>
//         )
        
//       }

//     </div>
//   )
// }

// export default Navbar



import { useEffect, useState } from 'react';
import Login from '../components/Login';
import SignUp from '../components/SignUp';
import { IoReturnDownBack } from "react-icons/io5";

const Navbar = () => {
  const [form, setShowForm] = useState(null);
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNav(false); // scrolling down
      } else {
        setShowNav(true); // scrolling up
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      {/* Navbar */}
      <div
        className={`w-full bg-[#9FE870] fixed top-0 z-40
        transition-transform duration-300
        ${showNav ? "translate-y-0" : "-translate-y-full"}`}
      >
        <div className="w-11/12 mx-auto px-6 py-5 flex justify-between items-center">
          
          <p className="text-[#163300] text-4xl italic font-extrabold">
            Financier
          </p>

          {/* <div className="space-x-3 font-semibold">
            <NavLink to="/">
              <button className="border-b-2 border-[#163300] px-3 py-2">
                Home
              </button>
            </NavLink>
            <button className="border-b-2 border-[#163300] px-3 py-2">
              Contact Us
            </button>
          </div> */}

          <div className="space-x-3 text-lg text-center space-y-1 font-semibold">
            <button
              onClick={() => setShowForm("login")}
              className="px-4 py-1 bg-[#163300] rounded-full hover:scale-105 transition-all duration-300 text-[#9FE870]"
            >
              Login
            </button>
            <button
              onClick={() => setShowForm("signup")}
              className="px-4 py-1 bg-[#163300] rounded-full hover:scale-105 transition-all duration-300 text-[#9FE870]"
            >
              Signup
            </button>
          </div>
        </div>
      </div>

      {/* Spacer to avoid content jump */}
      <div className="h-[72px]" />

      {/* Login / Signup Overlay */}
      {form && (
        <div className="z-50 fixed inset-0 flex justify-center items-center bg-black/40">
          <div className="relative md:w-1/3">
            {form === "login" && <Login setShowForm={setShowForm} />}
            {form === "signup" && <SignUp setShowForm={setShowForm} />}

            <div
              onClick={() => setShowForm(null)}
              className="mt-2 flex items-center gap-1 cursor-pointer opacity-70"
            >
              <IoReturnDownBack />
              <span>Back</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
