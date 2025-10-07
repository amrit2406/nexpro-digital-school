import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Users, Briefcase, Handshake, Star, Award } from 'lucide-react';

// Framer Motion Variants for Staggered Entrance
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

// --- Statistics Data ---
const stats = [
  { value: '10K+', label: 'Students Trained', icon: Users, color: 'text-indigo-600' },
  { value: '95%', label: 'Placement Rate', icon: Briefcase, color: 'text-green-600' },
  { value: '1:1', label: 'Mentorship Ratio', icon: Handshake, color: 'text-purple-600' },
  { value: '4.9/5', label: 'Student Rating', icon: Star, color: 'text-yellow-500' },
];


const AboutSection = () => {
  return (
    <section className="py-20 md:py-18 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={containerVariants}
        >
          <motion.h2 
            className="text-sm font-semibold uppercase tracking-wider text-purple-600 mb-2"
            variants={itemVariants}
          >
            Our Mission
          </motion.h2>
          <motion.p 
            className="text-4xl font-extrabold text-gray-900 md:text-5xl"
            variants={itemVariants}
          >
            Building the <span className="text-indigo-600">Future Workforce</span>, One Skill at a Time.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT COLUMN: Core Content and Differentiators */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
          >
            <motion.p 
              className="text-xl text-gray-700 leading-relaxed mb-6"
              variants={itemVariants}
            >
              NexPro Digital School was founded on the belief that high-quality, job-ready education should be accessible to everyone. We don't just teach theory; we immerse our students in real-world projects and industry scenarios.
            </motion.p>

            <motion.p 
              className="text-lg text-gray-600 mb-8"
              variants={itemVariants}
            >
              Our curriculum is constantly updated by expert developers and marketers to ensure you are mastering the most current and valuable skills employers are demanding today.
            </motion.p>

            {/* Key Differentiators List */}
            <ul className="space-y-4">
              {[
                '100% Placement Support, not just assistance.',
                'Curriculum designed by Google-certified experts.',
                'Lifetime access to course materials and alumni network.',
                'Flexible scheduling with live online classes.',
              ].map((point, index) => (
                <motion.li 
                  key={index} 
                  className="flex items-start text-gray-800"
                  variants={itemVariants}
                >
                  <CheckCircle className="w-5 h-5 text-blue-600 mt-1 mr-3 shrink-0" />
                  <span className="font-medium">{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* RIGHT COLUMN: Statistics and Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 50, delay: 0.3 }}
            className="relative p-8 bg-indigo-50/70 rounded-3xl shadow-2xl border-4 border-indigo-200"
          >
            {/* Decorative Element (Code-like background) */}
            <div className="absolute inset-0 bg-white/50 rounded-3xl opacity-5"></div>

            <div className="relative z-10">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-8 mb-10">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center bg-white p-6 rounded-xl shadow-lg border-b-4 border-indigo-400">
                            <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                            <div className="text-4xl font-extrabold text-gray-900 mb-1">{stat.value}</div>
                            <div className="text-sm font-medium text-gray-600">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Quote Block */}
                <div className="mt-8 p-6 bg-white border border-indigo-300 rounded-xl shadow-xl">
                    <p className="text-xl italic text-gray-700">
                        "The 1:1 mentorship transformed my career. The projects were challenging and exactly what top employers were looking for."
                    </p>
                    <div className="flex items-center mt-4">
                        <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center mr-3">
                            <Award className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                            <p className="font-semibold text-gray-900">Aarav Sharma</p>
                            <p className="text-sm text-gray-500">Alumnus, Full Stack Class of '24</p>
                        </div>
                    </div>
                </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
