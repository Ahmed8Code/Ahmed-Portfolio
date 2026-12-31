import { NavLink } from "react-router-dom";

const links = [
  { name: "home", path: "/" },
  { name: "services", path: "/services" },
  { name: "resume", path: "/resume" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "contact", path: "/contact" },
];

const Nav = () => {
  return (
    <nav className="flex gap-8">
      {links.map((link, index) => (
        <NavLink
          key={index}
          to={link.path}
          className={({ isActive }) =>
            `capitalize font-medium transition-all hover:text-accent ${
              isActive ? "text-accent border-b-2 border-accent" : "text-white"
            }`
          }
        >
          {link.name}
        </NavLink>
      ))}
    </nav>
  );
};

export default Nav;
