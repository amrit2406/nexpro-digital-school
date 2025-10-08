import React from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Briefcase,
  MessageSquare,
  GraduationCap,
  Zap,
  TrendingUp,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";

// --- Custom Color Definitions ---
// Primary Blue: #1D71B8
const PRIMARY_BLUE_CLASS = "text-[#1D71B8]";
const PRIMARY_BLUE_ACCENT_BG = "bg-sky-50"; // Light background for icons

// Secondary Orange: #F88D1A
const PRIMARY_ORANGE_CLASS = "text-[#F88D1A]";
const LIGHT_ORANGE_BG_CLASS = "bg-orange-50"; // Light background for card icons

// Secondary Orange Gradient (for main CTA)
const LIGHT_ORANGE_FROM = "from-[#FFB85C]"; // Lighter Orange for gradient start
const DARK_ORANGE_TO = "to-[#C67015]"; // Darker Orange for gradient end

// --- Value Proposition Data (Colors Updated for Theme) ---
const features = [
  {
    icon: Briefcase,
    title: "Guaranteed Placement Support",
    description:
      "We don't just teach—we assure. Get dedicated support with résumé building, interview prep, and introductions to our network of 200+ hiring partners.",
    // Uses Primary Blue for icon color and light sky for bg
    color: PRIMARY_BLUE_CLASS,
    bg: PRIMARY_BLUE_ACCENT_BG,
    border: "border-sky-400", // Blue border for distinction
  },
  {
    icon: MessageSquare,
    title: "1:1 Live Mentorship",
    description:
      "Learn directly from industry experts (from companies like Google and Amazon). Get personalized code reviews and weekly doubt-solving sessions tailored to your needs.",
    // Uses Primary Blue for icon color and light sky for bg
    color: PRIMARY_BLUE_CLASS,
    bg: PRIMARY_BLUE_ACCENT_BG,
    border: "border-sky-400",
  },
  {
    icon: Shield,
    title: "Future-Proof Certification",
    description:
      "Receive a globally recognized certificate upon completion. Our curriculum is constantly updated to ensure your skills are current with the latest tech stack (React, Python, etc.).",
    // Uses Primary Blue for icon color and light sky for bg
    color: PRIMARY_BLUE_CLASS,
    bg: PRIMARY_BLUE_ACCENT_BG,
    border: "border-sky-400",
  },
];

// --- Framer Motion Variants (Unchanged) ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const featureItemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

const WhyChooseUsSection = () => {
  return (
    <section className="py-20 md:py-18 bg-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge text uses Primary Orange */}
          <h2
            className={`text-sm font-semibold uppercase tracking-wider ${PRIMARY_ORANGE_CLASS} mb-2`}
          >
            The NexPro Advantage
          </h2>
          <p className="text-4xl font-extrabold text-gray-900 md:text-5xl">
            {/* Accent text uses Primary Orange */}
            Why <span className={PRIMARY_ORANGE_CLASS}>NexPro</span> is Your
            Best Investment
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                // Border color changed from border-indigo-400 to a soft blue
                className={`p-8 h-full bg-white rounded-2xl shadow-xl border-t-4 ${feature.border} flex flex-col items-center text-center`}
                variants={featureItemVariants}
                whileHover={{
                  y: -5,
                  boxShadow: "0 15px 25px rgba(0, 0, 0, 0.1)",
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Icon background and color use theme-based colors */}
                <div className={`p-4 rounded-full ${feature.bg} mb-6`}>
                  <Icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 flex-grow">{feature.description}</p>

                {/* Subtle CTA/Indicator text uses Primary Blue */}
                {/* <div className={`mt-6 text-sm font-semibold flex items-center ${PRIMARY_BLUE_CLASS} transition hover:text-[#134978]`}>
                    Learn More <TrendingUp className="w-4 h-4 ml-1" />
                </div> */}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA for Trust */}
        <motion.div
          className="mt-16 text-center p-6 bg-white rounded-xl shadow-inner border border-gray-200"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="text-xl font-semibold text-gray-800 mb-4">
            Join the 10,000+ students who transformed their careers with NexPro.
          </p>
          {/* Secondary CTA Button: Orange gradient for emphasis */}
          <Link
            to="/contact" // 👈 set your route path here
            className={`inline-flex items-center text-lg font-medium transition duration-300 shadow-lg 
            bg-gradient-to-r ${LIGHT_ORANGE_FROM} ${PRIMARY_ORANGE_CLASS.replace(
              "text",
              "bg"
            )} text-white 
            hover:from-[#F88D1A] ${DARK_ORANGE_TO} hover:shadow-xl px-8 py-3 rounded-full transform hover:scale-[1.03]`}
          >
            Reach Out Today
            <ChevronRight className="w-5 h-5 ml-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
