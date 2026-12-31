import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "home", path: "/" },
  { name: "services", path: "/services" },
  { name: "resume", path: "/resume" },
  { name: "work", path: "/work" },
  { name: "contact", path: "/contact" },
];

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* زر القائمة المتحول (Morphing Hamburger to X) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-[60] flex flex-col justify-center items-center w-9 h-9 gap-1.5 cursor-pointer"
        aria-label="Toggle menu"
      >
        {/* الخط العلوي */}
        <motion.span
          animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="block h-0.5 w-7 bg-accent rounded-full origin-center"
        />
        {/* الخط الأوسط */}
        <motion.span
          animate={isOpen ? { opacity: 0, x: 10 } : { opacity: 1, x: 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="block h-0.5 w-5 bg-accent rounded-full self-end"
        />
        {/* الخط السفلي */}
        <motion.span
          animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="block h-0.5 w-7 bg-accent rounded-full origin-center"
        />
      </button>

      {/* القائمة الجانبية */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* خلفية معتمة */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40"
            />

            {/* لوحة القائمة المنبثقة */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
              className="fixed top-0 right-0 h-full w-3/4 max-w-sm bg-primary border-l border-white/10 p-8 pt-24 z-50 flex flex-col justify-between shadow-2xl"
            >
              {/* اللوقو داخل القائمة */}
              <div className="my-6 text-center text-2xl">
                <Link to="/" onClick={() => setIsOpen(false)}>
                  <h1 className="text-4xl font-semibold font-outfit">
                    Ahmed<span className="text-accent">.</span>
                  </h1>
                </Link>
              </div>

              {/* روابط الصفحات */}
              <nav className="flex flex-col justify-center items-center gap-6 mb-auto">
                {links.map((link, index) => (
                  <NavLink
                    key={index}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `text-xl capitalize transition-all hover:text-accent ${
                        isActive
                          ? "text-accent border-b-2 border-accent font-semibold"
                          : "text-white"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </nav>

              {/* زر Hire me بنفس حركة Mailchimp */}
              <div className="flex justify-center mt-8">
                <Link to="/contact" onClick={() => setIsOpen(false)}>
                  <button className="rounded-full border border-accent bg-accent px-8 py-2.5 font-semibold text-primary transition-all duration-200 ease-out hover:-translate-y-1.5 hover:shadow-[0_6px_0_0_#008f55] active:translate-y-0 active:shadow-none cursor-pointer">
                    Hire me
                  </button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileNav;
