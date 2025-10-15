import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Code, 
  Megaphone, 
  Laptop, 
  Database, 
  Clock, 
  BookOpen, 
  ChevronRight, 
  Globe,
  Users,
  Award,
  Star,
  TrendingUp,
  Lightbulb
} from 'lucide-react';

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
    features: ['SEO Optimization', 'Social Media Strategy', 'Google Ads', 'Analytics'],
    rating: 4.8,
    students: 1250,
  },
  {
    id: 'fullstack-laravel',
    name: 'Full Stack Developer',
    icon: Code,
    description: 'Build end-to-end applications using MERN stack, database management, and cloud deployment.',
    price: '₹35,999',
    originalPrice: '49,999',
    weeks: 20,
    features: ['React & Node.js', 'MongoDB', 'Express.js', 'Cloud Deployment'],
    rating: 4.9,
    students: 2100,
  },
  {
    id: 'frontend',
    name: 'Frontend Developer',
    icon: Laptop,
    description: 'Deep dive into React, advanced CSS, and responsive, accessible design principles.',
    price: '₹22,999',
    originalPrice: '31,999',
    weeks: 12,
    features: ['React Mastery', 'Advanced CSS', 'Responsive Design', 'Accessibility'],
    rating: 4.7,
    students: 980,
  },
  {
    id: 'wordpress-development',
    name: 'WordPress Developer',
    icon: Globe,
    description: 'Learn to design, develop, and deploy professional WordPress websites with custom themes and plugins.',
    price: '₹24,999',
    originalPrice: '33,999',
    weeks: 10,
    features: ['Theme Development', 'Plugin Creation', 'WooCommerce', 'SEO Optimization'],
    rating: 4.6,
    students: 760,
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
      className="relative group"
      variants={cardVariants}
      whileHover={{ y: -10 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      {/* Card Glow Effect on Hover */}
      <div className="absolute inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
      
      <div className="relative bg-white rounded-2xl shadow-xl border border-gray-100 flex flex-col h-full overflow-hidden">
        {/* Card Header with Icon */}
        <div className="p-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl ${LIGHT_BLUE_ACCENT_BG} group-hover:bg-blue-100 transition-colors duration-300`}>
              <Icon className={`w-6 h-6 ${PRIMARY_BLUE_CLASS} group-hover:text-blue-700 transition-colors duration-300`} />
            </div>
            <div className="flex items-center bg-amber-100 px-2 py-1 rounded-full">
              <Star className="w-4 h-4 text-amber-500 fill-current mr-1" />
              <span className="text-xs font-semibold text-amber-800">{course.rating}</span>
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors duration-300">
            {course.name}
          </h3>
          
          <div className="flex items-center text-sm text-gray-500 mb-3">
            <Users className="w-4 h-4 mr-1" />
            <span>{course.students}+ students</span>
          </div>
          
          <p className="text-gray-600 text-sm">{course.description}</p>
        </div>
        
        {/* Course Features */}
        <div className="px-6 py-3 bg-blue-50 border-y border-gray-100">
          <div className="flex flex-wrap gap-2">
            {course.features.slice(0, 2).map((feature, index) => (
              <span key={index} className="text-xs font-medium bg-white px-3 py-1 rounded-full text-blue-700 border border-blue-200">
                {feature}
              </span>
            ))}
            {course.features.length > 2 && (
              <span className="text-xs font-medium bg-white px-3 py-1 rounded-full text-gray-600 border border-gray-200">
                +{course.features.length - 2} more
              </span>
            )}
          </div>
        </div>
        
        {/* Course Details */}
        <div className="flex justify-between items-center text-sm p-4 bg-white">
          <div className="flex items-center text-gray-700 font-medium">
            <BookOpen className={`w-4 h-4 mr-2 ${PRIMARY_BLUE_CLASS}`} />
            {course.weeks} Weeks
          </div>
          <div className="flex items-center text-gray-700 font-medium">
            <Clock className={`w-4 h-4 mr-2 ${PRIMARY_BLUE_CLASS}`} />
            Live Classes
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-auto p-4 pt-0">
          <Link
            to={`/courses/${course.id}`}
            className={`group flex items-center justify-center w-full py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg 
              bg-gradient-to-r ${LIGHT_ORANGE_FROM} ${PRIMARY_ORANGE_BG_CLASS} text-white 
              hover:from-[#F88D1A] ${DARK_ORANGE_TO} hover:shadow-xl transform hover:scale-[1.02]`}
          >
            View Details
            <ChevronRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main Courses Section ---
const CoursesSection = () => {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-br from-white to-blue-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      {/* Geometric Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, #1D71B8 2%, transparent 0%), radial-gradient(circle at 75px 75px, #1D71B8 2%, transparent 0%)', backgroundSize: '100px 100px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="inline-flex items-center px-4 py-2 rounded-full bg-orange-100 border border-orange-200 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Lightbulb className={`w-4 h-4 ${PRIMARY_ORANGE_CLASS} mr-2`} />
            <span className={`text-sm font-semibold ${PRIMARY_ORANGE_CLASS}`}>
              Our Core Programs
            </span>
          </motion.div>
          
          <motion.h2 
            className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Choose Your <span className={PRIMARY_ORANGE_CLASS}>Career Path</span>
          </motion.h2>
          
          <motion.div 
            className="w-24 h-1 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto rounded-full mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          ></motion.div>
          
          <motion.p 
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Select from our most in-demand, placement-focused courses designed by industry leaders.
          </motion.p>
        </motion.div>

        {/* Course Cards Grid */}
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

        {/* Call to Action */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="inline-flex items-center bg-white px-6 py-4 rounded-2xl shadow-lg border border-gray-100 mb-6">
            <div className="mr-4 p-3 bg-blue-100 rounded-full">
              <TrendingUp className={`w-6 h-6 ${PRIMARY_BLUE_CLASS}`} />
            </div>
            <p className="text-lg text-gray-700">
              Not sure which course is right for you?
            </p>
          </div>
          
          <Link
            to="/contact"
            className={`inline-flex items-center px-8 py-4 border border-transparent text-lg font-semibold rounded-full text-white 
              bg-gradient-to-r ${LIGHT_ORANGE_FROM} ${PRIMARY_ORANGE_BG_CLASS} transition duration-300 shadow-lg 
              hover:from-[#F88D1A] ${DARK_ORANGE_TO} hover:shadow-xl transform hover:scale-[1.03]`}
          >
            Get Free Career Counseling
            <ChevronRight className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>

      </div>

      {/* Bottom Wave Decoration */}
      {/* <div className="absolute bottom-0 left-0 w-full">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-16 md:h-24">
          <path fill="#ffffff" fillOpacity="1" d="M0,64L48,80C96,96,192,128,288,128C384,128,480,96,576,85.3C672,75,768,85,864,90.7C960,96,1056,96,1152,90.7C1248,85,1344,75,1392,69.3L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
        </svg>
      </div> */}

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default CoursesSection;