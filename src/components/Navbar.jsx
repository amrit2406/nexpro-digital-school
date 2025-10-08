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
  { name: "Digital Marketing", to: "/courses/digital-marketing" },
  { name: "Frontend Development", to: "/courses/frontend-dev" },
  { name: "Full Stack Development", to: "/courses/full-stack-dev" },
  { name: "Python Developer", to: "/courses/python-dev" },
  { name: "WordPress Development", to: "/courses/wordpress-dev" },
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

  const dropdownVariants = {
    hidden: { opacity: 0, y: 10, transition: { duration: 0.2 } },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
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
              {/* <a href="#" className="hover:text-gray-300">
                <Twitter className="w-4 h-4" />
              </a> */}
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
                    className="text-sm font-medium text-gray-600 hover:text-[#1D71B8] border-b-2 border-transparent hover:border-[#1D71B8] transition duration-300"
                  >
                    {link.name}
                  </Link>
                ))}

                {/* === Courses Dropdown (Now next to About) === */}
                <div
                  className="relative"
                  onMouseEnter={() => setIsCoursesHovered(true)}
                  onMouseLeave={() => setIsCoursesHovered(false)}
                >
                  <button className="text-sm font-medium text-gray-600 hover:text-[#1D71B8] border-b-2 border-transparent hover:border-[#1D71B8] inline-flex items-center transition duration-300">
                    Courses
                    <ChevronRight
                      className={`w-4 h-4 ml-1 transition-transform duration-200 ${
                        isCoursesHovered ? "rotate-90" : ""
                      }`}
                    />
                  </button>

                  <motion.div
                    initial="hidden"
                    animate={isCoursesHovered ? "visible" : "hidden"}
                    variants={dropdownVariants}
                    className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black/5 z-50"
                  >
                    <div className="py-1">
                      {coursesList.map((course) => (
                        <Link
                          key={course.name}
                          to={course.to}
                          className="block px-4 py-2 text-sm text-gray-700 hover:text-[#1D71B8] hover:bg-gray-50"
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

        {/* === Mobile Menu === */}
        <motion.div
          initial={false}
          animate={isOpen ? "open" : "closed"}
          variants={menuVariants}
          className="fixed top-0 right-0 h-screen w-full max-w-sm bg-white shadow-xl lg:hidden"
        >
          <div className="p-4 pt-6 flex justify-end">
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

          <div className="px-5 mt-6">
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
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-[60] px-4 py-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden relative flex flex-col lg:flex-row transform scale-95 md:scale-100 transition-all duration-300">
            {/* Close Button */}
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 z-10 p-1 bg-white rounded-full shadow"
              aria-label="Close form"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left Image Section - hidden on mobile */}
            <div
              className="hidden lg:flex relative w-1/2 h-auto items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #1D71B8 0%, #4AA8E2 100%)",
              }}
            >
              <img
                src={pop}
                alt="Learning illustration"
                className="w-4/5 h-auto object-contain drop-shadow-lg"
              />
            </div>

            {/* Right Form Section */}
            <div className="w-full lg:w-1/2 p-6 sm:p-8 relative">
              <h2
                className={`text-2xl font-bold text-center mb-6 ${PRIMARY_BLUE_CLASS}`}
              >
                Start Learning with NexPro
              </h2>

              <form onSubmit={handleSubmit} className="space-y-2">
                {/* Input Fields */}
                {["name", "number", "email", "subject"].map((field) => (
                  <div key={field}>
                    <label className="block text-sm font-medium text-gray-700 capitalize">
                      {field === "number"
                        ? "Phone Number"
                        : field === "subject"
                        ? "Subject Interested In"
                        : field}
                    </label>
                    <input
                      type={
                        field === "email"
                          ? "email"
                          : field === "number"
                          ? "tel"
                          : "text"
                      }
                      name={field}
                      required
                      className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-[#1D71B8] focus:border-[#1D71B8] transition duration-200"
                    />
                  </div>
                ))}

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows="2"
                    className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-[#1D71B8] focus:border-[#1D71B8] transition duration-200"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className={`w-full ${PRIMARY_ORANGE_BG} text-white font-medium py-2 rounded-md ${PRIMARY_ORANGE_HOVER_BG} transition duration-300 transform hover:scale-105 shadow-md mt-4 flex items-center justify-center gap-2`}
                >
                  <Zap className="w-4 h-4" /> Send via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NavbarComponent;
