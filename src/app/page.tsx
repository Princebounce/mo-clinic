"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaFileMedical,
  FaTooth,
  FaCog,
  FaStar,
  FaThumbsUp,
  FaThumbsDown,
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <Image
          src="/assets/images/hero-image.png"
          alt="Mobile podiatry care"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-opacity-40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Expert Foot Care in the Comfort of Your Home
            </h2>
            <p className="text-xl mb-8 leading-relaxed">
              Our mobile podiatry clinic brings professional foot care directly
              to you. Experienced podiatrists, personalized treatment plans, and
              convenient scheduling.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">
            Our Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                <FaFileMedical className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Diabetic Foot Care
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Comprehensive care for diabetic patients, including regular
                check-ups and wound management.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                <FaTooth className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Ingrown Toenail Treatment
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Effective treatment for ingrown toenails, providing relief and
                preventing recurrence.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                <FaCog className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                General Foot Health
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Addressing a wide range of foot conditions, from heel pain to
                fungal infections.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Dr. Maryam Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16">
            Meet Dr. Maryam
          </h2>

          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/3">
              <Image
                src="/assets/images/dr-maryam.jpg"
                alt="Dr. Maryam Opakunle"
                width={300}
                height={400}
                className="rounded-xl object-cover"
              />
            </div>

            <div className="md:w-2/3">
              <h3 className="text-3xl font-bold text-gray-900 mb-2">
                Dr. Maryam Opakunle, DPM
              </h3>
              <p className="text-xl text-teal-600 mb-6">
                Board-Certified Podiatrist
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Dr. Maryam is a highly skilled podiatrist with over 15 years of
                experience. She is dedicated to providing compassionate and
                effective care, ensuring optimal foot health for her patients.
                Her expertise includes diabetic foot care, sports injuries, and
                general podiatric medicine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">
            Testimonials
          </h2>

          <div className="space-y-12">
            {/* Testimonial 1 */}
            <div className="flex items-start gap-4">
              <Image
                src="/assets/images/testimonial-1.jpg"
                alt="Sarah Thompson"
                width={60}
                height={60}
                className="rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-lg font-semibold text-gray-900">
                    Sarah Thompson
                  </h4>
                  <span className="text-gray-500">2 months ago</span>
                </div>
                <div className="flex items-center mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar key={star} className="h-5 w-5 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                  Dr. Carter provided exceptional care for my diabetic foot
                  condition. Her expertise and personalized approach made a
                  significant difference in my health.
                </p>
                <div className="flex items-center gap-4 text-gray-500">
                  <button className="flex items-center gap-1 hover:text-gray-700">
                    <FaThumbsUp className="h-4 w-4" />
                    <span>2</span>
                  </button>
                  <button className="flex items-center gap-1 hover:text-gray-700">
                    <FaThumbsDown className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="flex items-start gap-4">
              <Image
                src="/assets/images/testimonial-2.jpg"
                alt="Mark Davis"
                width={60}
                height={60}
                className="rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-lg font-semibold text-gray-900">
                    Mark Davis
                  </h4>
                  <span className="text-gray-500">4 months ago</span>
                </div>
                <div className="flex items-center mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar key={star} className="h-5 w-5 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                  I highly recommend Dr. Carter for ingrown toenail treatment.
                  The procedure was painless, and the results were excellent.
                </p>
                <div className="flex items-center gap-4 text-gray-500">
                  <button className="flex items-center gap-1 hover:text-gray-700">
                    <FaThumbsUp className="h-4 w-4" />
                    <span>3</span>
                  </button>
                  <button className="flex items-center gap-1 hover:text-gray-700">
                    <FaThumbsDown className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">
            Schedule Your Appointment Today
          </h2>
          <button className="bg-teal-600 text-white px-8 py-4 rounded-lg text-xl font-medium hover:bg-teal-700">
            Book Now
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
