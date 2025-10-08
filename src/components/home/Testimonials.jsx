import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Quote,
  Briefcase,
  TrendingUp,
  ChevronRight,
  CheckCircle,
  Code,
  Megaphone,
  Laptop,
  Database,
} from "lucide-react";

// --- Custom Color Definitions ---
// Primary Blue: #1D71B8
const PRIMARY_BLUE_CLASS = 'text-[#1D71B8]'; 
const LIGHT_BLUE_ACCENT = 'bg-sky-50'; // Light background for blue accents
const PRIMARY_BLUE_BORDER = 'border-[#1D71B8]'; // Strong border for active blue tabs
const PRIMARY_BLUE_RING = 'ring-[#1D71B8]'; // Strong ring for active blue tabs

// Secondary Orange: #F88D1A
const PRIMARY_ORANGE_CLASS = 'text-[#F88D1A]';
const PRIMARY_ORANGE_RING = 'ring-[#F88D1A]'; // Strong ring for active orange tabs

// --- Data Structure for Unique Testimonial System (Colors Updated) ---
const coursePaths = [
  {
    id: "fullstack",
    name: "Full Stack Developer",
    icon: Code,
    // Theme 1: Primary Blue Accent
    accent: PRIMARY_BLUE_CLASS,
    border: PRIMARY_BLUE_BORDER,
    ring: PRIMARY_BLUE_RING,
  },
  {
    id: "digital",
    name: "Digital Marketing",
    icon: Megaphone,
    // Theme 2: Primary Orange Accent
    accent: PRIMARY_ORANGE_CLASS,
    border: 'border-[#F88D1A]',
    ring: PRIMARY_ORANGE_RING,
  },
  {
    id: "frontend",
    name: "Frontend Developer",
    icon: Laptop,
    // Theme 1: Primary Blue Accent
    accent: PRIMARY_BLUE_CLASS,
    border: PRIMARY_BLUE_BORDER,
    ring: PRIMARY_BLUE_RING,
  },
  {
    id: "python",
    name: "Python Developer",
    icon: Database,
    // Theme 2: Primary Orange Accent
    accent: PRIMARY_ORANGE_CLASS,
    border: 'border-[#F88D1A]',
    ring: PRIMARY_ORANGE_RING,
  },
];

const testimonials = [
  {
    id: 1,
    name: "Sushant Swain",
    role: "Software Engineer, Infosys",
    pathId: "fullstack",
    quote:
      "The MERN stack projects were exactly what my current role demanded. I landed the job two weeks after graduation. Unbeatable practical experience.",
    // Skills use theme-appropriate colors
    skills: [
      { name: "React Proficiency", level: 95, color: "bg-sky-500" },
      { name: "Node.js Backend", level: 88, color: "bg-green-500" }, // Keeping green for success/growth
      { name: "Database Design", level: 90, color: "bg-indigo-500" },
    ],
  },
  {
    id: 2,
    name: "Abhisek Pradhan",
    role: "Sr. SEO Specialist, Wipro",
    pathId: "digital",
    quote:
      "I boosted my previous company's organic traffic by 150% using strategies I learned in the first module. This course is pure ROI.",
    skills: [
      { name: "SEO & Analytics", level: 92, color: "bg-amber-500" }, // Using theme-aligned amber
      { name: "PPC Management", level: 85, color: "bg-red-500" },
      { name: "Content Marketing", level: 80, color: "bg-orange-500" },
    ],
  },
  {
    id: 3,
    name: "Subham Mishra",
    role: "UI/UX Designer & Dev",
    pathId: "frontend",
    quote:
      "Mastering advanced state management and component libraries gave me the confidence to take on complex enterprise applications.",
    skills: [
      { name: "Advanced React Hooks", level: 90, color: "bg-sky-500" },
      { name: "Tailwind CSS Mastery", level: 95, color: "bg-cyan-500" },
      { name: "Performance Optimization", level: 87, color: "bg-violet-500" },
    ],
  },
  {
    id: 4,
    name: "Sheik Alfaz",
    role: "Data Analyst, HCL",
    pathId: "python",
    quote:
      "The dedicated module on Pandas and machine learning gave me the edge I needed for my promotion. Practical, fast-paced, and invaluable.",
    skills: [
      { name: "Python Scripting", level: 94, color: "bg-yellow-500" },
      { name: "Data Science Tools", level: 91, color: "bg-blue-500" },
      { name: "API Integration", level: 83, color: "bg-gray-500" },
    ],
  },
  {
    id: 5,
    name: "Kavita Reddy",
    role: "Marketing Manager",
    pathId: "digital",
    quote:
      "The PPC optimization strategies were incredibly detailed. I saw a 30% reduction in CPL immediately after implementing the techniques.",
    skills: [
      { name: "SEO & Analytics", level: 88, color: "bg-amber-500" },
      { name: "PPC Management", level: 93, color: "bg-red-500" },
      { name: "Content Marketing", level: 85, color: "bg-orange-500" },
    ],
  },
];

// --- Sub-components (SkillBar Unchanged, relies on dynamic data) ---
const SkillBar = ({ name, level, color }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5 }}
    className="mb-3"
  >
    <div className="flex justify-between items-center text-sm font-medium text-gray-700">
      <span>{name}</span>
      <span className="font-bold">{level}%</span>
    </div>
    <div className="w-full bg-gray-200 rounded-full h-2.5">
      <motion.div
        className={`h-2.5 rounded-full ${color}`}
        initial={{ width: 0 }}
        animate={{ width: `${level}%` }}
        transition={{ duration: 1.5, delay: 0.2 }}
      />
    </div>
  </motion.div>
);

