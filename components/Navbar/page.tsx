"use client";
"use client";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <div>

      {/* TOP BAR */}
      <div className="bg-orange-200 text-xs px-4 sm:px-6 py-2 flex justify-end gap-3 sm:gap-4">
        <Link href="/">Initiate Return</Link>
        <span>|</span>
        <Link href="/">Track your Order</Link>
        <span>|</span>
        <Link href="/">Help & Support</Link>
      </div>

      {/* MAIN NAVBAR */}
      <div className="bg-black text-white px-4 sm:px-6 md:px-8 py-4 md:py-6 flex items-center justify-between">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-6 md:gap-10 lg:gap-16">

          {/* LOGO */}
          <Link href="/">
            <Image
              src="/dummylogo.jpg"
              alt="Logo"
              width={0}
              height={0}
              className="w-24 sm:w-28 md:w-32 h-10 object-contain"
            />
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex gap-6 xl:gap-10 text-sm font-medium">
            <Link href="/bike" className="hover:text-gray-300">Bike</Link>
            <Link href="/components" className="hover:text-gray-300">Components</Link>
            <Link href="/accessories" className="hover:text-gray-300">Accessories</Link>
            <Link href="/apparels" className="hover:text-gray-300">Apparels</Link>
            <Link href="/best-sales" className="hover:text-gray-300">Best Sales</Link>
            <Link href="/bike-shops" className="hover:text-gray-300">Bike Shops</Link>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4 sm:gap-6">

          {/* SEARCH BAR */}
          <div className="flex items-center bg-gray-500 rounded-full px-2 py-1">

            {/* Search Icon */}
            <div className="bg-black w-7 h-7 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">🔍</span>
            </div>

            {/* Input */}
            <input
              type="text"
              placeholder="Search"
              className="ml-2 bg-transparent text-white text-xs w-16 sm:w-24 md:w-32 lg:w-40 outline-none placeholder-white"
            />
          </div>

          {/* ICONS */}
          <div className="flex gap-3 sm:gap-4 text-lg">
            <span className="cursor-pointer">👤</span>
            <span className="cursor-pointer">♡</span>
            <span className="cursor-pointer">🛒</span>
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="lg:hidden text-2xl cursor-pointer">
            ☰
          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="bg-gray-400 text-xs py-2 text-center">
        <p>&lt; FREE SHIPPING on order above Rs 1500 &gt;</p>
      </div>

    </div>
  );
}