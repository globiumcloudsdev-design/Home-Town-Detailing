"use client";
import React from "react";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
import BikeWash from "../images/BikeWash.jpg"; // Bike image
import Link from "next/link";

const bikeData = {
  name: "Bike Full Detailing",
  price: 170,
  includes: [
    "Pressure Rinse Frame, Tank, Fenders",
    "Full Chain & Gear Cleaning",
    "Seat & Handlebars Polished",
    "Tire & Rim Detailing",
  ],
};

export default function Speciality() {
  return (
    <section className="py-16 px-6 md:px-20">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12 text-gray-900">
        Bike Detailing Package
      </h2>

      <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
        {/* Left: Card with only package data */}
        <div className="flex-1 max-w-md">
          <Card className="hover:scale-105 transition-transform duration-300 border hover:border-white/20 hover:shadow-2xl p-6">
            <CardContent className="flex flex-col justify-between">
              <CardTitle className="text-xl font-semibold mb-4">{bikeData.name}</CardTitle>
              <p className="text-yellow-600 font-bold mb-4">${bikeData.price}</p>
              <ul className="text-gray-600 text-sm space-y-2 mb-6">
                {bikeData.includes.map((item, i) => (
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
        </div>

        {/* Right: Large Image */}
        <div className="flex-1 flex justify-center items-center">
          <Image
            src={BikeWash}
            alt="Bike Detailing"
            width={500}
            height={500}
            className="rounded-2xl shadow-lg object-cover w-full max-w-xl h-auto"
          />
        </div>
      </div>
    </section>
  );
}
