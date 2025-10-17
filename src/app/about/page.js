"use client";

import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ShieldCheck, Car, Wrench, Star } from "lucide-react";
// import AboutHero from "../images/CarWashing.jpg";
import CarWashingAdvertisment from "../images/CarWashingAdvertisment.jpg";

export default function About() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* 🔹 Hero Section (Same Style as Home Page Hero) */}
      <section className="relative w-full">
        {/* Background Image */}
        <div className="relative h-[520px] md:h-[560px] lg:h-[640px] w-full overflow-hidden">
          <Image
            src={CarWashingAdvertisment}
            alt="About Hero Background"
            fill
            className="object-cover opacity-60"
            priority
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>

          {/* Header inside Hero */}
          <div className="absolute top-0 left-0 w-full z-20">
            <Header />
          </div>

          {/* Hero content (same style as home hero) */}
          <div className="absolute inset-0 flex items-center justify-center text-center">
            <div className="max-w-7xl px-6 lg:px-12">
              <div
                className="max-w-5xl min-h-[300px] md:min-h-[360px]  
                flex flex-col justify-center items-center gap-6 text-white p-8"
              >
                <h1 className="text-2xl font-serif md:text-3xl lg:text-7xl mt-20 font-bold leading-tight drop-shadow-md text-yellow-400">
                  Our Story of Excellence
                </h1>

                <p className="mt-4 text-md md:text-xl lg:text-xl font-normal text-white/90 leading-relaxed max-w-3xl">
                  Dedicated to delivering world-class car detailing, ceramic
                  coating, and tinting services with passion, precision, and
                  perfection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🔹 About Story Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Our Passion for Perfection
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            At{" "}
            <span className="text-yellow-600 font-bold">
              Home Town Car Detailing
            </span>
            , we redefine car care with advanced techniques, high-quality
            products, and years of expertise — ensuring your car always looks
            brand new.
          </p>
          <p className="text-gray-600 leading-relaxed">
            From ceramic coatings to complete detailing, our professionals bring
            unmatched shine, protection, and satisfaction.
          </p>
        </div>
        <div className="flex justify-center">
          <Image
            src={CarWashingAdvertisment}
            alt="About our car care"
            width={550}
            height={400}
            className="rounded-xl shadow-2xl border-4 border-yellow-500"
          />
        </div>
      </section>

      {/* 🔹 Mission & Vision Section */}
      <section className="bg-yellow-50 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Our Mission & Vision
          </h2>
          <p className="text-gray-700 text-lg max-w-3xl mx-auto mb-10">
            We aim to bring innovation and excellence to every car we touch —
            ensuring protection, shine, and satisfaction that lasts.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-white rounded-lg p-8 shadow-md hover:shadow-2xl transform hover:scale-105 transition">
              <h3 className="text-2xl font-semibold text-yellow-600 mb-3">
                Mission
              </h3>
              <p className="text-gray-600">
                To deliver high-end detailing experiences using advanced
                technology and premium products that keep cars looking
                flawless.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md hover:shadow-2xl transform hover:scale-105 transition">
              <h3 className="text-2xl font-semibold text-yellow-600 mb-3">
                Vision
              </h3>
              <p className="text-gray-600">
                To become Pakistan’s #1 trusted brand for luxury car detailing,
                coating, and tinting services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 🔹 Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Why Choose Us?
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Car className="w-10 h-10 text-yellow-500 mb-3" />,
                title: "Mobile Service",
                desc: "We come to your location for hassle-free detailing.",
              },
              {
                icon: <ShieldCheck className="w-10 h-10 text-yellow-500 mb-3" />,
                title: "Certified Experts",
                desc: "Trained professionals delivering perfection every time.",
              },
              {
                icon: <Wrench className="w-10 h-10 text-yellow-500 mb-3" />,
                title: "Premium Products",
                desc: "We use only trusted brands for long-lasting protection.",
              },
              {
                icon: <Star className="w-10 h-10 text-yellow-500 mb-3" />,
                title: "5-Star Quality",
                desc: "Our results speak for themselves — excellence guaranteed.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-100 p-6 rounded-lg shadow-md hover:shadow-2xl transform hover:scale-105 transition"
              >
                {item.icon}
                <h4 className="font-semibold text-lg text-gray-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔹 Experience Stats Section */}
      <section className="py-20 bg-gray- text-white text-center">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "10+", label: "Years of Experience" },
            { value: "2.5K+", label: "Cars Detailed" },
            { value: "50+", label: "Corporate Clients" },
            { value: "100%", label: "Customer Satisfaction" },
          ].map((stat, i) => (
            <div key={i}>
              <h3 className="text-5xl font-bold text-gray-900">
                {stat.value}
              </h3>
              <p className="text-gray-500 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 🔹 Footer */}
      <Footer />
    </div>
  );
}
