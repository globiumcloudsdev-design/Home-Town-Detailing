"use client";



import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

// ✅ Local images (inside src/app/images/)
import User1 from "../../../public/User1.jpeg";
import User2 from "../../../public/User2.jpeg";
import User3 from "../../../public/User3.jpeg";
import User4 from "../../../public/User4.jpeg";
import User5 from "../../../public/User5.jpeg";
import User6 from "../../../public/User6.jpeg";
import User7 from "../../../public/User7.jpeg";
import User8 from "../../../public/User8.jpeg";

// ✅ Feedbacks data
const feedbacks = [
  {
    name: "Ahmed Khan",
    service: "Ceramic Coating",
    feedback: "My car looks brand new! The shine is incredible and lasting.",
    avatar: User1,
  },
  {
    name: "Sara Malik",
    service: "Window Tint",
    feedback: "Excellent service! The tinting keeps my car cool and stylish.",
    avatar: User5, 
  },
  {
    name: "Ali Raza",
    service: "Wax & Polish",
    feedback: "They did an amazing job. The polish really brings out the color.",
    avatar: User2,
  },
  {
    name: "Hina Shah",
    service: "Detailing",
    feedback:
      "Superb attention to detail. Highly recommended for premium car care!",
    avatar: User6,
  },
  {
    name: "Usman Tariq",
    service: "Full Detailing",
    feedback:
      "Hands down the best detailing service I’ve ever used. Worth every penny!",
    avatar: User3,
  },
  {
    name: "Nimra Fatima",
    service: "Interior Cleaning",
    feedback:
      "The interior feels brand new again. Fresh, spotless and comfortable!",
    avatar: User7, 
  },
  {
    name: "Kamran Ali",
    service: "Engine Bay Cleaning",
    feedback:
      "They made my engine bay look showroom ready. Very professional service.",
    avatar: User4, 
  },
  {
    name: "Mehwish Javed",
    service: "Paint Protection",
    feedback:
      "The paint protection really works. My car looks glossy even after weeks!",
    avatar: User8, 
  },
];

export function CustomerFeedback() {
  return (
    <div className="w-full mt-30 flex flex-col items-center">
      <h2 className="text-5xl font-serif font-bold text-yellow-600 mb-6">
        What Our Customers Say
      </h2>

      <Carousel className="w-full mt-10 max-w-5xl">
        <CarouselContent className="-ml-2 md:-ml-4">
          {feedbacks.map((item, index) => (
            <CarouselItem
              key={index}
              className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3"
            >
              <div className="p-2">
                <Card className="bg-gray-800 text-white border border-gray-700 rounded-xl shadow-md hover:shadow-xl 
                  transform transition duration-300 hover:scale-105">
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    {/* Avatar */}
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      width={150}
                      height={150}
                      className="inline-block size-20 rounded-full"
                    />

                    {/* Name + Service */}
                    <h3 className="text-lg font-semibold mt-2">{item.name}</h3>
                    <p className="text-sm text-yellow-500 mb-3">
                      {item.service}
                    </p>

                    {/* Feedback */}
                    <p className="text-sm text-gray-300 leading-relaxed">
                      “{item.feedback}”
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="bg-gray-600 hover:bg-gray-900 text-white hover:text-white" />
        <CarouselNext className="bg-gray-600 hover:bg-gray-900 text-white hover:text-white" />
      </Carousel>
    </div>
  );
}
