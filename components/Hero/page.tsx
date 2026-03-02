"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const slides = [
    "/cyclingpic1.jpg",
    "/mountainbikes.jpg",
    "/roadbikes.jpg"
];

export default function Hero() {
    return (
        <section className="w-full h-[70vh] relative overflow-hidden">

            {/* Swiper Carousel */}
            <Swiper
                modules={[Autoplay, Pagination]}
                slidesPerView={1}
                loop={true}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false
                }}
                pagination={{
                    clickable: true,
                    renderBullet: (index, className) => {
                        return `<span class="${className} inline-block w-6 h-1 mx-1 rounded-full"></span>`;
                    }
                }}
                className="absolute inset-0"
                grabCursor={true}  // allows user to drag slides
            >
                {slides.map((src, index) => (
                    <SwiperSlide key={index}>
                        <div className="relative w-full h-[70vh] flex justify-center items-center ">
                            <Image
                                src={src}
                                alt={`Slide ${index + 1}`}
                                width={1920}       // actual image width
                                height={800} 
                                className="object-contain w-full h-auto"
                                priority={index === 0} // load first slide immediately
                            />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Overlay Content */}
            <div className="absolute inset-0 flex justify-end items-center px-6 md:px-20 pt-32 md:pt-40 z-10">
                <div className="max-w-lg text-center text-white space-y-10">
                    <h1 className="text-4xl md:text-5xl font-extrabold uppercase text-yellow-400 drop-shadow-lg">
                        YOUR EVERYDAY RIDE<br />
                        STARTS HERE
                    </h1>

                    <div className="flex items-center justify-center gap-8">
                        <div className="flex text-lg animate-pulse">
                            <span className="opacity-100">&lt;</span>
                            <span className="opacity-40">&lt;</span>
                            <span className="opacity-0">&lt;</span>
                        </div>

                        <Link
                            href="/models"
                            className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-md font-semibold transition duration-300"
                        >
                            Explore Models
                        </Link>

                        <div className="flex text-lg animate-pulse">
                            <span className="opacity-0">&gt;</span>
                            <span className="opacity-40">&gt;</span>
                            <span className="opacity-100">&gt;</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Pagination styling */}
            <style jsx>{`
        :global(.swiper-pagination-bullet) {
          background-color: #ddd;
        }
        :global(.swiper-pagination-bullet-active) {
          background-color: #f97316; /* orange-500 */
        }
      `}</style>

        </section>
    );
}