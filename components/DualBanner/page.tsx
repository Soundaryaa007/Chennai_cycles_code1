"use client"
import Image from "next/image";
export default function DualBanner() {
    return (
        <div className="w-full py-16">
            {/* Banner */}
            <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                {/* banner 1 */}
                <div className="relative  w-full h-[400px]">
                    {/* IMAGE 1 */}
                    <Image
                        src="/hybridbikes.jpg"
                        alt="Banner 1"
                        fill
                        className="object-cover" />

                    {/* CONTENT INSIDE IMAGE 1 */}
                    <div className="absolute inset-0 flex flex-col justify-end items-start py-8 px-20 gap-3" >
                        <p className="text-white text-2xl font-bold mb-3">
                            Premium cycles for every Journey
                        </p>
                        <p className="text-white text-xl font-bold mb-3">
                            Upto 40% OFF on Top Brands
                        </p>
                        <button className="bg-white text-black px-4 py-2 rounded-xl">
                            Shop Now
                        </button>
                    </div>

                </div>
                {/* BANNER 2 */}
                <div className="relative  w-full h-[400px]">
                    < Image
                        src="/cyclingpic1.jpg"
                        alt="Banner 1"
                        fill
                        className="object-cover" />

                    {/* CONTENT INSIDE THE BANNER */}
                    <div className="absolute inset-0 flex flex-col justify-end items-start py-8 px-20 gap-3" >
                        <p className="text-white text-2xl font-bold mb-3">
                            Premium cycles for every Journey
                        </p>
                        <p className="text-white text-xl font-bold mb-3">
                            Upto 40% OFF on Top Brands
                        </p>
                        <button className="bg-white text-black px-4 py-2 rounded-xl">
                            Shop Now
                        </button>
                    </div>
                </div>




            </div>
        </div>
    );
}