import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Briefcase, MessageSquare, GraduationCap, Zap, TrendingUp, ChevronRight } from 'lucide-react';

// --- Value Proposition Data ---
const features = [
  {
    icon: Briefcase,
    title: "Guaranteed Placement Support",
    description: "We don't just teach—we assure. Get dedicated support with résumé building, interview prep, and introductions to our network of 200+ hiring partners.",
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    icon: MessageSquare,
    title: "1:1 Live Mentorship",
    description: "Learn directly from industry experts (from companies like Google and Amazon). Get personalized code reviews and weekly doubt-solving sessions tailored to your needs.",
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
  },
  {
    icon: Shield,
    title: "Future-Proof Certification",
    description: "Receive a globally recognized certificate upon completion. Our curriculum is constantly updated to ensure your skills are current with the latest tech stack (React, Python, etc.).",
    color: 'text-purple-600',
    bg: 'bg-purple-50',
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

const featureItemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    transition: { type: 'spring', stiffness: 100, damping: 15 } 
  },
};


const WhyChooseUsSection = () => {
  return (
    <section className="py-20 md:py-18 bg-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-blue-600 mb-2">The NexPro Advantage</h2>
          <p className="text-4xl font-extrabold text-gray-900 md:text-5xl">
            Why <span className="text-purple-600">NexPro</span> is Your Best Investment
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                className="p-8 h-full bg-white rounded-2xl shadow-xl border-t-4 border-indigo-400 flex flex-col items-center text-center"
                variants={featureItemVariants}
                whileHover={{ y: -5, boxShadow: "0 15px 25px rgba(0, 0, 0, 0.1)" }}
              >
                <div className={`p-4 rounded-full ${feature.bg} mb-6`}>
                  <Icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 flex-grow">{feature.description}</p>
                
                {/* Subtle CTA/Indicator */}
                <div className="mt-6 text-sm font-semibold flex items-center text-indigo-600 hover:text-indigo-800 transition">
                    Learn More <TrendingUp className="w-4 h-4 ml-1" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA for Trust */}
        <motion.div
            className="mt-16 text-center p-6 bg-white rounded-xl shadow-inner border border-gray-200"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.5 }}
        >
            <p className="text-xl font-semibold text-gray-800 mb-2">
                Join the 10,000+ students who transformed their careers with NexPro.
            </p>
            <a
                href="#"
                className="inline-flex items-center text-lg text-purple-600 hover:text-purple-800 transition duration-300 font-medium"
            >
                Read All Testimonials
                <ChevronRight className="w-5 h-5 ml-1" />
            </a>
        </motion.div>

      </div>
    </section>
  );
};

export default WhyChooseUsSection;
