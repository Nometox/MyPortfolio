import { useEffect, useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
 
const links = [
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];
 
export default function Header({ route }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Fade the name out once the page is scrolled down a bit.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
 
  return (
    <header className="fixed top-0 left-0 z-50 flex w-full items-center justify-between px-[9%] py-6">
      <a
        href="#/"
        onClick={() => setMenuOpen(false)}
        className={`cursor-pointer text-3xl font-extrabold text-accent transition-all duration-500 hover:scale-110 lg:text-4xl ${
          scrolled ? "pointer-events-none -translate-y-2 opacity-0" : "opacity-100"
        }`}
      >
        Ahmad Kaaka
      </a>
 
      <div className="flex items-center gap-5">
        <nav
          className={`
            ${menuOpen ? "block" : "hidden"}
            absolute top-full right-0 w-2/5 min-w-48 rounded-bl-3xl
            border-b-4 border-l-4 border-accent bg-surface px-6 py-4
            lg:static lg:block lg:w-auto lg:min-w-0 lg:rounded-none
            lg:border-0 lg:bg-transparent lg:p-0
          `}
        >
          {links.map((link) => (
            <a
              key={link.id}
              href={`#/${link.id}`}
              onClick={() => setMenuOpen(false)}
              aria-current={route === link.id ? "page" : undefined}
              className={`my-8 block cursor-pointer border-b-4 text-xl font-medium transition-colors duration-300 hover:border-accent hover:text-accent lg:my-0 lg:ml-16 lg:inline-block lg:border-b-[3px] lg:text-lg ${
                route === link.id ? "border-accent text-accent" : "border-transparent"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
 
        <button
          className="cursor-pointer text-3xl text-ink lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaXmark /> : <FaBars />}
        </button>
      </div>
    </header>
  );
}
 