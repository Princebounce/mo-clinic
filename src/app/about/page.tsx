"use client";

import React from "react";
import Image from "next/image";
import { GraduationCap, Award, Users, Heart } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">About Us</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Dedicated to providing exceptional podiatry care in the comfort of
            your own home.
          </p>
        </div>
      </section>

      {/* Meet Dr. Maryam Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16">
            Meet Dr. Maryam
          </h2>

          <div className="flex flex-col lg:flex-row items-start gap-12">
            <div className="lg:w-1/3">
              <div className="relative">
                <Image
                  src="/assets/images/dr-maryam.jpg"
                  alt="Dr. Maryam Opakunle"
                  width={300}
                  height={300}
                  className="rounded-full object-cover mx-auto"
                />
              </div>
            </div>

            <div className="lg:w-2/3">
              <h3 className="text-3xl font-bold text-gray-900 mb-2">
                Dr. Maryam Opakunle, DPM
              </h3>
              <p className="text-xl text-teal-600 mb-6">
                Board-Certified Podiatric Surgeon
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Dr. Maryam is a board-certified podiatric surgeon with over 15
                years of experience in treating a wide range of foot and ankle
                conditions. She is dedicated to providing compassionate and
                comprehensive care to her patients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">
            Credentials
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Education */}
            <div>
              <div className="flex items-center mb-6">
                <GraduationCap className="h-8 w-8 text-teal-600 mr-3" />
                <h3 className="text-2xl font-semibold text-gray-900">
                  Education
                </h3>
              </div>

              <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Doctor of Podiatric Medicine
                  </h4>
                  <p className="text-gray-600">
                    University of xxxx, United Kingdom
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Residency in Podiatric Surgery
                  </h4>
                  <p className="text-gray-600">xxxxx Medical Center</p>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <div className="flex items-center mb-6">
                <Award className="h-8 w-8 text-teal-600 mr-3" />
                <h3 className="text-2xl font-semibold text-gray-900">
                  Board Certifications
                </h3>
              </div>

              <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Board Certification
                  </h4>
                  <p className="text-gray-600">
                    England Board of Podiatric Surgery
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Fellow
                  </h4>
                  <p className="text-gray-600">
                    American College of Foot and Ankle Surgeons
                  </p>
                  <p className="text-gray-600 mt-1">
                    England College of Foot and Ankle Surgeons
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Philosophy Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Clinic Philosophy
          </h2>

          <div className="bg-gray-50 rounded-2xl p-10">
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              At MO's Mobile Clinic, our philosophy is centered around providing
              exceptional patient care in a comfortable and welcoming
              environment. We believe in a personalized approach, taking the
              time to understand each patient's unique needs and concerns.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Compassionate Care
                </h3>
                <p className="text-gray-600">
                  Treating every patient with empathy and understanding
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Personalized Treatment
                </h3>
                <p className="text-gray-600">
                  Tailored care plans designed for individual needs
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Expert Knowledge
                </h3>
                <p className="text-gray-600">
                  Evidence-based treatments with latest medical advances
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">
            Why Choose MO's Mobile Clinic?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">15+</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Years Experience
              </h3>
              <p className="text-gray-600">
                Extensive experience in podiatric care
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">5K+</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Patients Treated
              </h3>
              <p className="text-gray-600">
                Trusted by thousands of satisfied patients
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">24/7</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Mobile Service
              </h3>
              <p className="text-gray-600">Care delivered to your doorstep</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">4.9</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Patient Rating
              </h3>
              <p className="text-gray-600">
                Consistently high patient satisfaction
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
