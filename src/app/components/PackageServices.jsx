"use client";

import Image from "next/image";
import Link from "next/link";
import WindowTinting from "../images/WindowTinting.jpg";
import ProfessionalCeramicCoating from "../images/ProfessionalCeramicCoating.jpg";
import CarDetailing from "../images/CarDetailing.jpg";

export default function PackageServices() {
  const packages = [
    {
      id: 1,
      title: "Luxury Car Detailing",
      price: "From $129",
      description:
        "Transform your ride with deep interior cleaning and a mirror-gloss exterior finish — right at your doorstep.",
      features: [
        "Full Interior Shampoo & Vacuum",
        "Engine Bay & Wheel Deep Clean",
        "Hand Wax & Paint Protection",
        "Door Jamb & Trim Restoration",
      ],
      image: CarDetailing,
    },
    {
      id: 2,
      title: "Premium Window Tinting",
      price: "From $249",
      description:
        "Stay cool and stylish with our high-performance tint films that offer UV defense and privacy protection.",
      features: [
        "99% UV & Heat Blockage",
        "Enhanced Night Visibility",
        "Scratch-Resistant Nano Film",
        "Factory Finish Guarantee",
      ],
      image: WindowTinting,
    },
    {
      id: 3,
      title: "Elite Ceramic Coating",
      price: "From $699",
      description:
        "Shield your vehicle with advanced 9H ceramic technology that locks in a glossy, hydrophobic shine for years.",
      features: [
        "Long-Lasting 5-Year Protection",
        "Water & Dirt Repellent Coating",
        "UV Fade Resistance",
        "Gloss Enhancement Finish",
      ],
      image: ProfessionalCeramicCoating,
    },
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-sky-100">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold font-serif text-gray-900 mb-4">
          Premium Car Care Packages
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Choose from our specialized services designed to protect, enhance, and redefine your car’s appearance.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="relative  bg-gray-900 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg 
                         hover:shadow-2xl hover:scale-105 transition-all duration-300 p-6"
            >
              <div className="overflow-hidden rounded-xl mb-4">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-56 object-cover rounded-xl hover:scale-110 transition duration-500"
                />
              </div>

              <div className="absolute top-6 left-6 bg-yellow-400 text-black text-sm font-semibold px-4 py-1 rounded-full shadow-md">
                {pkg.price}
              </div>

              <h3 className="text-2xl font-semibold text-white mb-3">{pkg.title}</h3>
              <p className="text-gray-200 mb-4">{pkg.description}</p>

              <ul className="text-gray-300 space-y-2 mb-6 text-sm text-left">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-yellow-400">✔</span> {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/services"
                className="inline-block flex-end w-full text-center bg-yellow-400 text-gray-900 font-semibold py-3 rounded-lg 
                           hover:bg-yellow-300 transition shadow-md"
              >
                Learn More
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
