import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";
import {
  Clock,
  Users,
  Code,
  Calendar,
  Award,
  ChevronRight,
  CheckCircle,
  Briefcase,
  MessageSquare,
  IndianRupee,
} from "lucide-react";
import { Link } from "react-router-dom";

// --- MOCK DATA (Unchanged) ---
const allCoursesData = [
  {
  id: "python-ml",
  name: "Python + Machine Learning Program",
  tagline: "Become a proficient Python programmer and machine learning practitioner in 14 weeks.",
  category: "Development",
  weeks: 14,
  liveHours: 100,
  projects: 6,
  price: "₹24,999",
  originalPrice: "₹34,999",
  mentors: 4,
  description:
    "Learn Python programming from basics to advanced concepts, and dive into machine learning, data preprocessing, model building, and deployment using real-world datasets.",
  curriculum: [
    {
      module: "Module 1",
      title: "Python Fundamentals",
      content: "Variables, data types, control flow, functions, OOP, file handling, and Python libraries."
    },
    {
      module: "Module 2",
      title: "Data Analysis & Visualization",
      content: "Pandas, NumPy, Matplotlib, Seaborn for exploratory data analysis and visualization."
    },
    {
      module: "Module 3",
      title: "Machine Learning Basics",
      content: "Supervised and unsupervised learning, regression, classification, clustering, and model evaluation."
    },
    {
      module: "Module 4",
      title: "Advanced ML Techniques",
      content: "Decision Trees, Random Forest, SVM, KNN, feature engineering, and hyperparameter tuning."
    },
    {
      module: "Module 5",
      title: "Model Deployment & Projects",
      content: "Deploy ML models using Flask/Django APIs, and work on real-world ML projects."
    }
  ],
  careerOutcomes: [
    "Machine Learning Engineer",
    "Data Analyst",
    "Python Developer",
    "AI Specialist",
    "Data Scientist"
  ],
},
{
  id: "fullstack-laravel",
  name: "Full Stack Web Development with Laravel Program",
  tagline: "Become a job-ready Full Stack Developer specializing in PHP and Laravel in 20 weeks.",
  category: "Development",
  weeks: 20,
  liveHours: 120,
  projects: 8,
  price: "₹36,999",
  originalPrice: "₹52,999",
  mentors: 5,
  description:
    "A comprehensive full stack development program focusing on PHP, Laravel, MySQL, and modern frontend technologies. Build dynamic web applications, master MVC architecture, and learn how to deploy production-ready projects with real-world best practices.",
  curriculum: [
    {
      module: "Module 1",
      title: "Frontend Foundations",
      content: "HTML5, CSS3, JavaScript ES6+, Bootstrap, and responsive web design principles."
    },
    {
      module: "Module 2",
      title: "Advanced JavaScript & Frontend Tools",
      content: "Modern JavaScript techniques, DOM manipulation, AJAX, and using frameworks like Vue.js or React with Laravel APIs."
    },
    {
      module: "Module 3",
      title: "Backend Development with PHP & Laravel",
      content: "Laravel fundamentals, routing, controllers, Blade templates, middleware, authentication, and RESTful APIs."
    },
    {
      module: "Module 4",
      title: "Database Management with MySQL",
      content: "Database design, migrations, Eloquent ORM, relationships, and query optimization."
    },
    {
      module: "Module 5",
      title: "Testing, Version Control & Deployment",
      content: "Unit testing with PHPUnit, Git & GitHub workflows, environment management, and cloud deployment using Laravel Forge or DigitalOcean."
    },
    {
      module: "Module 6",
      title: "Capstone Project",
      content: "Build a complete full stack web application using Laravel and frontend frameworks — including authentication, APIs, and database integration."
    }
  ],
  careerOutcomes: [
    "Full Stack Web Developer (PHP/Laravel)",
    "Backend Developer (Laravel)",
    "Frontend Developer (JavaScript/Vue/React)",
    "Web Application Engineer",
    "Software Developer (LAMP Stack)"
  ],
},
{
  id: "mern-stack",
  name: "MERN Stack Developer Program",
  tagline: "Become a full stack JavaScript developer with MERN technologies in 14 weeks.",
  category: "Development",
  weeks: 14,
  liveHours: 110,
  projects: 6,
  price: "₹26,999",
  originalPrice: "₹37,999",
  mentors: 4,
  description:
    "Master MongoDB, Express.js, React, and Node.js to build dynamic, end-to-end web applications with seamless integration between front-end and back-end.",
  curriculum: [
    {
      module: "Module 1",
      title: "Frontend with React",
      content: "JSX, components, state, props, hooks, routing, and Redux for state management."
    },
    {
      module: "Module 2",
      title: "Backend with Node & Express",
      content: "Express routing, middleware, REST APIs, authentication, and server-side logic."
    },
    {
      module: "Module 3",
      title: "Database with MongoDB",
      content: "MongoDB CRUD operations, Mongoose ORM, data modeling, and query optimization."
    },
    {
      module: "Module 4",
      title: "Full Stack Project Development",
      content: "Integrate frontend and backend, implement authentication, APIs, and deploy full-stack applications."
    }
  ],
  careerOutcomes: [
    "Full Stack Web Developer",
    "MERN Stack Developer",
    "Frontend Developer (React)",
    "Backend Developer (Node.js)",
    "Web Application Engineer"
  ],
},
{
  id: "iot",
  name: "Internet of Things (IoT) Program",
  tagline: "Learn IoT fundamentals and create smart connected devices in 12 weeks.",
  category: "Technology",
  weeks: 12,
  liveHours: 80,
  projects: 5,
  price: "₹23,999",
  originalPrice: "₹33,999",
  mentors: 3,
  description:
    "Learn IoT fundamentals, sensor integration, microcontroller programming, and cloud-based IoT data management to create innovative connected systems.",
  curriculum: [
    {
      module: "Module 1",
      title: "IoT Basics & Hardware",
      content: "Introduction to IoT, sensors, actuators, microcontrollers (Arduino/Raspberry Pi)."
    },
    {
      module: "Module 2",
      title: "IoT Communication Protocols",
      content: "MQTT, HTTP, CoAP, and integrating devices with cloud services."
    },
    {
      module: "Module 3",
      title: "Data Collection & Analysis",
      content: "Collect, process, and visualize IoT data using Python and cloud platforms."
    },
    {
      module: "Module 4",
      title: "IoT Projects",
      content: "Build smart home, environmental monitoring, or wearable IoT projects."
    }
  ],
  careerOutcomes: [
    "IoT Developer",
    "Embedded Systems Engineer",
    "Hardware-Software Integration Specialist",
    "IoT Solutions Architect",
    "Automation Engineer"
  ],
},
{
  id: "dbms",
  name: "Database Management System (DBMS) Program",
  tagline: "Master databases, SQL, and data design principles in 10 weeks.",
  category: "Development",
  weeks: 10,
  liveHours: 60,
  projects: 4,
  price: "₹19,999",
  originalPrice: "₹27,999",
  mentors: 2,
  description:
    "Understand relational database concepts, SQL, normalization, and real-world database design to manage and optimize large-scale data systems.",
  curriculum: [
    {
      module: "Module 1",
      title: "DBMS Fundamentals",
      content: "Introduction to databases, ER diagrams, relational models, and normalization."
    },
    {
      module: "Module 2",
      title: "SQL Programming",
      content: "Queries, joins, subqueries, indexes, transactions, and stored procedures."
    },
    {
      module: "Module 3",
      title: "Database Design & Optimization",
      content: "Schema design, indexing, query optimization, and performance tuning."
    },
    {
      module: "Module 4",
      title: "DBMS Projects",
      content: "Develop real-world applications with robust database integration."
    }
  ],
  careerOutcomes: [
    "Database Administrator (DBA)",
    "Data Analyst",
    "Backend Developer",
    "Data Engineer",
    "Software Developer"
  ],
},
{
  id: "server-management",
  name: "Server Management & Administration Program",
  tagline: "Learn to manage servers, cloud systems, and deployments in 12 weeks.",
  category: "IT Infrastructure",
  weeks: 12,
  liveHours: 70,
  projects: 4,
  price: "₹22,499",
  originalPrice: "₹31,999",
  mentors: 3,
  description:
    "Gain hands-on experience with Linux servers, cloud deployments, security hardening, and performance monitoring for robust system management.",
  curriculum: [
    {
      module: "Module 1",
      title: "Linux Server Administration",
      content: "Linux fundamentals, file system, permissions, users, and shell scripting."
    },
    {
      module: "Module 2",
      title: "Networking & Security",
      content: "IP configuration, firewalls, SSH, SSL, and server hardening techniques."
    },
    {
      module: "Module 3",
      title: "Cloud Server Management",
      content: "Deploy applications on AWS, DigitalOcean, or other cloud providers."
    },
    {
      module: "Module 4",
      title: "Server Monitoring & Backup",
      content: "Monitor server performance, logs, and implement backup & recovery strategies."
    }
  ],
  careerOutcomes: [
    "System Administrator",
    "Server Administrator",
    "Cloud Engineer",
    "DevOps Engineer",
    "IT Infrastructure Specialist"
  ],
},
{
  id: "devops",
  name: "DevOps Engineering Program",
  tagline: "Streamline software delivery with DevOps tools and practices in 14 weeks.",
  category: "Development",
  weeks: 14,
  liveHours: 90,
  projects: 5,
  price: "₹28,999",
  originalPrice: "₹40,999",
  mentors: 4,
  description:
    "Master CI/CD pipelines, Docker, Kubernetes, Jenkins, and cloud automation to streamline development workflows and improve deployment efficiency.",
  curriculum: [
    {
      module: "Module 1",
      title: "DevOps Fundamentals",
      content: "Introduction to DevOps culture, lifecycle, and agile practices."
    },
    {
      module: "Module 2",
      title: "Version Control & CI/CD",
      content: "Git, GitHub workflows, Jenkins pipelines, and continuous integration."
    },
    {
      module: "Module 3",
      title: "Containerization & Orchestration",
      content: "Docker containers, Kubernetes clusters, and deployment automation."
    },
    {
      module: "Module 4",
      title: "Monitoring & Cloud Infrastructure",
      content: "Implement cloud deployments, monitoring, logging, and infrastructure as code."
    }
  ],
  careerOutcomes: [
    "DevOps Engineer",
    "Cloud Engineer",
    "Automation Specialist",
    "Release Manager",
    "Site Reliability Engineer"
  ],
},
{
  id: "java-springboot",
  name: "Java (Core + Advanced) + Spring Boot Program",
  tagline: "Become a professional Java developer with Spring Boot expertise in 14 weeks.",
  category: "Development",
  weeks: 14,
  liveHours: 100,
  projects: 6,
  price: "₹25,999",
  originalPrice: "₹36,999",
  mentors: 4,
  description:
    "Build enterprise-grade applications using Java, OOP, JDBC, Hibernate, and Spring Boot. Learn REST APIs, backend development best practices, and deploy production-ready projects.",
  curriculum: [
    {
      module: "Module 1",
      title: "Java Fundamentals",
      content: "OOP concepts, data types, collections, exception handling, and file I/O."
    },
    {
      module: "Module 2",
      title: "Advanced Java & JDBC",
      content: "Generics, multithreading, networking, JDBC, and database integration."
    },
    {
      module: "Module 3",
      title: "Spring Boot Framework",
      content: "Dependency Injection, REST APIs, MVC architecture, security, and Spring Data JPA."
    },
    {
      module: "Module 4",
      title: "Project & Deployment",
      content: "Build enterprise-grade applications and deploy to cloud or on-premise servers."
    }
  ],
  careerOutcomes: [
    "Java Developer",
    "Backend Developer",
    "Spring Boot Developer",
    "Software Engineer",
    "Full Stack Developer (Java Stack)"
  ],
},
{
  id: "frontend",
  name: "Frontend Developer Program",
  tagline: "Master modern frontend technologies and build stunning web interfaces in 12 weeks.",
  category: "Development",
  weeks: 12,
  liveHours: 80,
  projects: 5,
  price: "₹22,999",
  originalPrice: "₹31,999",
  mentors: 3,
  description:
    "Master HTML, CSS, JavaScript, and React to create responsive, high-performance user interfaces for dynamic web applications.",
  curriculum: [
    {
      module: "Module 1",
      title: "Frontend Basics",
      content: "HTML5, CSS3, responsive design, and CSS frameworks like Bootstrap."
    },
    {
      module: "Module 2",
      title: "JavaScript Essentials",
      content: "ES6+, DOM manipulation, events, and asynchronous programming."
    },
    {
      module: "Module 3",
      title: "React & Frontend Tools",
      content: "Components, state, props, hooks, routing, Redux, and project building."
    },
    {
      module: "Module 4",
      title: "Capstone Project",
      content: "Develop a complete responsive web application integrating frontend best practices."
    }
  ],
  careerOutcomes: [
    "Frontend Developer",
    "React Developer",
    "UI Engineer",
    "Web Application Developer",
    "Software Developer"
  ],
},
{
  id: "office-productivity",
  name: "Office Productivity Program",
  tagline: "Enhance your workplace efficiency with essential office tools in 8 weeks.",
  category: "Productivity",
  weeks: 8,
  liveHours: 50,
  projects: 3,
  price: "₹14,999",
  originalPrice: "₹21,999",
  mentors: 2,
  description:
    "Boost your workplace efficiency by mastering Excel, PowerPoint, Word, and other office tools for professional reporting, automation, and presentations.",
  curriculum: [
    {
      module: "Module 1",
      title: "Microsoft Excel",
      content: "Formulas, pivot tables, charts, and data analysis techniques."
    },
    {
      module: "Module 2",
      title: "Microsoft Word & PowerPoint",
      content: "Document formatting, templates, presentations, and professional designs."
    },
    {
      module: "Module 3",
      title: "Productivity Tools & Automation",
      content: "Time management tools, macros, and automating repetitive tasks."
    }
  ],
  careerOutcomes: [
    "Office Administrator",
    "Data Analyst",
    "Executive Assistant",
    "Business Operations Specialist",
    "Productivity Consultant"
  ],
},
{
  id: "sales-training",
  name: "Sales Training & Communication Program",
  tagline: "Boost your sales skills and communication strategies in 10 weeks.",
  category: "Business",
  weeks: 10,
  liveHours: 60,
  projects: 3,
  price: "₹17,999",
  originalPrice: "₹25,999",
  mentors: 2,
  description:
    "Develop persuasive communication, lead conversion, and negotiation skills to excel in modern sales environments.",
  curriculum: [
    {
      module: "Module 1",
      title: "Sales Fundamentals",
      content: "Understanding sales process, lead generation, and prospecting techniques."
    },
    {
      module: "Module 2",
      title: "Communication & Negotiation",
      content: "Effective communication, persuasion, and closing deals successfully."
    },
    {
      module: "Module 3",
      title: "Sales Strategies & Projects",
      content: "Develop sales campaigns and execute client engagement strategies."
    }
  ],
  careerOutcomes: [
    "Sales Executive",
    "Business Development Manager",
    "Account Manager",
    "Client Relationship Manager",
    "Sales Consultant"
  ],
},
{
  id: "app-development-flutter",
  name: "App Development (Flutter) Program",
  tagline: "Build cross-platform mobile applications using Flutter in 12 weeks.",
  category: "Development",
  weeks: 12,
  liveHours: 80,
  projects: 5,
  price: "₹24,999",
  originalPrice: "₹34,999",
  mentors: 3,
  description:
    "Learn to build cross-platform mobile applications using Flutter and Dart with smooth UI, API integration, and real-time functionality.",
  curriculum: [
    {
      module: "Module 1",
      title: "Flutter Basics",
      content: "Dart programming, widgets, layout design, and state management."
    },
    {
      module: "Module 2",
      title: "Intermediate Flutter",
      content: "Navigation, REST APIs, local storage, and Firebase integration."
    },
    {
      module: "Module 3",
      title: "Advanced Flutter & Projects",
      content: "Animations, custom widgets, and build two real-world mobile apps."
    }
  ],
  careerOutcomes: [
    "Mobile App Developer",
    "Flutter Developer",
    "Cross-Platform App Developer",
    "UI/UX App Designer",
    "Software Engineer"
  ],
},
{
  id: "wordpress-development",
  name: "WordPress Development Program",
  tagline: "Create professional websites using WordPress in 10 weeks.",
  category: "Development",
  weeks: 10,
  liveHours: 60,
  projects: 4,
  price: "₹18,999",
  originalPrice: "₹26,999",
  mentors: 2,
  description:
    "Create professional websites using WordPress, custom themes, plugins, and SEO optimization to deliver high-performance web solutions.",
  curriculum: [
    {
      module: "Module 1",
      title: "WordPress Basics",
      content: "Installation, configuration, themes, and plugins."
    },
    {
      module: "Module 2",
      title: "Custom Development",
      content: "Custom themes, child themes, PHP integration, and plugin development."
    },
    {
      module: "Module 3",
      title: "SEO & Deployment",
      content: "Search engine optimization, performance optimization, and website deployment."
    }
  ],
  careerOutcomes: [
    "WordPress Developer",
    "Web Designer",
    "Frontend Developer",
    "Website Administrator",
    "Freelance Web Developer"
  ],
},
{
  id: "digital-marketing",
  name: "Digital Marketing Program",
  tagline: "Grow businesses with SEO, social media, and online marketing strategies in 10 weeks.",
  category: "Marketing",
  weeks: 10,
  liveHours: 60,
  projects: 4,
  price: "₹21,999",
  originalPrice: "₹30,999",
  mentors: 3,
  description:
    "Master SEO, Google Ads, social media strategy, and analytics to grow businesses through effective digital marketing campaigns.",
  curriculum: [
    {
      module: "Module 1",
      title: "SEO & SEM",
      content: "On-page SEO, off-page SEO, keyword research, and Google Ads campaigns."
    },
    {
      module: "Module 2",
      title: "Social Media Marketing",
      content: "Facebook, Instagram, LinkedIn, and other platforms for engagement and conversions."
    },
    {
      module: "Module 3",
      title: "Analytics & Campaigns",
      content: "Track campaigns, Google Analytics, email marketing, and performance reporting."
    }
  ],
  careerOutcomes: [
    "Digital Marketing Specialist",
    "SEO Analyst",
    "Social Media Manager",
    "Content Marketing Executive",
    "Performance Marketing Manager"
  ],
},

];

