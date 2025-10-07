import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  UserPlus,
  BookOpen,
  ClipboardCheck,
  Briefcase,
  GraduationCap,
  Award,
  Users,
} from "lucide-react";

// Step labels and icons
const steps = [
  { label: "Admission", icon: UserPlus },
  { label: "Study/Course", icon: BookOpen },
  { label: "Task/Assignment", icon: ClipboardCheck },
  { label: "Project", icon: Briefcase },
  { label: "Mock Interview", icon: Users },
  { label: "Interview", icon: Award },
  { label: "Job/Placement", icon: GraduationCap },
];

const PRIMARY_COLOR = "#023270";
const SECONDARY_COLOR = "#796202";

const stepVariants = {
  initial: { scale: 1, opacity: 0.7 },
  animate: { scale: 1.1, opacity: 1, transition: { type: "spring", stiffness: 300 } },
};

const StepProcess = () => {
  const [activeStep, setActiveStep] = useState(0);
  const CurrentIcon = steps[activeStep].icon;

  return (
    <section className="py-24 bg-gradient-to-r from-[#fdfbfa] via-[#f7f3e1] to-[#f0f5ff]">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2
          className="text-4xl font-extrabold mb-12"
          style={{ color: PRIMARY_COLOR }}
        >
          Your Journey to Excellence
        </h2>
        <div className="flex flex-col items-center">

          {/* Stepper */}
          <div className="relative w-full flex flex-row items-center justify-between gap-0 mb-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isCompleted = idx < activeStep;
              const isActive = idx === activeStep;
              return (
                <div key={step.label} className="flex-1 flex flex-col items-center relative">
                  <motion.div
                    className={`flex items-center justify-center rounded-full border-4 w-14 h-14 cursor-pointer transition
                      ${
                        isCompleted
                          ? "bg-yellow-400 border-yellow-500 shadow-lg"
                          : isActive
                          ? "bg-white border-yellow-600 shadow-xl"
                          : "bg-white border-gray-300"
                      }
                    `}
                    variants={stepVariants}
                    animate={isActive ? "animate" : "initial"}
                    onClick={() => setActiveStep(idx)}
                  >
                    <Icon
                      className={`w-7 h-7 ${
                        isCompleted
                          ? "text-white"
                          : isActive
                          ? "text-yellow-600"
                          : "text-gray-400"
                      }`}
                    />
                  </motion.div>
                  <span
                    className={`mt-4 text-sm font-semibold transition
                      ${
                        isCompleted
                          ? "text-yellow-600"
                          : isActive
                          ? "text-blue-900"
                          : "text-gray-500"
                      }
                    `}
                  >
                    {step.label}
                  </span>
                  {/* Connector line (except last step) */}
                  {idx !== steps.length - 1 && (
                    <div
                      className={`absolute top-7 left-full w-full h-1 z-[-1]
                        ${isCompleted ? "bg-yellow-400" : "bg-gray-200"}
                      `}
                      style={{
                        width: "calc(100% + 16px)",
                        marginLeft: 10,
                        marginRight: 10,
                      }}
                    ></div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Description Panel */}
          <motion.div
            className="bg-white p-8 rounded-xl shadow-2xl max-w-2xl mx-auto border-l-8"
            style={{ borderColor: SECONDARY_COLOR }}
            key={activeStep}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44 }}
          >
            <div className="flex flex-col items-center gap-3">
              <CurrentIcon className="w-12 h-12 text-yellow-600 mb-3 drop-shadow" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {steps[activeStep].label}
              </h3>
              <ProcessDescription step={activeStep} />
            </div>
          </motion.div>

          {/* Step Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => setActiveStep((s) => Math.max(s - 1, 0))}
              disabled={activeStep === 0}
              className="px-6 py-2 rounded-lg bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => setActiveStep((s) => Math.min(s + 1, steps.length - 1))}
              disabled={activeStep === steps.length - 1}
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-yellow-600 to-yellow-400 text-white font-semibold shadow-md hover:from-yellow-700 hover:to-yellow-500 transition disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Custom step descriptions
function ProcessDescription({ step }) {
  const descriptions = [
    "Begin your journey by enrolling in our program. Complete your application, submit required documents, and receive your admission offer.",
    "Immerse yourself in rich learning modules, interactive classes, and in-depth study materials designed by industry experts.",
    "Test your understanding through assignments, quizzes, and receive personalized feedback from mentors.",
    "Apply your skills to a real-world project, solve business challenges, and build a portfolio that sets you apart.",
    "Polish your readiness with live mock interviews, resume workshops, and career counseling from senior professionals.",
    "Showcase your skills in real interviews at top companies, supported by our placement team and mentors.",
    "Celebrate success! Secure your new job or internship and officially become a Data Gurukul alumnus.",
  ];
  return (
    <p className="text-gray-700 text-lg leading-relaxed">{descriptions[step]}</p>
  );
}

export default StepProcess;
