"use client";
import React from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import BoatDetailing from "../images/BoatDetailing.jpg";
import BoatDetailingClearWater from "../images/BoatDetailingClearWater.jpeg";
import CompleteBoatDetailing from "../images/CompleteBoatDetailing.webp";

const boatPackages = [
  {
    name: "Boat Interior",
    pricePerFt: 19,
    includes: ["Vacuum", "Carpets", "Seats", "Storage"],
    image: BoatDetailing,
  },
  {
    name: "Boat Exterior",
    pricePerFt: 23,
    includes: ["Pressure", "Rinse", "Hull", "Deck"],
    image: BoatDetailingClearWater,
  },
  {
    name: "Boat Full",
    pricePerFt: 35,
    includes: ["Full Interior",  "Full Exterior Packages"],
    image: CompleteBoatDetailing,
  },
];

export default function Boat() {
  return (
    <section className="py-16 px-6 md:px-20">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12 bg-gradient-to-r from-blue-900 to-cyan-700 bg-clip-text text-transparent">
        Boat Detailing Packages
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {boatPackages.map((pkg, index) => (
          <Card
            key={index}
            className="hover:scale-105 border hover:border-white/20 hover:shadow-2xl transition-transform duration-300 flex flex-col"
          >
            {/* Image */}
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
            <CardContent className="flex flex-col justify-between p-6 flex-1">
              <CardTitle className="text-lg font-semibold">
                {pkg.name}
              </CardTitle>
              <p className="text-yellow-600 font-bold mb-4">
                ${pkg.pricePerFt} per ft
              </p>
              <ul className="text-gray-600 text-sm space-y-1 mb-4 flex-1">
                {pkg.includes.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
              <CardFooter>
                <Link
                  href="/bookingform"
                  className="w-full bg-yellow-400 hover:bg-yellow-600 text-black font-semibold text-center py-3 rounded-lg"
                >
                  Book Now
                </Link>
              </CardFooter>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
