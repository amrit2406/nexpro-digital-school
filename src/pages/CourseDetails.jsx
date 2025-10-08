import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, Users, Code, Calendar, DollarSign,
   Award, ChevronRight, CheckCircle, Briefcase, MessageSquare, IndianRupee } from 'lucide-react';

// --- MOCK DATA (Unchanged) ---
const allCoursesData = [
  {
    id: 'digital-marketing',
    name: 'Digital Marketing Mastery',
    tagline: 'Master the art of digital marketing and launch successful campaigns.',
    category: 'Marketing',
    weeks: 14,
    liveHours: 90,
    projects: 5,
    price: '₹28,999',
    originalPrice: '₹38,999',
    mentors: 4,
    description:
      'Master SEO, PPC, social media strategy, and content creation. Launch and scale real-world campaigns from scratch.',
    curriculum: [
      { module: 'Module 1', title: 'Digital Marketing Fundamentals', content: 'Introduction to digital marketing landscape, consumer behavior, and marketing funnels.' },
      { module: 'Module 2', title: 'Search Engine Optimization (SEO)', content: 'Keyword research, on-page SEO, technical SEO, and link building strategies.' },
      { module: 'Module 3', title: 'Pay-Per-Click (PPC) Advertising', content: 'Google Ads, campaign setup, bidding strategies, and conversion tracking.' },
      { module: 'Module 4', title: 'Social Media Marketing', content: 'Content strategy, platform-specific tactics, community management, and paid social.' },
      { module: 'Module 5', title: 'Analytics and Campaign Optimization', content: 'Google Analytics, KPI tracking, A/B testing, and ROI optimization.' },
    ],
    careerOutcomes: [
      'Digital Marketing Specialist',
      'SEO Analyst',
      'PPC Specialist',
      'Social Media Manager',
    ],
  },
  {
    id: 'full-stack-dev',
    name: 'Full Stack Developer Program (MERN Stack)',
    tagline: 'Go from zero to job-ready Full Stack Engineer in 20 weeks.',
    category: 'Development',
    weeks: 20,
    liveHours: 120,
    projects: 8,
    price: '₹35,999',
    originalPrice: '₹49,999',
    mentors: 5,
    description:
      'An intensive, hands-on bootcamp focusing on the core MERN stack (MongoDB, Express, React, Node.js). Build a strong portfolio, master best practices, and gain dedicated placement support.',
    curriculum: [
      { module: 'Module 1', title: 'Foundations of Web Development', content: 'HTML5, CSS3, Flexbox, Git basics, and JavaScript fundamentals (ES6+).' },
      { module: 'Module 2', title: 'Advanced JavaScript & React', content: 'Asynchronous programming, API handling, component lifecycle, and Hooks.' },
      { module: 'Module 3', title: 'Backend with Node.js & Express', content: 'Setting up servers, RESTful APIs, middleware, and authentication/security.' },
      { module: 'Module 4', title: 'Database Management with MongoDB', content: 'NoSQL concepts, Mongoose ORM, indexing, and data modeling.' },
      { module: 'Module 5', title: 'Deployment & Capstone Projects', content: 'Cloud deployment (AWS/Netlify), testing, and final large-scale project build.' },
    ],
    careerOutcomes: [
      'Junior Full Stack Developer',
      'Frontend Specialist (React)',
      'Backend API Developer',
      'MERN Stack Engineer',
    ],
  },
  {
    id: 'frontend-dev',
    name: 'Frontend Developer Specialist',
    tagline: 'Master modern frontend development and create stunning user interfaces.',
    category: 'Development',
    weeks: 12,
    liveHours: 80,
    projects: 6,
    price: '₹22,999',
    originalPrice: '₹31,999',
    mentors: 3,
    description:
      'Deep dive into modern JavaScript, React, and performance optimization for creating stunning user interfaces.',
    curriculum: [
      { module: 'Module 1', title: 'HTML, CSS & JavaScript Fundamentals', content: 'Semantic HTML, responsive design, CSS Grid/Flexbox, and JavaScript ES6+.' },
      { module: 'Module 2', title: 'React Fundamentals', content: 'Components, state management, props, and React hooks.' },
      { module: 'Module 3', title: 'Advanced React & State Management', content: 'Context API, Redux, custom hooks, and performance optimization.' },
      { module: 'Module 4', title: 'Modern Tooling & Testing', content: 'Webpack, Babel, Jest, React Testing Library, and CI/CD pipelines.' },
      { module: 'Module 5', title: 'UI/UX Principles & Capstone Project', content: 'Design systems, accessibility, and building a complete frontend application.' },
    ],
    careerOutcomes: [
      'Frontend Developer',
      'React Developer',
      'UI Developer',
      'JavaScript Developer',
    ],
  },
  {
    id: 'python-dev',
    name: 'Python Developer Program',
    tagline: 'Learn Python for backend, data, and automation — all in one hands-on course.',
    category: 'Development',
    weeks: 16,
    liveHours: 100,
    projects: 7,
    price: '₹31,999',
    originalPrice: '₹41,999',
    mentors: 4,
    description:
      'Learn Python programming, APIs, backend development, and data manipulation through real-world projects.',
    curriculum: [
      { module: 'Module 1', title: 'Python Programming Fundamentals', content: 'Python syntax, data structures, functions, and object-oriented programming.' },
      { module: 'Module 2', title: 'Web Development with Flask/Django', content: 'Building REST APIs, routing, templates, and ORM integration.' },
      { module: 'Module 3', title: 'Data Handling with Pandas & NumPy', content: 'Data manipulation, cleaning, filtering, and numerical operations.' },
      { module: 'Module 4', title: 'Automation & Scripting', content: 'File handling, API consumption, and automating workflows using Python.' },
      { module: 'Module 5', title: 'Capstone Project & Deployment', content: 'Building and deploying a full-featured Python application.' },
    ],
    careerOutcomes: [
      'Python Developer',
      'Backend Engineer',
      'Automation Engineer',
      'Data Engineer',
    ],
  },
  {
    id: 'wordpress-dev',
    name: 'WordPress Developer Program',
    tagline: 'Build dynamic websites and custom WordPress themes from scratch.',
    category: 'Web Development',
    weeks: 10,
    liveHours: 75,
    projects: 5,
    price: '₹24,999',
    originalPrice: '₹33,999',
    mentors: 3,
    description:
      'Learn to design, develop, and deploy powerful WordPress websites. Gain hands-on experience with custom themes, plugins, and SEO optimization.',
    curriculum: [
      { module: 'Module 1', title: 'WordPress Fundamentals', content: 'Introduction to CMS, setting up WordPress locally and on hosting servers.' },
      { module: 'Module 2', title: 'Theme Customization & Page Builders', content: 'Using Elementor, Gutenberg, and custom CSS for styling.' },
      { module: 'Module 3', title: 'Plugin Development & PHP Basics', content: 'Creating custom plugins, working with hooks, filters, and PHP fundamentals.' },
      { module: 'Module 4', title: 'E-commerce with WooCommerce', content: 'Building and managing online stores, payment integration, and inventory management.' },
      { module: 'Module 5', title: 'SEO, Security & Deployment', content: 'SEO best practices, performance optimization, backups, and deploying live sites.' },
    ],
    careerOutcomes: [
      'WordPress Developer',
      'Web Designer',
      'Freelance Web Developer',
      'E-commerce Site Builder',
    ],
  },
];


