import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Star,
  Users,
  Award,
  ChevronRight,
  CheckCircle,
  Clock,
  BookOpen,
  TrendingUp,
} from "lucide-react";
import {
  FaGoogle,
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaApple,
  FaAmazon,
} from "react-icons/fa";
import { Link } from "react-router-dom";

// --- Define Custom Tailwind Colors ---
// Primary Blue: #1D71B8
const PRIMARY_BLUE_CLASS = "text-[#1D71B8]";
const PRIMARY_BLUE_BG_CLASS = "bg-[#1D71B8]";
const PRIMARY_BLUE_HOVER_CLASS = "hover:from-[#1D71B8] hover:to-[#134978]"; // Darker blue for hover
const LIGHT_BLUE_BG_FROM_CLASS = "from-[#4A96D4]"; // Lighter Blue for gradient start

// Primary Orange: #F88D1A
const PRIMARY_ORANGE_CLASS = "text-[#F88D1A]";
const LIGHT_ORANGE_TEXT_FROM_CLASS = "from-[#FFB85C]"; // Lighter orange/yellow for text gradient start
const DARK_ORANGE_TEXT_TO_CLASS = "to-[#C67015]"; // Darker orange for text gradient end

// Dark Blue for component gradient end
const DARK_BLUE_BG_TO_CLASS = "to-[#134978]";

// --- Course Data Structure (Unchanged) ---
const courseDetails = [
  {
    name: "Digital Marketing",
    price: "₹28,999",
    originalPrice: "₹38,999",
    discount: "25% OFF",
    weeks: 14,
  },
  {
    name: "Full Stack Developer",
    price: "₹35,999",
    originalPrice: "₹49,999",
    discount: "28% OFF",
    weeks: 20,
  },
  {
    name: "Frontend Developer",
    price: "₹22,999",
    originalPrice: "₹31,999",
    discount: "28% OFF",
    weeks: 12,
  },
  {
    name: "Python Developer",
    price: "₹31,999",
    originalPrice: "₹41,999",
    discount: "24% OFF",
    weeks: 16,
  },
];

