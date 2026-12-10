
import AboutDoctor from "@/components/AboutDoctor";
import AboutDoctorSection from "@/components/AboutDoctorSection";
import dynamic from "next/dynamic";
import HeroSection from "@/components/HeroSection";

const ExpertCards = dynamic(() => import("@/components/ExpertCards"));
const WhyChooseSection = dynamic(() => import("@/components/WhyChooseSection"));

export const metadata = {
  title: "About | Dr. Ankit Mehra - Dermatology Clinic Ajmer",
  description:
    "Learn about Dr. Ankit Mehra's expertise, team, and advanced treatments. Committed to providing exceptional care for your skin and hair.",
  keywords: [
    "dermatology clinic Ajmer",
    "skin specialist Ajmer",
    "Dr. Ankit Mehra",
    "cosmetic treatments Ajmer",
    "hair fall treatment Ajmer",
    "skin care expert Ajmer",
    "advanced dermatology services Ajmer",
  ],
  openGraph: {
    title: "About | Dr. Ankit Mehra - Dermatology Clinic Ajmer",
    description:
      "Learn about Dr. Ankit Mehra's expertise, team, and advanced treatments. Committed to providing exceptional care for your skin and hair.",
    images: [
      {
        url: "/images/WhatsApp-Image-2024-11-22-at-10.36.42-e1746422645483.webp",
        width: 800,
        height: 600,
        alt: "Dr. Ankit Mehra - Dermatologist in Ajmer",
      },
    ],
    type: "article",
    url: "https://drankitmehra.com/about-us/",
    siteName: "Dr. Ankit Mehra | Dermatologist in Ajmer",
  },
  alternates: {
    canonical: "https://drankitmehra.com/about-us/",
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Dr. Ankit Mehra - Dermatology Clinic Ajmer",
    description:
      "Learn about Dr. Ankit Mehra's expertise, team, and advanced treatments. Committed to providing exceptional care for your skin and hair.",
    images: [
      "/images/WhatsApp-Image-2024-11-22-at-10.36.42-e1746422645483.webp",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": "-1",
      "max-video-preview": "-1",
    },
  },
  other: {
    "application-name": "Dr. Ankit Mehra - Dermatology Clinic",
    author: "Dr. Ankit Mehra",
    Publisher: "Dr. Ankit Mehra",
    "publisher-url": "https://drankitmehra.com",
    generator: "WordPress",
    "theme-color": "#ffffff",
  },
};

// Hero slides for About Us banner
const slides = [
  {
    id: 1,
    image: "/images/home/woman-beauty-clinic-face-treatment-scaled.webp",
  },
  {
    id: 2,
    image: "/images/home/doctor-performing-laser-hair-removal-patient-skin-scaled.webp",
  },
  {
    id: 3,
    image: "/images/home/person-dealing-with-rosacea-scaled.webp",
  },
  {
    id: 4,
    image: "/images/blogs/head-leaning.webp",
  },
];

export default function About() {
  return (
    <>
      {/* 1. About Us Banner */}
      <HeroSection slides={slides} />

      {/* 2. Doctor Introduction */}
      <AboutDoctorSection />
      <AboutDoctor />

      {/* 3. Why Choose Dr. Ankit Mehra */}
      <WhyChooseSection />

      {/* 4. Our Expert Care Team */}
      <ExpertCards />
    </>
  );
    }