// --- Main Component ---
const TestimonialsSection = () => {
  const [activePathId, setActivePathId] = useState(coursePaths[0].id);
  const [activeTestimonial, setActiveTestimonial] = useState(
    testimonials.find((t) => t.pathId === coursePaths[0].id)
  );

  useEffect(() => {
    const firstTestimonialInPath = testimonials.find(
      (t) => t.pathId === activePathId
    );
    if (firstTestimonialInPath) {
      setActiveTestimonial(firstTestimonialInPath);
    }
  }, [activePathId]);

  const currentPathTestimonials = testimonials.filter(
    (t) => t.pathId === activePathId
  );

  const currentPathDetails = coursePaths.find((p) => p.id === activePathId);

  if (!activeTestimonial || !currentPathDetails) return null;

  return (
    <section className="py-20 md:py-18 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge text uses Primary Orange */}
          <h2 className={`text-sm font-semibold uppercase tracking-wider ${PRIMARY_ORANGE_CLASS} mb-2`}>
            Success Stories
          </h2>
          <p className="text-4xl font-extrabold text-gray-900 md:text-5xl">
            Real <span className={PRIMARY_ORANGE_CLASS}>Growth Metrics</span> from
            Our Graduates
          </p>
        </motion.div>

        {/* 1. PATH FILTER TABS */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {coursePaths.map((path) => {
            const isActive = path.id === activePathId;
            const Icon = path.icon;
            
            // Determine active/inactive colors based on theme accent
            const activeAccentClass = `${path.accent} ${path.border} shadow-xl ring-2 ring-offset-2 ${path.ring.replace('text', 'ring')}`;
            const inactiveClass = "bg-white border border-gray-300 text-gray-600 hover:bg-gray-100";

            return (
              <motion.button
                key={path.id}
                onClick={() => setActivePathId(path.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 shadow-md ${
                  isActive ? activeAccentClass : inactiveClass
                }`}
              >
                <Icon
                  className={`w-5 h-5 mr-2 ${
                    isActive ? path.accent : "text-gray-500"
                  }`}
                />
                {path.name}
              </motion.button>
            );
          })}
        </div>

        {/* 2. MAIN SPOTLIGHT AREA (Active Testimonial & Metrics) */}
        <motion.div
          key={activePathId + "spotlight"}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          // Card border and background accent shifted to primary blue theme
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8 bg-white rounded-3xl shadow-2xl border-t-4 border-sky-200"
        >
          {/* LEFT: Quote Block */}
          <div className="lg:col-span-2 relative p-6 md:p-8 bg-white rounded-xl border border-gray-100 shadow-inner">
            {/* Quote icon color is now a subtle primary blue shade */}
            <Quote className={`w-12 h-12 text-sky-100 absolute top-4 left-4 ${PRIMARY_BLUE_CLASS.replace('text', 'text-opacity-20')}`} />
            <p className="text-2xl italic text-gray-800 leading-relaxed pt-6 mb-8">
              "{activeTestimonial.quote}"
            </p>

            {/* Author */}
            <div className="flex items-center border-t border-gray-100 pt-4">
              {/* Icon background/color use primary blue theme */}
              <div className={`w-12 h-12 ${LIGHT_BLUE_ACCENT} rounded-full flex items-center justify-center mr-4`}>
                <Briefcase className={`w-6 h-6 ${PRIMARY_BLUE_CLASS}`} />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">
                  {activeTestimonial.name}
                </p>
                <p className="text-base text-gray-600 font-medium">
                  {activeTestimonial.role}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Skill Metrics and Switchers */}
          <div className="lg:col-span-1 p-6 bg-gray-50 rounded-xl">
            <h4
              // Title text now uses the active path's accent color (Blue or Orange)
              className={`text-xl font-bold mb-6 flex items-center ${currentPathDetails.accent}`}
            >
              <TrendingUp className="w-5 h-5 mr-2" />
              Skills Mastered:
            </h4>

            {/* Skill Bars (Colors unchanged for realistic data representation) */}
            <div className="space-y-4 mb-8">
              {activeTestimonial.skills.map((skill, index) => (
                <SkillBar
                  key={index}
                  name={skill.name}
                  level={skill.level}
                  color={skill.color}
                />
              ))}
            </div>

            <h4 className="text-lg font-semibold text-gray-700 mb-4 border-t border-gray-200 pt-4">
              More Success Stories
            </h4>

            {/* Quick Switch Testimonials */}
            <div className="space-y-3">
              {currentPathTestimonials
                .filter((t) => t.id !== activeTestimonial.id)
                .slice(0, 3)
                .map((t) => (
                  <motion.div
                    key={t.id}
                    onClick={() => setActiveTestimonial(t)}
                    whileHover={{ x: 5 }}
                    // Hover color uses soft blue accent
                    className={`p-3 bg-white border border-gray-200 rounded-lg flex items-center justify-between cursor-pointer hover:${LIGHT_BLUE_ACCENT} transition duration-200`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {t.name}
                      </p>
                      <p className="text-xs text-gray-500">{t.role}</p>
                    </div>
                    {/* Chevron icon uses the currently active accent color (Blue or Orange) */}
                    <ChevronRight className={`w-4 h-4 ${currentPathDetails.accent}`} />
                  </motion.div>
                ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;