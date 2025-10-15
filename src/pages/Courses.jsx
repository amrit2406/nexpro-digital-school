import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom"; 
import {
  Clock,
  Users,
  Award,
  ChevronRight,
  CheckCircle,
  Zap,
  TrendingUp,
  Filter,
  BarChart2,
} from "lucide-react";

// --- Custom Color Definitions ---
// Primary Blue: #1D71B8
const PRIMARY_BLUE = "#007bff";
const PRIMARY_BLUE_BG = "#007bff";
const PRIMARY_BLUE_HOVER_BG = "#0056b3";
const PRIMARY_BLUE_CLASS = "blue-accent";

const PRIMARY_GREEN = "#28a745";
const PRIMARY_GREEN_BG = "#28a745";
const PRIMARY_GREEN_HOVER_BG = "#1e7e34";
const PRIMARY_GREEN_CLASS = "green-accent";

const PRIMARY_RED = "#dc3545";
const PRIMARY_RED_BG = "#dc3545";
const PRIMARY_RED_HOVER_BG = "#a71d2a";
const PRIMARY_RED_CLASS = "red-accent";

const PRIMARY_PURPLE = "#6f42c1";
const PRIMARY_PURPLE_BG = "#6f42c1";
const PRIMARY_PURPLE_HOVER_BG = "#5936a2";
const PRIMARY_PURPLE_CLASS = "purple-accent";

const PRIMARY_YELLOW = "#ffc107";
const PRIMARY_YELLOW_BG = "#ffc107";
const PRIMARY_YELLOW_HOVER_BG = "#e0a800";
const PRIMARY_YELLOW_CLASS = "yellow-accent";

const PRIMARY_ORANGE_BG = "#fd7e14";
const PRIMARY_ORANGE = "#fd7e14";
const PRIMARY_ORANGE_HOVER_BG = "#e3620c";
const PRIMARY_ORANGE_CLASS = "orange-accent";


