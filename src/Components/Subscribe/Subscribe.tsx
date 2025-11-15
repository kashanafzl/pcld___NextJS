
"use client"

import React from 'react';


import Image from 'next/image';

function Subscribe() {

    return (
        <div>
            <div className='bg-[#1E1E1E]  py-5 px-4 md:py-6 md:px-8 lg:px-16'>
                <div className="flex py-10  flex-col md:flex-row justify-between items-center gap-4 md:gap-8">

                    {/* Subscription Form Section */}
                    <div className='w-full md:w-[30%]'>
                        <h2 className=' font-semibold text-white text-[18px] md:text-xl'>
                            Subscribe to Our Newsletter
                        </h2>
                        <input
                            className='mt-2 p-2 outline-none w-full bg-white text-black rounded'
                            type="text"
                            placeholder='Enter Your Email'
                        />
                        <button
                            className="bg-subscribe-gradient mt-2 w-full text-white py-2 px-4 font-bold border-none cursor-pointer rounded"

                        >
                            Subscribe
                        </button>
                    </div>

                    {/* Contact Information Section */}
                    <div className='w-full md:w-[20%]'>
                        <div className='flex flex-col gap-4'>
                            <div className='flex items-center gap-3 text-[#b19942]'>

                                <Image
                                    src="/phone.svg"
                                    alt="Logo"
                                    width={20}
                                    height={20}
                                    priority
                                    className="w-30 h-30"
                                />



                                <span className='text-white font-sans'>+971 552038043</span>
                            </div>
                            <div className='flex items-center gap-3 text-[#b19942]'>
                                <Image
                                    src="/inbox.svg"
                                    alt="Logo"
                                    width={20}
                                    height={20}
                                    priority
                                    className="w-30 h-30"
                                />
                                <span className='text-white font-sans'>pascaserrano@gmail.com</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    );
}

export default Subscribe
