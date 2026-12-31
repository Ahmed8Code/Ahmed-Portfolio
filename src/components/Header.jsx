import { Link } from "react-router-dom";
import Nav from "./Nav";
import MobileNav from "./MobileNav";

const Header = () => {
  return (
    <header className="py-8 xl:py-12 text-white">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/">
          <h1 className="text-4xl font-semibold font-outfit">
            Ahmed<span className="text-accent">.</span>
          </h1>
        </Link>

        {/* Desktop Nav & Mailchimp-style Hire me button */}
        <div className="hidden xl:flex items-center gap-8">
          <Nav />
          <Link to="/contact">
            <button className="rounded-full border border-accent bg-accent px-7 py-2 font-semibold text-primary transition-all duration-200 ease-out hover:-translate-y-1.5 hover:shadow-[0_6px_0_0_#008f55] active:translate-y-0 active:shadow-none cursor-pointer">
              Hire me
            </button>
          </Link>
        </div>

        {/* Mobile Nav */}
        <div className="xl:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
