import Image from "next/image";
export default function ShopAccessories() {
    const ShopAccessories = [
        {
            id: 1,
            name: "Front Light",
            image: "/frontlight.jpg",

        },
        {
            id: 2,
            name: "Lubricants",
            image: "/lubricants_cycles.jpeg",

        },
        {
            id: 3,
            name: "Cycle Bottles",
            image: "/cycle_bottles.jpeg",

        },
        {
            id: 4,
            name: "Saddle & Frame Bags",
            image: "/saddle_bag.webp",

        }

    ];
    return (
        <div className="py-8 px-6 md:px-20">
            <h2 className="text-2xl md:text-2xl font-bold  mb-12 text-center">Shop Accessories</h2>
            <div className="grid grid-cols-4 sm:grid-cols-3 md:grid-cols-4 gap-6">
                {ShopAccessories.map((item) => (
                    <div key={item.id} className="flex flex-col">
                        <div className="relative overflow-hidden rounded-xl shadow-lg group">
                            <div className="relative w-full  aspect-square">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                   
                                />
                            </div>
                            <div className="w-full bg-white text-gray text-center py-3 ">
                                {item.name}
                            </div>

                        </div>
                    </div>

                ))}
            </div>
        </div>

    );
}