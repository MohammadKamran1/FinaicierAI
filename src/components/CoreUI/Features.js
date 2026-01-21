import React from 'react'
import Hero2 from "../../assets/HeroInvoicing1.webp"
import Hero3 from "../../assets/HeroInvoicing2.jpg"

const Features = () => {
  return (
    <div>
        {/* about section */}
        <div className="w-full border bg-white py-10 pb-14">

          <div className="w-11/12 mx-auto md:-py-4 flex flex-col md:flex-row items-center space-x-4 md:space-x-10">

            {/* left side */}
            <div className="w-full md:w-1/2 flex justify-center rounded-3xl">
              <img src={Hero2} alt="" className="w-full max-w-md md:max-w-lg object-contain rounded-3xl"/>
            </div>

            {/* right side */}
            <div className="w-full md:w-1/2 md:pl-8 mt-6 space-y-2">
              <p><span className="text-3xl text-[#163300] italic font-bold">INVOICING</span> Provides you complete flexibility to create professional invoices
                in minutes. Customize layouts, manage taxes, track payments, and send
                invoices directly to your clients — all from one powerful dashboard.
              </p>
              <ul className="space-y-3">
                  <li>✅ Fully customizable invoice templates</li>
                  <li>✅ One-click invoice sharing via email or PDF</li>
                  <li>✅ Automatic tax & total calculations</li>
                  <li>✅ Real-time invoice status tracking</li>
              </ul>
            </div>

          </div>

          <div className="w-11/12 mx-auto pt-12 flex-col-reverse flex md:flex-row items-center space-x-4 md:space-x-10">

            {/* Left side */}
            <div className="w-full md:w-1/2 md:pl-8 mt-6 space-y-2">
              <p><span className="text-3xl text-[#163300] italic font-bold"> FINANCIER AI </span> goes beyond basic invoicing. Our platform combines automation and AI-driven insights to help you track payments, 
                understand your cash flow, and make smarter financial decisions with confidence.
              </p>
              <ul className="space-y-3">
                  <li>✅ Effortless invoice creation with full customization</li>
                  <li>✅ Real-time tracking of payments and outstanding dues</li>
                  <li>✅ AI-powered analysis of revenue and sales patterns</li>
                  <li>✅ Automated calculations for taxes, totals, and summaries</li>
              </ul>
            </div>

            {/* Right side */}
            <div className="w-full md:w-1/2 flex justify-center rounded-3xl">
              <img src={Hero3} alt="" className="w-full max-w-sm md:max-w-md object-contain rounded-3xl"/>
            </div>

          </div>

        </div>

      </div>
  )
}

export default Features
