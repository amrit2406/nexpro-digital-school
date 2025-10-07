import React from "react";
import { motion } from "framer-motion";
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

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Why Choose Us", href: "/why-us" },
  { name: "FAQs", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

const courses = [
  { name: "Full Stack Development", href: "#" },
  { name: "Digital Marketing Mastery", href: "#" },
  { name: "Python & Data Science", href: "#" },
  { name: "UI/UX Design Path", href: "#" },
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

const FooterSection = () => {
  return (
    <motion.footer
      className="bg-gray-900 border-t border-indigo-900 pt-20 pb-10"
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
            <h2 className="text-3xl font-extrabold text-white">
              Nex<span className="text-indigo-400">Pro</span>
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
                    className="text-gray-400 hover:text-indigo-400 transition duration-200"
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
                  <a
                    href={link.href}
                    className="group flex items-center text-gray-400 text-sm hover:text-indigo-400 transition duration-200"
                  >
                    <ChevronRight className="w-3.5 h-3.5 mr-2 opacity-50 group-hover:opacity-80" />
                    {link.name}
                  </a>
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
                  <a
                    href={link.href}
                    className="group flex items-center text-gray-400 text-sm hover:text-indigo-400 transition duration-200"
                  >
                    <ChevronRight className="w-3.5 h-3.5 mr-2 opacity-50 group-hover:opacity-80" />
                    {link.name}
                  </a>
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
                href="mailto:admissions@nexpro.in"
                className="flex items-center hover:text-indigo-400 transition"
              >
                <Mail className="w-4 h-4 mr-3 text-indigo-400" />
                admissions@nexpro.in
              </a>
              <a
                href="tel:+918001234567"
                className="flex items-center hover:text-indigo-400 transition"
              >
                <Phone className="w-4 h-4 mr-3 text-indigo-400" />
                +91 800-123-4567
              </a>
              <div className="flex items-start">
                <MapPin className="w-4 h-4 mr-3 text-indigo-400 mt-0.5" />
                Gurugram, Haryana, India
              </div>
            </div>
          </div>
        </div>

        {/* === Bottom Section === */}
        <div className="mt-10 flex flex-col md:flex-row justify-center items-center gap-6">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} NexPro Digital School. All rights
            reserved.
          </p>

          {/* <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-gray-300 transition">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-300 transition">
              Terms of Service
            </a>
          </div> */}
        </div>
      </div>
    </motion.footer>
  );
};

export default FooterSection;
