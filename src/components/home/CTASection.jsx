import React from "react";
import { motion } from "framer-motion";
import { Rocket, Calendar, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

// --- Custom Color Definitions ---
// Primary Blue: #1D71B8
const PRIMARY_BLUE = "#1D71B8";
const PRIMARY_BLUE_CLASS = "text-[#1D71B8]";
const PRIMARY_BLUE_HOVER = "hover:bg-[#134978]"; // Darker blue for background hover
const LIGHT_BLUE_TEXT = "text-sky-100"; // Light text for blue background

// Secondary Orange: #F88D1A
const PRIMARY_ORANGE_CLASS = "text-[#F88D1A]";
const PRIMARY_ORANGE_BG = "bg-[#F88D1A]";
const PRIMARY_ORANGE_HOVER = "hover:bg-[#C67015]"; // Darker orange for button hover
const PRIMARY_ORANGE_RING = "ring-[#F88D1A]/50"; // Subtle ring for primary button

// --- Framer Motion Variants (Unchanged) ---
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// --- Main Component ---
const CTASection = () => {
  return (
    // Background remains dark (gray-900) for contrast with the bright CTA box
    <section className="py-20 md:py-18 bg-gray-900 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA Block with Solid Blue Background */}
        <motion.div
          className="relative p-10 md:p-16 rounded-3xl text-center shadow-2xl"
          // Set the main background color to Primary Blue
          style={{
            background: PRIMARY_BLUE,
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, type: "spring", stiffness: 50 }}
        >
          {/* Decorative element (Subtle white noise on blue) */}
          <div
            className="absolute inset-0 opacity-10 rounded-3xl"
            style={{
              backgroundImage:
                "radial-gradient(circle at 10% 20%, rgba(255,255,255,.1) 0%, transparent 70%)",
            }}
          ></div>

          <div className="relative z-10">
            {/* Headline */}
            <motion.h2
              className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {/* Accent text uses Primary Orange */}
              Ready to Launch Your{" "}
              <span
                className={PRIMARY_ORANGE_CLASS.replace(
                  "text",
                  "text-opacity-80 text-white"
                )}
              >
                High-Growth Career?
              </span>
            </motion.h2>

            {/* Subheading */}
            <motion.p
              // Subheading text uses light blue tint
              className={`text-xl ${LIGHT_BLUE_TEXT} font-medium max-w-3xl mx-auto mb-10`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Stop dreaming and start mastering the skills employers are
              demanding. The next cohort begins soon.
            </motion.p>

            {/* CTA Buttons Container */}
            <motion.div
              className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {/* Primary CTA: High Urgency (Primary Orange) */}
              <Link
                to="/courses" // 👈 adjust route as needed
                className={`inline-flex items-center justify-center px-10 py-4 border border-transparent text-lg font-bold rounded-full text-white 
                ${PRIMARY_ORANGE_BG} ${PRIMARY_ORANGE_HOVER} transition duration-300 shadow-xl transform hover:scale-[1.05] ring-4 ${PRIMARY_ORANGE_RING}`}
              >
                <Rocket className="w-5 h-5 mr-3" />
                Explore Courses
              </Link>

              {/* Secondary CTA: Book Free Counseling */}
              <Link
                to="/contact" // 👈 adjust route as needed
                className={`inline-flex items-center justify-center px-10 py-4 border-2 border-white text-lg font-semibold rounded-full text-white 
                bg-transparent hover:bg-white ${PRIMARY_BLUE_CLASS} transition duration-300 transform hover:scale-[1.02]`}
              >
                <Calendar className="w-5 h-5 mr-3" />
                Book Free Counseling
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Subtle Link */}
        {/* <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <a
            href="#"
            className={`inline-flex items-center ${PRIMARY_ORANGE_CLASS} hover:text-white transition duration-300 font-medium`}
          >
            View All Upcoming Cohorts
            <ChevronRight className="w-4 h-4 ml-1" />
          </a>
        </motion.div> */}
      </div>
    </section>
  );
};

export default CTASection;
