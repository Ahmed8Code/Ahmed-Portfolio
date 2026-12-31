import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaReact,
  FaFigma,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";
import { SiTailwindcss, SiTypescript } from "react-icons/si";
import { VscVscode } from 'react-icons/vsc';

const about = {
  title: "About me",
  description:
    "Passionate Frontend Developer, UI/UX Designer, and Rally enthusiast based in Jeddah. I love building sleek interfaces, custom themes, and developer tools.",
  info: [
    { fieldName: "Name", fieldValue: "Ahmed" },
    { fieldName: "Experience", fieldValue: "4+ Years" },
    { fieldName: "Location", fieldValue: "Jeddah, Saudi Arabia" },
    { fieldName: "Languages", fieldValue: "Arabic, English" },
    { fieldName: "Freelance", fieldValue: "Available" },
    { fieldName: "Email", fieldValue: "ahmed@example.com" },
  ],
};

const experience = {
  title: "My experience",
  description:
    "Over the past years, I have worked on modern web apps, custom UI libraries, and open-source VS Code themes and extensions.",
  items: [
    {
      company: "Freelance & Open Source",
      position: "Frontend & Extension Developer",
      duration: "2023 - Present",
    },
    {
      company: "Creative Digital Studio",
      position: "React Frontend Developer",
      duration: "2022 - 2023",
    },
    {
      company: "Tech Blog & Community",
      position: "Technical Writer & Blogger",
      duration: "2021 - Present",
    },
    {
      company: "WRC Rally Modding Team",
      position: "Co-Founder & Web Lead",
      duration: "2022 - Present",
    },
  ],
};

const education = {
  title: "My education",
  description:
    "Continuous learning through academic studies, specialized frontend bootcamps, and hands-on UI/UX design courses.",
  items: [
    {
      institution: "Frontend Masters & Online Courses",
      degree: "Advanced React & Architecture",
      duration: "2024",
    },
    {
      institution: "UI/UX Design Bootcamp",
      degree: "Certified Product & Interface Designer",
      duration: "2023",
    },
    {
      institution: "University / Tech Institute",
      degree: "Computer Science & Web Technologies",
      duration: "2020 - 2023",
    },
  ],
};

const skills = {
  title: "My skills",
  description:
    "The core technologies, frameworks, and tools I use daily to bring digital ideas to life.",
  skillList: [
    { icon: <FaReact />, name: "React.js" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS" },
    { icon: <FaJs />, name: "JavaScript (ES6+)" },
    { icon: <SiTypescript />, name: "TypeScript" },
    { icon: <FaHtml5 />, name: "HTML 5" },
    { icon: <FaCss3 />, name: "CSS 3" },
    { icon: <VscVscode />, name: "VS Code Extensions" },
    { icon: <FaFigma />, name: "Figma UI/UX" },
    { icon: <FaNodeJs />, name: "Node.js" },
    { icon: <FaGitAlt />, name: "Git & GitHub" },
  ],
};

const tabs = [
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About me" },
];

const Resume = () => {
  const [activeTab, setActiveTab] = useState("experience");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 1.4, duration: 0.4, ease: "easeIn" },
      }}
      className="min-h-[80vh] flex items-center justify-center py-12 xl:py-0"
    >
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row gap-[60px]">
          {/* Tabs Menu */}
          <div className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-4">
            <h2 className="text-4xl font-bold font-outfit mb-2 text-center xl:text-left">
              Why hire me<span className="text-accent">?</span>
            </h2>
            <p className="text-white/60 font-inter text-center xl:text-left mb-4">
              Explore my journey, technical stack, and background in web
              development and design.
            </p>

            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full py-3.5 px-6 rounded-lg font-semibold text-center transition-all duration-300 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-accent text-primary shadow-[0_4px_0_0_#008f55] -translate-y-0.5"
                    : "bg-[#27272c] text-white hover:bg-[#323238]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-[70vh] w-full">
            <AnimatePresence mode="wait">
              {activeTab === "experience" && (
                <motion.div
                  key="experience"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col gap-[30px] text-center xl:text-left"
                >
                  <h3 className="text-4xl font-bold font-outfit">
                    {experience.title}
                  </h3>
                  <p className="max-w-[600px] text-white/60 font-inter mx-auto xl:mx-0">
                    {experience.description}
                  </p>
                  <div className="h-[400px] overflow-y-auto pr-2">
                    <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                      {experience.items.map((item, index) => (
                        <li
                          key={index}
                          className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1 border border-transparent hover:border-accent/40 transition-all"
                        >
                          <span className="text-accent font-medium">
                            {item.duration}
                          </span>
                          <h4 className="text-xl font-outfit font-semibold max-w-[260px] min-h-[60px] flex items-center">
                            {item.position}
                          </h4>
                          <div className="flex items-center gap-3">
                            <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                            <p className="text-white/60 text-sm">
                              {item.company}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}

              {activeTab === "education" && (
                <motion.div
                  key="education"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col gap-[30px] text-center xl:text-left"
                >
                  <h3 className="text-4xl font-bold font-outfit">
                    {education.title}
                  </h3>
                  <p className="max-w-[600px] text-white/60 font-inter mx-auto xl:mx-0">
                    {education.description}
                  </p>
                  <div className="h-[400px] overflow-y-auto pr-2">
                    <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                      {education.items.map((item, index) => (
                        <li
                          key={index}
                          className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1 border border-transparent hover:border-accent/40 transition-all"
                        >
                          <span className="text-accent font-medium">
                            {item.duration}
                          </span>
                          <h4 className="text-xl font-outfit font-semibold max-w-[260px] min-h-[60px] flex items-center">
                            {item.degree}
                          </h4>
                          <div className="flex items-center gap-3">
                            <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                            <p className="text-white/60 text-sm">
                              {item.institution}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}

              {activeTab === "skills" && (
                <motion.div
                  key="skills"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col gap-[30px]"
                >
                  <div className="flex flex-col gap-[30px] text-center xl:text-left">
                    <h3 className="text-4xl font-bold font-outfit">
                      {skills.title}
                    </h3>
                    <p className="max-w-[600px] text-white/60 font-inter mx-auto xl:mx-0">
                      {skills.description}
                    </p>
                  </div>
                  <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 xl:gap-[30px]">
                    {skills.skillList.map((skill, index) => (
                      <li key={index} className="relative group">
                        <div className="w-full h-[150px] bg-[#232329] rounded-xl flex justify-center items-center text-6xl group-hover:text-accent transition-all duration-300 border border-transparent group-hover:border-accent/40">
                          {skill.icon}
                        </div>
                        <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-white px-3 py-1 text-xs font-bold text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100 shadow-lg">
                          {skill.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {activeTab === "about" && (
                <motion.div
                  key="about"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col gap-[30px] text-center xl:text-left"
                >
                  <h3 className="text-4xl font-bold font-outfit">
                    {about.title}
                  </h3>
                  <p className="max-w-[600px] text-white/60 font-inter mx-auto xl:mx-0">
                    {about.description}
                  </p>
                  <ul className="grid grid-cols-1 xl:grid-cols-2 gap-y-6 max-w-[620px] mx-auto xl:mx-0">
                    {about.info.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-center justify-center xl:justify-start gap-4"
                      >
                        <span className="text-white/60">{item.fieldName}:</span>
                        <span className="text-xl font-medium">
                          {item.fieldValue}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Resume;
