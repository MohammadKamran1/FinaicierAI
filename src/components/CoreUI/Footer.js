import React from 'react'
import { FaFacebook, FaGoogle, FaTwitter, FaYoutube, FaCopyright } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#EDEFEB] w-full">
      <div className="w-10/12 mx-auto py-14 text-sm">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between gap-8 text-center md:text-left">

          {/* Brand */}
          <div>
            <h1 className="text-3xl font-extrabold italic mb-2">Financier</h1>
            <p className="text-gray-600">
              Smart finance management for freelancers & creators.
            </p>
          </div>

          {/* Legal */}
          <div>
            <p className="font-semibold mb-2">Legal</p>
            <ul className="space-y-1 text-gray-600">
              <li className="hover:underline cursor-pointer">Privacy Policy</li>
              <li className="hover:underline cursor-pointer">Terms & Conditions</li>
              <li className="hover:underline cursor-pointer">Complaints</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <p className="font-semibold mb-2">Support</p>
            <ul className="space-y-1 text-gray-600">
              <li className="hover:underline cursor-pointer">Help Center</li>
              <li className="hover:underline cursor-pointer">Contact Us</li>
              <li className="hover:underline cursor-pointer">Country Site Map</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="font-semibold mb-2">Follow Us</p>
            <div className="flex justify-center md:justify-start gap-4 text-2xl text-gray-700">
              <FaFacebook className="hover:text-blue-600 cursor-pointer"/>
              <FaGoogle className="hover:text-red-500 cursor-pointer"/>
              <FaTwitter className="hover:text-sky-500 cursor-pointer"/>
              <FaYoutube className="hover:text-red-600 cursor-pointer"/>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t mt-10 pt-6 flex justify-center items-center gap-2 text-gray-600">
          <FaCopyright />
          <span>Financier. Financier. All rights reserved. 2026</span>
        </div>

        <div className="border-t flex justify-center items-center gap-2 text-gray-600">Designed & developed by Mohammad Kamran (Software Engineer)</div>

      </div>
    </footer>
  )
}

export default Footer
