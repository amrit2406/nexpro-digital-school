import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, HelpCircle, BookOpen,
     CreditCard, Code, Briefcase, Users,
      Clock, TrendingUp } from 'lucide-react';
import { Link } from "react-router-dom";

// --- Custom Color Definitions ---
const PRIMARY_BLUE_CLASS = 'text-[#1D71B8]'; 
const PRIMARY_BLUE_BG = 'bg-[#1D71B8]';
const PRIMARY_BLUE_HOVER_BG = 'hover:bg-[#165a95]';
// Light background class for the open accordion item
const PRIMARY_BLUE_LIGHT_BG_CLASS = 'bg-[#1D71B8]/10'; 

const PRIMARY_ORANGE_CLASS = 'text-[#F88D1A]';
const PRIMARY_ORANGE_BG = 'bg-[#F88D1A]';
const PRIMARY_ORANGE_HOVER_BG = 'hover:bg-[#c67015]';

// --- Categorized FAQ Data Structure (Retained) ---
const categorizedFaqData = {
  Admissions: [
    {
      question: "What are the payment plans available for the courses?",
      answer: "We offer flexible payment options, including full upfront payment (with a discount), and interest-free installments over 3, 6, or 9 months. Specific plans can be discussed with our admissions team.",
      icon: CreditCard,
    },
    {
      question: "Are there any scholarships or financial aid opportunities?",
      answer: "Yes, we offer merit-based scholarships and special discounts for military veterans and women in tech. Details and application forms are available upon request.",
      icon: BookOpen,
    },
    {
      question: "What is the refund and cancellation policy?",
      answer: "We offer a 7-day, no-questions-asked refund policy from the date of enrollment, provided you have not accessed more than 10% of the course material. After 7 days, partial refunds may apply based on course completion.",
      icon: HelpCircle,
    },
  ],
  Curriculum: [
    {
      question: "What is the typical class size for live sessions?",
      answer: "To ensure personalized attention, our live interactive sessions are capped at 30 students per mentor. This allows for detailed Q&A and immediate code review during class.",
      icon: Users,
    },
    {
      question: "How much time should I dedicate to the course weekly?",
      answer: "Students typically dedicate 15-20 hours per week, including 6 hours of live sessions, 4-6 hours of recorded lectures, and 5-8 hours on project work and assignments.",
      icon: Clock,
    },
    {
      question: "Can I switch courses after I enroll?",
      answer: "Course switching is possible within the first two weeks of the start date, provided you meet the prerequisites for the new course and pay any difference in fees.",
      icon: Code,
    },
  ],
  "Career & Placement": [
    {
      question: "What is the placement support guarantee?",
      answer: "We guarantee dedicated career support, including personalized résumé building, portfolio development, and interview preparation. We also provide direct introductions and interview opportunities with our partner companies.",
      icon: Briefcase,
    },
    {
      question: "What kind of jobs do graduates usually land?",
      answer: "Our graduates typically secure roles such as Junior Full Stack Developer, Front-End Engineer, Data Analyst, and DevOps Associate, depending on the course track they complete.",
      icon: TrendingUp,
    },
  ],
};

// --- Framer Motion Variants ---
const answerVariants = {
  open: { opacity: 1, height: "auto" },
  closed: { opacity: 0, height: 0 },
};

