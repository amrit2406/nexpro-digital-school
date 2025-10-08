import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Code, Megaphone, Laptop, Database, Clock, BookOpen, ChevronRight, Globe } from 'lucide-react';

// --- Custom Color Definitions ---
const PRIMARY_BLUE_CLASS = 'text-[#1D71B8]'; 
const PRIMARY_BLUE_BG_CLASS = 'bg-[#1D71B8]'; 
const LIGHT_BLUE_ACCENT_BG = 'bg-sky-50';

const PRIMARY_ORANGE_CLASS = 'text-[#F88D1A]'; 
const PRIMARY_ORANGE_BG_CLASS = 'bg-[#F88D1A]';
const LIGHT_ORANGE_FROM = 'from-[#FFB85C]'; 
const DARK_ORANGE_TO = 'to-[#C67015]';

// --- Course Data ---
const courseDetails = [
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    icon: Megaphone,
    description: 'Master SEO, PPC, social media strategy, and comprehensive campaign management.',
    price: '₹28,999',
    originalPrice: '38,999',
    weeks: 14,
  },
  {
    id: 'full-stack-dev',
    name: 'Full Stack Developer',
    icon: Code,
    description: 'Build end-to-end applications using MERN stack, database management, and cloud deployment.',
    price: '₹35,999',
    originalPrice: '49,999',
    weeks: 20,
  },
  {
    id: 'frontend-dev',
    name: 'Frontend Developer',
    icon: Laptop,
    description: 'Deep dive into React, advanced CSS, and responsive, accessible design principles.',
    price: '₹22,999',
    originalPrice: '31,999',
    weeks: 12,
  },
  // {
  //   id: 'python-dev',
  //   name: 'Python Developer',
  //   icon: Database,
  //   description: 'Specialized training in Python for data science, backend APIs, and machine learning basics.',
  //   price: '₹31,999',
  //   originalPrice: '41,999',
  //   weeks: 16,
  // },
  {
    id: 'wordpress-dev',
    name: 'WordPress Developer',
    icon: Globe,
    description: 'Learn to design, develop, and deploy professional WordPress websites with custom themes and plugins.',
    price: '₹24,999',
    originalPrice: '33,999',
    weeks: 10,
  },
];

// --- Framer Motion Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { type: 'spring', stiffness: 100, damping: 12 } 
  },
};

// --- Course Card ---
const CourseCard = ({ course }) => {
  const Icon = course.icon;
  
  return (
    <motion.div
      className="relative p-6 bg-white rounded-2xl shadow-xl border border-gray-100 flex flex-col h-full overflow-hidden"
      variants={cardVariants}
      whileHover={{ scale: 1.02, boxShadow: "0 10px 20px rgba(0, 0, 0, 0.1)" }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${LIGHT_ORANGE_FROM} ${DARK_ORANGE_TO} opacity-20 rounded-full blur-xl transform translate-x-1/2 -translate-y-1/2`}></div>
      
      <div className="flex items-center space-x-4 mb-4">
        <div className={`p-3 rounded-full ${LIGHT_BLUE_ACCENT_BG}`}>
          <Icon className={`w-6 h-6 ${PRIMARY_BLUE_CLASS}`} />
        </div>
        <h3 className="text-xl font-bold text-gray-900">{course.name}</h3>
      </div>
      
      <p className="text-gray-600 mb-6 flex-grow">{course.description}</p>
      
      <div className="flex justify-between items-center text-sm mb-6 p-3 bg-gray-50 rounded-lg border border-gray-100">
        <div className="flex items-center text-gray-700 font-medium">
          <BookOpen className={`w-4 h-4 mr-2 ${PRIMARY_BLUE_CLASS}`} />
          {course.weeks} Weeks
        </div>
        <div className="flex items-center text-gray-700 font-medium">
          <Clock className={`w-4 h-4 mr-2 ${PRIMARY_BLUE_CLASS}`} />
          Live Classes
        </div>
      </div>

      {/* Use React Router Link for navigation */}
      <div className="mt-auto pt-4 border-t border-gray-100">
        <Link
          to={`/courses/${course.id}`}
          className={`group flex items-center justify-center w-full py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg 
            bg-gradient-to-r ${LIGHT_ORANGE_FROM} ${PRIMARY_ORANGE_BG_CLASS} text-white 
            hover:from-[#F88D1A] ${DARK_ORANGE_TO} hover:shadow-xl`}
        >
          View Details
          <ChevronRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
};

// --- Main Courses Section ---
const CoursesSection = () => {
  return (
    <section className="py-20 md:py-18 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={`text-sm font-semibold uppercase tracking-wider ${PRIMARY_ORANGE_CLASS} mb-2`}>
            Our Core Programs
          </h2>
          <p className="text-4xl font-extrabold text-gray-900 md:text-5xl">
            Choose Your <span className={PRIMARY_ORANGE_CLASS}>Career Path</span>
          </p>
          <p className="mt-4 text-xl text-gray-600">
            Select from our most in-demand, placement-focused courses designed by industry leaders.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {courseDetails.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </motion.div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="text-lg text-gray-700 mb-4">
            Not sure which course is right for you?
          </p>
          <Link
            to="/contact"
            className={`inline-flex items-center px-8 py-3 border border-transparent text-lg font-medium rounded-full text-white 
              bg-gradient-to-r ${LIGHT_ORANGE_FROM} ${PRIMARY_ORANGE_BG_CLASS} transition duration-300 shadow-lg 
              hover:from-[#F88D1A] ${DARK_ORANGE_TO} hover:shadow-xl transform hover:scale-[1.03]`}
          >
            Get Free Career Counseling
            <ChevronRight className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default CoursesSection;
