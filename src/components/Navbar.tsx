"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-3">
            {/* Logo */}
            <Image
              src="/assets/mo-logo.png"
              alt="MO's Mobile Clinic Logo"
              width={40}
              height={40}
              className="object-contain"
            />
            <h1 className="text-2xl font-bold text-gray-900">
              MO's Mobile Clinic
            </h1>
          </Link>

          <nav className="hidden md:block">
            <div className="flex items-center space-x-8">
              <Link
                href="/"
                className="text-gray-700 hover:text-teal-600 text-lg font-medium"
              >
                Home
              </Link>
              <Link
                href="/services"
                className="text-gray-700 hover:text-teal-600 text-lg font-medium"
              >
                Services
              </Link>
              <Link
                href="/about"
                className="text-gray-700 hover:text-teal-600 text-lg font-medium"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-teal-600 text-lg font-medium"
              >
                Contact
              </Link>
            </div>
          </nav>

          <button className="bg-teal-500 text-white px-6 py-2 rounded-lg text-lg font-medium hover:bg-teal-600">
            Book Appointment
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
