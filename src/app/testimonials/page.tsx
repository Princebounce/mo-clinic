"use client";

import React from "react";
import Image from "next/image";
import { FaStar, FaThumbsUp, FaThumbsDown, FaQuoteLeft } from "react-icons/fa";
import { Star, Users, Award, Heart } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";

interface TestimonialProps {
  name: string;
  timeAgo: string;
  rating: number;
  text: string;
  treatment: string;
  likes: number;
  image: string;
}

const TestimonialCard: React.FC<TestimonialProps> = ({
  name,
  timeAgo,
  rating,
  text,
  treatment,
  likes,
  image,
}) => (
  <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
    <div className="flex items-start gap-4 mb-6">
      <Image
        src={image}
        alt={name}
        width={60}
        height={60}
        className="rounded-full object-cover"
      />
      <div className="flex-1">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
          <span className="text-gray-500 text-sm">{timeAgo}</span>
        </div>
        <div className="flex items-center mb-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <FaStar
              key={star}
              className={`h-4 w-4 ${
                star <= rating ? "text-yellow-400" : "text-gray-300"
              }`}
            />
          ))}
        </div>
        <span className="text-sm text-teal-600 font-medium">{treatment}</span>
      </div>
    </div>

    <div className="relative mb-6">
      <FaQuoteLeft className="absolute -top-2 -left-2 h-6 w-6 text-teal-200" />
      <p className="text-gray-700 text-lg leading-relaxed pl-6">{text}</p>
    </div>

    <div className="flex items-center gap-4 text-gray-500">
      <button className="flex items-center gap-2 hover:text-gray-700 transition-colors">
        <FaThumbsUp className="h-4 w-4" />
        <span>{likes}</span>
      </button>
      <button className="flex items-center gap-2 hover:text-gray-700 transition-colors">
        <FaThumbsDown className="h-4 w-4" />
      </button>
    </div>
  </div>
);

export default function TestimonialsPage() {
  const testimonials: TestimonialProps[] = [
    {
      name: "Sarah Thompson",
      timeAgo: "2 months ago",
      rating: 5,
      text: "Dr. Maryam provided exceptional care for my diabetic foot condition. Her expertise and personalized approach made a significant difference in my health. The mobile service was incredibly convenient during my recovery.",
      treatment: "Diabetic Foot Care",
      likes: 8,
      image: "/assets/images/testimonial-1.jpg",
    },
    {
      name: "Mark Davis",
      timeAgo: "4 months ago",
      rating: 5,
      text: "I highly recommend Dr. Maryam for ingrown toenail treatment. The procedure was painless, and the results were excellent. Having the treatment done at home was a game-changer for me.",
      treatment: "Ingrown Toenail Treatment",
      likes: 12,
      image: "/assets/images/testimonial-2.jpg",
    },
    {
      name: "Jennifer Martinez",
      timeAgo: "3 months ago",
      rating: 5,
      text: "Outstanding service! Dr. Maryam's professional approach and gentle care made my corn removal completely stress-free. The mobile clinic service exceeded all my expectations.",
      treatment: "Corn & Callus Removal",
      likes: 6,
      image: "/assets/images/testimonial-1.jpg",
    },
    {
      name: "Robert Wilson",
      timeAgo: "5 months ago",
      rating: 5,
      text: "As an athlete, foot health is crucial for me. Dr. Maryam's sports injury assessment and treatment plan got me back on track quickly. Her expertise in sports podiatry is remarkable.",
      treatment: "Sports Injury Assessment",
      likes: 15,
      image: "/assets/images/testimonial-3.jpg",
    },
    {
      name: "Linda Johnson",
      timeAgo: "1 month ago",
      rating: 5,
      text: "The convenience of having podiatry care at home is incredible. Dr. Maryam took excellent care of my nail issues, and the follow-up care was thorough and professional.",
      treatment: "Nail Care",
      likes: 4,
      image: "/assets/images/testimonial-1.jpg",
    },
    {
      name: "Michael Brown",
      timeAgo: "6 months ago",
      rating: 5,
      text: "Custom orthotics from Dr. Maryam have completely changed my daily comfort. The fitting process was thorough, and the results have been life-changing for my foot pain.",
      treatment: "Orthotics & Insoles",
      likes: 9,
      image: "/assets/images/testimonial-3.jpg",
    },
  ];

  const stats = [
    { icon: Users, value: "500+", label: "Happy Patients" },
    { icon: Star, value: "4.9", label: "Average Rating" },
    { icon: Award, value: "15+", label: "Years Experience" },
    { icon: Heart, value: "98%", label: "Satisfaction Rate" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Patient Testimonials
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Read what our patients have to say about their experience with MO's
            Mobile Clinic and Dr. Maryam's exceptional care.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-teal-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">
            What Our Patients Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-teal-50 rounded-2xl p-12 text-center">
            <FaQuoteLeft className="h-12 w-12 text-teal-600 mx-auto mb-8" />
            <blockquote className="text-2xl text-gray-800 leading-relaxed mb-8">
              "Dr. Maryam's mobile podiatry service has been a blessing for our
              family. The convenience, professionalism, and quality of care is
              unmatched. She truly cares about her patients' wellbeing."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <Image
                src="/assets/images/testimonial-1.jpg"
                alt="Featured patient"
                width={60}
                height={60}
                className="rounded-full object-cover"
              />
              <div className="text-left">
                <div className="font-semibold text-gray-900">
                  Patricia Adams
                </div>
                <div className="text-gray-600">Long-term Patient</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Why Patients Choose Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Compassionate Care
              </h3>
              <p className="text-gray-600">
                Every patient receives personalized attention and empathetic
                treatment in the comfort of their home.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Expert Expertise
              </h3>
              <p className="text-gray-600">
                Board-certified podiatric surgeon with over 15 years of
                specialized experience in foot and ankle care.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Proven Results
              </h3>
              <p className="text-gray-600">
                Hundreds of satisfied patients and consistently high ratings
                demonstrate our commitment to excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">
            Ready to Experience Exceptional Care?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Join hundreds of satisfied patients who trust MO's Mobile Clinic for
            their foot health needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-teal-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-teal-700 transition-colors">
              Book Your Appointment
            </button>

            <Link
              href="/services"
              className="border-2 border-teal-600 text-teal-600 px-8 py-4 rounded-lg text-lg font-medium hover:bg-teal-50 transition-colors inline-block text-center"
            >
              Learn More About Our Services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