// --- Define Custom Tailwind Colors (from the previous update) ---
// Primary Blue: #1D71B8
const PRIMARY_BLUE_CLASS = "text-[#1D71B8]";
const PRIMARY_BLUE_BG_CLASS = "bg-[#1D71B8]";
const PRIMARY_BLUE_HOVER_CLASS = "hover:from-[#1D71B8] hover:to-[#134978]"; // Darker blue for hover
const LIGHT_BLUE_BG_FROM_CLASS = "from-[#4A96D4]"; // Lighter Blue for gradient start

// Primary Orange: #F88D1A
const PRIMARY_ORANGE_CLASS = "text-[#F88D1A]";
// const PRIMARY_ORANGE_BG_CLASS = "bg-[#F88D1A]"; // Unused in this corrected version
// const DARK_ORANGE_TEXT_TO_CLASS = "to-[#C67015]"; // Unused in this corrected version

// Dark Blue for component gradient end
const DARK_BLUE_BG_TO_CLASS = "to-[#134978]";
// --- End Custom Colors ---

// --- Framer Motion Variants (Unchanged) ---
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

// --- Stat Block Component (Themed) ---
const StatBlock = ({ icon: Icon, value, label }) => (
    <motion.div className="text-center p-4 bg-white rounded-xl shadow-lg border-t-4 border-[#1D71B8]" variants={fadeIn}>
        <Icon className={`w-8 h-8 ${PRIMARY_BLUE_CLASS} mx-auto mb-2`} />
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-sm text-gray-600">{label}</p>
    </motion.div>
);

