"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import PexelsMikebirdy from "@/app/images/PexelsMikebirdy.jpg";
import LightGreen from "@/app/images/LightGreen.jpg";
import Audi from "@/app/images/Audi.jpg";

export default function ServiceSection() {
  const packages = [
    {
      id: 1,
      title: "Ceramic Coating",
      description: "Protect your car's paint and give it a long-lasting shine.",
      image: PexelsMikebirdy,
    },
    {
      id: 2,
      title: "Premium Wax",
      description: "Enhance color and shine while protecting the surface.",
      image: LightGreen,
    },
    {
      id: 3,
      title: "Tinting Package",
      description: "Stylish and protective tint for windows and UV defense.",
      image: Audi,
    },
  ];

  return (
    <section className="w-full flex flex-col justify-center items-center py-12 sm:py-16 lg:py-20 bg-blue-50 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-center text-yellow-600 mb-4 sm:mb-6">
        Most Popular Packages
      </h1>

      <p className="text-sm sm:text-base text-gray-700 text-center max-w-2xl mb-8 sm:mb-10">
        Choose from our top auto detailing packages — Ceramic Coating, Tint, Wax
        — designed to keep your car looking flawless.
      </p>

      <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 justify-center mt-6 sm:mt-10 items-stretch w-full max-w-7xl px-4 sm:px-6">
        {packages.map((pkg) => (
          <motion.div
            key={pkg.id}
            className="w-full lg:w-1/3 bg-gray-900 rounded-2xl sm:rounded-3xl p-4 flex flex-col items-start justify-start gap-4 shadow-lg hover:shadow-2xl transition-shadow"
            whileHover={{ scale: 1.05, y: -5 }}
          >
            {/* Image */}
            <div className="w-full h-48 sm:h-56 lg:h-60 relative rounded-xl sm:rounded-2xl overflow-hidden">
              <Image
                src={pkg.image}
                alt={pkg.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Text content */}
            <div className="flex flex-col gap-2 mt-3">
              <p className="font-bold text-yellow-500 text-base sm:text-lg">{pkg.title}</p>
              <p className="text-yellow-500 text-sm">{pkg.description}</p>
            </div>

            {/* Button */}
            <Link
              href="/services"
              className="mt-auto bg-transparent text-yellow-500 font-semibold py-2 px-4 sm:px-6 rounded-md hover:bg-yellow-600 hover:text-gray-900 transition-colors text-sm sm:text-base"
            >
              See more
            </Link>
          </motion.div>
        ))}
        <div className="relative mt-12 sm:mt-16 lg:mt-20 flex items-center justify-center gap-4 group">
          <div className="absolute inset-0 duration-1000 opacity-60 transition-all rounded-xl blur-lg filter group-hover:opacity-100 group-hover:duration-200"></div>
          <Link
            role="button"
            className="group relative inline-flex items-center justify-center text-sm sm:text-base rounded-xl bg-gray-900 px-6 sm:px-8 py-3 font-semibold text-yellow-500 transition-all duration-200 hover:bg-gray-900 hover:shadow-lg hover:-translate-y-0.5 hover:shadow-gray-600/30"
            title="payment"
            href="/services"
          >
            See More Packages
            <svg
              aria-hidden="true"
              viewBox="0 0 10 10"
              height="10"
              width="10"
              fill="none"
              className="mt-0.5 ml-2 -mr-1 stroke-yellow-500 stroke-2"
            >
              <path
                d="M0 5h7"
                className="transition opacity-0 group-hover:opacity-100"
              ></path>
              <path
                d="M1 1l4 4-4 4"
                className="transition group-hover:translate-x-[3px]"
              ></path>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
