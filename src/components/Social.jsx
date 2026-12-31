import { FaGithub, FaDiscord, FaYoutube, FaInstagram } from "react-icons/fa";

const socials = [
  { icon: <FaGithub />, path: "https://github.com/Ahmed8Code" },
  { icon: <FaDiscord />, path: "https://discord.com" },
  { icon: <FaYoutube />, path: "https://youtube.com" },
  { icon: <FaInstagram />, path: "https://instagram.com/ams111.dev" },
];

const Social = ({ containerStyles, iconStyles }) => {
  return (
    <div className={containerStyles}>
      {socials.map((item, index) => (
        <a
          key={index}
          href={item.path}
          target="_blank"
          rel="noreferrer"
          className={iconStyles}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
};

export default Social;