// --- Main Course Details Component ---
const CourseDetailsPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Curriculum'); 
  
  useEffect(() => {
    setTimeout(() => {
      const foundCourse = allCoursesData.find(c => c.id === courseId);
      setCourse(foundCourse);
      setLoading(false);
    }, 300);
  }, [courseId]);
  
  if (loading) {
    return <div className="text-center py-40">Loading Course Details...</div>;
  }
  
  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <div className="text-center max-w-2xl px-4">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Course Not Found</h1>
          <p className="text-xl text-gray-700 mb-8">The course you're looking for doesn't exist or has been moved.</p>
          <button
            onClick={() => navigate('/courses')}
            className={`px-6 py-3 ${PRIMARY_BLUE_BG_CLASS} text-white font-semibold rounded-lg hover:bg-[#134978] transition duration-300`}
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* 1. Course Header/Hero Section */}
      <section className={`pt-32 pb-16 bg-gradient-to-br ${LIGHT_BLUE_BG_FROM_CLASS} ${DARK_BLUE_BG_TO_CLASS} overflow-hidden`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div initial={fadeIn.hidden} animate={fadeIn.visible} transition={{ duration: 0.8 }}>
            <p className={`text-sm font-semibold uppercase tracking-wider ${PRIMARY_ORANGE_CLASS} mb-2`}>{course.category} Program</p>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-2">{course.name}</h1>
            <p className="text-xl text-sky-100 max-w-4xl">{course.tagline}</p>

            {/* Key Stats Row */}
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-lg font-medium">
                <span className="flex items-center">
                    <Clock className={`w-5 h-5 mr-2 ${PRIMARY_ORANGE_CLASS}`} /> {course.weeks} Weeks Intensive
                </span>
                <span className="flex items-center">
                    <Users className={`w-5 h-5 mr-2 ${PRIMARY_ORANGE_CLASS}`} /> {course.liveHours}+ Live Hours
                </span>
                <span className="flex items-center">
                    <Code className={`w-5 h-5 mr-2 ${PRIMARY_ORANGE_CLASS}`} /> {course.projects}+ Portfolio Projects
                </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Main Content: Tabs and CTA Sidebar */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
            
            {/* Left Column (2/3 width): Description & Tabs */}
            <motion.div 
                className="lg:col-span-2 space-y-12"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={staggerContainer}
            >
                {/* Short Description */}
                <motion.div variants={fadeIn}>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Course Overview</h2>
                    <p className="text-lg text-gray-700 leading-relaxed">{course.description}</p>
                </motion.div>

                {/* Stat Cards (For mobile/mid-screen views) */}
                <motion.div 
                    className="grid grid-cols-2 gap-6 lg:hidden" 
                    variants={staggerContainer}
                >
                    <StatBlock icon={Clock} value={`${course.weeks}`} label="Course Weeks" />
                    <StatBlock icon={Users} value={`${course.liveHours}+`} label="Live Hours" />
                    <StatBlock icon={Code} value={`${course.projects}+`} label="Major Projects" />
                    <StatBlock icon={MessageSquare} value={`${course.mentors}`} label="Dedicated Mentors" />
                </motion.div>


                {/* Tab Navigation */}
                <motion.div className="bg-white rounded-xl shadow-xl p-2" variants={fadeIn}>
                    <nav className="flex space-x-1" role="tablist">
                        {['Curriculum', 'Outcomes', 'Mentors'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 py-3 px-4 text-lg font-semibold rounded-lg transition-all duration-300 ${
                                    activeTab === tab
                                    ? `${PRIMARY_BLUE_BG_CLASS} text-white shadow-md`
                                    : 'text-gray-700 hover:bg-gray-100'
                                }`}
                                aria-selected={activeTab === tab}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>
                </motion.div>

                {/* Tab Content */}
                <motion.div className="space-y-6" variants={fadeIn}>
                    {activeTab === 'Curriculum' && (
                        <div className="space-y-6">
                            {course.curriculum.map((item, index) => (
                                <div key={index} className={`p-6 bg-white rounded-xl shadow-md border-l-4 border-[#F88D1A]`}>
                                    <h4 className="text-xl font-bold text-gray-900 mb-2 flex items-center">
                                        <ChevronRight className={`w-5 h-5 mr-2 ${PRIMARY_ORANGE_CLASS}`} />
                                        {item.module}: {item.title}
                                    </h4>
                                    <p className="text-gray-600 ml-7">{item.content}</p>
                                </div>
                            ))}
                        </div>
                    )}
                    
                    {activeTab === 'Outcomes' && (
                        <div className="p-8 bg-white rounded-xl shadow-xl border-t-8 border-green-500">
                            <h4 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                                <Briefcase className={`w-6 h-6 mr-2 ${PRIMARY_BLUE_CLASS}`} /> Potential Career Paths
                            </h4>
                            <p className="text-lg text-gray-700 mb-6">Graduates from this program are equipped for the following roles and more:</p>
                            <ul className="space-y-3 columns-2 text-gray-700">
                                {course.careerOutcomes.map((outcome, index) => (
                                    <li key={index} className="flex items-center font-medium">
                                        <CheckCircle className="w-5 h-5 text-green-500 mr-2 shrink-0" /> {outcome}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {activeTab === 'Mentors' && (
                        <div className={`p-8 bg-white rounded-xl shadow-xl border-t-8 border-[#1D71B8]`}>
                            <h4 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                                <Users className={`w-6 h-6 mr-2 ${PRIMARY_BLUE_CLASS}`} /> Meet Your Experts
                            </h4>
                            <p className="text-lg text-gray-700 mb-6">You will learn directly from industry professionals currently working at top companies like Microsoft, Google, and Amazon. They lead your live sessions and provide 1:1 mentorship.</p>
                            
                            {/* Placeholder for actual mentor cards */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <p className="font-semibold">Mentor A</p>
                                    <p className="text-sm text-gray-600">Senior Engineer @ Google</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <p className="font-semibold">Mentor B</p>
                                    <p className="text-sm text-gray-600">Architect @ Amazon</p>
                                </div>
                            </div>
                        </div>
                    )}
                </motion.div>
            </motion.div>

            {/* Right Column (1/3 width): Pricing and CTA Card */}
            {/* The closing tag for this motion.div was previously missing/malformed */}
            <motion.div 
                className="lg:col-span-1"
                initial={fadeIn.hidden}
                whileInView={fadeIn.visible}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.4 }}
            >
                <div className={`sticky top-24 bg-white p-8 rounded-2xl shadow-2xl border-t-8 border-[#1D71B8]`}>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Enrollment Fee (Limited Time)</h3>
                    
                    <div className="flex items-end justify-between mb-4">
                        <div className={`text-5xl font-extrabold ${PRIMARY_BLUE_CLASS}`}>{course.price}</div>
                        <p className="text-lg text-gray-500 line-through">{course.originalPrice}</p>
                    </div>

                    <div className={`mb-6 p-3 text-center bg-orange-100 ${PRIMARY_ORANGE_CLASS} font-semibold rounded-lg`}>
                        <IndianRupee className={`w-5 h-5 inline-block mr-2 ${PRIMARY_ORANGE_CLASS}`} />
                        Save {Math.round((1 - (parseFloat(course.price.replace(/[^\d.]/g, '')) / parseFloat(course.originalPrice.replace(/[^\d.]/g, '')))) * 100)}% with today's discount!
                    </div>

{/*                     <a
                        href="#enroll-form"
                        className={`group w-full flex items-center justify-center py-4 px-6 border border-transparent text-lg font-bold rounded-full text-white bg-gradient-to-r ${LIGHT_BLUE_BG_FROM_CLASS} ${PRIMARY_BLUE_BG_CLASS} ${PRIMARY_BLUE_HOVER_CLASS} transition duration-300 shadow-lg transform hover:scale-[1.02]`}
                    >
                        Secure Your Spot Now
                        <Calendar className="w-5 h-5 ml-3" />
                    </a> */}

                    <div className="mt-6 pt-4 border-t border-gray-200 space-y-3">
{/*                         <p className="flex items-center text-sm text-gray-700">
                            <CheckCircle className="w-5 h-5 text-green-500 mr-2 shrink-0" />
                            Flexible No-Cost EMI Options Available
                        </p> */}
                        <p className="flex items-center text-sm text-gray-700">
                            <CheckCircle className="w-5 h-5 text-green-500 mr-2 shrink-0" />
                            Full Placement Support Included
                        </p>
                        <p className="flex items-center text-sm text-gray-700">
                            <CheckCircle className="w-5 h-5 text-green-500 mr-2 shrink-0" />
                            Lifetime Access to Course Materials
                        </p>
                    </div>
                </div>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default CourseDetailsPage;