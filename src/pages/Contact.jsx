import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  Globe,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

// --- Custom Color Definitions (Copied from the FAQ component) ---
const PRIMARY_BLUE_CLASS = "text-[#1D71B8]";
const PRIMARY_BLUE_BG = "bg-[#1D71B8]";
const PRIMARY_BLUE_HOVER_BG = "hover:bg-[#165a95]";
// Light background class for hero/accents
const PRIMARY_BLUE_LIGHT_BG_CLASS = "bg-[#1D71B8]/10";

const PRIMARY_ORANGE_CLASS = "text-[#F88D1A]";
const PRIMARY_ORANGE_BG = "bg-[#F88D1A]";
const PRIMARY_ORANGE_HOVER_BG = "hover:bg-[#c67015]";

// --- Form State Management (Retained) ---
const useForm = (initialState) => {
  const [values, setValues] = useState(initialState);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({
      ...values,
      [name]: value,
    });
  };
  return [values, handleChange];
};

// --- Framer Motion Variants (Retained) ---
const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, staggerChildren: 0.1 },
  },
};

// --- Main Contact Page Component (Theme Applied) ---
const ContactPage = () => {
  const [formData, handleFormChange] = useForm({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState(null); // 'success', 'error', 'submitting'

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("submitting"); // Simulate API call delay
    setTimeout(() => {
      console.log("Form Submitted:", formData); // On success:
      setStatus("success"); // In a real app, you might also reset the form here
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 1. Contact Page Hero Banner (Primary Blue Gradient) */}
      <section
        className={`pt-32 pb-20 bg-gradient-to-br from-gray-50 to-[#1D71B8]/10 overflow-hidden`}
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
              Get in Touch
            </p>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
              Let's <span className={PRIMARY_BLUE_CLASS}>Start the Conversation</span>
              {/* Primary Blue Accent */}
            </h1>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto mb-8">
              Whether you have questions about a course, need
              technical support, or want to explore partnership opportunities,
              our team is here to help. 
            </p>
            {/* Subtle visual element (Primary Blue) */}  
            <div className="flex justify-center">
              <Globe
                className={`w-8 h-8 ${PRIMARY_BLUE_CLASS.replace(
                  "text",
                  "text"
                )} opacity-50 animate-pulse`}
              />
            </div>
          </motion.div>
        </div>
      </section>
      {/* 2. Main Contact Content: Form and Details */} 
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {/* Contact Form Column (2/3 width) */}
            <div className="lg:col-span-2">
              <motion.div /* Border uses Primary Orange */
                className={`bg-white p-8 sm:p-12 rounded-2xl shadow-2xl border-t-4 ${PRIMARY_ORANGE_BG.replace(
                  "bg",
                  "border"
                )} h-full`}
                variants={containerVariants}
              >
                <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
                  Send Us an Inquiry
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Form Fields - Focus rings use Primary Blue */}  
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      required
                      className={`mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-[${PRIMARY_BLUE_BG.slice(
                        3
                      )}] focus:border-[${PRIMARY_BLUE_BG.slice(
                        3
                      )}] transition`}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleFormChange}
                        required
                        className={`mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-[${PRIMARY_BLUE_BG.slice(
                          3
                        )}] focus:border-[${PRIMARY_BLUE_BG.slice(
                          3
                        )}] transition`}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Subject / Course of Interest
                      </label>
                      <input
                        type="text"
                        name="subject"
                        id="subject"
                        value={formData.subject}
                        onChange={handleFormChange}
                        className={`mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-[${PRIMARY_BLUE_BG.slice(
                          3
                        )}] focus:border-[${PRIMARY_BLUE_BG.slice(
                          3
                        )}] transition`}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleFormChange}
                      required
                      className={`mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-[${PRIMARY_BLUE_BG.slice(
                        3
                      )}] focus:border-[${PRIMARY_BLUE_BG.slice(
                        3
                      )}] transition`}
                    ></textarea>
                  </div>
                  {/* Status Message (Success uses standard green for convention) */}
                  {status === "success" && (
                    <motion.p
                      className="text-green-600 font-semibold flex items-center"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                    >
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Thank you! Your message has been sent successfully. We'll be in touch soon.
                    </motion.p>
                  )}
                  {status === "error" && (
                    <p className="text-red-600 font-semibold">
                       An error occurred.
                      Please try again later or contact us via email. 
                    </p>
                  )}
                  {/* Submit Button (Primary Blue) */}
                  <motion.button
                    type="submit"
                    disabled={status === "submitting"}
                    className={`w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-full text-base font-medium text-white shadow-lg transition duration-300 transform ${
                      status === "submitting"
                        ? "bg-gray-400 cursor-not-allowed"
                        : `${PRIMARY_BLUE_BG} ${PRIMARY_BLUE_HOVER_BG} hover:scale-[1.01]`
                    }`}
                    whileHover={{ scale: status !== "submitting" ? 1.01 : 1 }}
                    whileTap={{ scale: status !== "submitting" ? 0.99 : 1 }}
                  >
                    {status === "submitting" ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Sending... 
                      </>
                    ) : (
                      <>
                        Send Message 
                        <Send className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </motion.button>
                </form>
              </motion.div>
            </div>
            {/* Contact Details Column (1/3 width) */}
            <div className="lg:col-span-1 space-y-8">
              {/* Office Details Card - Icons and links use Primary Blue */}
              <motion.div
                className="bg-white p-8 rounded-2xl shadow-xl h-full border border-gray-200"
                variants={containerVariants}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-5 border-b pb-3">
                  Office & Support
                </h3>
                <div className="space-y-6">
                   {/* Email */}
                  <div className="flex items-start">
                    <Mail
                      className={`w-6 h-6 ${PRIMARY_BLUE_CLASS.replace(
                        "text",
                        "text"
                      )} mt-1 shrink-0`}
                    />
                    <div className="ml-4">
                      <h4 className="text-lg font-semibold text-gray-800">
                        Email Support
                      </h4>
                      <p className="text-gray-600">
                        For admissions and general queries.
                      </p>
                      <a
                        href="mailto:info@nexprodigitalschool.com"
                        className={`${PRIMARY_BLUE_CLASS} hover:text-[#165a95] font-medium`}
                      >
                        info@nexprodigitalschool.com
                      </a>
                    </div>
                  </div>
                  {/* Phone */}
                  <div className="flex items-start">
                    <Phone
                      className={`w-6 h-6 ${PRIMARY_BLUE_CLASS.replace(
                        "text",
                        "text"
                      )} mt-1 shrink-0`}
                    />
                    <div className="ml-4">
                      <h4 className="text-lg font-semibold text-gray-800">
                        Call Us
                      </h4>
                      <p className="text-gray-600">Mon-Fri, 9am - 5pm IST.</p>
                      <a
                        href="tel:+917789041588"
                        className={`${PRIMARY_BLUE_CLASS} hover:text-[#165a95] font-medium`}
                      >
                        +91 7789041588
                      </a>
                    </div>
                  </div>
                  {/* Address */}
                  <div className="flex items-start">
                    <MapPin
                      className={`w-6 h-6 ${PRIMARY_BLUE_CLASS.replace(
                        "text",
                        "text"
                      )} mt-1 shrink-0`}
                    />
                    <div className="ml-4">
                      <h4 className="text-lg font-semibold text-gray-800">
                        Headquarters
                      </h4>
                      <p className="text-gray-600">
                        Plot No 414, Near Palamandap, <br /> Rashulgrah,
                        Bhubaneswar 751010
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
              {/* Schedule a Call CTA (Primary Orange) */}
              {/*                     <motion.div
                        className={`p-6 ${PRIMARY_ORANGE_BG} rounded-2xl shadow-xl text-white text-center`}
                        variants={containerVariants}
                    >
                        <h4 className="text-xl font-bold mb-2">Book a 1:1 Consultation</h4>
                        <p className="text-white/90 mb-4 text-sm">Talk directly to a career advisor.</p>
                        <a 
                            href="#"
                            className={`inline-flex items-center justify-center px-4 py-2 border border-white text-sm font-medium rounded-full text-white ${PRIMARY_ORANGE_HOVER_BG.replace('hover:bg', 'bg')} hover:bg-[#c67015]/80 transition duration-300`}
                        >
                            Schedule Now <ArrowRight className="w-4 h-4 ml-2" />
                        </a>
                    </motion.div> */}
            </div>
          </motion.div>
        </div>
      </section>
      {/* 3. Embedded Map Placeholder */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="h-96 w-full rounded-2xl shadow-xl overflow-hidden border-4 border-gray-200"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            {/* The Google Maps iframe is placed here */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7484.155532478654!2d85.861606!3d20.297048!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a190bc61976464d%3A0x7f4b6c9b90aca03e!2sNexpro%20Solution%20%3A%20Software%20Development%20%26%20Digital%20Marketing%20Company%20in%20India!5e0!3m2!1sen!2sin!4v1759898803221!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
