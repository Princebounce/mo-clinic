"use client";

import React from "react";
import {
  FaCut,
  FaTimes,
  FaHeartbeat,
  FaRunning,
  FaWalking,
  FaBandAid,
  FaStethoscope,
} from "react-icons/fa";
import { IoFootstepsOutline } from "react-icons/io5";
import { GiRunningShoe } from "react-icons/gi";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Our Podiatry Services
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We offer a comprehensive range of podiatric services to address all
            your foot and ankle needs. Our experienced team is dedicated to
            providing personalized care and effective treatments.
          </p>
        </div>
      </section>

      {/* General Foot Care Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <div className="flex items-center mb-4">
              <div className="w-1 h-12 bg-teal-600 mr-4"></div>
              <h2 className="text-4xl font-bold text-gray-900">
                General Foot Care
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <FaCut className="h-8 w-8 text-teal-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Nail Care
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Professional trimming, filing, and treatment for healthy nails,
                preventing common issues like ingrown nails.
              </p>
              <a
                href="#"
                className="text-teal-500 font-medium hover:text-teal-600 inline-flex items-center text-lg"
              >
                Learn More →
              </a>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <FaTimes className="h-8 w-8 text-teal-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Corn & Callus Removal
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Safe and gentle removal of painful corns and calluses to restore
                comfort and improve skin health.
              </p>
              <a
                href="#"
                className="text-teal-500 font-medium hover:text-teal-600 inline-flex items-center text-lg"
              >
                Learn More →
              </a>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <FaHeartbeat className="h-8 w-8 text-teal-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Diabetic Foot Care
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Specialized care, regular check-ups, and education for diabetic
                patients to prevent serious complications.
              </p>
              <a
                href="#"
                className="text-teal-500 font-medium hover:text-teal-600 inline-flex items-center text-lg"
              >
                Learn More →
              </a>
            </div>
          </div>

          {/* Specialized Treatments Section */}
          <div className="mb-16">
            <div className="flex items-center mb-4">
              <div className="w-1 h-12 bg-teal-600 mr-4"></div>
              <h2 className="text-4xl font-bold text-gray-900">
                Specialized Treatments
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <IoFootstepsOutline className="h-8 w-8 text-teal-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Orthotics & Insoles
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Custom-fitted orthotics and insoles to improve foot function,
                provide support, and alleviate pain.
              </p>
              <a
                href="#"
                className="text-teal-500 font-medium hover:text-teal-600 inline-flex items-center text-lg"
              >
                Learn More →
              </a>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <FaStethoscope className="h-8 w-8 text-teal-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Ingrown Toenail Treatment
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Effective and minimally invasive procedures to relieve pain and
                treat recurrent ingrown toenails.
              </p>
              <a
                href="#"
                className="text-teal-500 font-medium hover:text-teal-600 inline-flex items-center text-lg"
              >
                Learn More →
              </a>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <FaBandAid className="h-8 w-8 text-teal-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Wart Removal
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Safe and effective removal of plantar warts using the latest
                techniques to ensure clear, healthy skin.
              </p>
              <a
                href="#"
                className="text-teal-500 font-medium hover:text-teal-600 inline-flex items-center text-lg"
              >
                Learn More →
              </a>
            </div>
          </div>

          {/* Sports Podiatry Section */}
          <div className="mb-16">
            <div className="flex items-center mb-4">
              <div className="w-1 h-12 bg-teal-600 mr-4"></div>
              <h2 className="text-4xl font-bold text-gray-900">
                Sports Podiatry
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <FaRunning className="h-8 w-8 text-teal-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Sports Injury Assessment
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Comprehensive assessment and diagnosis of sports-related foot
                and ankle injuries for optimal recovery.
              </p>
              <a
                href="#"
                className="text-teal-500 font-medium hover:text-teal-600 inline-flex items-center text-lg"
              >
                Learn More →
              </a>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <FaWalking className="h-8 w-8 text-teal-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Running & Gait Analysis
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Biomechanical analysis of your running and walking gait to
                identify and correct issues causing pain or inefficiency.
              </p>
              <a
                href="#"
                className="text-teal-500 font-medium hover:text-teal-600 inline-flex items-center text-lg"
              >
                Learn More →
              </a>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <GiRunningShoe className="h-8 w-8 text-teal-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Footwear Advice
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Expert guidance on selecting the appropriate footwear for your
                sport, activity level, and foot type.
              </p>
              <a
                href="#"
                className="text-teal-500 font-medium hover:text-teal-600 inline-flex items-center text-lg"
              >
                Learn More →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Take the Next Step?
          </h2>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Book your appointment today and let us help you get back on your
            feet.
          </p>
          <button className="bg-teal-500 text-white px-10 py-4 rounded-lg text-xl font-medium hover:bg-teal-600">
            Book Appointment Now
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
