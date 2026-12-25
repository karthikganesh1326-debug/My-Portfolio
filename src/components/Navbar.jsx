import { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  House,
  UserRound,
  FolderKanban,
  FileText,
  Mail,
  Menu,
  X,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/", icon: House },
    { name: "About", path: "/about", icon: UserRound },
    { name: "Projects", path: "/projects", icon: FolderKanban },
    { name: "Resume", path: "/resume", icon: FileText },
    { name: "Contact", path: "/contact", icon: Mail },
  ];

  const navLinkStyle = ({ isActive }) =>
    `relative flex items-center gap-2 py-3 text-base font-medium tracking-wide transition-colors duration-300
    ${isActive ? "text-white" : "text-gray-300 hover:text-white"}
    after:absolute after:bottom-1 after:left-0 after:h-[2px] after:w-0
    after:bg-gradient-to-r after:from-cyan-300 after:via-violet-400 after:to-fuchsia-400
    after:transition-all after:duration-500
    ${isActive ? "after:w-full" : "hover:after:w-full"}`;

  const githubStyle =
    "group inline-flex items-center justify-center gap-2 rounded-full border border-violet-400/40 bg-violet-500/20 px-5 py-2.5 text-sm font-semibold tracking-wide text-white shadow-[0_0_15px_rgba(139,92,246,0.15)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-300/80 hover:bg-violet-500/35 hover:shadow-[0_0_22px_rgba(139,92,246,0.4)]";

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className=" fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#080912]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 md:px-12 lg:px-20">

        <NavLink
          to="/"
          onClick={closeMenu}
          className="text-3xl font-bold tracking-wider text-white"
        >
          Kg<span className="text-violet-400">.</span>
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex lg:gap-10">
          {links.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={name}
              to={path}
              className={navLinkStyle}
            >
              <Icon size={19} className="text-violet-300" />
              {name}
            </NavLink>
          ))}

          <a
            href="https://github.com/karthikganesh1326-debug"
            target="_blank"
            rel="noopener noreferrer"
            className={githubStyle}
          >
            <FaGithub
              size={19}
              className="transition-transform duration-300 group-hover:rotate-12"
            />
            GitHub
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#080912] px-8 py-5 md:hidden">
          {links.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={name}
              to={path}
              onClick={closeMenu}
              className={navLinkStyle}
            >
              <Icon size={19} className="text-violet-300" />
              {name}
            </NavLink>
          ))}

          <a
            href="https://github.com/karthikganesh1326-debug"
            target="_blank"
            rel="noopener noreferrer"
            className={`${githubStyle} mt-4`}
          >
            <FaGithub
              size={19}
              className="transition-transform duration-300 group-hover:rotate-12"
            />
            GitHub
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;