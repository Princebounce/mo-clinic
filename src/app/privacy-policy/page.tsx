"use client";

import React from "react";
import { Shield, Lock, Eye, FileText } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Your privacy and the security of your personal health information is
            our top priority.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            {/* Last Updated */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-12">
              <p className="text-blue-800 font-medium mb-2">
                Last Updated: January 1, 2025
              </p>
              <p className="text-blue-700">
                This Privacy Policy describes how MO's Mobile Clinic collects,
                uses, and protects your personal and health information.
              </p>
            </div>

            {/* HIPAA Compliance */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Shield className="h-8 w-8 text-teal-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">
                  HIPAA Compliance
                </h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                MO's Mobile Clinic is committed to protecting your health
                information in compliance with the Health Insurance Portability
                and Accountability Act (HIPAA). We maintain physical,
                electronic, and procedural safeguards to protect your protected
                health information (PHI).
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Your health information will only be used for treatment,
                payment, and healthcare operations as permitted by HIPAA
                regulations.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <FileText className="h-8 w-8 text-teal-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">
                  Information We Collect
                </h2>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Personal Information
              </h3>
              <ul className="list-disc list-inside text-lg text-gray-700 leading-relaxed mb-6 space-y-2">
                <li>Name, address, phone number, and email address</li>
                <li>Date of birth and emergency contact information</li>
                <li>Insurance information and payment details</li>
                <li>Appointment scheduling and preference information</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Health Information
              </h3>
              <ul className="list-disc list-inside text-lg text-gray-700 leading-relaxed mb-6 space-y-2">
                <li>Medical history and current health conditions</li>
                <li>Treatment records and clinical notes</li>
                <li>Diagnostic test results and images</li>
                <li>Medications and allergies</li>
                <li>Treatment plans and progress notes</li>
              </ul>
            </div>

            {/* How We Use Information */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Eye className="h-8 w-8 text-teal-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">
                  How We Use Your Information
                </h2>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Treatment
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                We use your health information to provide, coordinate, and
                manage your podiatric care and related services.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Payment
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                We may use and disclose your health information to obtain
                payment for services provided to you, including billing and
                collection activities.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Healthcare Operations
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                We may use your information for quality assessment, staff
                training, licensing, and other healthcare operations.
              </p>
            </div>

            {/* Information Sharing */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Information Sharing and Disclosure
              </h2>

              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                We will not share your personal or health information without
                your written consent, except in the following circumstances:
              </p>

              <ul className="list-disc list-inside text-lg text-gray-700 leading-relaxed mb-6 space-y-2">
                <li>When required by law or legal process</li>
                <li>For public health activities as required by law</li>
                <li>To prevent serious harm to you or others</li>
                <li>For law enforcement purposes when required</li>
                <li>
                  With other healthcare providers involved in your care (with
                  your consent)
                </li>
                <li>With insurance companies for payment purposes</li>
              </ul>
            </div>

            {/* Data Security */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Lock className="h-8 w-8 text-teal-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">
                  Data Security
                </h2>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                We implement appropriate technical, physical, and administrative
                safeguards to protect your personal and health information:
              </p>

              <ul className="list-disc list-inside text-lg text-gray-700 leading-relaxed mb-6 space-y-2">
                <li>Encrypted data transmission and storage</li>
                <li>Secure access controls and authentication</li>
                <li>Regular security assessments and updates</li>
                <li>Staff training on privacy and security protocols</li>
                <li>Limited access to information on a need-to-know basis</li>
              </ul>
            </div>

            {/* Your Rights */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Your Rights
              </h2>

              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Under HIPAA, you have the following rights regarding your health
                information:
              </p>

              <ul className="list-disc list-inside text-lg text-gray-700 leading-relaxed mb-6 space-y-2">
                <li>
                  Right to access and obtain copies of your health records
                </li>
                <li>Right to request amendments to your health information</li>
                <li>
                  Right to request restrictions on how your information is used
                </li>
                <li>Right to request confidential communications</li>
                <li>
                  Right to file a complaint if you believe your privacy rights
                  have been violated
                </li>
              </ul>
            </div>

            {/* Website and Technology */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Website and Technology
              </h2>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Cookies and Analytics
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Our website may use cookies and similar technologies to improve
                your browsing experience. We may use analytics tools to
                understand how visitors use our website, but this information is
                aggregated and does not identify individual users.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Online Forms
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Information submitted through our website contact forms is
                transmitted securely and is used only to respond to your
                inquiries and schedule appointments.
              </p>
            </div>

            {/* Contact Information */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Contact Us
              </h2>

              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                If you have questions about this Privacy Policy or your privacy
                rights, please contact us:
              </p>

              <div className="bg-gray-50 rounded-lg p-6">
                <div className="text-lg text-gray-700 space-y-2">
                  <p>
                    <strong>MO's Mobile Clinic</strong>
                  </p>
                  <p>Privacy Officer</p>
                  <p>Phone: (555) 123-4567</p>
                  <p>Email: privacy@mosmobileclinic.com</p>
                  <p>
                    Address: 123 Health Street, Medical District, City, State
                    12345
                  </p>
                </div>
              </div>
            </div>

            {/* Changes to Policy */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Changes to This Policy
              </h2>

              <p className="text-lg text-gray-700 leading-relaxed">
                We may update this Privacy Policy from time to time. We will
                notify you of any significant changes by posting the updated
                policy on our website and updating the "Last Updated" date. Your
                continued use of our services after such changes constitutes
                acceptance of the updated policy.
              </p>
            </div>

            {/* Disclaimer */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                Important Note
              </h3>
              <p className="text-yellow-700">
                This privacy policy is for informational purposes and may not
                cover all situations. For specific questions about your privacy
                rights or our practices, please contact our Privacy Officer
                directly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
