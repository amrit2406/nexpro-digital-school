import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Star,
  Users,
  Award,
  ChevronRight,
  Clock,
  BookOpen,
  User,
  Phone,
  Mail,
  MessageSquare,
  Zap,
  Shield,
  Target,
  Lightbulb,
  Rocket,
} from "lucide-react";
import { Link } from "react-router-dom";

// --- Define Custom Tailwind Colors ---
// Primary Blue: #1D71B8
const PRIMARY_BLUE_CLASS = "text-[#1D71B8]";
const PRIMARY_BLUE_BG_CLASS = "bg-[#1D71B8]";
const PRIMARY_BLUE_HOVER_CLASS = "hover:from-[#1D71B8] hover:to-[#134978]";
const LIGHT_BLUE_BG_FROM_CLASS = "from-[#4A96D4]";

// Primary Orange: #F88D1A
const PRIMARY_ORANGE_CLASS = "text-[#F88D1A]";
const LIGHT_ORANGE_TEXT_FROM_CLASS = "from-[#FFB85C]";
const DARK_ORANGE_TEXT_TO_CLASS = "to-[#C67015]";

// Dark Blue for component gradient end
const DARK_BLUE_BG_TO_CLASS = "to-[#134978]";

// --- Course Data Structure ---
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
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
    message: "",
  });

  const courses = courseDetails.map((course) => course.name);
  const currentDetails = courseDetails[currentCourseIndex]; // Still used for the form selection logic

  // Keep the course rotation effect for the form's default selected course,
  // but it will no longer affect the heading text.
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
      `*Email:* ${formData.email}\n` +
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
      {/* Enhanced Background with Complex Gradient and Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://www.pacific.edu/sites/default/files/2022-11/UOP_2562.jpg",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/90 via-gray-800/80 to-cyan-800/70"></div>

        {/* Animated Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-600/20 to-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-gradient-to-r from-yellow-500/15 to-orange-500/15 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Enhanced Creativity */}
          <div className="text-white">
            {/* Badge with Enhanced Styling */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-800/30 to-indigo-800/30 backdrop-blur-sm border border-blue-500/30 mb-6 shadow-lg"
            >
              <div className="flex items-center">
                <Zap
                  className={`w-4 h-4 ${PRIMARY_ORANGE_CLASS} mr-2 animate-pulse`}
                />
                <span className="text-sm font-medium text-blue-100">
                  India's Top-Rated Career Accelerator
                </span>
              </div>
            </motion.div>

            {/* MODIFIED: Enhanced Static Main Heading */}
            <div className="relative mb-6">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-center sm:text-left"
              >
                Launch Your{" "}
                <span
                  className={`bg-gradient-to-r ${LIGHT_ORANGE_TEXT_FROM_CLASS} ${DARK_ORANGE_TEXT_TO_CLASS} bg-clip-text text-transparent`}
                >
                  Tech Career
                </span>
                <br /> {/* ✅ Force only one line break */}
                with Expert Courses
              </motion.h1>
            </div>

            {/* Creative Underline Element */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "150px" }}
              transition={{ duration: 1, delay: 0.8 }}
              className={`h-1.5 bg-gradient-to-r ${LIGHT_ORANGE_TEXT_FROM_CLASS} ${DARK_ORANGE_TEXT_TO_CLASS} my-4 rounded-full`}
            ></motion.div>

            {/* Enhanced Description with Creative Typography */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-blue-100 mb-10 leading-relaxed max-w-lg"
            >
              Join India's premier digital school and transform your career with
              <span className="font-semibold text-white bg-gradient-to-r from-blue-200 to-cyan-100 bg-clip-text text-transparent">
                {" "}
                industry-focused courses, 1:1 mentorship,{" "}
              </span>
              and guaranteed placement opportunities.
            </motion.p>

            {/* Enhanced CTA Buttons with Creative Styling */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-5 mb-6"
            >
              {/* Primary CTA Link with Enhanced Styling */}
              <Link
                to="/contact"
                className={`group relative overflow-hidden bg-gradient-to-r ${LIGHT_BLUE_BG_FROM_CLASS} ${PRIMARY_BLUE_BG_CLASS} ${PRIMARY_BLUE_HOVER_CLASS} text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl flex items-center justify-center`}
              >
                <span className="relative z-10 flex items-center justify-center">
                  Start Learning Today
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>

              {/* Secondary CTA Link with Enhanced Styling */}
              <Link
                to="/courses"
                className="group flex items-center justify-center bg-white/10 backdrop-blur-sm border border-white/20 hover:border-white/40 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl relative overflow-hidden"
              >
                <Play className={`w-5 h-5 mr-2 ${PRIMARY_ORANGE_CLASS}`} />
                Explore Courses
                <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
            </motion.div>

            {/* Enhanced Feature Grid with Creative Icons */}
            {/* <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-2"
            >
              {[
                {
                  icon: Clock,
                  text: "Flexible Schedule",
                  color: "from-cyan-400 to-blue-500",
                },
                {
                  icon: Users,
                  text: "Live Mentorship",
                  color: "from-purple-400 to-indigo-500",
                },
                {
                  icon: Award,
                  text: "Certification",
                  color: "from-yellow-400 to-orange-500",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="flex flex-col items-center text-center p-2 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center mb-3 bg-gradient-to-r ${item.color} shadow-lg`}
                  >
                    <item.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-blue-100">
                    {item.text}
                  </span>
                </motion.div>
              ))}
            </motion.div> */}

            {/* Additional Creative Elements */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              {[
                { icon: Shield, text: "Job Guarantee" },
                { icon: Target, text: "Career Support" },
                { icon: Lightbulb, text: "Expert Faculty" },
                { icon: Rocket, text: "Fast Track Learning" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center text-blue-200 text-sm"
                >
                  <item.icon
                    className={`w-4 h-4 ${PRIMARY_ORANGE_CLASS} mr-2`}
                  />
                  <span>{item.text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl px-8 py-4 shadow-2xl border border-white/20">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Get Course Details
                </h3>
                <p className="text-blue-100">
                  Fill the form and we'll send you details via WhatsApp
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-2">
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
                      className="w-full bg-white/10 border border-white/20 rounded-lg py-2 pl-10 pr-4 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your name"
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
                      className="w-full bg-white/10 border border-white/20 rounded-lg py-2 pl-10 pr-4 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>

                {/* <div>
                  <label className="block text-blue-100 mb-2 text-sm font-medium">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <Mail className="w-5 h-5 text-blue-300" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-4 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your email address"
                    />
                  </div>
                </div> */}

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
                      {courses.map((course, index) => (
                        <option
                          key={index}
                          value={course}
                          className="text-gray-800"
                        >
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
                      className="w-full bg-white/10 border border-white/20 rounded-lg py-2 pl-10 pr-4 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Any specific questions?"
                    ></textarea>
                  </div>
                </div>

                <button
                  type="submit"
                  className={`w-full bg-gradient-to-r ${LIGHT_BLUE_BG_FROM_CLASS} ${PRIMARY_BLUE_BG_CLASS} ${PRIMARY_BLUE_HOVER_CLASS} text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl flex items-center justify-center`}
                >
                  Send via WhatsApp
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                </button>
              </form>

              {/* <div className="mt-6 text-center">
                <p className="text-xs text-blue-200">
                  By submitting this form, you agree to our privacy policy
                </p>
              </div> */}
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-lg"
            >
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-semibold ml-1 text-white">
                  4.9
                </span>
              </div>
              <p className="text-xs text-blue-200 mt-1">Rating</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-lg"
            >
              <Users className="w-4 h-4 text-green-400" />
              <p className="text-xs font-semibold mt-1 text-white">2.1K+</p>
              <p className="text-xs text-blue-200">Students</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
