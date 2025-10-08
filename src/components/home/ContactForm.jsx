import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, Users, ChevronRight } from 'lucide-react';

// --- Custom Color Definitions ---
// Primary Blue: #1D71B8
const PRIMARY_BLUE = '#1D71B8';
const PRIMARY_BLUE_CLASS = 'text-[#1D71B8]'; 
const PRIMARY_BLUE_BG = 'bg-[#1D71B8]'; 
const PRIMARY_BLUE_HOVER_BG = 'hover:bg-[#134978]'; // Darker blue for hover
const LIGHT_BLUE_ACCENT = 'text-sky-200'; // Light text/icon color for blue background
// FIX: Added missing background accent constant for the counseling hours box
const PRIMARY_BLUE_BG_ACCENT = 'bg-[#1D71B8]/50'; // Background tint for contact details
const PRIMARY_BLUE_BORDER = 'border-[#1D7B8]';

// Secondary Orange: #F88D1A
const PRIMARY_ORANGE_CLASS = 'text-[#F88D1A]';
const PRIMARY_ORANGE_BG = 'bg-[#F88D1A]';
const PRIMARY_ORANGE_HOVER = 'hover:bg-[#C67015]'; // Darker orange for hover

// --- Contact Details (Unchanged) ---
const contactDetails = [
  { icon: Mail, label: 'Email Support', value: 'info@nexprodigitalschool.com', href: 'mailto:info@nexprodigitalschool.com' },
  { icon: Phone, label: 'Call Us (Toll-Free)', value: '+91 7789041588', href: 'tel:+917789041588' },
  { icon: MapPin, label: 'Location', value: 'Plot No 414, Near Palamandap, Rashulgrah, 751010', href: 'https://www.google.com/search?sca_esv=d0f09d0ddcc37b6e&rlz=1C1CHBF_enIN1028IN1028&cs=1&output=search&kgmid=/g/11w46qbbg7&q=Nexpro+Solution+:+Software+Development+%26+Digital+Marketing+Company+in+India&shndl=30&shem=uaasie&source=sh/x/loc/uni/m1/1&kgs=8b8d10d0cba5770d' },
];

const counselingHours = "Monday - Saturday, 9:00 AM - 6:00 PM IST";

// --- Framer Motion Variants (Unchanged) ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// --- Form Input Component (Styled for consistency) ---
const InputField = ({ label, name, type = 'text', required = true, isTextArea = false }) => (
  <motion.div variants={itemVariants} className="mb-4">
    <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-2">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {isTextArea ? (
      <textarea
        id={name}
        name={name}
        rows="4"
        required={required}
        // Focus ring/border uses primary blue
        className={`mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-[${PRIMARY_BLUE_CLASS.replace('text', '')}] focus:border-[${PRIMARY_BLUE_CLASS.replace('text', '')}] transition duration-300`}
        placeholder={`Enter your ${label.toLowerCase()}`}
      ></textarea>
    ) : (
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        // Focus ring/border uses primary blue
        className={`mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-[${PRIMARY_BLUE_CLASS.replace('text', '')}] focus:border-[${PRIMARY_BLUE_CLASS.replace('text', '')}] transition duration-300`}
        placeholder={`Enter your ${label.toLowerCase()}`}
      />
    )}
  </motion.div>
);

