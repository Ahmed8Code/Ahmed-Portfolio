import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import { PiCaretLeftBold, PiCaretRightBold } from "react-icons/pi";
import { projects } from "../data/projectsData";

const Portfolio = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const project = projects[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 1.4, duration: 0.4, ease: "easeIn" },
      }}
      className="min-h-[80vh] flex flex-col justify-center py-12 xl:px-0"
    >
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row xl:gap-[30px]">
          {/* تفاصيل المشروع (اليسار) */}
          <div className="w-full xl:w-[50%] xl:h-[460px] flex flex-col xl:justify-between order-2 xl:order-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-[25px] h-[50%]"
              >
                {/* رقم المشروع المفرغ */}
                <div className="text-7xl xl:text-8xl leading-none font-extrabold font-outfit text-transparent text-outline">
                  {project.num}
                </div>

                {/* التصنيف والعنوان */}
                <div>
                  <span className="text-accent text-sm uppercase tracking-widest font-semibold">
                    {project.category}
                  </span>
                  <h2 className="text-[36px] xl:text-[42px] font-bold font-outfit leading-none text-white mt-2">
                    {project.title}
                  </h2>
                </div>

                {/* الوصف */}
                <p className="text-white/60 font-inter">
                  {project.description}
                </p>

                {/* التقنيات المستخدمة */}
                <ul className="flex flex-wrap gap-3">
                  {project.stack.map((item, index) => (
                    <li
                      key={index}
                      className="text-sm font-medium text-accent bg-accent/10 border border-accent/30 px-3 py-1 rounded-full"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>

                {/* خط فاصل */}
                <div className="border border-white/20"></div>

                {/* أزرار Live و GitHub بحركة Mailchimp */}
                <div className="flex items-center gap-4">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    title="Live Project"
                    className="w-[60px] h-[60px] rounded-full bg-white/5 border border-white/15 flex justify-center items-center group transition-all duration-200 ease-out hover:bg-accent hover:border-accent hover:-translate-y-1.5 hover:shadow-[0_6px_0_0_#008f55] active:translate-y-0 active:shadow-none"
                  >
                    <BsArrowUpRight className="text-white text-2xl group-hover:text-primary transition-colors" />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    title="GitHub Repository"
                    className="w-[60px] h-[60px] rounded-full bg-white/5 border border-white/15 flex justify-center items-center group transition-all duration-200 ease-out hover:bg-accent hover:border-accent hover:-translate-y-1.5 hover:shadow-[0_6px_0_0_#008f55] active:translate-y-0 active:shadow-none"
                  >
                    <BsGithub className="text-white text-2xl group-hover:text-primary transition-colors" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* صورة المعاينة وأزرار السلايدر (اليمين) */}
          <div className="w-full xl:w-[50%] mb-10 xl:mb-0">
            <div className="relative h-[340px] xl:h-[460px] bg-[#232329] rounded-2xl overflow-hidden border border-white/10 flex justify-center items-center group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={project.image}
                  alt={project.title}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.3 }}
                  className="object-cover w-full h-full"
                />
              </AnimatePresence>

              {/* طبقة تظليل خفيفة */}
              <div className="absolute inset-0 bg-black/15 pointer-events-none"></div>
            </div>

            {/* أزرار التنقل بين المشاريع */}
            <div className="flex justify-between items-center mt-4">
              {/* نقاط المؤشر */}
              <div className="flex gap-2">
                {projects.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      currentIndex === idx
                        ? "w-8 bg-accent"
                        : "w-2.5 bg-white/30 hover:bg-white/60"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              {/* أزرار اليمين واليسار */}
              <div className="flex gap-3">
                <button
                  onClick={handlePrev}
                  className="bg-accent hover:bg-accent-hover text-primary w-[44px] h-[44px] rounded-lg flex justify-center items-center text-xl transition-all active:scale-90 cursor-pointer"
                  aria-label="Previous project"
                >
                  <PiCaretLeftBold />
                </button>
                <button
                  onClick={handleNext}
                  className="bg-accent hover:bg-accent-hover text-primary w-[44px] h-[44px] rounded-lg flex justify-center items-center text-xl transition-all active:scale-90 cursor-pointer"
                  aria-label="Next project"
                >
                  <PiCaretRightBold />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Portfolio;
