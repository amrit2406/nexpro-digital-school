import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Zap, CheckCircle, TrendingUp, Handshake, Code, Clock } from 'lucide-react';

// --- Team Data (Mock Data) ---
const teamMembers = [
  {
    name: "Anya Sharma",
    title: "Chief Executive Officer (CEO)",
    expertise: "Strategy & EdTech Innovation",
    image: "https://placehold.co/128x128/9d77f1/ffffff?text=AS", // Placeholder for image
  },
  {
    name: "Rohan Patel",
    title: "Head of Curriculum",
    expertise: "Full Stack Development & Mentorship",
    image: "https://placehold.co/128x128/6366f1/ffffff?text=RP", // Placeholder for image
  },
  {
    name: "Priya Singh",
    title: "Director of Career Services",
    expertise: "Talent Acquisition & Placement Strategy",
    image: "https://placehold.co/128x128/8b5cf6/ffffff?text=PS", // Placeholder for image
  },
];

// --- Milestone Data (Mock Statistics) ---
const milestones = [
    { value: "10K+", label: "Students Trained Globally", icon: Users, color: "text-indigo-600" },
    { value: "95%", label: "Verified Placement Rate", icon: TrendingUp, color: "text-purple-600" },
    { value: "200+", label: "Hiring Partners Network", icon: Handshake, color: "text-green-600" },
    { value: "10", label: "Years of EdTech Experience", icon: Clock, color: "text-blue-600" },
];

// --- Framer Motion Variants ---
const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6 } 
  },
};

const staggerContainer = {
    visible: { transition: { staggerChildren: 0.1 } },
};

// --- Main About Page Component ---
const AboutPage = () => {
    return (
      <div className="min-h-screen bg-gray-50">
        
        {/* 1. About Page Hero Banner */}
        <section className="pt-32 pb-20 bg-gradient-to-br from-indigo-50 to-purple-100 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-purple-600 mb-2">Our Story</p>
              <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
                Redefining <span className="text-indigo-600">Digital Education</span>
              </h1>
              <p className="text-xl text-gray-700 max-w-4xl mx-auto mb-8">
                NexPro was founded on the belief that high-quality, career-focused tech education should be accessible to everyone, everywhere.
              </p>
            </motion.div>
          </div>
        </section>

        {/* 2. Mission and Vision */}
        <section className="py-20 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={staggerContainer}
            >
                <motion.div 
                    className="p-8 bg-indigo-50 rounded-xl shadow-lg border-l-4 border-indigo-600"
                    variants={fadeIn}
                >
                    <Target className="w-10 h-10 text-indigo-600 mb-4" />
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">Our Mission</h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        To **bridge the skills gap** in the digital economy by providing intensive, mentorship-driven training in the most in-demand technologies. We aim to transform motivated learners into job-ready professionals in less than six months.
                    </p>
                </motion.div>
                
                <motion.div 
                    className="p-8 bg-purple-50 rounded-xl shadow-lg border-l-4 border-purple-600"
                    variants={fadeIn}
                >
                    <Zap className="w-10 h-10 text-purple-600 mb-4" />
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">Our Vision</h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        To be the **global leader in career-focused upskilling**, recognized for delivering exceptional student outcomes and shaping the future workforce through innovation in online education and live mentorship.
                    </p>
                </motion.div>
            </motion.div>
          </div>
        </section>
        
        {/* 3. Milestones and Impact */}
        <section className="py-20 md:py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                >
                    <h3 className="text-4xl font-extrabold text-gray-900">Our Impact in Numbers</h3>
                    <p className="mt-3 text-xl text-gray-600">Measurable results that drive career transformation.</p>
                </motion.div>
                
                <motion.div
                    className="grid grid-cols-2 md:grid-cols-4 gap-8"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={staggerContainer}
                >
                    {milestones.map((milestone, index) => {
                        const Icon = milestone.icon;
                        return (
                            <motion.div 
                                key={index} 
                                className="text-center p-6 bg-white rounded-xl shadow-lg border-b-4 border-indigo-400"
                                variants={fadeIn}
                            >
                                <Icon className={`w-10 h-10 mx-auto mb-3 ${milestone.color}`} />
                                <p className="text-4xl font-extrabold text-gray-900">{milestone.value}</p>
                                <p className="mt-1 text-md font-medium text-gray-600">{milestone.label}</p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>

        {/* 4. Meet the Team */}
        <section className="py-20 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
                className="text-center mb-16"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6 }}
            >
                <h3 className="text-4xl font-extrabold text-gray-900">Meet Our Leaders</h3>
                <p className="mt-3 text-xl text-gray-600">The experienced minds guiding our curriculum and mission.</p>
            </motion.div>

            <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-10"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={staggerContainer}
            >
                {teamMembers.map((member, index) => (
                    <motion.div 
                        key={index} 
                        className="text-center p-8 bg-gray-50 rounded-xl shadow-lg border-t-8 border-purple-500 hover:shadow-2xl transition duration-300"
                        variants={fadeIn}
                        whileHover={{ y: -5 }}
                    >
                        <img 
                            src={member.image} 
                            alt={member.name} 
                            className="w-28 h-28 rounded-full mx-auto object-cover mb-4 ring-4 ring-purple-300"
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/128x128/9d77f1/ffffff?text=" + member.name.split(' ').map(n => n[0]).join('') }}
                        />
                        <h4 className="text-2xl font-bold text-gray-900">{member.name}</h4>
                        <p className="text-indigo-600 font-semibold mb-2">{member.title}</p>
                        <p className="text-gray-600 text-sm italic">{member.expertise}</p>
                        <div className="mt-4 flex justify-center space-x-3">
                            {/* Social Icons Placeholder */}
                            <a href="#" className="text-gray-400 hover:text-indigo-600 transition duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.14-4 0v5.604h-3v-11h3v1.765c1.395-2.784 7-2.667 7 2.376v6.859z"/></svg>
                            </a>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Final CTA */}
            <motion.div
                className="mt-20 p-8 bg-indigo-600 rounded-2xl shadow-2xl text-white text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.4 }}
            >
                <h4 className="text-3xl font-bold mb-2">Ready to Start Your Journey?</h4>
                <p className="text-indigo-100 mb-6 text-lg">See the latest course offerings and take the first step toward a new career.</p>
                <a 
                    href="#courses"
                    className="inline-flex items-center justify-center px-8 py-3 border border-white text-lg font-medium rounded-full text-indigo-800 bg-white hover:bg-gray-100 transition duration-300 shadow-md transform hover:scale-[1.03]"
                >
                    <Code className="w-5 h-5 mr-2" />
                    Explore Courses
                </a>
            </motion.div>

          </div>
        </section>

      </div>
    );
};

export default AboutPage;
