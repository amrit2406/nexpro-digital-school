import React from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Briefcase,
  MessageSquare,
  ChevronRight,
  Users,
  Star,
  Lightbulb,
} from "lucide-react";
import { Link } from "react-router-dom";

// --- Custom Color Definitions ---
// Primary Blue: #1D71B8
const PRIMARY_BLUE_CLASS = "text-[#1D71B8]";
const PRIMARY_BLUE_ACCENT_BG = "bg-sky-900"; // Darker background for icons
const PRIMARY_BLUE_HOVER = "text-sky-400"; // Light hover text

// Secondary Orange: #F88D1A
const PRIMARY_ORANGE_CLASS = "text-[#F88D1A]";

// Secondary Orange Gradient (for main CTA)
const LIGHT_ORANGE_FROM = "from-[#FFB85C]"; // Lighter Orange for gradient start
const DARK_ORANGE_TO = "to-[#C67015]"; // Darker Orange for gradient end

// Dark Card BG for contrast on the dark page
const CARD_BG_CLASS = "bg-gray-800"; 
const TEXT_COLOR_LIGHT = "text-gray-300";

// --- Value Proposition Data (Colors Updated for Dark Theme) ---
const features = [
  {
    icon: Briefcase,
    title: "Guaranteed Placement Support",
    description:
      "We don't just teach—we assure. Get dedicated support with résumé building, interview prep, and introductions to our network of 200+ hiring partners.",
    // Icon color is primary orange, BG is dark blue accent
    color: PRIMARY_ORANGE_CLASS,
    bg: "bg-blue-900/50",
    border: "border-orange-400", // Orange border for distinction
  },
  {
    icon: MessageSquare,
    title: "1:1 Live Mentorship",
    description:
      "Learn directly from industry experts (from companies like Google and Amazon). Get personalized code reviews and weekly doubt-solving sessions tailored to your needs.",
    // Icon color is primary orange, BG is dark blue accent
    color: PRIMARY_ORANGE_CLASS,
    bg: "bg-blue-900/50",
    border: "border-orange-400",
  },
  {
    icon: Shield,
    title: "Future-Proof Certification",
    description:
      "Receive a globally recognized certificate upon completion. Our curriculum is constantly updated to ensure your skills are current with the latest tech stack (React, Python, etc.).",
    // Icon color is primary orange, BG is dark blue accent
    color: PRIMARY_ORANGE_CLASS,
    bg: "bg-blue-900/50",
    border: "border-orange-400",
  },
];

// --- Framer Motion Variants (Enhanced) ---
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
  hidden: { opacity: 0, scale: 0.9, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

const WhyChooseUsSection = () => {
  return (
    <section className="py-20 md:py-24 bg-gray-900 relative overflow-hidden">
      {/* Background Decorations (Adjusted for Dark Theme) */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-700/30 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-orange-700/30 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-cyan-700/30 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Geometric Pattern (Adjusted opacity for dark background) */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, #1D71B8 2%, transparent 0%), radial-gradient(circle at 75px 75px, #1D71B8 2%, transparent 0%)', backgroundSize: '100px 100px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          {/* Enhanced Badge with Icon */}
          <motion.div
            className="inline-flex items-center px-4 py-2 rounded-full bg-orange-900/40 border border-orange-700 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Lightbulb className={`w-4 h-4 ${PRIMARY_ORANGE_CLASS} mr-2`} />
            <h2
              className={`text-sm font-semibold ${PRIMARY_ORANGE_CLASS}`}
            >
              The NexPro Advantage
            </h2>
          </motion.div>

          <motion.p
            className="text-4xl md:text-5xl font-extrabold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Why <span className={PRIMARY_ORANGE_CLASS}>NexPro</span> is Your
            Best Investment
          </motion.p>

          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto rounded-full mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          ></motion.div>

          <motion.p
            className={`text-lg ${TEXT_COLOR_LIGHT} max-w-2xl mx-auto`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            We provide the tools, mentorship, and connections you need to transform your career.
          </motion.p>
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
                className="relative group"
                variants={featureItemVariants}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Card Glow Effect on Hover (Adjusted colors) */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>

                <div className={`relative p-8 h-full ${CARD_BG_CLASS} rounded-2xl shadow-2xl border-t-4 ${feature.border} flex flex-col items-center text-center`}>
                  {/* Enhanced Icon Container */}
                  <div className={`p-5 rounded-full ${feature.bg} mb-6 group-hover:bg-blue-900 transition-colors duration-300`}>
                    <Icon className={`w-10 h-10 ${feature.color} group-hover:text-orange-300 transition-colors duration-300`} />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors duration-300">
                    {feature.title}
                  </h3>

                  <p className={`${TEXT_COLOR_LIGHT} flex-grow mb-6`}>{feature.description}</p>

                  {/* Subtle CTA/Indicator */}
                  {/* <div className={`mt-auto text-sm font-semibold flex items-center ${PRIMARY_ORANGE_CLASS} transition hover:text-orange-400`}>
                    Learn More <ChevronRight className="w-4 h-4 ml-1" />
                  </div> */}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA for Trust - Enhanced */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="inline-flex flex-col md:flex-row items-center bg-gray-700/70 backdrop-blur-sm rounded-2xl shadow-xl p-8 md:p-10 border border-gray-600">
            <div className="flex-shrink-0 mb-6 md:mb-0 md:mr-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-lg opacity-30"></div>
                <div className="relative bg-gradient-to-r from-blue-500 to-cyan-500 w-16 h-16 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>

            <div className="text-center md:text-left mb-6 md:mb-0 md:mr-8">
              <p className="text-xl font-bold text-white mb-2">
                Join the 2,000+ students who transformed their careers with NexPro.
              </p>
              <div className="flex items-center justify-center md:justify-start">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                ))}
                <span className="ml-2 text-sm text-gray-300">4.9/5 Rating</span>
              </div>
            </div>

            <div className="flex-shrink-0">
              <Link
                to="/contact"
                className={`inline-flex items-center text-lg font-semibold transition duration-300 shadow-lg 
                bg-gradient-to-r ${LIGHT_ORANGE_FROM} ${DARK_ORANGE_TO} text-white 
                hover:from-[#F88D1A] hover:to-[#A65B12] hover:shadow-xl px-6 py-3 rounded-full transform hover:scale-[1.03]`}
              >
                Reach Out Today
                <ChevronRight className="w-5 h-5 ml-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default WhyChooseUsSection;