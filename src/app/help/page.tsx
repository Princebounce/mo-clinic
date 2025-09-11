"use client";

import React from "react";
import { FileText, Download, Info, Heart, LucideIcon } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

interface ResourceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  downloadable?: boolean;
}

const ResourceCard: React.FC<ResourceCardProps> = ({
  title,
  description,
  icon: Icon,
  downloadable = false,
}) => (
  <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
        <Icon className="h-6 w-6 text-teal-600" />
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        {downloadable && (
          <button className="inline-flex items-center text-teal-600 hover:text-teal-700 font-medium">
            <Download className="h-4 w-4 mr-2" />
            Download PDF
          </button>
        )}
      </div>
    </div>
  </div>
);

export default function HelpPage() {
  const preAppointmentResources = [
    {
      title: "Preparing for Your First Visit",
      description:
        "Download our guide to help you prepare for your first visit.",
      icon: FileText,
    },
    {
      title: "What to Expect During a Diabetic Foot Exam",
      description: "Learn about the steps involved in a diabetic foot exam.",
      icon: Heart,
    },
    {
      title: "Pre-Appointment Checklist",
      description: "Ensure you're ready with our pre-appointment checklist.",
      icon: FileText,
    },
  ];

  const postTreatmentResources = [
    {
      title: "Ingrown Toenail Treatment Aftercare",
      description:
        "Follow these steps to ensure proper healing after ingrown toenail treatment.",
      icon: FileText,
    },
    {
      title: "Caring for Your Feet After Wart Removal",
      description: "Learn how to care for your feet after wart removal.",
      icon: Heart,
    },
    {
      title: "Post-Procedure Instructions for Orthotics",
      description:
        "Instructions for adjusting to and caring for your new orthotics.",
      icon: Info,
    },
  ];

  const generalFootCareResources = [
    {
      title: "Daily Foot Care Tips",
      description: "Simple steps to keep your feet healthy every day.",
      icon: Heart,
    },
    {
      title: "Choosing the Right Footwear",
      description: "Guidance on selecting shoes that support your foot health.",
      icon: FileText,
    },
    {
      title: "Understanding Common Foot Conditions",
      description: "Information on common foot conditions and their symptoms.",
      icon: Info,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Patient Resources
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Find helpful information to prepare for your appointment and care
            for your feet after treatment.
          </p>
        </div>
      </section>

      {/* Pre-Appointment Information */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16">
            Pre-Appointment Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {preAppointmentResources.map((resource, index) => (
              <ResourceCard
                key={index}
                title={resource.title}
                description={resource.description}
                icon={resource.icon}
                downloadable={true}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Post-Treatment Care */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16">
            Post-Treatment Care
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {postTreatmentResources.map((resource, index) => (
              <ResourceCard
                key={index}
                title={resource.title}
                description={resource.description}
                icon={resource.icon}
                downloadable={true}
              />
            ))}
          </div>
        </div>
      </section>

      {/* General Foot Care */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16">
            General Foot Care
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {generalFootCareResources.map((resource, index) => (
              <ResourceCard
                key={index}
                title={resource.title}
                description={resource.description}
                icon={resource.icon}
                downloadable={false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">
              Important Disclaimer
            </h3>
            <p className="text-yellow-700">
              This information is for general guidance only and does not
              substitute professional medical advice. Always consult with your
              podiatrist for personalized care and treatment.
            </p>
          </div>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Need Additional Help?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Can't find what you're looking for? Our team is here to assist you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-teal-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-teal-700">
              Contact Us
            </button>
            <button className="border-2 border-teal-600 text-teal-600 px-8 py-3 rounded-lg text-lg font-medium hover:bg-teal-50">
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
