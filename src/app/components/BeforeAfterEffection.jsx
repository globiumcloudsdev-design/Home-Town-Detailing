"use client";

import Image from "next/image";
import CarDetailingBefore from "../images/CarDetailingBefore.png";
import CarDetailingAfter from "../images/CarDetailingAfter.png";
import CeramicCoatingBefore from "../images/CeramicCoatingBefore.png";
import CeramicCoatingAfter from "../images/CeramicCoatingAfter.png";
import WindowTintingBefore from "../images/WindowTintingBefore.png";
import WindowTintingAfter from "../images/WindowTintingAfter.png";
import InteriorCleaningBefore from "../images/InteriorCleaningBefore.png";
import InteriorCleaningAfter from "../images/InteriorCleaningAfter.png";
import ExteriorCleaningBefore from "../images/ExteriorCleaningBefore.png";
import ExteriorCleaningAfter from "../images/ExteriorCleaningAfter.png";

const services = [
  {
    title: "Car Detailing",
    before: CarDetailingBefore,
    after: CarDetailingAfter,
    desc: "Revive your ride with a spotless finish and mirror-like shine.",
  },
  {
    title: "Ceramic Coating",
    before: CeramicCoatingBefore,
    after: CeramicCoatingAfter,
    desc: "Enhance gloss and protection with a deep reflective coating.",
  },
  {
    title: "Window Tinting",
    before: WindowTintingBefore,
    after: WindowTintingAfter,
    desc: "Add privacy, style, and protection with professional tinting.",
  },
  {
    title: "Interior Cleaning",
    before: InteriorCleaningBefore,
    after: InteriorCleaningAfter,
    desc: "Transform your car’s interior with deep, refreshing detailing.",
  },
  {
    title: "Exterior Enhancement",
    before: ExteriorCleaningBefore,
    after: ExteriorCleaningAfter,
    desc: "Restore your vehicle’s beauty and brilliance from every angle.",
  },
];

export default function BeforeAfterCards() {
  return (
    <div className="min-h-screen w-full mt-20 bg-gradient-to-b from-teal-50 via-teal-50 to-white text-gray-900 px-6 py-16">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 justify-items-center">
        {services.map((service, i) => (
          <div
            key={i}
            className="group bg-gray-900 text-gray-100 backdrop-blur-xl border border-teal-500/20 hover:border-teal-400/70 
                       rounded-3xl shadow-[0_0_25px_rgba(20,184,166,0.2)] overflow-hidden transition-all duration-500 
                       w-full max-w-sm hover:scale-[1.05]"
          >
            {/* Images */}
            <div className="relative h-64 overflow-hidden">
              <Image
                src={service.before}
                alt={`${service.title} Before`}
                fill
                className="object-cover transition-all duration-500 group-hover:opacity-0"
              />
              <Image
                src={service.after}
                alt={`${service.title} After`}
                fill
                className="object-cover absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
              />
              <div className="absolute top-3 left-3 bg-red-600/80 text-white text-sm px-3 py-1 rounded-full shadow-md group-hover:opacity-0 transition-all duration-500">
                Before
              </div>
              <div className="absolute top-3 left-3 bg-green-600/80 text-white text-sm px-3 py-1 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-500">
                After
              </div>
            </div>

            {/* Title + Description */}
            <div className="p-6 text-center space-y-3">
              <h2 className="text-2xl font-semibold tracking-wide text-yellow-600">
                {service.title}
              </h2>
              <p className="text-sm text-gray-300">
                {service.desc}
              </p>

              <button className="mt-3 px-6 py-2 bg-yellow-400 text-gray-900 font-semibold rounded-full shadow-md hover:bg-yellow-600 transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
