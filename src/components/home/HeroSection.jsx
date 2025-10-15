import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  ChevronRight,
  Zap,
  BookOpen,
  User,
  Phone,
  MessageSquare,
} from "lucide-react";
import { Link } from "react-router-dom";

// Custom Colors
const PRIMARY_BLUE_CLASS = "text-[#1D71B8]";
const PRIMARY_BLUE_BG_CLASS = "bg-[#1D71B8]";
const PRIMARY_BLUE_HOVER_CLASS = "hover:from-[#1D71B8] hover:to-[#134978]";
const LIGHT_BLUE_BG_FROM_CLASS = "from-[#4A96D4]";
const LIGHT_ORANGE_TEXT_FROM_CLASS = "from-[#FFB85C]";
const DARK_ORANGE_TEXT_TO_CLASS = "to-[#C67015]";
const PRIMARY_ORANGE_CLASS = "text-[#F88D1A]";

// Courses
const courseDetails = [
  { name: "Python + ML" },
  { name: "Digital Marketing" },
  { name: "FullStack developer" },
  { name: "Frontend developer" },
  { name: "Backend developer" },
  { name: "WordPress developer" },
  { name: "Java + Springboot" },
  // { name: "IOT" },
  // { name: "DBMS" },
  { name: "Server Management" },
  // { name: "Devops" },
  { name: "App Development" },
  { name: "Sales Training" },
];

const HeroSection = () => {
  const [currentCourseIndex, setCurrentCourseIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    course: "",
    message: "",
  });

  const courses = courseDetails.map((c) => c.name);

  // Rotate courses every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCourseIndex((prev) => (prev + 1) % courses.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [courses.length]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message =
      `*New Course Inquiry*\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Course Interested:* ${formData.course}\n` +
      `*Message:* ${formData.message}`;

    const whatsappNumber = "917789041588";
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://www.pacific.edu/sites/default/files/2022-11/UOP_2562.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/90 via-gray-800/80 to-cyan-800/70"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-600/20 to-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-gradient-to-r from-yellow-500/15 to-orange-500/15 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Hero Content */}
          <div className="text-white">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-800/30 to-indigo-800/30 backdrop-blur-sm border border-blue-500/30 mb-6 shadow-lg"
            >
              <Zap className="w-4 h-4 text-[#F88D1A] mr-2 animate-pulse" />
              <span className="text-sm font-medium text-blue-100">
                India's Top-Rated Career Accelerator
              </span>
            </motion.div>

            {/* Heading */}
            <div className="relative mb-6 text-center sm:text-left">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Launch Your{" "}
                <span className="bg-gradient-to-r from-[#FFB85C] to-[#C67015] bg-clip-text text-transparent">
                  Tech Career
                </span>
                {" "}with{" "}
                <span className="relative inline-block text-[#F88D1A]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={courses[currentCourseIndex]}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.6 }}
                      className="inline-block"
                    >
                      {courses[currentCourseIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </motion.h1>

              {/* Underline */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "150px" }}
                transition={{ duration: 1, delay: 0.8 }}
                className="h-1.5 bg-gradient-to-r from-[#FFB85C] to-[#C67015] my-4 rounded-full"
              ></motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg md:text-xl text-blue-100 mb-10 leading-relaxed max-w-lg"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Join India's premier digital school and transform your career with{" "}
                <span className="font-semibold text-white bg-gradient-to-r from-blue-200 to-cyan-100 bg-clip-text text-transparent">
                  industry-focused courses, 1:1 mentorship,
                </span>{" "}
                and guaranteed placement opportunities.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-5 mb-6"
            >
              <Link
                to="/contact"
                className={`group relative overflow-hidden bg-gradient-to-r ${LIGHT_BLUE_BG_FROM_CLASS} ${PRIMARY_BLUE_BG_CLASS} ${PRIMARY_BLUE_HOVER_CLASS} text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl flex items-center justify-center`}
              >
                <span className="relative z-10 flex items-center justify-center">
                  Start Learning Today
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>

              <Link
                to="/courses"
                className="group flex items-center justify-center bg-white/10 backdrop-blur-sm border border-white/20 hover:border-white/40 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl relative overflow-hidden"
              >
                <Play className={`w-5 h-5 mr-2 ${PRIMARY_ORANGE_CLASS}`} />
                Explore Courses
              </Link>
            </motion.div>
          </div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl px-8 py-6 shadow-2xl border border-white/20">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Get Course Details
                </h3>
                <p className="text-blue-100">
                  Fill the form and we'll send you details via WhatsApp
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label className="block text-blue-100 mb-2 text-sm font-medium">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <User className="w-5 h-5 text-blue-300" />
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Your name"
                      className="w-full bg-white/10 border border-white/20 rounded-lg py-2 pl-10 pr-4 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-blue-100 mb-2 text-sm font-medium">
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <Phone className="w-5 h-5 text-blue-300" />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="Your phone number"
                      className="w-full bg-white/10 border border-white/20 rounded-lg py-2 pl-10 pr-4 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-blue-100 mb-2 text-sm font-medium">
                    Course Interested In
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <BookOpen className="w-5 h-5 text-blue-300" />
                    </div>
                    <select
                      name="course"
                      value={formData.course}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-white/10 border border-white/20 rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                    >
                      <option value="" className="text-gray-800">
                        Select a course
                      </option>
                      {courses.map((course, i) => (
                        <option key={i} value={course} className="text-gray-800">
                          {course}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-blue-100 mb-2 text-sm font-medium">
                    Message (Optional)
                  </label>
                  <div className="relative">
                    <div className="absolute top-3 left-0 flex items-center pl-3 pointer-events-none">
                      <MessageSquare className="w-5 h-5 text-blue-300" />
                    </div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="2"
                      placeholder="Any specific questions?"
                      className="w-full bg-white/10 border border-white/20 rounded-lg py-2 pl-10 pr-4 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    ></textarea>
                  </div>
                </div>

                <button
                  type="submit"
                  className={`w-full bg-gradient-to-r ${LIGHT_BLUE_BG_FROM_CLASS} ${PRIMARY_BLUE_BG_CLASS} ${PRIMARY_BLUE_HOVER_CLASS} text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl flex items-center justify-center gap-2`}
                >
                  Send via WhatsApp
                  <Zap className="w-5 h-5" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
