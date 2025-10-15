import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  ChevronRight,
  Zap,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
} from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/nds.svg";
import pop from "../assets/about.png";

// === Custom Color Definitions ===
const PRIMARY_BLUE = "#1D71B8";
const PRIMARY_ORANGE = "#FF7A00";

const PRIMARY_BLUE_CLASS = "text-[#1D71B8]";
const PRIMARY_BLUE_HOVER = "hover:text-[#1D71B8]";
const PRIMARY_BLUE_FOCUS_RING = "focus:ring-[#1D71B8]";
const PRIMARY_BLUE_BG = "bg-[#1D71B8]";

const PRIMARY_ORANGE_CLASS = "text-[#F88D1A]";
const PRIMARY_ORANGE_BG = "bg-[#F88D1A]";
const PRIMARY_ORANGE_HOVER_BG = "hover:bg-[#C67015]";

// Header Heights
const TOP_HEADER_HEIGHT_PX = 36;
const NAVBAR_HEIGHT_PX = 80;

const navLinks = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Why Choose Us", to: "/why-us" },
  { name: "FAQ", to: "/faq" },
  { name: "Contact", to: "/contact" },
];

const coursesList = [
  { name: "Python Developer + ML", to: "/courses/python-ml" },
  { name: "Full Stack Development + Laravel", to: "/courses/fullstack-laravel" },
  { name: "IoT (Internet of Things)", to: "/courses/iot" },
  { name: "DBMS (Database Management)", to: "/courses/dbms" },
  { name: "Server Management", to: "/courses/server-management" },
  { name: "DevOps", to: "/courses/devops" },
  { name: "Java + Spring Boot", to: "/courses/java-springboot" },
  { name: "Frontend Development", to: "/courses/frontend" },
  { name: "Office Productivity", to: "/courses/office-productivity" },
  { name: "Sales Training", to: "/courses/sales-training" },
  { name: "App Development", to: "/courses/app-development-flutter" },
  { name: "WordPress Development", to: "/courses/wordpress-development" },
  { name: "Digital Marketing", to: "/courses/digital-marketing" },
  { name: "MERN Stack Development", to: "/courses/mern-stack" },
];

