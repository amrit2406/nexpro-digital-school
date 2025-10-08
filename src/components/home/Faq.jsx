import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, HelpCircle, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

// --- Custom Color Definitions ---
// Primary Blue: #1D71B8
const PRIMARY_BLUE = "#1D71B8";
const PRIMARY_BLUE_CLASS = "text-[#1D71B8]";
const LIGHT_BLUE_BG = "rgba(29, 113, 184, 0.05)"; // 5% opacity of blue for hover/open state
const PRIMARY_BLUE_RING = "ring-[#1D71B8]";

// Secondary Orange: #F88D1A
const PRIMARY_ORANGE_CLASS = "text-[#F88D1A]";
const PRIMARY_ORANGE_BG = "bg-[#F88D1A]";
const PRIMARY_ORANGE_HOVER = "hover:bg-[#C67015]"; // Darker orange for hover

// --- FAQ Data Structure (Unchanged) ---
const faqData = [
  {
    question: "What is the placement guarantee policy?",
    answer:
      "We offer dedicated job placement support, including personalized résumé building, interview preparation, and direct introductions to our network of 200+ hiring partners. While we guarantee support, placement ultimately depends on student performance and interview success. Our 95% placement rate speaks for itself!",
  },
  {
    question: "How are the courses delivered (live or recorded)?",
    answer:
      "All our core courses are delivered through **live, online interactive sessions** led by industry mentors. We also provide recorded sessions for revision, along with comprehensive course materials and lifetime access to our alumni community.",
  },
  {
    question:
      "What prerequisites are needed for the Full Stack Developer course?",
    answer:
      "No prior coding experience is strictly required, but a basic understanding of computer operations and a strong desire to learn are essential. We start with fundamental concepts before diving into advanced technologies like React and Node.js.",
  },
  {
    question: "Can I pay the course fee in installments?",
    answer:
      "Yes, we offer flexible payment plans to make education accessible. You can choose from 3, 6, or 9-month interest-free installment options. Contact our admissions team for personalized financing details.",
  },
  {
    question: "How long do I have access to the course content?",
    answer:
      "Once enrolled, you get **lifetime access** to all course materials, including lecture recordings, project files, and updates to the curriculum. You also retain lifetime access to our private Discord/Slack community.",
  },
];

// --- Framer Motion Variants (Unchanged) ---
const answerVariants = {
  open: { opacity: 1, height: "auto" },
  closed: { opacity: 0, height: 0 },
};

// --- FAQ Item Component ---
const FAQItem = ({ faq, isOpen, onClick }) => {
  return (
    <motion.div
      className="border-b border-gray-200"
      initial={false}
      animate={{
        // Active background color uses light blue
        backgroundColor: isOpen ? LIGHT_BLUE_BG : "#ffffff",
        // Active border color uses primary blue
        borderColor: isOpen ? PRIMARY_BLUE : "#e5e7eb",
      }}
      transition={{ duration: 0.3 }}
    >
      <button
        className="flex justify-between items-center w-full p-6 text-left"
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <span className="text-lg font-semibold text-gray-900 flex items-center">
          {/* Icon uses primary blue */}
          <HelpCircle
            className={`w-5 h-5 ${PRIMARY_BLUE_CLASS} mr-3 shrink-0`}
          />
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Plus/Minus icons use primary blue */}
          {isOpen ? (
            <Minus className={`w-6 h-6 ${PRIMARY_BLUE_CLASS}`} />
          ) : (
            <Plus className={`w-6 h-6 ${PRIMARY_BLUE_CLASS}`} />
          )}
        </motion.span>
      </button>

      <motion.div
        variants={answerVariants}
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
          {faq.answer}
        </p>
      </motion.div>
    </motion.div>
  );
};

// --- Main FAQ Section Component ---
const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 md:py-18 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge text uses Primary Orange */}
          <h2
            className={`text-sm font-semibold uppercase tracking-wider ${PRIMARY_ORANGE_CLASS} mb-2`}
          >
            Support & Info
          </h2>
          <p className="text-4xl font-extrabold text-gray-900 md:text-5xl">
            {/* Accent text uses Primary Blue */}
            Frequently Asked{" "}
            <span className={PRIMARY_BLUE_CLASS}>Questions</span>
          </p>
          <p className="mt-4 text-xl text-gray-600">
            Find quick answers to the most common questions about our courses,
            schedule, and job support.
          </p>
        </motion.div>

        {/* FAQ Accordion Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            // Added shadow-2xl for more depth
            className="rounded-xl border border-gray-200 shadow-2xl overflow-hidden"
          >
            {faqData.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                isOpen={openIndex === index}
                onClick={() => toggleFAQ(index)}
              />
            ))}
          </motion.div>
        </div>

        {/* Final CTA/Support Link (Uses Primary Orange) */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="text-lg text-gray-700 mb-4">
            Still have questions? Our team is ready to help.
          </p>
          <Link
            to="/contact" // 👈 replace with your actual route path
            className={`inline-flex items-center px-8 py-3 border border-transparent text-lg font-medium rounded-full text-white 
        ${PRIMARY_ORANGE_BG} ${PRIMARY_ORANGE_HOVER} transition duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.03]`}
          >
            <BookOpen className="w-5 h-5 mr-2" />
            Contact Admissions
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
