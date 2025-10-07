import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, Award, ChevronRight, CheckCircle, Zap, TrendingUp, Filter, BarChart2 } from 'lucide-react';

// --- Course Data Structure (Reused and expanded slightly for demonstration) ---
const courseDetails = [
  {
    name: 'Digital Marketing Mastery',
    category: 'Marketing',
    price: '₹28,999',
    originalPrice: '₹38,999',
    discount: '25% OFF',
    weeks: 14,
    description: 'Master SEO, PPC, social media strategy, and content creation. Launch and scale real-world campaigns from scratch.',
    color: 'bg-green-600',
    hoverColor: 'hover:bg-green-700',
  },
  {
    name: 'Full Stack Developer Program',
    category: 'Development',
    price: '₹35,999',
    originalPrice: '₹49,999',
    discount: '28% OFF',
    weeks: 20,
    description: 'Build robust web applications using the MERN stack (MongoDB, Express, React, Node.js). Project-based learning.',
    color: 'bg-indigo-600',
    hoverColor: 'hover:bg-indigo-700',
  },
  {
    name: 'Frontend Developer Specialist',
    category: 'Development',
    price: '₹22,999',
    originalPrice: '₹31,999',
    discount: '28% OFF',
    weeks: 12,
    description: 'Deep dive into modern JavaScript, React, and performance optimization for creating stunning user interfaces.',
    color: 'bg-blue-600',
    hoverColor: 'hover:bg-blue-700',
  },
  {
    name: 'Python for Data Science',
    category: 'Data',
    price: '₹31,999',
    originalPrice: '₹41,999',
    discount: '24% OFF',
    weeks: 16,
    description: 'Learn data manipulation, analysis, and visualization using Python, Pandas, and machine learning fundamentals.',
    color: 'bg-orange-600',
    hoverColor: 'hover:bg-orange-700',
  },
  {
    name: 'Advanced UI/UX Design',
    category: 'Design',
    price: '₹25,999',
    originalPrice: '₹34,999',
    discount: '25% OFF',
    weeks: 10,
    description: 'Focus on user research, wireframing, prototyping in Figma, and creating accessible, human-centered designs.',
    color: 'bg-pink-600',
    hoverColor: 'hover:bg-pink-700',
  },
  {
    name: 'Cloud Infrastructure with AWS',
    category: 'IT & Cloud',
    price: '₹38,999',
    originalPrice: '₹52,999',
    discount: '26% OFF',
    weeks: 18,
    description: 'Master cloud computing concepts, AWS services (EC2, S3, Lambda), and DevOps pipelines for scalability.',
    color: 'bg-purple-600',
    hoverColor: 'hover:bg-purple-700',
  },
];

// Extract unique categories for filtering
const categories = ['All', ...new Set(courseDetails.map(course => course.category))];

// --- Framer Motion Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring', stiffness: 100, damping: 15 } 
  },
};

// --- Course Card Component ---
const CourseCard = ({ course }) => {
    return (
      <motion.div
        className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col h-full border border-gray-200"
        variants={cardItemVariants}
        whileHover={{ y: -4, boxShadow: "0 20px 30px rgba(0, 0, 0, 0.1)" }}
      >
        {/* Header Ribbon */}
        <div className={`p-4 text-white font-semibold flex justify-between items-center ${course.color}`}>
          <div className="flex items-center">
            <BarChart2 className="w-5 h-5 mr-2" />
            <span className="text-sm uppercase tracking-wider">{course.category}</span>
          </div>
          <span className="px-3 py-0.5 text-xs rounded-full bg-white/20">{course.weeks} WEEKS</span>
        </div>

        <div className="p-6 flex flex-col flex-grow">
          {/* Title and Description */}
          <h3 className="text-2xl font-bold text-gray-900 mb-2 flex-shrink-0">{course.name}</h3>
          <p className="text-gray-600 text-sm mb-4 flex-grow">{course.description}</p>
          
          {/* Key Features */}
          <div className="flex items-center space-x-4 mb-4 text-sm font-medium text-gray-700 flex-shrink-0">
            <span className="flex items-center"><Clock className="w-4 h-4 mr-1 text-indigo-500" /> Live</span>
            <span className="flex items-center"><Users className="w-4 h-4 mr-1 text-indigo-500" /> Mentorship</span>
            <span className="flex items-center"><Award className="w-4 h-4 mr-1 text-indigo-500" /> Cert.</span>
          </div>
          
          {/* Pricing */}
          <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-100 flex-shrink-0">
            <div>
                <p className="text-xs text-gray-500 line-through">{course.originalPrice}</p>
                <div className="text-3xl font-extrabold text-gray-900">{course.price}</div>
            </div>
            <div className={`text-xs font-bold px-3 py-1 rounded-full text-white shadow-md ${course.color.replace('600', '500')}`}>
                {course.discount}
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <a
          href="#"
          className={`group flex items-center justify-center py-4 text-white font-semibold text-lg transition-all duration-300 ${course.color} ${course.hoverColor}`}
        >
          View Curriculum 
          <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </a>
      </motion.div>
    );
};