const NavbarComponent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [isCoursesHovered, setIsCoursesHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuVariants = {
    closed: { opacity: 0, x: "100%", transition: { duration: 0.3 } },
    open: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const number = e.target.number.value;
    const email = e.target.email.value;
    const subject = e.target.subject.value;
    const message = e.target.message.value;

    const phoneNumber = "917789041588"; // Replace with your number
    const text = `Hello, I am *${name}*.
    Email: ${email}
    Phone: ${number}
    Interested in: ${subject}

    Message: ${message}`;

    const encodedText = encodeURIComponent(text);
    const url = `https://wa.me/${phoneNumber}?text=${encodedText}`;
    window.open(url, "_blank");
    setShowForm(false);
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 w-full z-50"
        initial={{ y: -(TOP_HEADER_HEIGHT_PX + NAVBAR_HEIGHT_PX) }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        {/* === 1. Top Header Bar === */}
        <div
          className={`hidden lg:block w-full ${PRIMARY_BLUE_BG} text-white`}
          style={{ height: `${TOP_HEADER_HEIGHT_PX}px` }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex justify-between items-center text-xs font-medium">
            <div className="flex space-x-6">
              <span className="flex items-center">
                <Phone className={`${PRIMARY_ORANGE_CLASS} w-3 h-3 mr-2`} />
                +91 7789041588
              </span>
              <span className="flex items-center">
                <Mail className={`${PRIMARY_ORANGE_CLASS} w-3 h-3 mr-2`} />
                info@nexprodigitalschool.com
              </span>
              <span className="flex items-center">
                <MapPin className={`${PRIMARY_ORANGE_CLASS} w-3 h-3 mr-2`} />
                Plot No 414, Near Palamandap, Rashulgrah, Bhubaneswar 751010
              </span>
            </div>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/nexprosolution1/"
                className="hover:text-gray-300"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/nexpro_solution/?fbclid=IwZXh0bgNhZW0CMTEAAR3wdb0a6jVgArT_8VsAG5SDL44Jr_bvDnn_m-XPN_NY8NLa0dsIyKTpz5g_aem_qFOomxn9O6UK8VfIx6vJNg"
                className="hover:text-gray-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/nexpro-solution/?viewAsMember=true"
                className="hover:text-gray-300"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* === 2. Main Navbar === */}
        <div
          className={`w-full transition-all duration-300 ${
            scrolled
              ? "bg-white shadow-lg backdrop-blur-sm bg-opacity-95"
              : "bg-white/90 shadow-sm"
          }`}
          style={{ height: `${NAVBAR_HEIGHT_PX}px` }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
            <div className="flex justify-between items-center h-full">
              {/* Logo */}
              <Link to="/" className="flex items-center h-10">
                <img src={logo} alt="NexPro Logo" className="h-18 w-auto" />
              </Link>

              {/* === Desktop Nav === */}
              <nav className="hidden lg:flex lg:space-x-8 items-center">
                {/* Home + About */}
                {navLinks.slice(0, 2).map((link) => (
                  <Link
                    key={link.name}
                    to={link.to}
                    className="text-md font-medium text-gray-600 hover:text-[#1D71B8] border-b-2 border-transparent hover:border-[#1D71B8] transition duration-300"
                  >
                    {link.name}
                  </Link>
                ))}

                {/* === Courses Dropdown (Final Fixed Version) === */}
                <div
                  className="relative"
                  onMouseEnter={() => setIsCoursesHovered(true)}
                  onMouseLeave={() => setIsCoursesHovered(false)}
                >
                  {/* Trigger Button */}
                  <button className="text-sm font-medium text-gray-600 hover:text-[#1D71B8] border-b-2 border-transparent hover:border-[#1D71B8] inline-flex items-center transition duration-300">
                    Courses
                    <ChevronRight
                      className={`w-4 h-4 ml-1 transition-transform duration-200 ${
                        isCoursesHovered ? "rotate-90" : ""
                      }`}
                    />
                  </button>

                  {/* Dropdown */}
                  <motion.div
                    initial="hidden"
                    animate={isCoursesHovered ? "visible" : "hidden"}
                    variants={{
                      hidden: { opacity: 0, y: 5, pointerEvents: "none" },
                      visible: { opacity: 1, y: 0, pointerEvents: "auto" },
                    }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-72 rounded-md shadow-2xl bg-white ring-1 ring-black/5 z-50 max-h-80 overflow-y-auto"
                    onMouseEnter={() => setIsCoursesHovered(true)} // ✅ keep open while hovering dropdown
                    onMouseLeave={() => setIsCoursesHovered(false)} // ✅ close when fully left
                  >
                    <div className="py-1">
                      {coursesList.map((course) => (
                        <Link
                          key={course.name}
                          to={course.to}
                          onClick={() => setIsCoursesHovered(false)} // ✅ close only after click
                          className="block px-4 py-2 text-sm text-gray-700 hover:text-[#1D71B8] hover:bg-gray-50 transition-colors"
                        >
                          {course.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Remaining Links */}
                {navLinks.slice(2).map((link) => (
                  <Link
                    key={link.name}
                    to={link.to}
                    className="text-sm font-medium text-gray-600 hover:text-[#1D71B8] border-b-2 border-transparent hover:border-[#1D71B8] transition duration-300"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>

              {/* CTA Button */}
              <div className="hidden lg:block">
                <button
                  onClick={() => setShowForm(true)}
                  className={`group inline-flex items-center px-6 py-2 border border-transparent text-sm font-medium rounded-full text-white ${PRIMARY_ORANGE_BG} ${PRIMARY_ORANGE_HOVER_BG} transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105`}
                >
                  Start Learning
                  <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              {/* Mobile Menu Button */}
              <div className="lg:hidden flex items-center">
                <button
                  onClick={toggleMenu}
                  className={`p-2 rounded-md text-gray-700 ${PRIMARY_BLUE_HOVER} hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset ${PRIMARY_BLUE_FOCUS_RING}`}
                  aria-expanded={isOpen}
                >
                  {isOpen ? (
                    <X className="h-6 w-6" />
                  ) : (
                    <Menu className="h-6 w-6" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* === Mobile Menu (FIXED) === */}
        <motion.div
          initial={false}
          animate={isOpen ? "open" : "closed"}
          variants={menuVariants}
          // ADDED overflow-y-auto to allow the entire menu content to scroll
          className="fixed top-0 right-0 h-screen w-full max-w-sm bg-white shadow-xl lg:hidden p-4 overflow-y-auto"
        >
          <div className="pt-2 flex justify-end">
            <button
              onClick={toggleMenu}
              className={`p-2 rounded-md text-gray-700 ${PRIMARY_BLUE_HOVER} hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset ${PRIMARY_BLUE_FOCUS_RING}`}
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="px-2 pt-2 pb-3 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                onClick={toggleMenu}
                className={`block px-3 py-3 text-lg font-medium text-gray-700 rounded-lg hover:bg-sky-50 ${PRIMARY_BLUE_HOVER}`}
              >
                {link.name}
              </Link>
            ))}

            <div className="border-t border-gray-100 pt-2">
              <Link
                to="/courses"
                onClick={toggleMenu}
                className={`block w-full px-3 py-3 text-lg font-bold ${PRIMARY_BLUE_CLASS} hover:bg-sky-50`}
              >
                Courses (All)
              </Link>
              {coursesList.map((course) => (
                <Link
                  key={course.name}
                  to={course.to}
                  onClick={toggleMenu}
                  className={`block w-full pl-8 pr-3 py-2 text-base font-medium text-gray-600 hover:bg-sky-50 ${PRIMARY_BLUE_HOVER}`}
                >
                  - {course.name}
                </Link>
              ))}
            </div>
          </nav>

          <div className="px-5 mt-6 pb-20"> {/* Added pb-20 for bottom padding/scroll safety */}
            <button
              onClick={() => {
                toggleMenu();
                setShowForm(true);
              }}
              className={`group w-full flex items-center justify-center px-4 py-3 text-base font-medium rounded-lg text-white ${PRIMARY_ORANGE_BG} ${PRIMARY_ORANGE_HOVER_BG} transition duration-300 shadow-md`}
            >
              Enrollment & Counseling
              <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </motion.div>
      </motion.header>

      {/* === Spacer (Responsive Height) === */}
      <div
        aria-hidden="true"
        className="block"
        style={{
          height: isDesktop
            ? `${TOP_HEADER_HEIGHT_PX + NAVBAR_HEIGHT_PX}px`
            : `${NAVBAR_HEIGHT_PX}px`,
        }}
      />

      {/* === Popup Form Modal === */}

      {showForm && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-[60] p-0 sm:p-4 md:p-8">
          {/* Modal Container: Adjusted max-w to ensure it doesn't look too small on large screens but is full-width on mobile */}
          <div className="bg-white rounded-none sm:rounded-3xl shadow-2xl w-full max-w-sm sm:max-w-xl md:max-w-4xl overflow-hidden relative flex flex-col lg:flex-row transform transition-all duration-500 scale-100 ease-out border border-gray-100 h-full sm:h-auto">
            {/* Close Button: Elevated and visually distinct */}
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-gray-700 hover:text-[#1D71B8] transition duration-200 z-50 p-2 bg-white rounded-full shadow-lg hover:shadow-xl"
              aria-label="Close form"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Left Visual Section: HIDDEN on mobile (sm and smaller) to prioritize form space */}
            <div
              className="hidden lg:flex relative w-full lg:w-5/12 p-8 items-center justify-center rounded-l-3xl"
              style={{
                // Deep, vibrant gradient for a premium feel
                background: "linear-gradient(145deg, #1D71B8 0%, #4AA8E2 100%)",
              }}
            >
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "url('data:image/svg+xml;base64,...')",
                }}
              />

              <div className="text-center p-4 z-10">
                <img
                  src={pop} // Your illustration asset
                  alt="A student successfully learning with NexPro"
                  className="w-full h-auto max-h-72 object-contain drop-shadow-2xl transition duration-500 hover:scale-[1.02] cursor-pointer"
                />
                <h3 className="text-white text-2xl font-semibold mt-6 mb-2">
                  Your Future Starts Now.
                </h3>
                <p className="text-blue-100 text-sm opacity-90">
                  Join thousands of successful learners on the path to mastery
                  with personalized guidance.
                </p>
              </div>
            </div>

            {/* Right Form Section: Takes full width on mobile (100%), 7/12 on large screens */}
            <div className="w-full lg:w-7/12 p-6 xs:p-8 sm:p-10 relative overflow-y-auto">
              <h2 className="text-3xl font-extrabold text-gray-800 mb-2 mt-4 sm:mt-0">
                Unlock Your Learning
              </h2>
              <p
                className={`text-lg mb-8 font-medium ${
                  PRIMARY_BLUE_CLASS || "text-[#1D71B8]"
                }`}
              >
                Start Learning with NexPro Today.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Input Fields: Single column on mobile, 2-column grid from small screen up */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      placeholder="Enter Your Name"
                      className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder-gray-400 focus:ring-2 focus:ring-[#1D71B8] focus:border-[#1D71B8] transition duration-300 ease-in-out shadow-sm"
                    />
                  </div>

                  {/* Phone Number Input */}
                  <div>
                    <label
                      htmlFor="number"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Phone Number
                    </label>
                    <input
                      id="number"
                      type="tel"
                      name="number"
                      required
                      placeholder="Enter Your Phone Number"
                      className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder-gray-400 focus:ring-2 focus:ring-[#1D71B8] focus:border-[#1D71B8] transition duration-300 ease-in-out shadow-sm"
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      placeholder="Enter Your Email Address"
                      className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder-gray-400 focus:ring-2 focus:ring-[#1D71B8] focus:border-[#1D71B8] transition duration-300 ease-in-out shadow-sm"
                    />
                  </div>

                  {/* Subject Input */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Subject Interested In
                    </label>
                    <input
                      id="subject"
                      type="text"
                      name="subject"
                      required
                      placeholder="e.g., frontend, backend, digital marketing"
                      className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder-gray-400 focus:ring-2 focus:ring-[#1D71B8] focus:border-[#1D71B8] transition duration-300 ease-in-out shadow-sm"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-gray-700"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    placeholder="Tell us a little about your learning goals..."
                    className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder-gray-400 focus:ring-2 focus:ring-[#1D71B8] focus:border-[#1D71B8] transition duration-300 ease-in-out shadow-sm"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className={`w-full ${
                    PRIMARY_ORANGE_BG || "bg-orange-500"
                  } text-white font-bold text-lg py-3 rounded-xl ${
                    PRIMARY_ORANGE_HOVER_BG || "hover:bg-orange-600"
                  } transition duration-300 transform hover:scale-[1.01] shadow-xl hover:shadow-2xl mt-6 flex items-center justify-center gap-3`}
                >
                  <Zap className="w-5 h-5" /> Connect via WhatsApp
                </button>

                {/* Subtext/Privacy */}
                <p className="text-xs text-gray-500 text-center pt-2 pb-4">
                  We respect your privacy. Your information will only be used to
                  contact you regarding your inquiry.
                </p>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NavbarComponent;