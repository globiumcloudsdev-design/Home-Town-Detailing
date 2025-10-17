"use client";
import Image from "next/image";
import { Wrench, ShieldCheck, Car, Star } from "lucide-react";
import Imagescarwash from "../images/Imagescarwash.jpeg" 


export default function AboutExperience() {
  return (
    <section className="w-full bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side - Text */}
        <div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-yellow-600 mb-4">
            About Our Expertise
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            With years of hands-on experience in detailing, ceramic coatings, and premium
            car care, we focus on bringing your vehicle back to life. Our team ensures
            professional results using world-class products and techniques tailored to
            every car.
          </p>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-5 mb-6">
  <div className="flex items-start gap-3 bg-white rounded-lg p-4 hover:shadow-xl 
                  transform transition duration-300 hover:scale-105">
    <Car className="w-6 h-6 text-yellow-500" />
    <div>
      <h4 className="font-semibold text-yellow-600">Mobile Service</h4>
      <p className="text-sm text-gray-500">
        We come to your doorstep for hassle-free car care.
      </p>
    </div>
  </div>

  <div className="flex items-start gap-3 bg-white rounded-lg p-4 hover:shadow-xl 
                  transform transition duration-300 hover:scale-105">
    <ShieldCheck className="w-6 h-6 text-yellow-500" />
    <div>
      <h4 className="font-semibold text-yellow-600">Certified Experts</h4>
      <p className="text-sm text-gray-500">
        Skilled professionals trained in detailing & coatings.
      </p>
    </div>
  </div>

  <div className="flex items-start gap-3 bg-white rounded-lg p-4 hover:shadow-xl 
                  transform transition duration-300 hover:scale-105">
    <Wrench className="w-6 h-6 text-yellow-500" />
    <div>
      <h4 className="font-semibold text-yellow-600">Premium Care</h4>
      <p className="text-sm text-gray-500">
        Using only trusted products for lasting protection.
      </p>
    </div>
  </div>

  <div className="flex items-start gap-3 bg-white rounded-lg p-4 hover:shadow-xl 
                  transform transition duration-300 hover:scale-105">
    <Star className="w-6 h-6 text-yellow-500" />
    <div>
      <h4 className="font-semibold text-yellow-600">Proven Results</h4>
      <p className="text-sm text-gray-500">
        Restoring cars to a showroom-ready finish.
      </p>
    </div>
  </div>
</div>


          {/* Quote */}
          <blockquote className="border-l-4 border-yellow-500 rounded pl-4 italic text-yellow-500">
             Your car deserves more than just a wash – it deserves perfection.
          </blockquote>
        </div>

        {/* Right Side - Image */}
        <div className="relative w-full h-80 md:h-[450px]">
          <Image
            src={Imagescarwash}
            alt="Car Detailing Experience"
            fill
            className="rounded-2xl object-cover shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
