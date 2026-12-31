import { useState, useEffect } from "react";

const roles = [
  "React Developer",
  "Frontend Developer",
  "Coder",
  "UI/UX Designer",
  "Blogger",
  "Add-On Developer"
];

const TypewriterRole = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    // سرعة المسح أسرع من سرعة الكتابة زي التيرمنال الحقيقي
    const speed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // يكتب حرف إضافي
        setText(currentRole.substring(0, text.length + 1));

        // إذا اكتملت الكلمة، ينتظر ثانية ونصف ثم يبدأ المسح
        if (text === currentRole) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        // يمسح حرف
        setText(currentRole.substring(0, text.length - 1));

        // إذا انمسحت الكلمة بالكامل، ينتقل للتخصص اللي بعده
        if (text === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <h2 className="text-xl xl:text-2xl font-outfit text-white/80 min-h-[36px] flex items-center justify-center xl:justify-start">
      <span>{text}</span>
      {/* مؤشر التيرمنال النابض */}
      <span className="inline-block w-[3px] h-6 bg-accent ml-1 animate-pulse"></span>
    </h2>
  );
};

export default TypewriterRole;