// --- Course Data Structure ---
const courseDetails = [
  {
  id: "python-ml",
  name: "Python + Machine Learning Program",
  category: "Development",
  price: "₹24,999",
  originalPrice: "₹34,999",
  discount: "29% OFF",
  weeks: 14,
  description:
    "Learn Python from scratch and dive deep into machine learning concepts, data preprocessing, model building, and deployment using real-world projects.",
  color: PRIMARY_GREEN_BG,
  hoverColor: PRIMARY_GREEN_HOVER_BG,
  accentClass: PRIMARY_GREEN_CLASS,
},
{
  id: "fullstack-laravel",
  name: "Full Stack + Laravel Developer Program",
  category: "Development",
  price: "₹27,999",
  originalPrice: "₹38,999",
  discount: "28% OFF",
  weeks: 16,
  description:
    "Become a full stack web developer by mastering Laravel, PHP, JavaScript, and modern front-end frameworks. Build and deploy scalable web applications from start to finish.",
  color: PRIMARY_RED_BG,
  hoverColor: PRIMARY_RED_HOVER_BG,
  accentClass: PRIMARY_RED_CLASS,
},
{
  id: "mern-stack",
  name: "MERN Stack Developer Program",
  category: "Development",
  price: "₹26,999",
  originalPrice: "₹37,999",
  discount: "29% OFF",
  weeks: 14,
  description:
    "Master MongoDB, Express.js, React, and Node.js to build dynamic, end-to-end web applications with seamless integration between front-end and back-end.",
  color: PRIMARY_BLUE_BG,
  hoverColor: PRIMARY_BLUE_HOVER_BG,
  accentClass: PRIMARY_BLUE_CLASS,
},

{
  id: "iot",
  name: "Internet of Things (IoT) Program",
  category: "Technology",
  price: "₹23,999",
  originalPrice: "₹33,999",
  discount: "29% OFF",
  weeks: 12,
  description:
    "Learn IoT fundamentals, sensor integration, microcontroller programming, and cloud-based IoT data management to create innovative connected systems.",
  color: PRIMARY_GREEN_BG,
  hoverColor: PRIMARY_GREEN_HOVER_BG,
  accentClass: PRIMARY_GREEN_CLASS,
},

{
  id: "dbms",
  name: "Database Management System (DBMS) Program",
  category: "Development",
  price: "₹19,999",
  originalPrice: "₹27,999",
  discount: "28% OFF",
  weeks: 10,
  description:
    "Understand relational database concepts, SQL, normalization, and real-world database design to manage and optimize large-scale data systems.",
  color: PRIMARY_ORANGE_BG,
  hoverColor: PRIMARY_ORANGE_HOVER_BG,
  accentClass: PRIMARY_ORANGE_CLASS,
},

{
  id: "server-management",
  name: "Server Management & Administration Program",
  category: "IT Infrastructure",
  price: "₹22,499",
  originalPrice: "₹31,999",
  discount: "30% OFF",
  weeks: 12,
  description:
    "Gain hands-on experience with Linux servers, cloud deployments, security hardening, and performance monitoring for robust system management.",
  color: PRIMARY_RED_BG,
  hoverColor: PRIMARY_RED_HOVER_BG,
  accentClass: PRIMARY_RED_CLASS,
},

{
  id: "devops",
  name: "DevOps Engineering Program",
  category: "Development",
  price: "₹28,999",
  originalPrice: "₹40,999",
  discount: "29% OFF",
  weeks: 14,
  description:
    "Master CI/CD pipelines, Docker, Kubernetes, Jenkins, and cloud automation to streamline development workflows and improve deployment efficiency.",
  color: PRIMARY_PURPLE_BG,
  hoverColor: PRIMARY_PURPLE_HOVER_BG,
  accentClass: PRIMARY_PURPLE_CLASS,
},

{
  id: "java-springboot",
  name: "Java (Core + Advanced) + Spring Boot Program",
  category: "Development",
  price: "₹25,999",
  originalPrice: "₹36,999",
  discount: "30% OFF",
  weeks: 14,
  description:
    "Build enterprise-grade applications using Java, JDBC, Hibernate, and Spring Boot. Learn OOP principles, REST APIs, and backend development best practices.",
  color: PRIMARY_YELLOW_BG,
  hoverColor: PRIMARY_YELLOW_HOVER_BG,
  accentClass: PRIMARY_YELLOW_CLASS,
},

{
  id: "frontend",
  name: "Frontend Developer Program",
  category: "Development",
  price: "₹22,999",
  originalPrice: "₹31,999",
  discount: "28% OFF",
  weeks: 12,
  description:
    "Master modern JavaScript, React, and performance optimization to create stunning, responsive user interfaces for dynamic web applications.",
  color: PRIMARY_BLUE_BG,
  hoverColor: PRIMARY_BLUE_HOVER_BG,
  accentClass: PRIMARY_BLUE_CLASS,
},

{
  id: "office-productivity",
  name: "Office Productivity Program",
  category: "Productivity",
  price: "₹14,999",
  originalPrice: "₹21,999",
  discount: "32% OFF",
  weeks: 8,
  description:
    "Boost your workplace efficiency by mastering Excel, PowerPoint, Word, and other office tools for professional reporting and automation.",
  color: PRIMARY_GREEN_BG,
  hoverColor: PRIMARY_GREEN_HOVER_BG,
  accentClass: PRIMARY_GREEN_CLASS,
},

{
  id: "sales-training",
  name: "Sales Training & Communication Program",
  category: "Business",
  price: "₹17,999",
  originalPrice: "₹25,999",
  discount: "31% OFF",
  weeks: 10,
  description:
    "Develop persuasive communication, lead conversion, and negotiation skills to excel in modern sales environments.",
  color: PRIMARY_RED_BG,
  hoverColor: PRIMARY_RED_HOVER_BG,
  accentClass: PRIMARY_RED_CLASS,
},

{
  id: "app-development-flutter",
  name: "App Development (Flutter) Program",
  category: "Development",
  price: "₹24,999",
  originalPrice: "₹34,999",
  discount: "29% OFF",
  weeks: 12,
  description:
    "Learn to build cross-platform mobile applications using Flutter and Dart with smooth UI, API integration, and real-time functionality.",
  color: PRIMARY_PURPLE_BG,
  hoverColor: PRIMARY_PURPLE_HOVER_BG,
  accentClass: PRIMARY_PURPLE_CLASS,
},

{
  id: "wordpress-development",
  name: "WordPress Development Program",
  category: "Development",
  price: "₹18,999",
  originalPrice: "₹26,999",
  discount: "30% OFF",
  weeks: 10,
  description:
    "Create professional websites using WordPress, custom themes, plugins, and SEO optimization to deliver high-performance web solutions.",
  color: PRIMARY_YELLOW_BG,
  hoverColor: PRIMARY_YELLOW_HOVER_BG,
  accentClass: PRIMARY_YELLOW_CLASS,
},

{
  id: "digital-marketing",
  name: "Digital Marketing Program",
  category: "Marketing",
  price: "₹21,999",
  originalPrice: "₹30,999",
  discount: "29% OFF",
  weeks: 10,
  description:
    "Master SEO, Google Ads, social media strategy, and analytics to grow businesses through effective digital marketing campaigns.",
  color: PRIMARY_ORANGE_BG,
  hoverColor: PRIMARY_ORANGE_HOVER_BG,
  accentClass: PRIMARY_ORANGE_CLASS,
},

];

