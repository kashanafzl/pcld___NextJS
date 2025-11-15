import React from 'react';
import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaFacebookF, FaTiktok, FaYoutube } from 'react-icons/fa';


function Footer() {
    return (
        <div>
            <div className='bg-[#303338]'>
                <div className='container mx-auto px-4 py-8 md:px-16 md:py-16'>
                    <div className='flex flex-col md:flex-row justify-between items-start gap-10 md:gap-16'>

                        {/* Logo and Description Section */}
                        <div className='w-full md:w-[40%]'>
                            <Image
                                src="/logo.svg"
                                alt="Cadet"
                                width={80}
                                height={80}
                                priority
                                className="w-20 h-20"
                            />
                            <p className='py-4 text-white'>
                                Lorem presents the sample font and orientation of writing on web pages other software applications where content.
                            </p>
                            <div className="flex gap-4 mt-4">
                                <a href="#" className='bg-subscribe-gradient p-2 rounded-full hover:bg-gray-200'>
                                    <FaInstagram color='#303338' size={25} />
                                </a>
                                <a href="#" className='bg-subscribe-gradient p-2 rounded-full hover:bg-gray-200'>
                                    <FaLinkedin color='#303338' size={25} />
                                </a>
                                <a href="#" className='bg-subscribe-gradient p-2 rounded-full hover:bg-gray-200'>
                                    <FaFacebookF color='#303338' size={25} />
                                </a>
                                <a href="#" className='bg-subscribe-gradient p-2 rounded-full hover:bg-gray-200'>
                                    <FaTiktok color='#303338' size={25} />
                                </a>
                                <a href="#" className='bg-subscribe-gradient p-2 rounded-full hover:bg-gray-200'>
                                    <FaYoutube color='#303338' size={25} />
                                </a>
                            </div>
                        </div>

                        {/* Quick Links Section */}
                        <div className='w-full md:w-[20%]'>
                            <h2 className='text-xl font-semibold text-white mb-4'>Quick Links</h2>
                            <ul className='flex flex-col gap-2 text-white font-sans'>
                                <li><a href="#" className='hover:underline'>About Us & Info</a></li>
                                <li><a href="#" className='hover:underline'>Blog</a></li>
                                <li><a href="#" className='hover:underline'>Testimonial</a></li>
                                <li><a href="#" className='hover:underline'>FAQs</a></li>
                                <li><a href="#" className='hover:underline'>Terms & Conditions</a></li>
                            </ul>
                        </div>

                        {/* Get in Touch Section */}
                        <div className='w-full md:w-[25%]'>
                            <h2 className='text-xl font-semibold text-white mb-4'>Get in Touch</h2>
                            <div className='flex flex-col gap-4 text-white'>
                                <div className='flex items-center gap-3 text-[#fff]'>

                                    <Image
                                        src="/phone.svg"
                                        alt="Logo"
                                        width={20}
                                        height={20}
                                        priority
                                        className="w-30 h-30"
                                    />

                                    <span className='font-sans'>+971 552038043</span>
                                </div>
                                <div className='flex items-center gap-3 text-[#fff]'>

                                    <Image
                                        src="/inbox.svg"
                                        alt="Logo"
                                        width={20}
                                        height={20}
                                        priority
                                        className="w-30 h-30"
                                    />


                                    <span className='font-sans'>pascaserrano@gmail.com</span>

                                </div>
                                <div className='flex items-center gap-3 text-[#fff]'>
                                    <Image
                                        src="/location.svg"
                                        alt="Logo"
                                        width={20}
                                        height={20}
                                        priority
                                        className="w-30 h-30"
                                    />
                                    <span className='font-sans'>
                                        Burj Khalifa  District, Dubai,<br />
                                        United Arab Emirates
                                    </span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div className='bg-[#1E1E1E] text-white py-2 px-4 md:px-6'>
                <div className='container text-[14px] mx-auto flex flex-col md:flex-row justify-between items-center'>
                    <p>&copy; 2024 PCLD. All rights reserved.</p>
                    <p>Designed & Developed by SMB Digital Zone</p>
                </div>
            </div>
        </div>
    );
}

export default Footer;
