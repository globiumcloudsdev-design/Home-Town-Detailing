"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "@/app/images/Logo.png";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-sky-500/80 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src={Logo}
              alt="Logo"
              width={50}
              height={50}
              className="rounded-full sm:w-[60px] sm:h-[60px]"
            />
          </Link>
        </div>

        {/* Desktop Navbar Links */}
        <div className="hidden md:flex space-x-7 relative">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className="relative text-md font-semibold text-black after:block after:h-[2px] after:bg-yellow-400 after:rounded-full
                         after:scale-x-0 hover:after:scale-x-100 after:transition-transform
                         after:duration-300 after:origin-center transition duration-300 hover:text-gray-900"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Book Now Button */}
        <div className="hidden md:block">
          <Link
            href="/bookingform"
            className="inline-flex items-center justify-center rounded-full bg-yellow-300 text-black font-semibold px-4 py-2 sm:px-6 sm:py-3 shadow-md hover:shadow-lg transition hover:bg-yellow-500 text-sm sm:text-base"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 text-black hover:text-gray-900 transition-colors"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-sky-500/95 backdrop-blur-md border-t border-white/20">
          <div className="px-4 py-4 space-y-4">
            {/* Mobile Nav Links */}
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="block text-black font-semibold py-2 px-3 rounded-md hover:bg-white/20 transition-colors"
              >
                {link.name}
              </Link>
            ))}

            {/* Mobile Book Now Button */}
            <div className="pt-2 border-t border-white/20">
              <Link
                href="/bookingform"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex items-center justify-center w-full rounded-full bg-yellow-300 text-black font-semibold px-6 py-3 shadow-md hover:shadow-lg transition hover:bg-yellow-500"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
