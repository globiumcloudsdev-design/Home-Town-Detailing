"use client";

import Link from "next/link";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import Logo from "@/app/images/Logo.png";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-sky-600 text-black shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        
        {/* Column 1 - Logo & About */}
        <div>
          <div className="flex-shrink-0">
            <Link href="/">
              <Image
                src={Logo}
                alt="Logo"
                width={50}
                height={50}
                className="rounded-full sm:w-[60px] sm:h-[60px]"
              />
            </Link>
          </div>
          <p className="mt-3 text-sm text-gray-800">
            Premium car detailing, ceramic coating, and tinting services to give
            your car a brand-new shine and protection.
          </p>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="text-gray-900 hover:text-white transition duration-300 text-sm sm:text-base">
                Home
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-gray-900 hover:text-white transition duration-300 text-sm sm:text-base">
                Services
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-gray-900 hover:text-white transition duration-300 text-sm sm:text-base">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-gray-900 hover:text-white transition duration-300 text-sm sm:text-base">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3 - Contact Info + Social */}
        <div className="flex flex-col justify-between h-full">
          <div>
            <h3 className="text-lg font-semibold mb-4 ">Contact Us</h3>
            <div className="space-y-2 mb-4">
              <p className="text-sm text-gray-800 flex items-center">
                <span className="mr-2">📍</span> Texas, USA
              </p>
              <p className="text-sm text-gray-800 flex items-center">
                <span className="mr-2">📞</span> 817-210-3644
              </p>
              <p className="text-sm text-gray-800 flex items-center">
                <span className="mr-2">✉️</span> hometownautodetailer@gmail.com
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3 sm:gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-900 rounded-full text-yellow-500 hover:bg-yellow-500 hover:text-gray-900 transition duration-300"
              >
                <FaFacebookF size={16} className="sm:w-[18px] sm:h-[18px]" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-900 rounded-full text-yellow-500 hover:bg-yellow-500 hover:text-gray-900 transition duration-300"
              >
                <FaInstagram size={16} className="sm:w-[18px] sm:h-[18px]" />
              </a>
              <a
                href="https://wa.me/817-210-3644"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-900 rounded-full text-yellow-500 hover:bg-yellow-500 hover:text-gray-900 transition duration-300"
              >
                <FaWhatsapp size={16} className="sm:w-[18px] sm:h-[18px]" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-sky-700 text-center py-2 sm:py-3">
        <p className="text-sm text-gray-100">
          © {new Date().getFullYear()} Home Town. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
