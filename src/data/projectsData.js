import thumb1 from "../assets/Img/thumb1.png";
import thumb2 from "../assets/Img/thumb2.png";
import thumb3 from "../assets/Img/thumb3.png";

export const projects = [
  {
    num: "01",
    category: "VS Code Theme",
    title: "Developers Theme",
    description:
      "A high-contrast dark theme crafted for VS Code with eye-friendly syntax highlighting and custom terminal colors.",
    stack: [{ name: "JSON" }, { name: "VS Code API" }, { name: "Color Theory" }],
    image: thumb1,
    live: "https://visualstudio.com",
    github: "https://github.com",
  },
  {
    num: "02",
    category: "Frontend Web App",
    title: "Portfolio Website",
    description:
      "Modren Responsive Website Use React & Tailwindcss & Framer Motion",
    stack: [{ name: "React" }, { name: "Tailwind CSS" }, { name: "Framer Motion" }],
    image: thumb2,
    live: "https://example.com",
    github: "https://github.com",
  },
  {
    num: "03",
    category: "Browser Extension",
    title: "DevFocus Tab Manager",
    description:
      "Lightweight web extension that organizes coding documentation tabs and blocks distractions during deep work.",
    stack: [{ name: "JavaScript" }, { name: "Chrome API" }, { name: "CSS 3" }],
    image: thumb3,
    live: "https://google.com",
    github: "https://github.com",
  },
];