// --- Main Courses Page Component ---
const CoursesPage = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredCourses = courseDetails.filter(course => 
        activeCategory === 'All' || course.category === activeCategory
    );

    return (
      <div className="min-h-screen bg-gray-50">
        
        {/* 1. Courses Page Hero Banner */}
        <section className="pt-32 pb-20 bg-gradient-to-br from-indigo-50 to-purple-100 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
                Explore Our <span className="text-purple-600">Career-Defining Courses</span>
              </h1>
              <p className="text-xl text-gray-700 max-w-4xl mx-auto mb-8">
                Choose from a curated selection of high-demand programs backed by 1:1 mentorship, live projects, and dedicated placement support.
              </p>
              <div className="flex justify-center items-center space-x-6 text-lg font-medium">
                <span className="flex items-center text-indigo-600">
                  <Clock className="w-5 h-5 mr-2" /> Flexible Schedule
                </span>
                <span className="flex items-center text-indigo-600">
                  <TrendingUp className="w-5 h-5 mr-2" /> 95% Placement Rate
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. Main Course Content Grid */}
        <section className="py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Filtering Navigation */}
            <motion.div
              className="mb-12 flex flex-wrap gap-3 items-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5 }}
            >
              <Filter className="w-5 h-5 text-gray-600 mr-2" />
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm
                    ${activeCategory === category 
                      ? 'bg-indigo-600 text-white shadow-md hover:bg-indigo-700' 
                      : 'bg-white text-gray-700 border border-gray-300 hover:border-indigo-400'
                    }`}
                >
                  {category}
                </button>
              ))}
            </motion.div>

            {/* Course Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {filteredCourses.length > 0 ? (
                filteredCourses.map((course, index) => (
                  <CourseCard key={index} course={course} />
                ))
              ) : (
                <div className="md:col-span-3 text-center p-12 bg-white rounded-xl shadow-lg">
                    <p className="text-xl text-gray-600">No courses found in the selected category.</p>
                </div>
              )}
            </motion.div>

            {/* Trust/CTA Strip */}
            <motion.div
                className="mt-20 p-8 bg-white rounded-2xl shadow-2xl border-l-8 border-purple-500 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <div className="flex items-center text-left">
                    <Zap className="w-10 h-10 text-purple-600 mr-4 shrink-0" />
                    <div>
                        <h4 className="text-xl font-bold text-gray-900">Need Guidance?</h4>
                        <p className="text-gray-600">Book a free 1-on-1 counseling session with our career advisor.</p>
                    </div>
                </div>
                <a
                    href="#"
                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-white bg-purple-600 hover:bg-purple-700 transition duration-300 shadow-lg transform hover:scale-[1.03] shrink-0"
                >
                    Book Call Now
                    <ChevronRight className="w-5 h-5 ml-2" />
                </a>
            </motion.div>

          </div>
        </section>
      </div>
    );
};

export default CoursesPage;
