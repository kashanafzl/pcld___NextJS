"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { FaQuoteLeft } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.css';
import { EffectCoverflow, Autoplay } from 'swiper/modules'; // Import EffectCoverflow and Autoplay modules
import { Swiper as SwiperType } from 'swiper/types'; // Import Swiper type

function Testimonials() {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  // Function to handle the Swiper instance with typed parameter
  const handleSwiper = (swiper: SwiperType) => {
    setSwiperInstance(swiper);
  };

  return (
    <div className="bg-[#1E1E1E] px-10 md:py-3 ">
      <h1 className="font-sans mx-6 mb-10 font-semibold text-white text-[30px] md:text-[45px] lg:text-[30px]">
        Testimonials
      </h1>
      {/* Blurred Background with Gradient */}
      <div className='relative flex-grow'>
        <div className='absolute inset-y-0 left-0 h-[250px] w-[200px] bg-[linear-gradient(90deg,#BB8238_0%,#CDBF38_100%)] blur-3xl opacity-50'></div>
      </div>


      {/* Swiper Slider */}
      <div className="mx-5">
        <Swiper
          onSwiper={handleSwiper} // Use the handleSwiper function here
          spaceBetween={30} // Adjust space between slides
          loop={true} // Enable looping
          grabCursor={true}
          centeredSlides={true} // Ensure no auto centering
          slidesPerView={3} // Always show 3 slides
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2.5,
          }}
          autoplay={{ // Add autoplay configuration
            delay: 2500, // Delay between transitions (in milliseconds)
            disableOnInteraction: false, // Continue autoplay after user interactions
          }}
          modules={[EffectCoverflow]} // Register EffectCoverflow and Autoplay modules
          className="w-full"
          breakpoints={{
            320: {
              slidesPerView: 1, // Show 1 slide on very small screens
            },
            768: {
              slidesPerView: 2, // Show 2 slides on medium screens
            },
            1024: {
              slidesPerView: 3, // Show 3 slides on larger screens
            },
          }}
          slideActiveClass="swiper-slide-active-custom"
        >
          <SwiperSlide>
            <div>
              <div
                className="relative flex  p-5 flex-col gap-2 items-center bg-cover bg-center"
                style={{
                  backgroundImage: 'url(/tb2.svg)',
                  height: '400px',
                  width: '400px',
                  backgroundSize: '400px 400px' // Ensures the background is sized correctly
                }}
              >
                <Image
                  src="/t2.svg"
                  alt="Logo"
                  width={60}
                  height={60}
                  priority
                  className="w-30 h-30"
                />
                <h3 className="text-[#CFCFCF] font-lato">Hannah Schmitt</h3>
                <h5 className="text-[#CFCFCF] font-lato">Lead Designer</h5>
                <FaQuoteLeft className="text-[#b19942]" />
                <p className="text-[#CFCFCF] p-2 text-[13px] text-justify w-48 font-lato ">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus
                  nibh mauris, nec turpis orci lectus maecenas.
                </p>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div>
              <div
                className="relative flex p-5 flex-col gap-2 items-center bg-cover bg-center"
                style={{
                  backgroundImage: 'url(/tb3.svg)',
                  height: '400px',
                  width: '400px',
                  backgroundSize: '400px 400px' // Ensures the background is sized correctly
                }}
              >
                <Image
                  src="/t3.svg"
                  alt="Logo"
                  width={60}
                  height={60}
                  priority
                  className="w-30 h-30"
                />
                <h3 className="text-[#CFCFCF] font-lato">Hannah Schmitt</h3>
                <h5 className="text-[#CFCFCF] font-lato">Lead Designer</h5>
                <FaQuoteLeft className="text-[#b19942]" />
                <p className="text-[#CFCFCF] p-2 text-[13px] text-justify w-48 font-lato ">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus
                  nibh mauris, nec turpis orci lectus maecenas.
                </p>
              </div>
            </div>
          </SwiperSlide>
          {/* Slide 2 */}

          {/* Slide 1 */}
          <SwiperSlide>
            <div>
              <div
                className="relative flex p-5 flex-col gap-2 items-center bg-cover bg-center"
                style={{
                  backgroundImage: 'url(/tb1.svg)',
                  height: '400px',
                  width: '400px',
                  backgroundSize: '400px 400px' // Ensures the background is sized correctly
                }}
              >
                <Image
                  src="/t1.svg"
                  alt="Logo"
                  width={60}
                  height={60}
                  priority
                  className="w-30 h-30"
                />
                <h3 className="text-[#CFCFCF] font-lato">Hannah Schmitt</h3>
                <h5 className="text-[#CFCFCF] font-lato">Lead Designer</h5>
                <FaQuoteLeft className="text-[#b19942]" />
                <p className="text-[#CFCFCF] p-2 text-[13px] text-justify w-48 font-lato ">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus
                  nibh mauris, nec turpis orci lectus maecenas.
                </p>
              </div>
            </div>
          </SwiperSlide>


          {/* Slide 3 */}

        </Swiper>
      </div>
    </div>
  );
}

export default Testimonials;
