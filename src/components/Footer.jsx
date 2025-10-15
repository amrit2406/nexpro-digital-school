import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // 👈 import Link
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ChevronRight,
} from "lucide-react";
import logo from "../assets/nds.png";

// --- Custom Theme Colors ---
const PRIMARY_BLUE_CLASS = "text-[#1D71B8]";
const PRIMARY_BLUE_HOVER_CLASS = "hover:text-[#1D71B8]";
const DARK_BLUE_BORDER_CLASS = "border-[#134978]";
const PRIMARY_ORANGE_CLASS = "text-[#F88D1A]";
// --- End Custom Theme Colors ---

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Why Choose Us", href: "/why-us" },
  { name: "FAQs", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

const courses = [
  { name: "Full Stack Development", href: "/courses/full-stack-dev" },
  { name: "Digital Marketing Mastery", href: "/courses/digital-marketing" },
  { name: "Python & Data Science", href: "/courses/python-dev" },
  { name: "Wordpress Development", href: "/courses/wordpress-dev" },
];

const socialLinks = [
  {
    icon: Facebook,
    href: "https://www.facebook.com/nexprosolution1/",
    label: "Facebook",
  },
  // { icon: Twitter, href: "#", label: "Twitter" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/company/nexpro-solution/?viewAsMember=true",
    label: "LinkedIn",
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/nexpro_solution/?fbclid=IwZXh0bgNhZW0CMTEAAR3wdb0a6jVgArT_8VsAG5SDL44Jr_bvDnn_m-XPN_NY8NLa0dsIyKTpz5g_aem_qFOomxn9O6UK8VfIx6vJNg",
    label: "Instagram",
  },
];

const FooterSection = () => {
  return (
    <motion.footer
      className={`bg-gray-900 border-t ${DARK_BLUE_BORDER_CLASS} pt-20 pb-10`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        {/* === Top Section === */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14 border-b border-gray-800 pb-14">
          {/* 1️⃣ Brand / About */}
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold">
              <img
                src={logo}
                alt="NexPro Logo"
                className="h-16 bg-white rounded-md w-auto inline"
              />
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Empowering the next generation of digital professionals with
              career-ready skills, hands-on training, and mentorship from
              industry experts.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-5 pt-4">
              {socialLinks.map((social, i) => {
                const Icon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`text-gray-400 ${PRIMARY_ORANGE_CLASS} transition duration-200`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* 2️⃣ Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5 uppercase tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.href} // 👈 using React Router Link
                    className={`group flex items-center text-gray-400 text-sm ${PRIMARY_BLUE_HOVER_CLASS} transition duration-200`}
                  >
                    <ChevronRight className="w-3.5 h-3.5 mr-2 opacity-50 group-hover:opacity-80" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3️⃣ Courses */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5 uppercase tracking-wide">
              Courses
            </h3>
            <ul className="space-y-3">
              {courses.map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.href} // 👈 using React Router Link
                    className={`group flex items-center text-gray-400 text-sm ${PRIMARY_BLUE_HOVER_CLASS} transition duration-200`}
                  >
                    <ChevronRight className="w-3.5 h-3.5 mr-2 opacity-50 group-hover:opacity-80" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4️⃣ Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5 uppercase tracking-wide">
              Contact
            </h3>
            <div className="space-y-4 text-sm text-gray-400">
              <a
                href="mailto:info@nexprodigitalschool.com"
                className={`flex items-center ${PRIMARY_BLUE_HOVER_CLASS} transition`}
              >
                <Mail className={`w-4 h-4 mr-3 ${PRIMARY_BLUE_CLASS}`} />
                info@nexprodigitalschool.com
              </a>
              <a
                href="tel:+917789041588"
                className={`flex items-center ${PRIMARY_BLUE_HOVER_CLASS} transition`}
              >
                <Phone className={`w-4 h-4 mr-3 ${PRIMARY_BLUE_CLASS}`} />
                +91 7789041588
              </a>
              <div className="flex items-start">
                <MapPin
                  className={`w-4 h-4 mr-3 ${PRIMARY_BLUE_CLASS} mt-0.5`}
                />
                Plot No 414, Near Palamandap, Rashulgrah, Bhubaneswar 751010
              </div>
            </div>
          </div>
        </div>

        {/* === Bottom Section === */}
        <div className="mt-10 flex flex-col md:flex-row justify-center items-center gap-2 text-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} NexPro Digital School. All rights
            reserved.
          </p>
          <p className="text-sm text-gray-500">
            Made and maintained by{" "}
            <a
              href="https://www.nexprosolution.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-orange hover:underline"
            >
              NexPro Solution
            </a>
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default FooterSection;
