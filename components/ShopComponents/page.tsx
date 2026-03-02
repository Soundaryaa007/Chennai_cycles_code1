import Image from "next/image";
export default function ShopComponents() {
    return (
        <div className="py-8 px-6 md:px-20">
            <h2 className="text-2xl md:text-2xl font-bold  mb-12 ">Shop Components</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* BIG SQUARE */}
                <div className="relative aspect-square rounded-xl overflow-hidden group">
                    <Image
                        src="/disk_brake_rotor.jpg"
                        alt="DISC BRAKE ROTOR"
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110 rounded-xl" />
                    <div className="absolute inset-0 bg-black/30 flex flex-col justify-end items-center p-6">
                        <h2 className="text-white text-l text-center font-bold mb-3  ">
                            Disc Brake Record
                        </h2>
                        <button className="bg-transparent text-white px-2 py-1 text-sm rounded-sm border border-white">
                            VIEW MORE
                        </button>
                    </div>
                </div>
                {/* SECOND SQUARE */}
                <div className="grid gap-6 ">
                    {/* FIRST RECTANGLE */}
                    <div className="relative h-[198px] rounded-xl overflow-hidden group">
                        <Image
                            src="/frame_set.png"
                            alt="FrameSet"
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110 rounded-xl"
                        />
                        <div className="absolute inset-0 bg-black/30 flex flex-col justify-end items-center p-6">
                            <h2 className="text-white text-l text-center font-bold mb-3  ">
                                FrameSet
                            </h2>
                            <button className="bg-transparent text-white px-2 py-1 text-sm rounded-sm border border-white">
                                VIEW MORE
                            </button>
                        </div>

                    </div>

                    <div className="relative h-[198px] rounded-xl overflow-hidden group">
                        <Image
                            src="/pedals_cycle.jpeg"
                            alt="FrameSet"
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110 rounded-xl"
                        />
                        <div className="absolute inset-0 bg-black/30 flex flex-col justify-end items-center p-6">
                            <h2 className="text-white text-l text-center font-bold mb-3  ">
                                Pedals
                            </h2>
                            <button className="bg-transparent text-white px-2 py-1 text-sm rounded-sm border border-white">
                                VIEW MORE
                            </button>
                        </div>

                    </div>


                </div>

                {/* THIRD GRID */}
                <div className="grid gap-6">
                    {/* FIRST RECTANGLE */}
                    <div className="relative h-[198px] rounded-xl overflow-hidden group">
                        <Image
                            src="/wheels_cycle.jpeg"
                            alt="Wheels"
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110 rounded-xl"
                        />
                        <div className="absolute inset-0 bg-black/30 flex flex-col justify-end items-center p-6">
                            <h2 className="text-white text-l text-center font-bold mb-3  ">
                                Wheels
                            </h2>
                            <button className="bg-transparent text-white px-2 py-1 text-sm rounded-sm border border-white">
                                VIEW MORE
                            </button>
                        </div>

                    </div>

                    <div className="relative h-[198px] rounded-xl overflow-hidden group">
                        <Image
                            src="/handlebar_cycle.avif"
                            alt="Handlebar"
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110 rounded-xl"
                        />
                        <div className="absolute inset-0 bg-black/30 flex flex-col justify-end items-center p-6">
                            <h2 className="text-white text-l text-center font-bold mb-3  ">
                                Handlebar
                            </h2>
                            <button className="bg-transparent text-white px-2 py-1 text-sm rounded-sm border border-white">
                                VIEW MORE
                            </button>
                        </div>

                    </div>


                </div>

            </div>
        </div>
    );
}