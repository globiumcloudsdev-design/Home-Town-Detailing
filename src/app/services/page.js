"use client";
import Header from "../components/Header";
import Link from "next/link";
import ServiceTestimonials from "../components/ServiceTestimonial";
import Footer from "../components/Footer";
import BeforeAfterEffection from "../components/BeforeAfterEffection";
import SUV from "../components/SUV";
import SedanDetailing from "../components/SedanDetailing";
import RV from "../components/RV";
import Boats from "../components/Boats";
import Speciality from "../components/Speciality";
import CeramicCoating from "../components/CeramicCoating";
import WindowTinting from "../components/WindowTinting";
import Truck from "../components/Truck";
import Van from "../components/Van";
import { useState } from "react";
import VehicleAware from "../components/VehicleAware";

export default function Services() {
  const services = [
    { name: "VehicleDetailing" },
    { name: "RV", page: <RV /> },
    { name: "Boats", page: <Boats /> },
    { name: "Speciality", page: <Speciality /> },
    { name: "CeramicCoating", page: <CeramicCoating /> },
    { name: "WindowTinting", page: <WindowTinting /> },
  ];

  const [activeTab, setActiveTab] = useState("VehicleDetailing"); // Default Tab
  const [selectedVehicle, setSelectedVehicle] = useState("Car Detailing");

  return (
    <>
      <div>
        <Header />

        {/* Heading + Paragraph */}
        <div className="flex flex-col justify-center items-center text-center px-6 mt-30">
          <h1 className="text-6xl font-bold font-serif">Our Services</h1>
          <p className="text-gray-600 max-w-2xl mt-10">
            We provide premium auto detailing services to protect, enhance, and
            maintain the beauty of your vehicle.
          </p>
        </div>

        {/* Nav Links in One Line */}
        <div className="flex justify-center mt-20">
          <nav className="flex flex-wrap gap-10 border-b-2 border-gray-900 px-10 py-5 rounded">
            {services.map((service) => {
              if (service.name === "VehicleDetailing") {
                return (
                  <VehicleAware
                    key="VehicleDetailing"
                    value={selectedVehicle}
                    onChange={(v) => { setSelectedVehicle(v); setActiveTab("VehicleDetailing"); }}
                  />
                );
              }

              return (
                <div
                  key={service.name}
                  onClick={() => setActiveTab(service.name)}
                  className={`text-gray-900 font-semibold transition px-3 py-3 rounded-md 
                hover:bg-gray-900 hover:text-yellow-500 cursor-pointer
                ${activeTab === service.name ? "bg-gray-900 text-yellow-500" : ""}`}
                >
                  {service.name}
                </div>
              );
            })}
          </nav>
        </div>

        {/* ACTIVE TAB CONTENT (Before Testimonials) */}
        <div className="mt-10">
          {activeTab === "VehicleDetailing" ? (
            selectedVehicle === "SUV" ? (
              <SUV />
            ) : selectedVehicle === "Sedan" || selectedVehicle === "Car Detailing" ? (
              <SedanDetailing />
            ) : selectedVehicle === "Truck" ? (
              <Truck />
            ) : selectedVehicle === "Van" ? (
              <Van />
            ) : (
              <div className="py-16 px-6 md:px-20 text-center text-gray-300">Select a vehicle to see packages.</div>
            )
          ) : (
            services.find((service) => service.name === activeTab)?.page
          )}
        </div>

        {/* Before & After Effection */}
        <BeforeAfterEffection />

        {/* Testimonials Section */}
        <ServiceTestimonials />
      </div>

      <Footer />
    </>
  );
}
