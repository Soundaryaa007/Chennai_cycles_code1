import Image from "next/image";
import Link from "next/link";
export default function OurNewArrivals() {
  const newarrivals = [
    {
      id: 1,
      name: "Shimano GRX FC-RX610 HollowTech|| Crankset",
      image: "/cranckset.webp",
      price: 1200,
      discount: 22,
      discount_price: 999,



    },
    {
      id: 2,
      name: "Vittoria Zaffiro Pro V G2.0 700c Folding Tire",
      image: "/foldabletire.jpeg",
      price: 1500,
      discount: 22,
      discount_price: 1299,


    },
    {
      id: 3,
      name: "Shimano PD-M505 Decore Clipless pedals(Black)",
      image: "/decore_stipless_pedals.webp",
      price: 1000,
      discount: 22,
      discount_price: 899,

    },
    {
      id: 4,
      name: "Muc-Off Bio Wet Weather Oil Chain Lube",
      image: "/chain_lube.webp",
      price: 200,
      discount: 22,
      discount_price: 149,

    },
    {
      id: 5,
      name: "Kona Mahuna(Gray)",
      image: "/kona_makuna.jpeg",
      price: 950000,
      discount: 22,
      discount_price: 900000,
    },
    {
      id: 6,
      name: "Expensive Mountain Cycle",
      image: "/gold_bike.jpeg",
      price: 9000000,
      discount: 22,
      discount_price: 80000000,
    }
  ];
  return (
    <div className="py-8 px-6 md:px-20">

      <div className="flex justify-between items-center mb-12">
        <h2 className="text-2xl">Our New Arrivals</h2>
        <button className="text-gray-500 hover:text-black transition rounded-l border border-gray-400 px-3 py-1">
          View All &gt;
        </button>
      </div>


      {/* <div className="grid grid-cols-5 sm:grid-cols-5 md:grid-cols-6 gap-3"> */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
        {newarrivals.map((item) => (
          <div key={item.id} className="flex flex-col">
            <div className="relative overflow-hidden rounded-xl shadow-lg group">
              <div className="relative w-full  aspect-square">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110 rounded-xl" />
              </div>

              {/* ADD TO CART BUTTON */}
              <div className="absolute bottom-4 w-full text-center flex flex-col items-center">
                <button className="mt-10 opacity-0 group-hover:opacity-100 transition duration-300 bg-orange-500 text-white rounded-xl px-2 py-2 font-sm">
                  ADD TO CART
                </button>
              </div>
            </div>
            <div className="mt-3 items-center">
              <p className="text-sm">
                {item.name}
              </p>
              <p className="text-base font-medium">
                Rs.{item.discount_price}{" "}
                <del className="text-sm text-gray-400 ml-1">
                  Rs.{item.price}
                </del>{" "}
                <span className="text-red-500 font-semibold ml-1">
                  {item.discount}%
                </span>
              </p>
            </div>
          </div>

        ))}

      </div>
    </div>
  );
}