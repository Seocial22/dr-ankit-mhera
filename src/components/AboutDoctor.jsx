
'use client';

import Image from "next/image";
import Link from "next/link";
import React from "react";
import SpecializedServices from "./SpecializedServices";
import { motion } from "framer-motion";

export default function AboutDoctor() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const services = [
    {
      title: "Skin Treatments",
      image: "/images/home/facial-contouring-injection.webp",
      icon: "/images/skin-care_4383086.webp",
      alt: "Skin treatment",
      description:
        "Personalized dermatological care for acne, eczema, psoriasis, pigmentation, and other skin concerns.",
      points: [
        "Acne and Pigmentation Care",
        "Eczema and Psoriasis Treatment",
        "Personalized Skin Care Plans",
      ],
      link: "/skin-treatments",
      color: "text-blue-600",
      hoverColor: "hover:text-blue-800",
    },
    {
      title: "Hair Treatments",
      image:
        "/images/home/woman-getting-hair-loss-treatment-clinic-1.webp",
      icon: "/images/hair_5498789.webp",
      alt: "Hair treatment",
      description:
        "Targeted hair and scalp treatments to address hair fall, dandruff, and other hair-related concerns.",
      points: [
        "PRP Hair Therapy",
        "Dandruff and Scalp Care",
        "Hair Fall Treatment",
      ],
      link: "/hair-treatments-2",
      color: "text-purple-600",
      hoverColor: "hover:text-purple-800",
    },
    {
      title: "Laser Treatments",
      image:
        "/images/home/view-doctor-cosmetologist-doing-anti-aging-procedure-cosmetology-office-satisfied-woman.webp",
      icon: "/images/laser-surgery_2464617.webp",
      alt: "Laser treatment",
      description:
        "Modern laser procedures for selected skin and cosmetic concerns, with treatment plans based on individual needs.",
      points: [
        "Laser Hair Reduction",
        "Acne Scar Treatment",
        "Skin Rejuvenation Procedures",
      ],
      link: "/laser-treatments",
      color: "text-red-600",
      hoverColor: "hover:text-red-800",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FEF7F8] py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto">

        {/* Doctor Introduction */}
        <motion.div
          className="text-justify mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <motion.h1
            className="text-4xl md:text-5xl text-[#a86e54] text-center font-serif max-w-4xl mx-auto leading-snug mb-6"
            variants={fadeInUp}
          >
            Dr. Ankit Mehra
          </motion.h1>

          <motion.p
            className="text-lg text-gray-600 max-w-3xl mx-auto mb-6"
            variants={fadeInUp}
          >
            Dr. Ankit Mehra, MD Skin & VD, provides specialized
            care for skin, hair, and cosmetic concerns. His
            approach combines medical expertise, personalized
            treatment plans, and modern dermatological techniques
            to support healthy skin and hair.
          </motion.p>

          <motion.p
            className="text-lg text-gray-600 max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            From acne, pigmentation, and hair fall to advanced
            laser procedures, treatments are tailored to
            individual needs with a focus on patient comfort
            and informed care.
          </motion.p>
        </motion.div>

        {/* Comprehensive Services */}
        <div>
          <motion.h2
            className="text-4xl md:text-5xl text-[#a86e54] text-center font-serif max-w-4xl mx-auto leading-snug mb-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            Specialized Treatments
          </motion.h2>

          <div className="flex justify-center w-full">
            <motion.div
              className="grid max-w-7xl grid-cols-1 md:grid-cols-3 gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerContainer}
            >
              {services.map((service) => (
                <motion.div
                  key={service.title}
                  className="bg-[#F9F0EB] rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:shadow-xl hover:-translate-y-1"
                  variants={cardVariant}
                >
                  {/* Service Image */}
                  <div className="h-48 relative bg-gradient-to-r from-blue-100 to-indigo-100">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      className="w-full h-full object-cover"
                      width={500}
                      height={500}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                    />
                  </div>

                  {/* Service Content */}
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center mr-4">
                        <Image
                          src={service.icon}
                          alt=""
                          width={40}
                          height={40}
                        />
                      </div>

                      <h3 className="text-xl font-bold text-gray-800">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-gray-600 mb-4 text-justify">
                      {service.description}
                    </p>

                    <ul className="text-gray-600 space-y-2 mb-6">
                      {service.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start"
                        >
                          <svg
                            className="w-5 h-5 text-green-500 mr-2 mt-0.5 shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>

                          {point}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={service.link}
                      aria-label={`Read more about ${service.title}`}
                      className={`${service.color} ${service.hoverColor} font-semibold inline-flex items-center transition-colors duration-300`}
                    >
                      Read More

                      <svg
                        className="w-4 h-4 ml-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Specialized Services */}
        <SpecializedServices />

        {/* Consultation CTA */}
        <motion.div
          className="text-center mt-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <Link
            href="/bookconsultation"
            aria-label="Book your consultation with Dr. Ankit Mehra"
            className="inline-block"
          >
            <motion.span
              className="inline-block bg-[#FAF2F0] border border-[#BF7F62] hover:text-white hover:bg-[#BF7F62] font-bold py-3 px-8 rounded-full transition duration-300 shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Your Consultation
            </motion.span>
          </Link>
        </motion.div>

      </div>
    </div>
  );
}
