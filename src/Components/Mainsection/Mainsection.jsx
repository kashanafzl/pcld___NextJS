import React from 'react';
import Image from 'next/image';

function Mainsection() {
  return (
    <div className='bg-[#1E1E1E] md:py-12 relative'>
      <div className="relative flex justify-between ">
        <h1 className='font-sans py-10 px-10 md:px-12 lg:px-16 font-semibold text-white text-[30px] md:text-[30px] lg:text-[30px] z-10'>
          PROJECT OBJECTIVE
        </h1>

        {/* Blurred Background with Gradient */}
        <div className='relative flex-grow'>
          <div className='absolute inset-y-0 right-0 h-[250px] w-[150px] bg-[linear-gradient(90deg,#BB8238_0%,#CDBF38_100%)] blur-3xl opacity-50'></div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row px-10 md:px-12 lg:px-16 gap-5 justify-between relative z-10">
        <div className='w-full md:w-[55%]'>
          <p className='text-[#8E8E8E] text-[18px]'>
            The way to accomplish a good lighting is to find the best application and design for who uses the space and the activity envelope in concordance with the environment, good choice quality of sustainable materials, and products that protect our planet with less electrical waste.
            <br />
            Another important point with more impact in this world is to protect the skies with minimum pollution and protect the ecosystem.  <br /> <br />
            Every night we have infinite stars, planets, constellations, or the Milky way, and depending on the location that we are; we can't see them. <br /><br />
            We can take the responsibility about pollution, and how we use the lighting in the cities. <br /><br />
            My idea for taking part in this project is to generate mindfulness projects that permits to reduce the excess of light, electrical consumption, and less electrical waste in the world. <br /><br />
            Design's with adequate temperature of color, respecting the circadian rhythm makes humanity and nature keep wellness and happiness.
          </p>
        </div>

        <div className='w-full md:w-[50%] lg:w-[45%]'>
          <Image
            src="/main.svg"
            alt="Cadet"
            layout="responsive"
            width={700}
            height={700}
            priority
          />
        </div>
      </div>
    </div>
  );
}

export default Mainsection;
