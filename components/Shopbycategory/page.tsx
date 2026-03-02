"use client";
import Link from "next/link";
import Image from "next/image";
export default function Shopbycategory() {
    const categories = [
        {
            id: 1,
            name: "Road Bikes",
            image: "/roadbikes.jpg",
            link: "/category/road",
        },
        {
            id: 2,
            name: "Mountain Bikes",
            image: "/mountainbikes.jpg",
            link: "/category/mountain",
        },
        {
            id: 3,
            name: "Hybrid Bikes",
            image: "/hybridbikes.jpg",
            link: "category/hybridbikes",
        },
        {
            id: 4,
            name: "Accessories",
            image: "/accessoriesbikes.jpg",
            link: "/category/accessories",
        },
        {
            id: 5,
            name: "Components",
            image: "/componentbikes.jpg",
            link: "/category/componentbikes"
        }

    ];
    return (
        <section className="py-16 px-6 md:px-20">
            {/* header */}
            <h2 className="text-2xl md:text-2xl font-bold  mb-12 text-center">Shop by Category</h2>
            <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-5 gap-3">

                {categories.map((item) => (
                    <div
                        key={item.id}
                        className="relative overflow-hidden rounded-xl shadow-lg group"
                    >
                        {/* Image */}
                        <div className="relative w-full  aspect-square">
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110 rounded-xl"
                            />
                        </div>



                        {/* Bottom Content */}
                        <div className="absolute bottom-4 w-full text-center flex flex-col items-center">

                            {/* Category Name */}
                            <h3 className="text-white text-lg font-bold transition-transform duration-300 group-hover:-translate-y-4">
                                {item.name}
                            </h3>

                            {/* View More Button (Hidden initially) */}
                            <Link
                                href={item.link}
                                className="mt-2 opacity-0  group-hover:opacity-100 transition duration-300  bg-white text-black px-4 py-2 rounded-md font-medium" >
                                View More
                            </Link>
                        </div>
                    </div>
                ))}

            </div>

        </section>
    );
}