// Extract unique categories for filtering
const categories = [
  "All",
  ...new Set(courseDetails.map((course) => course.category)),
];

// --- Framer Motion Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

// --- Course Card Component (Redesigned with Link for navigation) ---
const CourseCard = ({ course }) => {
  // Determine gradient style for CTA button
  const ctaGradientStyle = {
    background: course.accentClass === PRIMARY_BLUE_CLASS
      ? `linear-gradient(to right, ${PRIMARY_BLUE}, #36a5e0)` // Blue gradient
      : `linear-gradient(to right, ${PRIMARY_ORANGE}, #ffc57e)` // Orange gradient
  };

  return (
    <motion.div
      // Enhanced card styling: larger shadow, rounder, border, accent stripe
      className="relative bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col h-full border border-gray-100 transition-all duration-500"
      variants={cardItemVariants}
      whileHover={{ y: -8, boxShadow: "0 25px 40px rgba(0, 0, 0, 0.15)" }}
    >
      {/* Accent border stripe on the left */}
      <div className={`absolute top-0 left-0 w-2 h-full ${course.color}`}></div>

      <div className="p-8 flex flex-col flex-grow">
        
        {/* Top Meta/Category */}
        <div className="flex justify-between items-start mb-4">
          <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${course.accentClass} bg-gray-100`}>
            {course.category}
          </span>
          <span className="flex items-center text-sm font-medium text-gray-500">
            <Clock className="w-4 h-4 mr-1 text-gray-400" /> {course.weeks} Weeks
          </span>
        </div>

        {/* Title and Description */}
        <h3 className="text-3xl font-extrabold text-gray-900 mb-4 leading-tight">
          {course.name}
        </h3>
        <p className="text-gray-600 text-base mb-6 flex-grow">
          {course.description}
        </p>

        {/* Key Features List */}
        <div className="space-y-2 mb-6 flex-shrink-0">
          {[
            "1:1 Mentorship",
            "Live Projects",
            "Global Certification",
            "Dedicated Placement Support",
          ].map((feature, i) => (
            <div
              key={i}
              className="flex items-center text-sm font-medium text-gray-800"
            >
              <CheckCircle
                className={`w-4 h-4 mr-2 shrink-0 ${course.accentClass}`}
              />
              {feature}
            </div>
          ))}
        </div>
      </div>

      {/* Footer / Pricing & CTA */}
      <div className="px-8 pb-8 flex flex-col flex-shrink-0">
        {/* <div className="flex justify-between items-end mb-4 pt-4 border-t border-gray-100">
          <div>
            <p className="text-sm text-gray-500 line-through">
              {course.originalPrice}
            </p>
            <div className={`text-4xl font-extrabold ${course.accentClass}`}>
              {course.price}
            </div>
          </div>
          <div className="text-sm font-bold px-4 py-1 rounded-full text-white shadow-lg bg-red-600">
            {course.discount}
          </div>
        </div> */}

        {/* CTA Button using Link for navigation */}
        <Link
          to={`/courses/${course.id}`} // Corrected to use Link and navigate via the 'to' prop
          className={`group w-full flex items-center justify-center py-4 rounded-xl font-semibold text-lg text-white transition-all duration-300 shadow-xl transform hover:scale-[1.01]`}
          style={ctaGradientStyle}
        >
          View Details
          <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};

// --- Main Courses Page Component ---
const CoursesPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCourses = courseDetails.filter(
    (course) => activeCategory === "All" || course.category === activeCategory
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* 1. Courses Page Hero Banner */}
      <section
        className={`pt-32 pb-20 bg-gradient-to-br from-white to-[#1D71B8]/10 overflow-hidden shadow-inner`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
              Explore Our{" "}
              <span className={`bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-cyan-500`}>
                Career-Defining Programs
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
              Choose from a curated selection of high-demand programs backed by
              1:1 mentorship, live projects, and dedicated placement support.
            </p>
            <div className="flex justify-center items-center space-x-6 text-lg font-medium text-gray-800">
              <span className={`flex items-center ${PRIMARY_BLUE_CLASS}`}>
                <Clock className="w-5 h-5 mr-2" /> Flexible Schedule
              </span>
              <span className={`flex items-center ${PRIMARY_ORANGE_CLASS}`}>
                <TrendingUp className="w-5 h-5 mr-2" /> 95% Placement Rate
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Main Course Content Grid */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filtering Navigation (Restored and Redesigned) */}
          {/* <motion.div
            className="mb-14 flex flex-wrap gap-4 items-center justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
          >
            <Filter className="w-6 h-6 text-gray-500 mr-2 shrink-0 hidden sm:block" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-base font-semibold transition-all duration-300 shadow-md
                  ${activeCategory === category
                    // Active button uses gradient for pop
                    ? `text-white bg-gradient-to-r from-blue-600 to-cyan-500 shadow-blue-400/50`
                    // Inactive button is light and subtle
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-400 hover:text-blue-600'
                  }`}
              >
                {category}
              </button>
            ))}
          </motion.div> */}

          {/* Course Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course, index) => (
                <CourseCard key={course.id} course={course} />
              ))
            ) : (
              <div className="md:col-span-3 text-center p-12 bg-white rounded-xl shadow-lg">
                <p className="text-xl text-gray-600">
                  No courses found in the selected category.
                </p>
              </div>
            )}
          </motion.div>

          {/* Trust/CTA Strip */}
          <motion.div
            className={`mt-20 p-8 bg-white rounded-2xl shadow-2xl border-l-8 border-[#F88D1A] flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center text-left">
              <Zap
                className={`w-10 h-10 ${PRIMARY_ORANGE_CLASS} mr-4 shrink-0`}
              />
              <div>
                <h4 className="text-xl font-bold text-gray-900">
                  Need Personalized Guidance?
                </h4>
                <p className="text-gray-600">
                  Book a free 1-on-1 counseling session with our career advisor today.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className={`inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 transition duration-300 shadow-xl transform hover:scale-[1.03] shrink-0`}
            >
              Book Call Now
              <ChevronRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CoursesPage;