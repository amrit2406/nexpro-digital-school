import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Shield,
  Briefcase,
  MessageSquare,
  Code,
  CheckCircle,
  Award,
  Zap,
  Heart,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

// --- Custom Color Definitions ---
// Primary Blue: #1D71B8
const PRIMARY_BLUE = "#1D71B8";
const PRIMARY_BLUE_CLASS = "text-[#1D71B8]";
const PRIMARY_BLUE_BG = "bg-[#1D71B8]";
const PRIMARY_BLUE_LIGHT_BG = "bg-[#1D71B8]/10"; // Light Blue tint background
const PRIMARY_BLUE_HOVER_TEXT = "hover:text-[#165a95]";
const PRIMARY_BLUE_BORDER = "border-[#1D71B8]";

// Secondary Orange: #F88D1A
const PRIMARY_ORANGE_CLASS = "text-[#F88D1A]";
const PRIMARY_ORANGE_BG = "bg-[#F88D1A]";
const PRIMARY_ORANGE_LIGHT_BG = "bg-[#F88D1A]/10"; // Light Orange tint background
const PRIMARY_ORANGE_HOVER_BG = "hover:bg-[#c67015]";

// --- Value Proposition Data (Updated with Brand Colors) ---
const values = [
  {
    icon: MessageSquare,
    title: "1:1 Live Mentorship",
    description:
      "Every student is paired with a dedicated mentor from a top tech company (FAANG, Unicorns). Get personalized feedback, career advice, and weekly code reviews in live sessions.", // Blue Accent
    color: PRIMARY_BLUE_CLASS,
    bg: PRIMARY_BLUE_LIGHT_BG,
    border: PRIMARY_BLUE_BORDER,
  },
  {
    icon: Briefcase,
    title: "Dedicated Placement Cell",
    description:
      "We work with you from day one on interview skills, portfolio creation, and résumé refinement. Access our network of 200+ exclusive hiring partners for guaranteed interview opportunities.", // Orange Accent
    color: PRIMARY_ORANGE_CLASS,
    bg: PRIMARY_ORANGE_LIGHT_BG,
    border: "border-[#F88D1A]",
  },
  {
    icon: Code,
    title: "Project-First Curriculum",
    description:
      "Our courses are 80% practical. You will build and deploy multiple full-stack, real-world applications for your portfolio, making you job-ready on completion.", // Blue Accent
    color: PRIMARY_BLUE_CLASS,
    bg: PRIMARY_BLUE_LIGHT_BG,
    border: PRIMARY_BLUE_BORDER,
  },
  {
    icon: Award,
    title: "Future-Proof Certification",
    description:
      "Our curriculum is constantly updated to reflect the latest industry standards and tools (AI, Cloud, latest frameworks), ensuring your certification remains valuable.", // Orange Accent
    color: PRIMARY_ORANGE_CLASS,
    bg: PRIMARY_ORANGE_LIGHT_BG,
    border: "border-[#F88D1A]",
  },
];

// --- Framer Motion Variants ---
const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const staggerContainer = {
  visible: { transition: { staggerChildren: 0.15 } },
};

