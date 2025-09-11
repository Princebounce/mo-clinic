"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    reason: "",
    preferredTimes: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Contact Us</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to take the first step towards better foot health? Get in
            touch with us today.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Booking Form */}
            <div className="bg-white">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Book an Appointment
              </h2>
              <p className="text-gray-600 mb-8 text-lg">
                Please fill out the form below to request an appointment. We
                will contact you to confirm your booking.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-900 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-lg focus:ring-2 focus:ring-teal-500 focus:bg-white transition-colors text-lg"
                    required
                  />
                </div>

                {/* Contact Information Field */}
                <div>
                  <label
                    htmlFor="contact"
                    className="block text-sm font-medium text-gray-900 mb-2"
                  >
                    Contact Information
                  </label>
                  <input
                    type="text"
                    id="contact"
                    name="contact"
                    value={formData.contact}
                    onChange={handleInputChange}
                    placeholder="Phone number or email"
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-lg focus:ring-2 focus:ring-teal-500 focus:bg-white transition-colors text-lg"
                    required
                  />
                </div>

                {/* Reason for Visit */}
                <div>
                  <label
                    htmlFor="reason"
                    className="block text-sm font-medium text-gray-900 mb-2"
                  >
                    Reason for Visit
                  </label>
                  <select
                    id="reason"
                    name="reason"
                    value={formData.reason}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-lg focus:ring-2 focus:ring-teal-500 focus:bg-white transition-colors text-lg"
                    required
                  >
                    <option value="">Select</option>
                    <option value="diabetic-foot-care">
                      Diabetic Foot Care
                    </option>
                    <option value="ingrown-toenail">
                      Ingrown Toenail Treatment
                    </option>
                    <option value="general-foot-health">
                      General Foot Health
                    </option>
                    <option value="nail-care">Nail Care</option>
                    <option value="corn-callus-removal">
                      Corn & Callus Removal
                    </option>
                    <option value="orthotics-insoles">
                      Orthotics & Insoles
                    </option>
                    <option value="wart-removal">Wart Removal</option>
                    <option value="sports-injury">
                      Sports Injury Assessment
                    </option>
                    <option value="gait-analysis">
                      Running & Gait Analysis
                    </option>
                    <option value="footwear-advice">Footwear Advice</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Preferred Appointment Times */}
                <div>
                  <label
                    htmlFor="preferredTimes"
                    className="block text-sm font-medium text-gray-900 mb-2"
                  >
                    Preferred Appointment Times
                  </label>
                  <textarea
                    id="preferredTimes"
                    name="preferredTimes"
                    value={formData.preferredTimes}
                    onChange={handleInputChange}
                    placeholder="Please let us know your preferred days and times for the appointment"
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-lg focus:ring-2 focus:ring-teal-500 focus:bg-white transition-colors text-lg resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-teal-500 text-white py-4 px-6 rounded-lg text-lg font-medium hover:bg-teal-600 transition-colors"
                >
                  Submit Request
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-2xl p-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Contact Information
              </h3>

              <div className="space-y-8">
                <div className="flex items-start">
                  <Phone className="h-6 w-6 text-teal-600 mr-4 mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-1">
                      Phone
                    </h4>
                    <p className="text-gray-700 text-lg">(555) 123-4567</p>
                    <p className="text-gray-600">
                      Call us during business hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-teal-600 mr-4 mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-1">
                      Email
                    </h4>
                    <p className="text-gray-700 text-lg">
                      support@footcareclinic.com
                    </p>
                    <p className="text-gray-600">
                      We'll respond within 24 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-teal-600 mr-4 mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-1">
                      Service Area
                    </h4>
                    <p className="text-gray-700 text-lg">Greater Metro Area</p>
                    <p className="text-gray-600">
                      Mobile clinic serving your location
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="h-6 w-6 text-teal-600 mr-4 mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-1">
                      Hours
                    </h4>
                    <div className="text-gray-700 text-lg space-y-1">
                      <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                      <p>Saturday: 9:00 AM - 3:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emergency Notice */}
              <div className="mt-10 p-6 bg-red-50 rounded-lg border border-red-200">
                <h4 className="text-lg font-semibold text-red-800 mb-2">
                  Emergency Care
                </h4>
                <p className="text-red-700">
                  For urgent foot care needs outside business hours, please
                  visit your nearest emergency room or urgent care center.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