// --- Define Custom Tailwind Colors ---
const PRIMARY_BLUE_CLASS = "text-[#1D71B8]";
const PRIMARY_BLUE_BG_CLASS = "bg-[#1D71B8]";
const PRIMARY_BLUE_HOVER_CLASS = "hover:from-[#1D71B8] hover:to-[#134978]";
const LIGHT_BLUE_BG_FROM_CLASS = "from-[#4A96D4]";
const PRIMARY_ORANGE_CLASS = "text-[#F88D1A]";
const DARK_BLUE_BG_TO_CLASS = "to-[#134978]";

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
  visible: { transition: { staggerChildren: 0.1 } },
};

// --- Stat Block Component ---
const StatBlock = ({ icon: Icon, value, label }) => (
  <motion.div
    className="text-center p-6 bg-white rounded-xl shadow-lg border-t-4 border-[#1D71B8] hover:shadow-xl transition-shadow duration-300"
    variants={fadeIn}
    whileHover={{ y: -5 }}
  >
    <Icon className={`w-10 h-10 ${PRIMARY_BLUE_CLASS} mx-auto mb-3`} />
    <p className="text-3xl font-bold text-gray-900">{value}</p>
    <p className="text-sm text-gray-600 mt-1">{label}</p>
  </motion.div>
);

