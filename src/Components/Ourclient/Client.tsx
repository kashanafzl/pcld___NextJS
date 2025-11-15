import React from 'react';
import Image from 'next/image';

function Client() {
    // Array containing client image sources and alt text
    const clientImages = [
        { src: '/arai.png', alt: 'Client 1' },
        { src: '/hilton.png', alt: 'Client 2' },
        { src: '/emperadorlogo.png', alt: 'Client 3' },
        { src: '/sar.png', alt: 'Client 4' },
        { src: '/irtha.png', alt: 'Client 5' }
    ];

    // Duplicate the client images to ensure the scrolling is seamless
    const repeatedImages = [...clientImages, ...clientImages, ...clientImages];

    return (
        <div className='bg-[#1E1E1E] px-4 py-6 md:py-8 md:px-10 lg:px-16 lg:py-12'>
            <h1 className='font-sans font-semibold text-white text-[30px] '>
                Our Clients
            </h1>

            <div className="relative overflow-hidden">
                <div className="scroll-container  flex gap-14 my-8 md:my-10">
                    {repeatedImages.map((client, index) => (
                        <div key={index} className='flex bg-[#191919]  py-4 px-10 rounded-[8px] justify-center items-center flex-shrink-0'>
                            <Image
                                src={client.src}
                                alt={client.alt}
                                width={70}
                                height={70}
                                priority
                                className='object-contain'  // Ensure the image fits within its container
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Client;
