import React, { useState } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";

export default function Header() {
  const [showServices, setShowServices] = useState(false);
  const [showExpertise, setShowExpertise] = useState(false);
  const [showResources, setShowResources] = useState(false);

  const services = [
    { title: "Content & Creative", desc: "Hire a B2B Creative Powerhouse" },
    { title: "Paid Media & Performance", desc: "Hire a Performance Power House" },
    { title: "Data & Measurement", desc: "We make the invisible visible" },
    { title: "Demand Team", desc: "Your dedicated team of world-class B2B Marketing Experts" },
    { title: "Demand Gen Training", desc: "Become a Demand Gen Expert" },
  ];

  const expertiseOptions = [
    { title: "B2B SaaS", desc: "Hire an agency specialized in B2B SaaS" },
    { title: "B2B Service", desc: "Hire an agency that knows how to market a Service business" },
    { title: "B2B Hardware", desc: "Hire an agency that knows how to market your product" },
  ];

  const resourceOptions = [
    { title: "Blog", desc: "Read what's on our minds in B2B Marketing, Demand Generation, Growth Hacking and more." },
    { title: "Newsletter", desc: "Subscribe to our newsletter and receive weekly growth tips." },
  ];

  return (
    <header className="w-full fixed top-4 z-50  bg-transparent">
      <div className="w-[800px] rounded bg-white mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-bold">🌱</span>
          <span className="text-xl font-bold">Dapper</span>
        </div>
        {/* Navigation */}
        <nav className="hidden md:flex space-x-6 text-sm font-medium text-gray-700 relative">
          {/* Services Dropdown */}
          <div
            className="flex items-center space-x-1 cursor-pointer hover:text-black relative"
            onMouseEnter={() => setShowServices(true)}
            onMouseLeave={() => setShowServices(false)}
          >
            <span>Services</span>
            <ChevronDown size={16} />
            {showServices && (
              <div className="absolute left-[227px] top-full mt-2 transform -translate-x-1/2 w-[800px] bg-white shadow-lg rounded p-6 z-50 ">
                <div className="grid grid-cols-3 grid-rows-2 gap-4">
                  {services.map((item, idx) => (
                    <div key={idx} className="relative flex flex-col justify-between min-h-[120px] bg-[#f0f0f0] rounded p-4">
                      <div>
                        <h4 className="font-semibold">{item.title}</h4>
                        <p className="text-xs text-gray-600 mt-1">{item.desc}</p>
                      </div>
                      <span className="absolute bottom-3 right-3 bg-green-100 rounded p-1">
                        <ArrowUpRight size={20} className="text-green-400" />
                      </span>
                    </div>
                  ))}
                  <div className="min-h-[120px] bg-transparent"></div>
                </div>
              </div>
            )}
          </div>
          {/* Expertise Dropdown */}
          <div
            className="flex items-center space-x-1 cursor-pointer hover:text-black relative"
            onMouseEnter={() => setShowExpertise(true)}
            onMouseLeave={() => setShowExpertise(false)}
            onClick={() => setShowExpertise((v) => !v)}
          >
            <span>Expertise</span>
            <ChevronDown size={16} />
            {showExpertise && (
              <div className="absolute left-[132px] top-full mt-2 transform -translate-x-1/2 w-[800px] bg-white shadow-lg rounded p-6 z-50">
                <div className="grid grid-cols-3 gap-4">
                  {expertiseOptions.map((item, idx) => (
                    <div key={idx} className="relative flex flex-col justify-between min-h-[100px] bg-[#f0f0f0] rounded p-4">
                      <div>
                        <h4 className="font-semibold">{item.title}</h4>
                        <p className="text-xs text-gray-600 mt-1">{item.desc}</p>
                      </div>
                      <span className="absolute bottom-3 right-3 bg-green-100 rounded p-1">
                        <ArrowUpRight size={20} className="text-green-400" />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <span className="cursor-pointer hover:text-black">Cases</span>
          {/* Resources Dropdown */}
          <div
            className="flex items-center space-x-1 cursor-pointer hover:text-black relative"
            onMouseEnter={() => setShowResources(true)}
            onMouseLeave={() => setShowResources(false)}
            onClick={() => setShowResources((v) => !v)}
          >
            <span>Resources</span>
            <ChevronDown size={16} />
            {showResources && (
              <div className="absolute left-[-27px] top-full mt-2 transform -translate-x-1/2 w-[800px] bg-white shadow-lg rounded p-6 z-50">
                <div className="grid grid-cols-2 gap-4">
                  {resourceOptions.map((item, idx) => (
                    <div key={idx} className="relative flex flex-col justify-between min-h-[100px] bg-[#f0f0f0] rounded p-4">
                      <div>
                        <h4 className="font-semibold">{item.title}</h4>
                        <p className="text-xs text-gray-600 mt-1">{item.desc}</p>
                      </div>
                      <span className="absolute bottom-3 right-3 bg-green-100 rounded p-1">
                        <ArrowUpRight size={20} className="text-green-400" />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <span className="cursor-pointer hover:text-black">About</span>
          <span className="cursor-pointer hover:text-black">Careers</span>
        </nav>
        {/* CTA */}
        <div className="flex items-center">
          <a
            href="#"
            className=" font-semibold flex items-center"
          >
            Talk to us
            <ArrowUpRight size={16} className="ml-1" />
          </a>
        </div>
      </div>
    </header>
  );
}