// --- Main Course Details Component ---
const CourseDetailsPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Curriculum");

  useEffect(() => {
    setTimeout(() => {
      const foundCourse = allCoursesData.find((c) => c.id === courseId);
      setCourse(foundCourse);
      setLoading(false);
    }, 300);
  }, [courseId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-t-4 border-[#1D71B8] border-solid rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-xl font-medium text-gray-700">
            Loading Course Details...
          </p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <div className="text-center max-w-2xl px-4">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Course Not Found
          </h1>
          <p className="text-xl text-gray-700 mb-8">
            The course you're looking for doesn't exist or has been moved.
          </p>
          <button
            onClick={() => navigate("/courses")}
            className={`px-6 py-3 ${PRIMARY_BLUE_BG_CLASS} text-white font-semibold rounded-lg hover:bg-[#134978] transition duration-300 shadow-lg`}
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* 1. Course Header/Hero Section */}
      <section
        className={`pt-32 pb-20 bg-gradient-to-br ${LIGHT_BLUE_BG_FROM_CLASS} ${DARK_BLUE_BG_TO_CLASS} overflow-hidden relative`}
      >
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white relative z-10">
          <motion.div
            initial={fadeIn.hidden}
            animate={fadeIn.visible}
            transition={{ duration: 0.8 }}
          >
            <p
              className={`text-sm font-semibold uppercase tracking-wider ${PRIMARY_ORANGE_CLASS} mb-2`}
            >
              {course.category} Program
            </p>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
              {course.name}
            </h1>
            <p className="text-xl text-sky-100 max-w-4xl mb-8">
              {course.tagline}
            </p>

            {/* Key Stats Row */}
            <div className="flex flex-wrap gap-6 text-lg font-medium">
              <span className="flex items-center bg-blue-900/30 px-4 py-2 rounded-full">
                <Clock className={`w-5 h-5 mr-2 ${PRIMARY_ORANGE_CLASS}`} />
                {course.weeks} Weeks Intensive
              </span>
              <span className="flex items-center bg-blue-900/30 px-4 py-2 rounded-full">
                <Users className={`w-5 h-5 mr-2 ${PRIMARY_ORANGE_CLASS}`} />
                {course.liveHours}+ Live Hours
              </span>
              <span className="flex items-center bg-blue-900/30 px-4 py-2 rounded-full">
                <Code className={`w-5 h-5 mr-2 ${PRIMARY_ORANGE_CLASS}`} />
                {course.projects}+ Portfolio Projects
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Left Column (Full width now) */}
            <motion.div
              className="lg:col-span-3 space-y-12"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
            >
              {/* Short Description */}
              <motion.div
                variants={fadeIn}
                className="bg-white p-8 rounded-2xl shadow-lg"
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Course Overview
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {course.description}
                </p>
              </motion.div>

              {/* Stats Section */}
              <motion.div variants={staggerContainer}>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Program Highlights
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <StatBlock
                    icon={Clock}
                    value={`${course.weeks}`}
                    label="Course Weeks"
                  />
                  <StatBlock
                    icon={Users}
                    value={`${course.liveHours}+`}
                    label="Live Hours"
                  />
                  <StatBlock
                    icon={Code}
                    value={`${course.projects}+`}
                    label="Major Projects"
                  />
                  <StatBlock
                    icon={MessageSquare}
                    value={`${course.mentors}`}
                    label="Dedicated Mentors"
                  />
                </div>
              </motion.div>

              {/* Tab Navigation */}
              <motion.div variants={fadeIn}>
                <div className="bg-white rounded-xl shadow-xl p-2">
                  <nav className="flex space-x-1" role="tablist">
                    {["Curriculum", "Outcomes", "Mentors"].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-3 px-4 text-lg font-semibold rounded-lg transition-all duration-300 ${
                          activeTab === tab
                            ? `${PRIMARY_BLUE_BG_CLASS} text-white shadow-md`
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                        aria-selected={activeTab === tab}
                      >
                        {tab}
                      </button>
                    ))}
                  </nav>
                </div>
              </motion.div>

              {/* Tab Content */}
              <motion.div className="space-y-6" variants={fadeIn}>
                {activeTab === "Curriculum" && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      What You'll Learn
                    </h3>
                    {course.curriculum.map((item, index) => (
                      <motion.div
                        key={index}
                        className={`p-6 bg-white rounded-xl shadow-md border-l-4 border-[#F88D1A] hover:shadow-lg transition-shadow duration-300`}
                        whileHover={{ x: 5 }}
                      >
                        <h4 className="text-xl font-bold text-gray-900 mb-2 flex items-center">
                          <ChevronRight
                            className={`w-5 h-5 mr-2 ${PRIMARY_ORANGE_CLASS}`}
                          />
                          {item.module}: {item.title}
                        </h4>
                        <p className="text-gray-600 ml-7">{item.content}</p>
                      </motion.div>
                    ))}
                  </div>
                )}

                {activeTab === "Outcomes" && (
                  <div className="p-8 bg-white rounded-xl shadow-xl border-t-8 border-green-500">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                      <Briefcase
                        className={`w-6 h-6 mr-2 ${PRIMARY_BLUE_CLASS}`}
                      />
                      Potential Career Paths
                    </h4>
                    <p className="text-lg text-gray-700 mb-6">
                      Graduates from this program are equipped for the following
                      roles and more:
                    </p>
                    <ul className="space-y-3 columns-1 md:columns-2 text-gray-700">
                      {course.careerOutcomes.map((outcome, index) => (
                        <li
                          key={index}
                          className="flex items-center font-medium p-3 bg-green-50 rounded-lg"
                        >
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2 shrink-0" />
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === "Mentors" && (
                  <div
                    className={`p-8 bg-white rounded-xl shadow-xl border-t-8 border-[#1D71B8]`}
                  >
                    <h4 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                      <Users className={`w-6 h-6 mr-2 ${PRIMARY_BLUE_CLASS}`} />
                      Meet Your Experts
                    </h4>
                    <p className="text-lg text-gray-700 mb-6">
                      You will learn directly from industry professionals
                      currently working at top companies like Microsoft, Google,
                      and Amazon. They lead your live sessions and provide 1:1
                      mentorship.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-md transition-shadow duration-300">
                        <div className="flex items-center mb-4">
                          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                            <Award
                              className={`w-6 h-6 ${PRIMARY_BLUE_CLASS}`}
                            />
                          </div>
                          <div className="ml-4">
                            <p className="font-semibold text-lg">Mentor A</p>
                            <p className="text-sm text-gray-600">
                              Senior Engineer @ Google
                            </p>
                          </div>
                        </div>
                        <p className="text-gray-700">
                          10+ years of experience in full-stack development and
                          cloud architecture.
                        </p>
                      </div>
                      <div className="p-6 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-md transition-shadow duration-300">
                        <div className="flex items-center mb-4">
                          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                            <Award
                              className={`w-6 h-6 ${PRIMARY_BLUE_CLASS}`}
                            />
                          </div>
                          <div className="ml-4">
                            <p className="font-semibold text-lg">Mentor B</p>
                            <p className="text-sm text-gray-600">
                              Architect @ Amazon
                            </p>
                          </div>
                        </div>
                        <p className="text-gray-700">
                          Expert in scalable systems design and microservices
                          architecture.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Call to Action Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={fadeIn.hidden}
            whileInView={fadeIn.visible}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-2xl shadow-xl"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Career?
            </h3>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              Join thousands of successful graduates who have launched their
              careers in tech.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/contact"
                className={`
                px-8 py-4 ${PRIMARY_BLUE_BG_CLASS}
                text-white font-bold rounded-lg
                hover:bg-[#134978] transition duration-300 shadow-lg
                text-center
              `}
              >
                Enroll Now
              </Link>

              <Link
                to="/courses"
                className={`
                px-8 py-4 bg-white text-[#1D71B8]
                font-bold rounded-lg border-2 border-[#1D71B8]
                hover:bg-blue-50 transition duration-300
                text-center
              `}
              >
                Explore Courses
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetailsPage;