// --- Main Why Choose Us Page Component ---
const WhyChooseUsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
                      {/* 1. Why Choose Us Hero Banner */}       {" "}
      {/* Hero uses a gradient with Primary Blue as the anchor */}       {" "}
      <section
        className={`pt-32 pb-20 bg-gradient-to-br from-white to-[#1D71B8]/10 overflow-hidden`}
      >
                 {" "}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                     {" "}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p
              className={`text-sm font-semibold uppercase tracking-wider ${PRIMARY_ORANGE_CLASS} mb-2`}
            >
              Our Differentiating Factors
            </p>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
                              The
              <span className={PRIMARY_BLUE_CLASS}>NexPro</span> Advantage  
            </h1>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto mb-8">
                              We're not just a platform; we're a launchpad. See
              the core reasons thousands of students choose us to transform
              their careers.             
            </p>
            <div className="flex justify-center items-center space-x-8 text-lg font-medium">
              <span className={`flex items-center ${PRIMARY_BLUE_CLASS}`}>
                                  <TrendingUp className="w-5 h-5 mr-2" /> 95%
                Success Rate
              </span>
              <span className={`flex items-center ${PRIMARY_BLUE_CLASS}`}>
                                  <Shield className="w-5 h-5 mr-2" /> Verified
                Mentors 
              </span>
            </div>
          </motion.div>
        </div>
      </section>
              {/* 2. Key Pillars of Value - Grid */} 
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={fadeIn.hidden}
            whileInView={fadeIn.visible}
            viewport={{ once: true, amount: 0.5 }}
          >
            <h3 className="text-4xl font-extrabold text-gray-900">
              What Makes Us Superior?
            </h3>
            <p className="mt-3 text-xl text-gray-600">
              Our commitment is defined by unparalleled support and quality.
            </p>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {values.map((item, index) => {
              const Icon = item.icon; // Determine link color based on the item's primary color class
              const linkColorClass =
                item.color === PRIMARY_BLUE_CLASS
                  ? PRIMARY_BLUE_CLASS
                  : PRIMARY_ORANGE_CLASS;
              const linkHoverClass =
                item.color === PRIMARY_BLUE_CLASS
                  ? PRIMARY_BLUE_HOVER_TEXT
                  : "hover:text-[#c67015]";

              return (
                <motion.div
                  key={index} // Border color is now dynamic based on value accent color
                  className={`text-left p-8 bg-gray-50 rounded-2xl shadow-xl border-t-8 ${item.border} hover:shadow-2xl transition duration-300 h-full flex flex-col`}
                  variants={fadeIn}
                  whileHover={{ y: -5 }}
                >
                  <div
                    className={`p-4 rounded-full ${item.bg} mb-5 self-start`}
                  >
                    <Icon className={`w-8 h-8 ${item.color}`} />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 flex-grow">{item.description}</p>
                  {/* <a
                    href="#"
                    className={`mt-4 ${linkColorClass} font-semibold flex items-center ${linkHoverClass} transition duration-300`}
                  >
                    Discover More
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </a> */}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
      {/* 3. Detailed Placement Commitment Section */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={fadeIn.hidden}
              whileInView={fadeIn.visible}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {/* Badge uses Primary Orange */}
              <h3
                className={`text-sm font-semibold uppercase tracking-wider ${PRIMARY_ORANGE_CLASS} mb-2`}
              >
                Commitment to Success
              </h3>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                 Beyond Learning: Guaranteed Career
                Support 
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                 Our success is measured by yours. We
                offer a comprehensive career acceleration service designed to
                ensure you not only complete the course but land the role you
                want. {" "}
              </p>
              <ul className="space-y-4">
                {/* Check marks use Primary Blue */}
                <li className="flex items-center text-lg text-gray-700">
                  <CheckCircle
                    className={`w-6 h-6 ${PRIMARY_BLUE_CLASS} mr-3 shrink-0`}
                  />
                  **Lifetime Access** to our job
                  board and alumni network. 
                </li>
                <li className="flex items-center text-lg text-gray-700">
                  <CheckCircle
                    className={`w-6 h-6 ${PRIMARY_BLUE_CLASS} mr-3 shrink-0`}
                  />
                   **Mock Interviews** with
                  senior industry professionals.
                </li>
                <li className="flex items-center text-lg text-gray-700">
                  <CheckCircle
                    className={`w-6 h-6 ${PRIMARY_BLUE_CLASS} mr-3 shrink-0`}
                  />
                   **Personalized Branding** &
                  LinkedIn optimization. 
                </li>
                <li className="flex items-center text-lg text-gray-700">
                  <CheckCircle
                    className={`w-6 h-6 ${PRIMARY_BLUE_CLASS} mr-3 shrink-0`}
                  />
                   **Salary Negotiation**
                  coaching and support. 
                </li>
              </ul>
            </motion.div>
            <motion.div
              className={`p-8 bg-white rounded-2xl shadow-2xl border-b-8 ${PRIMARY_ORANGE_BG.replace(
                "bg-",
                "border-"
              )}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 0.4, duration: 0.6, type: "spring" }}
            >
              <h4 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                {/* Icon uses Primary Orange */}
                <Heart
                  className={`w-6 h-6 ${PRIMARY_ORANGE_CLASS} mr-2`}
                />{" "}
                Student Focus Stats
              </h4>
              <div className="space-y-6">
                {/* StatBars use Primary Blue color */}
                <StatBar
                  label="Industry Mentorship Hours"
                  value={98}
                  color={PRIMARY_BLUE}
                />
                <StatBar
                  label="Student Satisfaction Score"
                  value={97}
                  color={PRIMARY_BLUE}
                />
                <StatBar
                  label="Average Salary Hike (Post-Course)"
                  value={45}
                  isPercent={true}
                  color={PRIMARY_BLUE}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
     {/* 4. Final CTA - Drive the decision home */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div /* CTA uses Primary Blue BG gradient */
            className={`p-12 md:p-16 bg-gradient-to-r from-[#1D71B8] to-[#1D71B8]/90 rounded-2xl text-center shadow-2xl`}
            initial={fadeIn.hidden}
            whileInView={fadeIn.visible}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
               Stop Learning. Start{" "}
              <span className="text-[#F88D1A]">Achieving.</span>
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
               Ready to leverage the NexPro advantage?
              Your high-paying tech career is just months away. 
            </p>
            <Link
      to="/courses" // 👈 replace with your actual route
      className={`inline-flex items-center px-10 py-4 border border-transparent text-xl font-bold rounded-full 
        ${PRIMARY_BLUE_CLASS} bg-white hover:bg-gray-100 transition duration-300 shadow-xl transform hover:scale-[1.05]`}
    >
      View Courses
      <ArrowRight className="w-6 h-6 ml-3" />
    </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

// Helper component for stat bar visualization (Modified to accept a color prop)
const StatBar = ({ label, value, isPercent = false, color }) => {
  // Dynamically set the text and bar color from the prop, defaulting to blue if not provided
  const textColor = color ? `text-[${color}]` : PRIMARY_BLUE_CLASS;
  const barColor = color ? `bg-[${color}]` : PRIMARY_BLUE_BG;

  return (
    <div className="text-left">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        {/* Text color is set dynamically */}
        <span className={`text-lg font-bold ${textColor}`}>
          {value}
          {isPercent ? "%" : " Hr"}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <motion.div // Bar color is set dynamically
          className={`h-2.5 rounded-full ${barColor}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.5, type: "spring" }}
          style={{ maxWidth: "100%" }}
        ></motion.div>
      </div>
    </div>
  );
};

export default WhyChooseUsPage;
