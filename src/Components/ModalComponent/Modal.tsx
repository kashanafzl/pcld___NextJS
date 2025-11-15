"use client";
import React, { useState, useEffect, useRef } from "react";
import { RxCross2 } from "react-icons/rx";
import Image from "next/image";

function Modal() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const modalContentRef = useRef(null);

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleClickOutside = (event) => {
    if (
      modalContentRef.current &&
      !modalContentRef.current.contains(event.target)
    ) {
      closeModal();
    }
  };

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setIsModalOpen(true);
    }, 3000);

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      clearTimeout(showTimer);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div
            ref={modalContentRef}
            className="bg-[#1E1E1E] text-[#fff] p-6 rounded shadow-lg w-[90%] md:w-[40%]"
          >
            <div className="flex justify-end cursor-pointer">
              <h1 onClick={closeModal}>
                <RxCross2 />
              </h1>
            </div>
            <div className="flex gap-10 justify-between">
              <div className="w-[100%]">
                <h2 className="text-xl font-semibold">
                  Subscribe To Our Newsletter
                </h2>
                <p className="mt-2 text-[12px] text-[#fff]">
                  Lorem presents the sample font and orientation of writing on
                  web pages other software applications where content.
                </p>

                <div>
                  <input
                    className="mt-6 text-[14px] p-1.5 outline-none w-full bg-white text-black rounded"
                    type="text"
                    placeholder="Enter Your Name"
                  />
                </div>
                <div className="relative mt-4">
                  <input
                    className="p-1.5 text-[14px] pr-10 outline-none w-full bg-white text-black rounded"
                    type="text"
                    placeholder="Enter Your Email"
                  />
                  <span className="absolute inset-y-0 right-0 flex items-center pr-3">
                    <Image
                      src="/inbox.svg"
                      alt="Logo"
                      width={20}
                      height={20}
                      priority
                      className="w-30 h-30"
                    />
                  </span>
                </div>

                <button className="bg-subscribe-gradient ml-14 mt-4 w-[60%] flex justify-center text-white py-2 px-4 font-bold border-none cursor-pointer rounded">
                  Subscribe
                </button>
              </div>

              <div>
                <div className="flex justify-center items-center mt-4">
                  <img
                    src="/modalpic.svg" // Ensure this path is correct
                    alt="Modal Image"
                    className="object-contain w-[250px] h-[250px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Modal;
