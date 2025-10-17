"use client";
import React from "react";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

import AutoWindowTinting from "../images/AutoWindowTinting.jpg";
import WindowTintingDenver from "../images/WindowTintingDenver.jpg";
import CarTintTypes from "../images/CarTintTypes.jpg";
import TintedAutoGlass from "../images/TintedAutoGlass.jpg";
import TintedAutoGlass2 from "../images/TintedAutoGlass2.jpg";
import RemovableWindowTint from "../images/RemovableWindowTint.jpg";
import WindowTint from "../images/WindowTint.jpg";
import CarWindowTint from "../images/CarWindowTint.jpg";
import TintingFeatures from "../images/TintingFeatures.jpg";
import TintGlassWindow from "../images/TintGlassWindow.jpeg";

const windowTintingPackages = [
  {
    name: "Centurion Tint - Sides each window",
    price: 69,
    includes: ["Tint applied to each side window", "Durable and UV resistant", "Professional installation"],
    image: AutoWindowTinting,
  },
  {
    name: "Centurion Tint - Rear windshield",
    price: 99,
    includes: ["Rear windshield tint", "Improves privacy", "Heat reduction"],
    image: WindowTintingDenver,
  },
  {
    name: "Centurion Tint - Front windshield",
    price: 155,
    includes: ["Front windshield tint", "UV protection", "Glare reduction"],
    image: CarTintTypes,
  },
  {
    name: "Centurion Tint - Brow",
    price: 60,
    includes: ["Brow strip tint", "Reduces sunlight glare", "Custom fit"],
    image: TintedAutoGlass,
  },
  {
    name: "Centurion Tint - Roof window",
    price: 79,
    includes: ["Roof window tint", "Protects interior from sun", "Professional installation"],
    image: TintedAutoGlass2,
  },
  {
    name: "Ceramic Centurion Tint - Sides each window",
    price: 89,
    includes: ["Ceramic technology for heat reduction", "Durable tint", "UV protection"],
    image: RemovableWindowTint,
  },
  {
    name: "Ceramic Centurion Tint - Rear windshield",
    price: 119,
    includes: ["Rear windshield ceramic tint", "Improves privacy", "UV and heat reduction"],
    image: WindowTint,
  },
  {
    name: "Ceramic Centurion Tint - Front windshield",
    price: 200,
    includes: ["Front windshield ceramic tint", "Glare reduction", "UV protection"],
    image: CarWindowTint,
  },
  {
    name: "Ceramic Centurion Tint - Brow",
    price: 79,
    includes: ["Brow ceramic tint", "Sun glare reduction", "Custom fit"],
    image: TintingFeatures,
  },
  {
    name: "Ceramic Centurion Tint - Roof",
    price: 99,
    includes: ["Roof ceramic tint", "UV protection", "Interior protection from heat"],
    image: TintGlassWindow,
  },
];

export default function WindowTinting() {
  return (
    <section className="py-16 px-6 md:px-20">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12 bg-gradient-to-r from-gray-900 to-sky-700 bg-clip-text text-transparent">
        Window Tinting Packages
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {windowTintingPackages.map((pkg, index) => (
          <Card key={index} className="hover:scale-105 transition-transform duration-300 hover:border-white/20 hover:shadow-2xl border flex flex-col">
            {/* Image on top */}
            <CardHeader className="p-0">
              <Image
                src={pkg.image}
                alt={pkg.name}
                width={400}
                height={300}
                className="rounded-t-xl object-cover w-full h-48"
              />
            </CardHeader>

            {/* Content */}
            <CardContent className="flex-1 flex flex-col justify-between p-6">
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg text-gray-900 font-semibold">{pkg.name}</CardTitle>
                <div className="text-yellow-600 font-bold ml-4">${pkg.price}</div>
              </div>
              <ul className="text-gray-600 text-sm space-y-1 mb-4">
                {pkg.includes.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </CardContent>

            <CardFooter className="mt-auto">
              <Link
                href="/bookingform"
                className="w-full bg-yellow-400 hover:bg-yellow-600 text-black font-semibold text-center py-3 rounded-lg"
              >
                Book Now
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
