"use client";

import Image from "next/image";
import Link from "next/link";
import HeroImage from "@/app/images/HeroImage.svg";
import Header from "./Header";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen">
      {/* ✅ Background image */}
      <div className="relative h-screen w-full overflow-hidden">
        <Image
          src={HeroImage}
          alt="Car wash background"
          fill
          className="object-cover opacity-60"
          style={{ objectFit: "cover" }}
          opacity={60}
          priority
        />

        {/* ✅ Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>

        {/* ✅ Header */}
        <div className="absolute top-0 left-0 w-full z-20">
          <Header />
        </div>

        {/* ✅ Content container */}
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div className="max-w-7xl px-4 sm:px-6 lg:px-12">
            <div
              className="max-w-5xl min-h-[300px] md:min-h-[360px]
              flex flex-col justify-center items-center gap-6 text-white p-4 sm:p-8"
            >
              {/* 🏷 Heading */}
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl xl:text-7xl mt-16 sm:mt-20 font-serif font-bold leading-tight drop-shadow-md">
                Premium Car Care, Made Simple
              </h1>

              {/* ✨ Subtitle with more content */}
              <p className="mt-4 text-sm sm:text-md md:text-lg lg:text-xl font-serif font-normal text-white/90 leading-relaxed max-w-3xl">
                Ceramic • Tint • Wax — Get your car shining like new. Experience
                the ultimate in car detailing with long-lasting protection,
                flawless finishes, and that fresh showroom look every time you
                drive.
              </p>

              {/* 📍 Buttons */}
              <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
                <Link
                  href="/bookingform"
                  className="inline-flex items-center justify-center rounded-full bg-yellow-400 hover:bg-yellow-600 text-black font-semibold px-4 py-2 sm:px-6 sm:py-3 shadow-md hover:shadow-lg transition text-sm sm:text-base"
                >
                  Book Now
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full border border-white/40 text-white font-medium px-4 py-2 sm:px-6 sm:py-3 hover:bg-white/20 transition text-sm sm:text-base"
                >
                  View Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
