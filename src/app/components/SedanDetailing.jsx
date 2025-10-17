"use client";
import React from "react";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import PACKAGES from "../../data/packages.json";
import CarFoamSedan from "../images/CarFoamSedan.jpg";
import SedanDetailingWash from "../images/SedanDetailingWash.jpeg";
import SedanInteriorDetailing from "../images/SedanInteriorDetailing.jpg";
import SedanInteriorDetailing2 from "../images/SedanInteriorDetailing2.jpg";
import SedanVaughanDetailing from "../images/SedanVaughanDetailing.jpeg";
import SedanCarDetailing from "../images/SedanCarDetailing.jpeg";

export default function SedanDetailing() {
  const key = "sedan";
  const ms = PACKAGES.mainServices[key] || {};
  const imagePool = [CarFoamSedan, SedanDetailingWash, SedanInteriorDetailing, SedanInteriorDetailing2, SedanVaughanDetailing, SedanCarDetailing];
  const pkgList = [];
  let i = 0;
  function pushOrdered(section, sectionKey) {
    if (!section) return;
    const order = ["basic", "premium"];
    order.forEach((k) => {
      if (section[k]) {
        const p = section[k];
        pkgList.push({ id: `${key}-${sectionKey}-${k}`, name: p.name, price: p.price, includes: p.includes || [], image: imagePool[i++ % imagePool.length] });
      }
    });
  }

  pushOrdered(ms.interior, "interior");
  pushOrdered(ms.exterior, "exterior");
  pushOrdered(ms.full, "full");

  return (
    <section className="py-16 px-6 md:px-20">
      <h2 className="text-3xl font-serif md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-gray-900 to-sky-600 bg-clip-text text-transparent">
        Sedan Packages
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {pkgList.map((pkg) => (
          <Card key={pkg.id} className="hover:scale-105 border hover:border-white/20 hover:shadow-2xl transition-transform duration-300 flex flex-col">
            <CardHeader className="p-0">
              <Image src={pkg.image} alt={pkg.name} width={400} height={300} className="rounded-t-xl object-cover w-full h-48" />
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between p-6">
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg font-semibold">{pkg.name}</CardTitle>
                <div className="text-yellow-600 font-bold ml-4">${pkg.price}</div>
              </div>
              <ul className="text-gray-600 text-sm space-y-1 mb-4">
                {pkg.includes.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="mt-auto">
              <Link href={`/bookingform?service=VehicleDetailing&vehicle=Sedan&package=${encodeURIComponent(pkg.id)}`} className="w-full bg-yellow-400 hover:bg-yellow-600 text-black font-semibold text-center py-3 rounded-lg">
                Book Now
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