// --- Main Component ---
const ContactSection = () => {
  return (
    <section className="py-20 md:py-18 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge text uses Primary Blue */}
          <h2 className={`text-sm font-semibold uppercase tracking-wider ${PRIMARY_BLUE_CLASS} mb-2`}>Get Started</h2>
          <p className="text-4xl font-extrabold text-gray-900 md:text-5xl">
            {/* Accent text uses Primary Orange */}
            Ready to Transform Your <span className={PRIMARY_ORANGE_CLASS}>Career?</span>
          </p>
          <p className="mt-4 text-xl text-gray-600">
            Fill out the form below or reach out to our admissions team directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* LEFT COLUMN: Inquiry Form (Neutral Background) */}
          <motion.div
            className="p-8 bg-white rounded-2xl shadow-2xl border border-gray-200"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={containerVariants}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Book a Free Counseling Session</h3>
            <form action="#" method="POST" className="space-y-4">
              <InputField label="Full Name" name="name" />
              <InputField label="Email Address" name="email" type="email" />
              <InputField label="Phone Number" name="phone" type="tel" />
              
              {/* Course Dropdown */}
              <motion.div variants={itemVariants} className="mb-4">
                <label htmlFor="course" className="block text-sm font-medium text-gray-700 mb-2">
                  Course of Interest <span className="text-red-500">*</span>
                </label>
                <select
                  id="course"
                  name="course"
                  required
                  defaultValue=""
                  // Focus ring/border uses primary blue
                  className={`mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-[${PRIMARY_BLUE_CLASS.replace('text', '')}] focus:border-[${PRIMARY_BLUE_CLASS.replace('text', '')}] transition duration-300 bg-white`}
                >
                  <option value="" disabled>Select a course path</option>
                  <option value="fullstack">Full Stack Developer</option>
                  <option value="digital">Digital Marketing</option>
                  <option value="frontend">Frontend Developer</option>
                  <option value="python">Python Developer</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </motion.div>

              <InputField label="Your Message" name="message" isTextArea={true} required={false} />

              <motion.div variants={itemVariants} className="pt-4">
                <button
                  type="submit"
                  // CTA button uses Primary Orange
                  className={`group w-full flex justify-center items-center ${PRIMARY_ORANGE_BG} ${PRIMARY_ORANGE_HOVER} text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.01] shadow-lg hover:shadow-xl`}
                >
                  <Send className="w-5 h-5 mr-3" />
                  Submit Inquiry
                </button>
              </motion.div>
            </form>
          </motion.div>

          {/* RIGHT COLUMN: Contact Info and Trust Points (Primary Blue Background) */}
          <motion.div
            // Background is Primary Blue
            className={`p-8 ${PRIMARY_BLUE_BG} rounded-2xl shadow-2xl text-white flex flex-col justify-between`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={containerVariants}
          >
            <div>
                <motion.h3 variants={itemVariants} className="text-3xl font-bold mb-8">
                    Contact Information
                </motion.h3>

                {/* Contact List */}
                <ul className="space-y-6 mb-10">
                    {contactDetails.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <motion.li key={index} variants={itemVariants} className="flex items-center">
                                {/* Icon uses Light Blue accent */}
                                <Icon className={`w-6 h-6 ${LIGHT_BLUE_ACCENT} mr-4 shrink-0`} />
                                <div>
                                    <p className="text-sm font-medium text-sky-200/80">{item.label}</p>
                                    <a 
                                        href={item.href}
                                        className="text-lg font-semibold text-white hover:text-sky-100 transition duration-300"
                                    >
                                        {item.value}
                                    </a>
                                </div>
                            </motion.li>
                        );
                    })}
                </ul>

                {/* Counseling Hours */}
                <motion.div variants={itemVariants} className={`p-4 border-l-4 border-sky-400 ${PRIMARY_BLUE_BG_ACCENT} rounded-lg`}>
                    <p className="flex items-center text-sky-100 font-semibold mb-1">
                        <Clock className="w-5 h-5 mr-2" />
                        Career Counseling Hours
                    </p>
                    <p className="text-lg font-bold text-white">{counselingHours}</p>
                </motion.div>
            </div>
            
            {/* Trust Booster */}
            <motion.div variants={itemVariants} className="mt-8 border-t border-sky-400 pt-6">
                <div className="flex items-center mb-2">
                    {/* Trust icon uses Primary Orange accent */}
                    <Users className={`w-6 h-6 ${PRIMARY_ORANGE_CLASS} mr-3`} />
                    <span className="text-xl font-bold text-white">10K+ Careers Transformed</span>
                </div>
                <p className="text-sky-200 mb-4">
                    Join our rapidly growing network of successful alumni now working at top-tier companies globally.
                </p>
                {/* <a 
                    href="#" 
                    // Link text uses Primary Orange accent
                    className={`inline-flex items-center font-semibold ${PRIMARY_ORANGE_CLASS} hover:text-white transition duration-300`}
                >
                    Explore Success Stories <ChevronRight className="w-4 h-4 ml-1" />
                </a> */}
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;