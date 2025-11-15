"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation"; // Import useRouter for navigation
import { IoIosArrowDown, IoMdMenu, IoMdClose } from "react-icons/io";
import Image from "next/image";
import Footer from "@/Components/Footer/Footer";

function Page() {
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

  // Data for the hotel sections
  const hotelData = [
    {
      src: "/h1.svg",
      alt: "Logo",
      text: "HOTEL SARDINERO - Santander - Spain",
    },
    { src: "/h2.svg", alt: "Logo", text: "HOTEL EMPERADOR - Madrid - Spain" },
    {
      src: "/h3.svg",
      alt: "Logo",
      text: "HOTEL SARDINERO - Santander - Spain",
    },
    { src: "/h4.svg", alt: "Logo", text: "HOTEL HILTON - Toledo - Spain" },
    { src: "/h5.svg", alt: "Logo", text: "HOTEL ARAI - Barcelona - Spain" },
    {
      src: "/h6.svg",
      alt: "Logo",
      text: "HOTEL SARDINERO - Santander - Spain",
    },
    {
      src: "/h7.svg",
      alt: "Logo",
      text: "IRTHAA COMMERCIAL CENTER - RIYADH",
      // - SAUDIA ARABIA
    },
    { src: "/h8.svg", alt: "Logo", text: "Commercial" },
  ];

  return (
    <>
      {/* The navbar and img section is start */}
      <div className="relative w-full h-[100vh]">
        <Image
          src="/ssecongbg.svg"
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
              {[
                { name: "Vision", route: "/" },
                { name: "Projects", route: "/project" },
                { name: "AboutInfo", route: "/about-info" },
                { name: "Services", route: "/services" },
                { name: "Schedule", route: "/schedule" },
                { name: "Contact", route: "/contact" },
              ].map((item) => (
                <li
                  key={item.name}
                  className={`menu-item cursor-pointer ${
                    activeMenu === item.name ? "border-b-2 border-white" : ""
                  }`}
                  onClick={() => handleTextClick(item.name, item.route)}
                >
                  {item.name}
                </li>
              ))}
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

        {/* Project Gallery Title */}
        <div className="absolute top-1/4 left-10 z-10">
          <h1 className="text-white font-sans font-bold text-[60px]">
            PROJECT GALLERY
          </h1>
          <h2 className="text-white font-sans font-bold text-[20px]">
            GET A GLIMPSE INTO OUR CREATIVE <br />
            PROCESS AND ATTENTION TO DETAIL
          </h2>
        </div>
      </div>
 

      {/* The other section is start */}
      <div className="bg-[#1E1E1E]">
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-10 pt-8 py-12 md:py-16 px-4 sm:px-6 md:px-8">
          {hotelData.map((hotel, index) => (
            <div
              key={index}
              className="bg-[#303338] p-1 md:p-3 md:py-5 h-fit w-fit rounded-[8px] flex flex-col items-center"
            >
              <Image
                src={hotel.src}
                alt={hotel.alt}
                width={280}
                height={280}
                priority
                className="object-contain"
              />
              <p className="hotel-sardinero w-full truncate whitespace-nowrap text-center text-[white] text-sm md:text-base py-2 sm:py-4 md:py-3">
                {hotel.text}
              </p>
              <button className="bg-subscribe-gradient w-fit text-white py-2 px-8 border-none cursor-pointer rounded">
                Show More
              </button>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Page;
