"use client";
import React from "react";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import PACKAGES from "../../data/packages.json";
import CeramicImg1 from "../images/CeramicCoating.jpg"; // fallback images
import CeramicImg2 from "../images/CeramicCoatingCar.jpg";
import CeramicImg3 from "../images/NanoCeramicCoating.jpeg";

const imagePool = [CeramicImg1, CeramicImg2, CeramicImg3];

export default function CeramicCoating() {
  const services = PACKAGES.extraServices?.ceramiccoating || {};
  const keys = Object.keys(services);
  const pkgList = keys.map((k, idx) => ({ id: k, name: services[k].name, price: services[k].price, image: imagePool[idx % imagePool.length] }));

  return (
    <section className="py-16 px-6 md:px-20">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12 bg-gradient-to-r from-gray-900 to-yellow-600 bg-clip-text text-transparent">
        Ceramic Coating Packages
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
                <li>• Professional ceramic coating</li>
                <li>• Durable hydrophobic protection</li>
                <li>• UV & chemical resistance</li>
              </ul>
            </CardContent>
            <CardFooter className="mt-auto">
              <Link href={`/bookingform?service=ceramiccoating&package=${encodeURIComponent(pkg.id)}`} className="w-full bg-yellow-400 hover:bg-yellow-600 text-black font-semibold text-center py-3 rounded-lg">
                Book Now
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
