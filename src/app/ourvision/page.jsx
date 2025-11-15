

"use client";
import React, { useState } from "react";
import Image from "next/image";
import { IoIosArrowDown } from "react-icons/io";
import { FiMenu, FiX } from "react-icons/fi";
import Footer from "@/Components/Footer/Footer";

function Page() {
  const [isOpen, setIsOpen] = useState(false); // State to handle sidebar visibility
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // State to handle dropdown visibility

  const toggleMenu = () => {
    setIsOpen(!isOpen); // Toggle the sidebar open/close
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen); // Toggle the dropdown open/close
  };

  return (
    <div>
      {/* Main Header */}
      <div className="flex justify-between items-center py-0 px-10 bg-[#1E1E1E] text-[#fff]">
        {/* Logo */}
        <div>
          <Image
            src="/logo.svg"
            alt="Logo"
            width={80}
            height={80}
            priority
            className="w-20 h-20"
          />
        </div>

        {/* Menu Icon for Mobile */}
        <div className="md:hidden flex items-center">
          <button onClick={toggleMenu}>
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Navbar for Larger Screens */}
        <div className="hidden md:flex flex-row items-center gap-4 font-marcellus text-[16px]">
          <ul className="flex space-x-6 text-[18px]  ">
            <li className="cursor-pointer hover:underline">Vision</li>
            <li className="relative cursor-pointer hover:underline">
              Projects
              <IoIosArrowDown className="inline ml-1" />
            </li>
            <li
              className="relative cursor-pointer hover:underline flex items-center"
              onClick={toggleDropdown}
            >
              About & Info
              <IoIosArrowDown className="inline ml-1" />
              {isDropdownOpen && (
                <ul className="absolute top-full left-0 mt-2 bg-[#1E1E1E] text-[#fff] shadow-lg rounded-lg w-48">
                  <li className="p-2 hover:bg-gray-700 cursor-pointer">Submenu Item 1</li>
                  <li className="p-2 hover:bg-gray-700 cursor-pointer">Submenu Item 2</li>
                  <li className="p-2 hover:bg-gray-700 cursor-pointer">Submenu Item 3</li>
                </ul>
              )}
            </li>
            <li className="cursor-pointer hover:underline">Services</li>
            <li className="cursor-pointer hover:underline">Schedule a consultation</li>
            <li className="cursor-pointer hover:underline">Contact Us</li>
          </ul>
        </div>

        {/* Contact Info for Larger Screens */}
        <div className="hidden md:flex flex-col items-end">
          <h3 className="font-sans text-white font-semibold text-[16px]">
            Contact me
          </h3>
          <p className="font-sans text-white text-[14px]">+971 552038043</p>
        </div>
      </div>

      {/* Sidebar for Mobile */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-[#1E1E1E] text-[#fff] transition-transform transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden z-40`}
      >
        <div className="flex justify-between items-center p-4">
          <div>
            <Image
              src="/logo.svg"
              alt="Logo"
              width={60}
              height={60}
              priority
              className="w-16 h-16"
            />
          </div>
          <button onClick={toggleMenu} className="text-white">
            <FiX size={24} />
          </button>
        </div>
        <ul className="flex flex-col p-4 space-y-4 font-marcellus text-[16px]">
          <li className="cursor-pointer hover:bg-gray-700 p-2 rounded">Vision</li>
          <li className="relative cursor-pointer hover:bg-gray-700 p-2 rounded">
            Projects
            <IoIosArrowDown className="inline ml-1" />
          </li>
          <li
            className="relative cursor-pointer hover:bg-gray-700 p-2 rounded flex items-center"
            onClick={toggleDropdown}
          >
            About & Info
            <IoIosArrowDown className="inline ml-1" />
            {isDropdownOpen && (
              <ul className="absolute top-full left-0 mt-2 bg-[#1E1E1E] text-[#fff] shadow-lg rounded-lg w-48">
                <li className="p-2 hover:bg-gray-700 cursor-pointer">Submenu Item 1</li>
                <li className="p-2 hover:bg-gray-700 cursor-pointer">Submenu Item 2</li>
                <li className="p-2 hover:bg-gray-700 cursor-pointer">Submenu Item 3</li>
              </ul>
            )}
          </li>
          <li className="cursor-pointer hover:bg-gray-700 p-2 rounded">Services</li>
          <li className="cursor-pointer hover:bg-gray-700 p-2 rounded">Schedule a consultation</li>
          <li className="cursor-pointer hover:bg-gray-700 p-2 rounded">Contact Us</li>
        </ul>
      </div>

      {/* Overlay to close sidebar when clicking outside */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-30 md:hidden"
          onClick={toggleMenu}
        ></div>
      )}
 

      {/* Blurred Background with Gradient */}
      <div className="relative flex-grow">
        <div className="absolute inset-y-0 left-0 h-[400px] w-[150px] bg-[linear-gradient(90deg,#BB8238_0%,#CDBF38_100%)] blur-3xl opacity-30"></div>
      </div>

      <div className="bg-[#1E1E1E]">
        <div className="pb-10 border-b border-[#D7C590]">
          <div className="flex flex-col md:flex-row mx-4 md:mx-16 justify-between py-10">
            <div className="pt-8 md:pt-16 flex flex-col items-center text-center gap-2">
              <h1 className="font-bold text-[40px] md:text-[70px] hotel-sardinero text-white">
                Paz Campos
              </h1>
              <p className="text-[#ffff] text-[16px] md:text-[20px]">
                Lighting Designer
              </p>
              <span className="font-sans text-[14px] md:text-[16px] text-[#fff]">
                +971 552038043
              </span>
              <Image
                src="/instragram.svg"
                alt="Instagram Logo"
                width={20}
                height={20}
                priority
              />
            </div>

            <div className="mt-6 md:mt-0">
              <Image
                src="/manlinear.svg"
                alt="Man Linear"
                width={300}
                height={300}
                priority
                className="md:w-[450px] md:h-[400px]"
              />
            </div>
          </div>
        </div>

        {/* start other section p */}

        <div className="px-6 py-10 text-justify">
          <p className="font-sans text-[20px] font-normal text-[#D2D2D2]">
            I studied Environment Design in the Duoc UC in Santiago of Chile,
            and made a Master in Design of Public Spaces at ELISAVA, Barcelona,
            Spain.
            <br />
            Course of Basic illumination at Targetti group, Fondazione La
            Sfacciata ,Firenze, Italy. I worked in three principal light
            companies.
            <br />
            <div className="pt-8 ont-sans text-[20px] font-normal text-[#D2D2D2]">
              After that I moved to Spain to study a Master in Design and public
              space in Elisava in Barcelona, Spain.
            </div>
            I worked in Lamp lighting with the Cusido family. They manufacture
            their own products and distribute them all over around  the world.
            It is a very interesting company because we can see the process from
            the design phase until the fabrication of every piece.
            <br />
            This time I work more for the distribution and some projects in
            hospitality for the area commercial.
            <br />
            <div className="pt-14 ont-sans text-[20px] font-normal text-[#D2D2D2]">
              Cristher, Dopo and Grupo Novolux. This was a nice experience as
              this brand was also run by a family. The three brands were very
              competitive between them for the distribution and prescription
              market in Spain and Portugal. This group imports different Italian
              and German brands for outdoor and indoor lighting like: Ares
              (Floss), Fumagalli, Ivela, Arealite, Boluce, Mizar, Framon,
              Invernizzi, Ghidini, Augenti, Landa, Framon, one 4 all, Tector,
              LT- light, Techno, Cabelli, Inverlight, Elcom, Spittler, Norlight
              (Castaldi), Pelucchi, C Luce, Tal lighting, Lucifero, Monnalisa,
              ElshineS.R.L, Traxon and i-led During my time there I enriched my
              knowledge when I visited the manufacturers to learn more about
              materials, different manufacturing qualities, cabling, paintings,
              diffuser effects for design using different materials and bulbs
              during the design process.
            </div>
            <div className="pt-10 font-sans text-[20px] font-normal text-[#D2D2D2]">
              Switch Made This French company was a pioneer of Led in Europe
              when light bulbs started to be phased out for a new generation of
              LED.
              <br />
              {/* Blurred Background with Gradient */}
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 right-0 h-[400px] w-[150px] bg-[linear-gradient(90deg,#BB8238_0%,#CDBF38_100%)] blur-3xl opacity-30"></div>
              </div>
              The company bought the material from Asia at this time and
              produced their own components in France.
              <br />
            </div>
            It was a nice experience because we work independently with the
            teams in Barcelona and Madrid. This time was an important step in my
            professional life as I worked closely with the commercial team in
            the prescription market and we managed big projects together from
            start to finish. 
            <br />
            For me it was great to learn more about the final client and work
            very closely with the engineering and commercial area.
            <br />
            Then I decided to start my own life project with pcld lighting
            design <br />
            I founded the company in 2013 in Barcelona Spain, then moved to
            Dubai UAE in 2014 I worked on projects out of passion most of the
            time. <br />
            2024 I will start again with more energy and an enthusiastic mood.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Page;

