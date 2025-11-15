"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation"; // Import useRouter for navigation
import { IoIosArrowDown, IoMdMenu, IoMdClose } from "react-icons/io";
import Image from "next/image";

function Navbar() {
  const router = useRouter(); // Use useRouter hook for navigation
  const [activeMenu, setActiveMenu] = useState("Vision");
  const [isDropdownOpen, setIsDropdownOpen] = useState({
    Vision: false,
    Projects: false,
    AboutInfo: false,
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Handle click on menu text and navigate
  const handleTextClick = (menu, route) => {
    setActiveMenu(menu);
    router.push(route); // Navigate to the respective route
    setIsDropdownOpen((prev) => ({
      ...prev,
      [menu]: false,
    }));
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

 

  return (
    <>
      <div className="relative w-full h-[100vh]">
        <Image
          src="/firstbg.svg"
          alt="Background"
          layout="fill"
          objectFit="cover"
          priority
          className="absolute inset-0 z-0"
        />
        <div className="relative flex flex-col md:flex-row justify-between px-10 py-4 items-center gap-4 md:gap-10 z-10">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={80}
              height={80}
              priority
              className="w-30 h-30"
            />
          </div>

          {/* Toggle Menu Icon for Small Screens */}
          <div className="md:hidden flex items-center">
            <button className="text-white text-2xl" onClick={toggleMenu}>
              {isMenuOpen ? <IoMdClose /> : <IoMdMenu />}
            </button>
          </div>

          {/* Navigation */}
          <div
            className={`relative ${isMenuOpen ? "block" : "hidden"} md:block`}
          >
            <ul className="font-marcellus text-[#fff] text-[16px] md:text-[18px] font-regular flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8">
              {/* Vision Link */}
              <li
                className={`menu-item cursor-pointer ${
                  activeMenu === "Vision" ? "border-b-2 border-white" : ""
                }`}
                onClick={() => handleTextClick("Vision", "/ourvision")} // Change route as needed
              >
                Vision
              </li>

              {/* Projects Link */}
              <li
                className={`menu-item cursor-pointer ${
                  activeMenu === "Projects" ? "border-b-2 border-white" : ""
                }`}
                onClick={() => handleTextClick("Projects", "/project  ")}
              >
                Projects
              </li>

              {/* About & Info Link */}
              <li className="relative cursor-pointer">
                <span
                  className={`menu-item inline ${
                    activeMenu === "AboutInfo" ? "border-b-2 border-white" : ""
                  }`}
                  onClick={() => handleTextClick("AboutInfo", "/about-info")}
                >
                  About & Info
                </span>
                <IoIosArrowDown
                  className={`inline ml-1 cursor-pointer ${
                    activeMenu === "AboutInfo" ? "" : "hidden"
                  }`}
                  onClick={() => toggleDropdown("AboutInfo")}
                />
                {isDropdownOpen.AboutInfo && (
                  <ul className="absolute left-0 mt-2 bg-black border border-gray-200 rounded shadow-lg w-48">
                    <li className="px-4 py-2 hover:bg-gray-200">About Us</li>
                    <li className="px-4 py-2 hover:bg-gray-200">Info</li>
                  </ul>
                )}
              </li>

              {/* Other Links */}
              <li
                className={`menu-item cursor-pointer ${
                  activeMenu === "Services" ? "border-b-2 border-white" : ""
                }`}
                onClick={() => handleTextClick("Services", "/services")}
              >
                Services
              </li>
              <li
                className={`menu-item cursor-pointer ${
                  activeMenu === "Schedule" ? "border-b-2 border-white" : ""
                }`}
                onClick={() => handleTextClick("Schedule", "/schedule")}
              >
                Schedule a consultation
              </li>
              <li
                className={`menu-item cursor-pointer ${
                  activeMenu === "Contact" ? "border-b-2 border-white" : ""
                }`}
                onClick={() => handleTextClick("Contact", "/contact")}
              >
                Contact Us
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col items-center md:items-end md:text-right p-4 md:p-0">
            <h3 className="font-sans text-white font-semibold text-[16px] md:text-[18px] mb-2 md:mb-0">
              Contact me
            </h3>
            <p className="font-sans text-white text-[14px] md:text-[16px]">
              +971 552038043
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
