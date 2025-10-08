import React from "react";
import { motion } from "framer-motion";
import {
  Target,
  Users,
  Zap,
  CheckCircle,
  TrendingUp,
  Handshake,
  Code,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";
import AboutSection from "../components/home/AboutUs";
import WhyChooseUsSection from "../components/home/KeyFeatures";

// --- Custom Color Definitions ---
// Primary Blue: #1D71B8
const PRIMARY_BLUE = "#1D71B8";
const PRIMARY_BLUE_CLASS = "text-[#1D71B8]";
// ✅ ADDED: Definition for the missing variable
const PRIMARY_BLUE_HOVER = "hover:text-[#1D71B8]";
const PRIMARY_BLUE_LIGHT_BG = "bg-[#1D71B8]/10"; // Light Blue tint background
const PRIMARY_BLUE_BORDER = "border-[#1D71B8]";
const PRIMARY_BLUE_BG = "bg-[#1D71B8]";

// Secondary Orange: #F88D1A
const PRIMARY_ORANGE_CLASS = "text-[#F88D1A]";
const PRIMARY_ORANGE_BG = "bg-[#F88D1A]";
const PRIMARY_ORANGE_HOVER_BG = "hover:bg-[#C67015]";

// --- Team Data (Mock Data) ---
const teamMembers = [
  {
    name: "Anya Sharma",
    title: "Chief Executive Officer (CEO)",
    expertise: "Strategy & EdTech Innovation",
    // Placeholder background uses Primary Blue
    image: `https://placehold.co/128x128/${PRIMARY_BLUE.substring(
      1
    )}/ffffff?text=AS`,
  },
  {
    name: "Rohan Patel",
    title: "Head of Curriculum",
    expertise: "Full Stack Development & Mentorship",
    // Placeholder background uses Primary Orange
    image: `https://placehold.co/128x128/${PRIMARY_ORANGE_BG.substring(
      4,
      10
    )}/ffffff?text=RP`,
  },
  {
    name: "Priya Singh",
    title: "Director of Career Services",
    expertise: "Talent Acquisition & Placement Strategy",
    // Placeholder background uses Primary Blue
    image: `https://placehold.co/128x128/${PRIMARY_BLUE.substring(
      1
    )}/ffffff?text=PS`,
  },
];

// --- Milestone Data (Updated with theme colors) ---
const milestones = [
  {
    value: "10K+",
    label: "Students Trained Globally",
    icon: Users,
    color: PRIMARY_BLUE_CLASS,
  }, // Primary Blue
  {
    value: "95%",
    label: "Verified Placement Rate",
    icon: TrendingUp,
    color: PRIMARY_ORANGE_CLASS,
  }, // Primary Orange
  {
    value: "200+",
    label: "Hiring Partners Network",
    icon: Handshake,
    color: PRIMARY_BLUE_CLASS,
  }, // Primary Blue
  {
    value: "10",
    label: "Years of EdTech Experience",
    icon: Clock,
    color: PRIMARY_ORANGE_CLASS,
  }, // Primary Orange
];

// --- Framer Motion Variants (Unchanged) ---
const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const staggerContainer = {
  visible: { transition: { staggerChildren: 0.1 } },
};

// --- Main About Page Component ---
const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 1. About Page Hero Banner */}
      <section
        // Hero background uses a gradient with Primary Blue as the main color
        className={`pt-32 pb-20 bg-gradient-to-br from-white to-[#1D71B8]/10 overflow-hidden`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge text uses Primary Orange */}
            <p
              className={`text-sm font-semibold uppercase tracking-wider ${PRIMARY_ORANGE_CLASS} mb-2`}
            >
              Our Story
            </p>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
              {/* Accent text uses Primary Blue */}
              Redefining{" "}
              <span className={PRIMARY_BLUE_CLASS}>Digital Education</span>
            </h1>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto mb-8">
              NexPro was founded on the belief that high-quality, career-focused
              tech education should be accessible to everyone, everywhere.
            </p>
          </motion.div>
        </div>
      </section>

      <AboutSection showHeader={false} />

      {/* 2. Mission and Vision */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            <motion.div
              // Mission: Light Blue background and Primary Blue border
              className={`p-8 ${PRIMARY_BLUE_LIGHT_BG} rounded-xl shadow-lg border-l-4 ${PRIMARY_BLUE_BORDER}`}
              variants={fadeIn}
            >
              {/* Icon uses Primary Blue */}
              <Target className={`w-10 h-10 ${PRIMARY_BLUE_CLASS} mb-4`} />
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Our Mission
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To **bridge the skills gap** in the digital economy by providing
                intensive, mentorship-driven training in the most in-demand
                technologies. We aim to transform motivated learners into
                job-ready professionals in less than six months.
              </p>
            </motion.div>

            <motion.div
              // Vision: Light Orange background and Primary Orange border
              className={`p-8 bg-[#F88D1A]/10 rounded-xl shadow-lg border-l-4 border-[#F88D1A]`}
              variants={fadeIn}
            >
              {/* Icon uses Primary Orange */}
              <Zap className={`w-10 h-10 ${PRIMARY_ORANGE_CLASS} mb-4`} />
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Our Vision
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To be the **global leader in career-focused upskilling**,
                recognized for delivering exceptional student outcomes and
                shaping the future workforce through innovation in online
                education and live mentorship.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <WhyChooseUsSection />

      {/* 3. Milestones and Impact */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-4xl font-extrabold text-gray-900">
              Our Impact in Numbers
            </h3>
            <p className="mt-3 text-xl text-gray-600">
              Measurable results that drive career transformation.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              // Border color alternates between Primary Blue and Primary Orange
              const borderColor =
                index % 2 === 0
                  ? PRIMARY_BLUE_BORDER.replace("border", "border-")
                  : "border-[#F88D1A]";
              return (
                <motion.div
                  key={index}
                  // Dynamic border color
                  className={`text-center p-6 bg-white rounded-xl shadow-lg border-b-4 ${borderColor}`}
                  variants={fadeIn}
                >
                  {/* Icon color is based on the data array */}
                  <Icon
                    className={`w-10 h-10 mx-auto mb-3 ${milestone.color}`}
                  />
                  <p className="text-4xl font-extrabold text-gray-900">
                    {milestone.value}
                  </p>
                  <p className="mt-1 text-md font-medium text-gray-600">
                    {milestone.label}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 4. Meet the Team */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-4xl font-extrabold text-gray-900">
              Meet Our Leaders
            </h3>
            <p className="mt-3 text-xl text-gray-600">
              The experienced minds guiding our curriculum and mission.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {teamMembers.map((member, index) => {
              const accentColor =
                index % 2 === 0
                  ? "border-[#F88D1A] ring-[#F88D1A]/30"
                  : "border-[#1D71B8] ring-[#1D71B8]/30";
              const titleColor =
                index % 2 === 0 ? PRIMARY_ORANGE_CLASS : PRIMARY_BLUE_CLASS;

              return (
                <motion.div
                  key={index}
                  className={`text-center p-8 bg-gray-50 rounded-xl shadow-lg border-t-8 ${
                    accentColor.split(" ")[0]
                  } hover:shadow-2xl transition duration-300`}
                  variants={fadeIn}
                  whileHover={{ y: -5 }}
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className={`w-28 h-28 rounded-full mx-auto object-cover mb-4 ring-4 ${
                      accentColor.split(" ")[1]
                    }`}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://placehold.co/128x128/9d77f1/ffffff?text=" +
                        member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("");
                    }}
                  />
                  <h4 className="text-2xl font-bold text-gray-900">
                    {member.name}
                  </h4>
                  <p className={`${titleColor} font-semibold mb-2`}>
                    {member.title}
                  </p>
                  <p className="text-gray-600 text-sm italic">
                    {member.expertise}
                  </p>
                  <div className="mt-4 flex justify-center space-x-3">
                    <a
                      href="#"
                      className={`text-gray-400 ${PRIMARY_BLUE_HOVER} transition duration-300`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.14-4 0v5.604h-3v-11h3v1.765c1.395-2.784 7-2.667 7 2.376v6.859z" />
                      </svg>
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </motion.div> */}

          {/* Final CTA */}
          <motion.div
            // CTA background uses Primary Orange
            className={`p-8 ${PRIMARY_ORANGE_BG} rounded-2xl shadow-2xl text-white text-center`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-3xl font-bold mb-2">
              Ready to Start Your Journey?
            </h4>
            <p className="text-orange-100 mb-6 text-lg">
              See the latest course offerings and take the first step toward a
              new career.
            </p>
            <Link
              to="/courses" // 👈 replace with your actual route
              className={`inline-flex items-center justify-center px-8 py-3 border border-white text-lg font-medium rounded-full 
              ${PRIMARY_BLUE_CLASS} bg-white hover:bg-gray-100 transition duration-300 shadow-md transform hover:scale-[1.03]`}
            >
              <Code className="w-5 h-5 mr-2" />
              Explore Courses
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
