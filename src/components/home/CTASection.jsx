import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Calendar, ChevronRight } from 'lucide-react';

// --- Framer Motion Variants ---
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// --- Main Component ---
const CTASection = () => {
  return (
    <section className="py-20 md:py-18 bg-gray-900 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main CTA Block with Gradient Background */}
        <motion.div
          className="relative p-10 md:p-16 rounded-3xl text-center shadow-2xl"
          // Use a custom, striking indigo-to-purple gradient
          style={{ 
            background: 'linear-gradient(135deg, #4f46e5 0%, #a855f7 100%)', 
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, type: 'spring', stiffness: 50 }}
        >
          {/* Decorative element for subtle texture */}
          <div className="absolute inset-0 opacity-10 rounded-3xl" 
               style={{ backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(255,255,255,.1) 0%, transparent 70%)' }}>
          </div>
          
          <div className="relative z-10">
            {/* Headline */}
            <motion.h2 
              className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Ready to Launch Your <span className="text-yellow-300">High-Growth Career?</span>
            </motion.h2>

            {/* Subheading */}
            <motion.p 
              className="text-xl text-indigo-100 font-medium max-w-3xl mx-auto mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Stop dreaming and start mastering the skills employers are demanding. The next cohort begins soon.
            </motion.p>

            {/* CTA Buttons Container */}
            <motion.div 
              className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              
              {/* Primary CTA: High Urgency (Yellow for contrast) */}
              <a
                href="#"
                className="inline-flex items-center justify-center px-10 py-4 border border-transparent text-lg font-bold rounded-full text-indigo-900 bg-yellow-300 hover:bg-yellow-400 transition duration-300 shadow-xl transform hover:scale-[1.05] ring-4 ring-yellow-200"
              >
                <Rocket className="w-5 h-5 mr-3" />
                Enroll Now & Save 15%
              </a>

              {/* Secondary CTA: Lower Commitment (White border) */}
              <a
                href="#"
                className="inline-flex items-center justify-center px-10 py-4 border-2 border-white text-lg font-semibold rounded-full text-white bg-transparent hover:bg-white hover:text-indigo-600 transition duration-300 transform hover:scale-[1.02]"
              >
                <Calendar className="w-5 h-5 mr-3" />
                Book Free Counseling
              </a>
            </motion.div>
          </div>
        </motion.div>
        
        {/* Subtle Link */}
        <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
        >
            <a href="#" className="inline-flex items-center text-indigo-300 hover:text-white transition duration-300 font-medium">
                View All Upcoming Cohorts
                <ChevronRight className="w-4 h-4 ml-1" />
            </a>
        </motion.div>
        

      </div>
    </section>
  );
};

export default CTASection;
