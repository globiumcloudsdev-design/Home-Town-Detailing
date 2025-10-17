"use client";
import React from "react";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import PACKAGES from "../../data/packages.json";

// Reuse existing images as truck images (replace later with truck-specific images if you add them)
import InteriorTruckCleaning from "../images/InteriorTruckCleaning.png";
import InteriorTruckWecum from "../images/InteriorTruckWecum.png";
import TruckFullDetailing from "../images/TruckFullDetailing.png";
import TruckWash from "../images/TruckWash.png";
import BlueTruckExterior from "../images/BlueTruckExterior.png";
import TruckInteriorWecumCleaner from "../images/TruckInteriorWecumCleaner.png";
// import DefaultTruckImg from "../images/CarDetailing.jpg";

export default function Truck() {
  const key = "truck";
  const ms = PACKAGES.mainServices[key] || {};
  const pkgList = [];

  // define section-specific image pools
  const interiorImages = [InteriorTruckCleaning, InteriorTruckWecum, TruckInteriorWecumCleaner];
  const exteriorImages = [BlueTruckExterior, TruckWash];
  const fullImages = [TruckFullDetailing, TruckInteriorWecumCleaner];

  function pushOrdered(section, sectionKey, images = []) {
    if (!section) return;
    const order = ["basic", "premium"];
    let idx = 0; // per-section index so interior/exterior map to their own pools
    order.forEach((k) => {
      if (section[k]) {
        const p = section[k];
        const img = images[idx % (images.length || 1)] || DefaultTruckImg;
        idx += 1;
        pkgList.push({ id: `${key}-${sectionKey}-${k}`, name: p.name, price: p.price, includes: p.includes || [], image: img });
      }
    });
  }

  pushOrdered(ms.interior, "interior", interiorImages);
  pushOrdered(ms.exterior, "exterior", exteriorImages);
  pushOrdered(ms.full, "full", fullImages);

  // sort packages by price ascending so they display in a predictable order
  pkgList.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));

  return (
    <section className="py-16 px-6 md:px-20">
      <h2 className="text-3xl font-serif md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-gray-900 to-sky-600 bg-clip-text text-transparent">
        Truck Packages
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {pkgList.map((pkg) => (
          <Card key={pkg.id} className="hover:scale-105 border hover:border-white/20 hover:shadow-2xl transition-transform duration-300 flex flex-col">
            <CardHeader className="p-0">
              <Image src={pkg.image || DefaultTruckImg} alt={pkg.name} width={400} height={300} className="rounded-t-xl object-cover w-full h-48" />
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
              <Link href={`/bookingform?service=VehicleDetailing&vehicle=Truck&package=${encodeURIComponent(pkg.id)}`} className="w-full bg-yellow-400 hover:bg-yellow-600 text-black font-semibold text-center py-3 rounded-lg">
                Book Now
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
