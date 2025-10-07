import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Star, Users, Award, ChevronRight, CheckCircle, Clock, BookOpen, TrendingUp } from 'lucide-react';
import { FaGoogle, FaFacebookF, FaLinkedinIn, FaTwitter, FaApple, FaAmazon } from 'react-icons/fa';

// --- Course Data Structure ---
const courseDetails = [
  {
    name: 'Digital Marketing',
    price: '₹28,999',
    originalPrice: '₹38,999',
    discount: '25% OFF',
    weeks: 14,
  },
  {
    name: 'Full Stack Developer',
    price: '₹35,999',
    originalPrice: '₹49,999',
    discount: '28% OFF',
    weeks: 20,
  },
  {
    name: 'Frontend Developer',
    price: '₹22,999',
    originalPrice: '₹31,999',
    discount: '28% OFF',
    weeks: 12,
  },
  // {
  //   name: 'Wordpress Developer',
  //   price: '₹18,999',
  //   originalPrice: '₹25,999',
  //   discount: '27% OFF',
  //   weeks: 8,
  // },
  {
    name: 'Python Developer',
    price: '₹31,999',
    originalPrice: '₹41,999',
    discount: '24% OFF',
    weeks: 16,
  },
];

const HeroSection = () => {
  const [currentCourseIndex, setCurrentCourseIndex] = useState(0);
  
  // Extract just the names for the main heading rotation (optional, but cleaner)
  const courses = courseDetails.map(course => course.name);
  const currentDetails = courseDetails[currentCourseIndex]; // Get the full details object

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCourseIndex((prev) => (prev + 1) % courses.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [courses.length]);

  return (
    <section className="relative min-h-screen bg-white overflow-hidden">
      {/* Background Pattern and Gradient Ornaments (Unchanged) */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, #6366f1 2%, transparent 0%), 
                           radial-gradient(circle at 75px 75px, #6366f1 2%, transparent 0%)`,
          backgroundSize: '100px 100px'
        }}></div>
      </div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-50 to-purple-50 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-indigo-50 to-pink-50 rounded-full blur-3xl opacity-60"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content (Updated to use currentDetails.weeks) */}
          <div className="text-gray-900">
            {/* Badge (Unchanged) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-200 mb-6"
            >
              <TrendingUp className="w-4 h-4 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-blue-700">Most In-Demand Courses 2025</span>
            </motion.div>

            {/* Main Heading (Updated to use currentCourseIndex) */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            >
              Become a{' '}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {courses[currentCourseIndex]}
                </span>
                <motion.span
                  key={currentCourseIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                >
                  {courses[currentCourseIndex]}
                </motion.span>
              </span>
              {' '}in {currentDetails.weeks} Weeks 
            </motion.h1>

            {/* Description, Key Highlights, CTA, Stats, Trusted By (Unchanged) */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed"
            >
              Join India's premier digital school and transform your career with 
              <span className="font-semibold text-gray-900"> industry-focused courses, 1:1 mentorship, </span>
              and guaranteed placement opportunities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
            >
              {[
                { icon: Clock, text: 'Flexible Schedule' },
                { icon: Users, text: 'Live Mentorship' },
                { icon: Award, text: 'Certification' }
              ].map((item, index) => (
                <div key={index} className="flex items-center text-gray-700">
                  <item.icon className="w-5 h-5 text-blue-600 mr-3" />
                  <span className="text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <button className="group relative bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                <span className="flex items-center justify-center">
                  Start Learning Today
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              
              <button className="group flex items-center justify-center bg-white border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-4 px-8 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md">
                <Play className="w-5 h-5 mr-2 text-blue-600" />
                Watch Student Success Stories
              </button>
            </motion.div>

{/*             <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-3 gap-6 mb-8 p-6 bg-gray-50 rounded-2xl border border-gray-200"
            >
              {[
                { icon: Users, number: '10K+', label: 'Students Trained' },
                { icon: Award, number: '95%', label: 'Placement Rate' },
                { icon: Star, number: '4.9/5', label: 'Student Rating' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <stat.icon className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="border-t border-gray-200 pt-6"
            >
              <p className="text-sm text-gray-600 mb-4">Trusted by students from top companies</p>
              <div className="flex items-center gap-6 text-gray-400">
                {[FaGoogle, FaApple, FaAmazon, FaFacebookF, FaLinkedinIn].map((Icon, index) => (
                  <Icon key={index} className="w-8 h-8 hover:text-gray-600 transition-colors" />
                ))}
              </div>
            </motion.div> */}
          </div>

          {/* Right Content - Course Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Main Course Display */}
            <div className="relative bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl p-8 text-white shadow-2xl">
              {/* Current Course Highlight (Updated to use currentDetails) */}
              <div className="text-center mb-8">
                <motion.h3
                  key={currentCourseIndex}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-2xl font-bold mb-2"
                >
                  {currentDetails.name}
                </motion.h3>
                <p className="text-blue-100">{currentDetails.weeks} Weeks • Live Online Classes</p> 
              </div>

              {/* Features (Unchanged) */}
              <div className="space-y-3 mb-6">
                {[
                  'Live Project Sessions',
                  '1:1 Career Guidance',
                  'Interview Preparation',
                  'Job Placement Support'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                    <span className="text-blue-100">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Price (Updated to use currentDetails) */}
              <div className="text-center p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                <div className="flex items-center justify-center gap-4">
                  <div className="text-3xl font-bold">{currentDetails.price}</div>
                  <div className="text-lg text-blue-200 line-through">{currentDetails.originalPrice}</div>
                  <div className="px-2 py-1 bg-green-500 rounded-full text-xs font-bold">{currentDetails.discount}</div>
                </div>
                <p className="text-blue-200 text-sm mt-2">Limited time offer</p>
              </div>
            </div>

            {/* Floating Elements (Unchanged) */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-white border border-gray-200 rounded-2xl p-4 shadow-lg"
            >
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-semibold ml-1">4.9</span>
              </div>
              <p className="text-xs text-gray-600 mt-1">Rating</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-white border border-gray-200 rounded-2xl p-4 shadow-lg"
            >
              <Users className="w-4 h-4 text-green-600" />
              <p className="text-xs font-semibold mt-1">2.1K+</p>
              <p className="text-xs text-gray-600">Students</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;