import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, HelpCircle, BookOpen, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

// --- Custom Color Definitions ---
// Primary Blue: #1D71B8
const PRIMARY_BLUE = "#1D71B8";
const PRIMARY_BLUE_CLASS = "text-[#1D71B8]";
const LIGHT_BLUE_ACCENT = "bg-blue-50"; // Lighter background for the entire section
const ACTIVE_BLUE_BG = "bg-white"; // White background for the active item
const ACTIVE_BLUE_RING = "ring-4 ring-offset-2 ring-[#1D71B8] ring-opacity-50";

// Secondary Orange: #F88D1A
const PRIMARY_ORANGE_CLASS = "text-[#F88D1A]";
const PRIMARY_ORANGE_BG = "bg-[#F88D1A]";
const PRIMARY_ORANGE_HOVER = "hover:bg-[#C67015]";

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

// --- FAQ Item Component (Redesigned) ---
const FAQItem = ({ faq, isOpen, onClick }) => {
  return (
    <motion.div
      className={`mb-4 rounded-xl transition-all duration-300 ${isOpen ? `shadow-2xl ${ACTIVE_BLUE_RING} bg-white` : 'shadow-md bg-white hover:shadow-lg'}`}
      initial={false}
      // Note: The active background is now white, making the shadow and border the key visual indicators
      animate={{
        borderColor: isOpen ? PRIMARY_BLUE : "#f3f4f6",
        borderWidth: isOpen ? 2 : 1,
      }}
      transition={{ duration: 0.3 }}
    >
      <button
        className="flex justify-between items-center w-full p-5 text-left"
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <span className="text-lg font-semibold text-gray-800 flex items-center">
          <MessageCircle
            className={`w-5 h-5 mr-3 shrink-0 transition-colors duration-300 ${isOpen ? PRIMARY_BLUE_CLASS : 'text-gray-400'}`}
          />
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {isOpen ? (
            <Minus className={`w-6 h-6 ${PRIMARY_BLUE_CLASS}`} />
          ) : (
            <Plus className={`w-6 h-6 text-gray-500 hover:${PRIMARY_BLUE_CLASS}`} />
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
        <p className={`px-5 pb-5 text-gray-600 leading-relaxed pt-2 ${isOpen ? 'border-t border-blue-100' : ''}`}>
          {faq.answer}
        </p>
      </motion.div>
    </motion.div>
  );
};

// --- Main FAQ Section Component (Redesigned) ---
const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={`py-20 ${LIGHT_BLUE_ACCENT} overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16">
          
          {/* Left Column: Header & CTA (Stuck to the left on desktop) */}
          <motion.div
            className="lg:col-span-4 mb-12 lg:mb-0 lg:sticky lg:top-8 lg:self-start"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
          >
            <h2
              className={`text-sm font-bold uppercase tracking-widest ${PRIMARY_ORANGE_CLASS} mb-3`}
            >
              Customer Hub
            </h2>
            <p className="text-4xl font-extrabold text-gray-900 md:text-5xl lg:text-5xl leading-tight">
              Your Questions, Our <span className={PRIMARY_BLUE_CLASS}>Answers</span>.
            </p>
            
            <p className="mt-6 text-lg text-gray-600">
              We've compiled the most common inquiries about enrollment, course structure, and career support. Everything you need to know is here.
            </p>

            {/* Final CTA/Support Link */}
            <div className="mt-8">
              <Link
                to="/contact" // 👈 replace with your actual route path
                className={`inline-flex items-center px-6 py-3 border border-transparent text-lg font-medium rounded-full text-white 
                ${PRIMARY_ORANGE_BG} ${PRIMARY_ORANGE_HOVER} transition duration-300 shadow-xl hover:shadow-2xl transform hover:scale-[1.03]`}
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Need Personalized Help?
              </Link>
            </div>
            
            {/* Divider Line */}
            <div className="w-20 h-1 mt-8 bg-blue-300 rounded-full hidden lg:block"></div>

          </motion.div>

          {/* Right Column: FAQ Accordion List */}
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="space-y-4">
              {faqData.map((faq, index) => (
                <FAQItem
                  key={index}
                  faq={faq}
                  isOpen={openIndex === index}
                  onClick={() => toggleFAQ(index)}
                />
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default FAQSection;