// --- FAQ Item Component (Updated Colors and logic fix) ---
const FAQItem = ({ faq, isOpen, onClick }) => {
  const Icon = faq.icon || HelpCircle;
  
  // Use Primary Blue for the expansion icon/text color
  const accordionAccentColor = PRIMARY_BLUE_CLASS;
  // Use Primary Orange for the question icon
  const iconColor = PRIMARY_ORANGE_CLASS; 
  
  return (
    <motion.div
      className={`border-b border-gray-200 transition-colors duration-300 ${
          isOpen ? PRIMARY_BLUE_LIGHT_BG_CLASS : 'bg-white' // Simple Tailwind class switch for the background
      }`}
      initial={false}
      // Removed complex animate logic which caused the syntax error
    >
      <button
        className="flex justify-between items-center w-full p-6 text-left"
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <span className="text-lg font-semibold text-gray-900 flex items-center">
          <Icon className={`w-5 h-5 ${iconColor} mr-3 shrink-0`} />
          {faq.question}
        </span>
        <motion.span 
          animate={{ rotate: isOpen ? 45 : 0 }} 
          transition={{ duration: 0.2 }}
        >
          {isOpen ? (
            <Minus className={`w-6 h-6 ${accordionAccentColor}`} />
          ) : (
            <Plus className={`w-6 h-6 ${accordionAccentColor}`} />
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
        <p className="px-6 pb-6 text-gray-700 leading-relaxed border-t border-gray-100 pt-4">
          {faq.answer}
        </p>
      </motion.div>
    </motion.div>
  );
};

// --- Main FAQ Page Component (Updated Colors) ---
const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(null); 
  const [openCategory, setOpenCategory] = useState(Object.keys(categorizedFaqData)[0]);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  
  const currentFAQs = categorizedFaqData[openCategory];

  return (
    <div className="min-h-screen bg-gray-50">
        
        {/* 1. FAQ Page Hero Banner */}
        {/* Gradient uses Primary Blue and a light background */}
        <section className={`pt-32 pb-20 bg-gradient-to-br from-gray-50 to-[#1D71B8]/10 overflow-hidden`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Badge text uses Primary Orange */}
              <p className={`text-sm font-semibold uppercase tracking-wider ${PRIMARY_ORANGE_CLASS} mb-2`}>Knowledge Base</p>
              <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
                Answers to Your <span className={PRIMARY_BLUE_CLASS}>Biggest Questions</span>
              </h1>
              <p className="text-xl text-gray-700 max-w-4xl mx-auto mb-8">
                Search our comprehensive library of frequently asked questions about enrollment, curriculum, and career services.
              </p>
            </motion.div>
          </div>
        </section>

        {/* --- */}

        {/* 2. Main FAQ Content: Tabs and Accordion */}
        <section className="py-20 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                    
                    {/* Category Navigation (Tabs) */}
                    <motion.div 
                        className="lg:col-span-1"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-3">Question Categories</h3>
                        <nav className="flex flex-col space-y-3">
                            {Object.keys(categorizedFaqData).map((category) => (
                                <button
                                    key={category}
                                    onClick={() => {
                                        setOpenCategory(category);
                                        setOpenIndex(null); // Close any open FAQ when switching categories
                                    }}
                                    className={`text-left px-4 py-3 rounded-xl font-medium transition duration-200 flex items-center ${
                                        openCategory === category
                                          // Active tab uses Primary Blue BG
                                        ? `${PRIMARY_BLUE_BG} text-white shadow-lg`
                                          // Hover uses gray background and Primary Blue text
                                        : `bg-white text-gray-700 hover:bg-gray-100 ${PRIMARY_BLUE_CLASS.replace('text', 'hover:text')}`
                                    }`}
                                >
                                    {category}
                                    <span className={`ml-auto text-sm ${openCategory === category ? 'text-white/80' : 'text-gray-400'}`}>
                                        ({categorizedFaqData[category].length})
                                    </span>
                                </button>
                            ))}
                        </nav>
                    </motion.div>

                    {/* FAQ Accordion (Main Content) */}
                    <motion.div 
                        className="lg:col-span-3"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-3xl font-extrabold text-gray-900 mb-6">
                            {/* Topic header uses Primary Orange */}
                            <span className={PRIMARY_ORANGE_CLASS}>{openCategory}</span> Topics
                        </h3>
                        
                        <div className="rounded-xl border border-gray-200 shadow-2xl overflow-hidden bg-white">
                            {currentFAQs.map((faq, index) => (
                                <FAQItem
                                    key={index}
                                    faq={faq}
                                    isOpen={openIndex === index}
                                    onClick={() => toggleFAQ(index)}
                                />
                            ))}
                            {currentFAQs.length === 0 && (
                                <div className="p-8 text-center text-gray-500">
                                    No FAQs found in this category.
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
                
                {/* Final Support CTA */}
                <motion.div
                    /* Border uses Primary Orange */
                    className={`mt-20 p-10 bg-white rounded-2xl shadow-xl border-t-4 ${PRIMARY_ORANGE_BG.replace('bg-', 'border-')} text-center`}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <p className="text-xl font-semibold text-gray-800 mb-4">
                        Couldn't find what you were looking for?
                    </p>
                    <Link
                      to="/contact" 
                      className={`inline-flex items-center px-8 py-3 border border-transparent text-lg font-medium rounded-full text-white 
                        ${PRIMARY_BLUE_BG} ${PRIMARY_BLUE_HOVER_BG} transition duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.03]`}
                    >
                      <BookOpen className="w-5 h-5 mr-2" />
                      Contact Our Support Team
                    </Link>
                </motion.div>

            </div>
        </section>

    </div>
  );
};

export default FAQPage;