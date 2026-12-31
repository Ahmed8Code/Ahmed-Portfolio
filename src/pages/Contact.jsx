import { useState } from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const info = [
  {
    icon: <FaPhoneAlt />,
    title: "Phone",
    description: "+966 59 413 1408",
  },
  {
    icon: <FaEnvelope />,
    title: "Email",
    description: "ams341.almaghrabi@gmail.com",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Address",
    description: "Jeddah, Saudi Arabia",
  },
];

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    e.target.reset();
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 1.4, duration: 0.4, ease: "easeIn" },
      }}
      className="py-6"
    >
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row gap-[30px]">
          {/* نموذج المراسلة (اليسار) */}
          <div className="xl:w-[54%] order-2 xl:order-none">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-6 p-8 xl:p-10 bg-[#27272c] rounded-xl border border-white/5"
            >
              <h3 className="text-3xl xl:text-4xl font-bold font-outfit text-accent">
                Let's work together
              </h3>
              <p className="text-white/60 font-inter">
                Have a project, custom theme, or frontend idea in mind? Fill out
                the form below and let's bring it to life.
              </p>

              {/* حقول الإدخال */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  required
                  placeholder="First name"
                  className="flex h-[48px] rounded-md border border-white/10 focus:border-accent font-light bg-primary px-4 py-5 text-base placeholder:text-white/60 outline-none transition-colors"
                />
                <input
                  type="text"
                  required
                  placeholder="Last name"
                  className="flex h-[48px] rounded-md border border-white/10 focus:border-accent font-light bg-primary px-4 py-5 text-base placeholder:text-white/60 outline-none transition-colors"
                />
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  className="flex h-[48px] rounded-md border border-white/10 focus:border-accent font-light bg-primary px-4 py-5 text-base placeholder:text-white/60 outline-none transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  className="flex h-[48px] rounded-md border border-white/10 focus:border-accent font-light bg-primary px-4 py-5 text-base placeholder:text-white/60 outline-none transition-colors"
                />
              </div>

              {/* اختيار الخدمة */}
              <select
                defaultValue=""
                required
                className="flex h-[48px] w-full items-center justify-between rounded-md border border-white/10 focus:border-accent bg-primary px-4 py-2 text-base text-white/80 outline-none transition-colors cursor-pointer"
              >
                <option value="" disabled>
                  Select a service
                </option>
                <option value="web">Web Development (React / Frontend)</option>
                <option value="uiux">UI/UX Design</option>
                <option value="themes">VS Code Theme / Extension</option>
                <option value="blog">Tech Blogging / Collaboration</option>
              </select>

              {/* نص الرسالة */}
              <textarea
                required
                className="flex min-h-[160px] w-full rounded-md border border-white/10 bg-primary px-4 py-5 text-base placeholder:text-white/60 focus:border-accent outline-none transition-colors"
                placeholder="Type your message here."
              />

              {/* زر الإرسال بحركة Mailchimp + رسالة التأكيد */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="max-w-44 rounded-full border border-accent bg-accent px-8 py-3 font-semibold text-primary transition-all duration-200 ease-out hover:-translate-y-1.5 hover:shadow-[0_6px_0_0_#008f55] active:translate-y-0 active:shadow-none cursor-pointer"
                >
                  Send message
                </button>

                {submitted && (
                  <span className="text-accent text-sm font-medium animate-pulse">
                    ✓ Message sent successfully!
                  </span>
                )}
              </div>
            </form>
          </div>

          {/* معلومات التواصل (اليمين) */}
          <div className="flex-1 flex items-center xl:justify-end order-1 xl:order-none mb-8 xl:mb-0">
            <ul className="flex flex-col gap-10">
              {info.map((item, index) => (
                <li key={index} className="flex items-center gap-6">
                  <div className="w-[52px] h-[52px] xl:w-[72px] xl:h-[72px] bg-[#27272c] text-accent rounded-md flex items-center justify-center border border-white/5">
                    <div className="text-[28px]">{item.icon}</div>
                  </div>
                  <div className="flex-1">
                    <p className="text-white/60">{item.title}</p>
                    <h3 className="text-xl font-outfit font-medium">
                      {item.description}
                    </h3>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
