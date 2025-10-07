import React from 'react';
import { motion } from 'framer-motion';
import { Code, Megaphone, Laptop, Database, Clock, BookOpen, ChevronRight } from 'lucide-react';

// --- Course Data Structure (Extended for visual cues) ---
const courseDetails = [
  {
    name: 'Digital Marketing',
    icon: Megaphone,
    description: 'Master SEO, PPC, social media strategy, and comprehensive campaign management.',
    price: '₹28,999',
    weeks: 14,
    color: 'from-amber-500 to-red-500',
    accent: 'text-amber-600',
  },
  {
    name: 'Full Stack Developer',
    icon: Code,
    description: 'Build end-to-end applications using MERN stack, database management, and cloud deployment.',
    price: '₹35,999',
    weeks: 20,
    color: 'from-blue-600 to-indigo-700',
    accent: 'text-indigo-600',
  },
  {
    name: 'Frontend Developer',
    icon: Laptop,
    description: 'Deep dive into React, advanced CSS, and responsive, accessible design principles.',
    price: '₹22,999',
    weeks: 12,
    color: 'from-pink-500 to-purple-600',
    accent: 'text-pink-600',
  },
  {
    name: 'Python Developer',
    icon: Database,
    description: 'Specialized training in Python for data science, backend APIs, and machine learning basics.',
    price: '₹31,999',
    weeks: 16,
    color: 'from-green-500 to-teal-600',
    accent: 'text-green-600',
  },
];

// --- Framer Motion Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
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

// --- Course Card Component ---
const CourseCard = ({ course, index }) => {
  const Icon = course.icon;
  
  return (
    <motion.div
      className="relative p-6 bg-white rounded-2xl shadow-xl border border-gray-100 flex flex-col h-full overflow-hidden"
      variants={cardVariants}
      whileHover={{ scale: 1.02, boxShadow: "0 10px 15px rgba(0, 0, 0, 0.1)" }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      {/* Dynamic Color Accent Circle */}
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${course.color} opacity-10 rounded-full blur-xl transform translate-x-1/2 -translate-y-1/2`}></div>
      
      {/* Icon and Title */}
      <div className="flex items-center space-x-4 mb-4">
        <div className={`p-3 rounded-full bg-opacity-10 ${course.accent} bg-gray-100`}>
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-gray-900">{course.name}</h3>
      </div>
      
      {/* Description */}
      <p className="text-gray-600 mb-6 flex-grow">{course.description}</p>
      
      {/* Details Row */}
      <div className="flex justify-between items-center text-sm mb-6 p-3 bg-gray-50 rounded-lg border border-gray-100">
        <div className="flex items-center text-gray-700 font-medium">
          <BookOpen className="w-4 h-4 mr-2 text-indigo-500" />
          {course.weeks} Weeks
        </div>
        <div className="flex items-center text-gray-700 font-medium">
          <Clock className="w-4 h-4 mr-2 text-indigo-500" />
          Live Classes
        </div>
      </div>
      
      {/* Price and CTA */}
      <div className="mt-auto pt-4 border-t border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <span className="text-3xl font-extrabold text-indigo-600">{course.price}</span>
          <span className="text-sm text-gray-400 line-through">₹{course.originalPrice || '39,999'}</span>
        </div>
        
        <a
          href="#" 
          className={`group flex items-center justify-center w-full py-3 rounded-xl font-semibold transition-all duration-300 shadow-md 
            bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg`}
        >
          View Syllabus
          <ChevronRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </motion.div>
  );
};

// --- Main Courses Section Component ---
const CoursesSection = () => {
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
          <h2 className="text-sm font-semibold uppercase tracking-wider text-indigo-600 mb-2">Our Core Programs</h2>
          <p className="text-4xl font-extrabold text-gray-900 md:text-5xl">
            Choose Your <span className="text-purple-600">Career Path</span>
          </p>
          <p className="mt-4 text-xl text-gray-600">
            Select from our most in-demand, placement-focused courses designed by industry leaders.
          </p>
        </motion.div>

        {/* Courses Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {courseDetails.map((course, index) => (
            <CourseCard key={course.name} course={course} index={index} />
          ))}
        </motion.div>

        {/* Footer CTA */}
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
            <a
                href="#"
                className="inline-flex items-center px-8 py-3 border border-transparent text-lg font-medium rounded-full text-white bg-purple-600 hover:bg-purple-700 transition duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.03]"
            >
                Get Free Career Counseling
                <ChevronRight className="w-5 h-5 ml-2" />
            </a>
        </motion.div>

      </div>
    </section>
  );
};

export default CoursesSection;
