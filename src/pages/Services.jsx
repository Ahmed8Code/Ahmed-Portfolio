import { BsArrowDownRight } from "react-icons/bs";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    title: "Web Development",
    description:
      "Building fast, responsive, and scalable web applications using React, Tailwind CSS, and modern JavaScript.",
    href: "/work",
  },
  {
    num: "02",
    title: "UI/UX Design",
    description:
      "Designing clean, intuitive, and user-centered interfaces with smooth micro-interactions and dark-mode aesthetics.",
    href: "/work",
  },
  {
    num: "03",
    title: "Themes & VS Code Extensions",
    description:
      "Crafting custom color themes and productivity extensions tailored for developers and modern coding workflows.",
    href: "/work",
  },
  {
    num: "04",
    title: "Tech Blogging",
    description:
      "Writing clear, practical tutorials and deep-dive articles on frontend architecture, React patterns, and dev tools.",
    href: "/contact",
  },
];

const Services = () => {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { delay: 1.4, duration: 0.4, ease: "easeIn" },
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-[60px]"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="flex-1 flex flex-col justify-center gap-6 group"
            >
              {/* الصف العلوي: الرقم + زر السهم */}
              <div className="w-full flex justify-between items-center">
                <div className="text-5xl font-extrabold font-outfit text-transparent text-outline text-outline-hover transition-all duration-500">
                  {service.num}
                </div>

                <Link
                  to={service.href}
                  className="w-[70px] h-[70px] rounded-full bg-white group-hover:bg-accent transition-all duration-500 flex justify-center items-center hover:-rotate-45"
                >
                  <BsArrowDownRight className="text-primary text-3xl" />
                </Link>
              </div>

              {/* عنوان الخدمة */}
              <h2 className="text-[36px] xl:text-[42px] font-bold font-outfit leading-none text-white group-hover:text-accent transition-all duration-500">
                {service.title}
              </h2>

              {/* وصف الخدمة */}
              <p className="text-white/60 font-inter">{service.description}</p>

              {/* الخط السفلي الفاصل */}
              <div className="border-b border-white/20 w-full"></div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