const HeroSection = () => {
  const [currentCourseIndex, setCurrentCourseIndex] = useState(0);

  const courses = courseDetails.map((course) => course.name);
  const currentDetails = courseDetails[currentCourseIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCourseIndex((prev) => (prev + 1) % courses.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [courses.length]);

  return (
    <section className="relative min-h-screen bg-white overflow-hidden">
      {/* Background Pattern and Gradient Ornaments - Using custom hex for background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, #1D71B8 2%, transparent 0%), 
                           radial-gradient(circle at 75px 75px, #1D71B8 2%, transparent 0%)`,
            backgroundSize: "100px 100px",
          }}
        ></div>
      </div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-50 to-sky-100 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-sky-50 to-blue-100 rounded-full blur-3xl opacity-60"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-gray-900">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-sky-50 border border-sky-200 mb-6"
            >
              <TrendingUp className={`w-4 h-4 ${PRIMARY_BLUE_CLASS} mr-2`} />
              <span className="text-sm font-medium text-sky-700">
                Most In-Demand Courses 2025
              </span>
            </motion.div>

            {/* Main Heading - Gradient changed to ORANGE-to-ORANGE */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            >
              Become a{" "}
              <span className="relative inline-block">
                <span
                  className={`relative z-10 bg-gradient-to-r ${LIGHT_ORANGE_TEXT_FROM_CLASS} ${DARK_ORANGE_TEXT_TO_CLASS} bg-clip-text text-transparent`}
                >
                  {courses[currentCourseIndex]}
                </span>
                <motion.span
                  key={currentCourseIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  // New orange-to-orange gradient
                  className={`absolute inset-0 bg-gradient-to-r ${LIGHT_ORANGE_TEXT_FROM_CLASS} ${DARK_ORANGE_TEXT_TO_CLASS} bg-clip-text text-transparent`}
                >
                  {courses[currentCourseIndex]}
                </motion.span>
              </span>{" "}
              in {currentDetails.weeks} Weeks
            </motion.h1>

            {/* Description, Key Highlights */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed"
            >
              Join India's premier digital school and transform your career with
              <span className="font-semibold text-gray-900">
                {" "}
                industry-focused courses, 1:1 mentorship,{" "}
              </span>
              and guaranteed placement opportunities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
            >
              {[
                { icon: Clock, text: "Flexible Schedule" },
                { icon: Users, text: "Live Mentorship" },
                { icon: Award, text: "Certification" },
              ].map((item, index) => (
                <div key={index} className="flex items-center text-gray-700">
                  {/* Icon color is primary blue */}
                  <item.icon className={`w-5 h-5 ${PRIMARY_BLUE_CLASS} mr-3`} />
                  <span className="text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              {/* Primary CTA Link */}
              <Link
                to="/contact"
                className={`group relative bg-gradient-to-r ${LIGHT_BLUE_BG_FROM_CLASS} ${PRIMARY_BLUE_BG_CLASS} ${PRIMARY_BLUE_HOVER_CLASS} text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl`}
              >
                <span className="flex items-center justify-center">
                  Start Learning Today
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>

              {/* Secondary CTA Link */}
              <Link
                to="/courses"
                className="group flex items-center justify-center bg-white border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-4 px-8 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <Play className={`w-5 h-5 mr-2 ${PRIMARY_BLUE_CLASS}`} />
                Explore Courses
              </Link>
            </motion.div>
          </div>

          {/* Right Content - Course Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Main Course Display: Blue-to-Blue gradient (kept for main component background) */}
            <div
              className={`relative bg-gradient-to-br ${LIGHT_BLUE_BG_FROM_CLASS} ${DARK_BLUE_BG_TO_CLASS} rounded-3xl p-8 text-white shadow-2xl`}
            >
              {/* Current Course Highlight */}
              <div className="text-center mb-8">
                <motion.h3
                  key={currentCourseIndex}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-2xl font-bold mb-2"
                >
                  {currentDetails.name}
                </motion.h3>
                <p className="text-sky-100">
                  {currentDetails.weeks} Weeks • Live Online Classes
                </p>
              </div>

              {/* Features (Checkmark color is green-400, kept as is) */}
              {/* <div className="space-y-3 mb-6">
                {[
                  "Live Project Sessions",
                  "1:1 Career Guidance",
                  "Interview Preparation",
                  "Job Placement Support",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                    <span className="text-sky-100">{feature}</span>
                  </div>
                ))}
              </div> */}

              {/* Price */}
              {/* <div className="text-center p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                <div className="flex items-center justify-center gap-4">
                  <div className="text-3xl font-bold">
                    {currentDetails.price}
                  </div>
                  <div className="text-lg text-sky-200 line-through">
                    {currentDetails.originalPrice}
                  </div>
                  <div className="px-2 py-1 bg-green-500 rounded-full text-xs font-bold">
                    {currentDetails.discount}
                  </div>
                </div>
                <p className="text-sky-200 text-sm mt-2">Limited time offer</p>
              </div> */}
              {/* Feature Badges */}
              {/* <div className="space-y-4 mb-6">
      {[
        { icon: Play, label: "Live Classes" },
        { icon: BookOpen, label: "Hands-on Projects" },
        { icon: Award, label: "Certification" },
        { icon: Users, label: "Mentorship" },
        { icon: TrendingUp, label: "Career Growth" },
        { icon: Clock, label: "Flexible Schedule" },
      ].map((item, index) => (
        <div
          key={index}
          className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 w-fit mx-auto"
        >
          <item.icon className="w-5 h-5 text-white" />
          <span className="text-sm font-medium text-white">{item.label}</span>
        </div>
      ))}
               </div> */}
              <div className="flex flex-wrap justify-center gap-3 mb-6">
                {[
                  { icon: Play, label: "Live Classes" },
                  { icon: BookOpen, label: "Hands-on Projects" },
                  { icon: Award, label: "Certification" },
                  { icon: Users, label: "Mentorship" },
                  { icon: TrendingUp, label: "Career Growth" },
                  { icon: Clock, label: "Flexible Schedule" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2"
                  >
                    <item.icon className="w-5 h-5 text-white" />
                    <span className="text-sm font-medium text-white">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Motivational / Constant Text Section */}
              <div className="mt-auto text-center space-y-2">
                <p className="text-sm text-white/80">
                  Join 2000+ learners and start your journey to success!
                </p>
                <p className="text-sm text-white/80">
                  Learn from industry experts and get 1:1 mentorship.
                </p>
                <p className="text-sm text-white/80">
                  Unlock your potential and grow your career with NexPro.
                </p>
              </div>
            </div>

            {/* Floating Elements (Unchanged) */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-white border border-gray-200 rounded-2xl p-4 shadow-lg"
            >
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-semibold ml-1">4.9</span>
              </div>
              <p className="text-xs text-gray-600 mt-1">Rating</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-white border border-gray-200 rounded-2xl p-4 shadow-lg"
            >
              <Users className="w-4 h-4 text-green-600" />
              <p className="text-xs font-semibold mt-1">2.1K+</p>
              <p className="text-xs text-gray-600">Students</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
