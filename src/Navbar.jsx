import { useEffect, useState } from "react";
import { MenuIcon, XIcon, PhoneIcon } from "lucide-react";


function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const toggleMenu = () => setIsMenuOpen((prev) => !prev)
  const closeMenu = () => setIsMenuOpen(false)
  const [scrolled, setScrolled] = useState(false);
  

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen){
      document.body.style.overflow = "hidden"
    }else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isMenuOpen])

  useEffect(() => {
      const handleScroll = () => {
        setScrolled(window.scrollY > 50);
      };
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    });

// flex justify-between items-center space-x-3 md:space-x-6 z-50 px-4 sm:px-6 md:px-26 py-4 fixed top-0 left-0 w-full
  return ( 
    <>
    <nav className={`fixed w-full top-0 z-50 transition-all ${
      scrolled
        ? "bg-white/60 backdrop-blur-md border-b border-white/20 shadow-sm"
        : "bg-white/80 backdrop-blur-md"
      }`}>
      {/* Main Bar */}
      <div className="flex justify-between items-center space-x-3 md:space-x-6 z-50 px-4 sm:px-6 md:px-26 py-4 ">
        {/* Logo */}
        <a href="#" className="font-medium text-xl text-wrap md:text-2xl flex flex-wrap  ">Jackson I<span className="text-green-400">.</span></a>

        {/* Desktop Navigation. Visible on larger screens */}
        {/* Navlink */}
        <ul className="hidden md:flex space-x-3 md:space-x-6 items-center font-medium md:text-lg">
          <li>
            <a href="#home" className=" hover:text-green-500">Home</a>
          </li>

          <li>
            <a href="#projects" className=" hover:text-green-500">Projects</a>
          </li>

          <li>
            <a href="#about" className=" hover:text-green-500">About</a>
          </li>
          
        </ul>

        <a
          href="https://wa.me/+2347086928340"
          className="flex items-center justify-center rounded-full bg-green-500 p-3 text-white hover:bg-stone-400 hover:-translate-y-1 transition-transform duration-300"
        >
          <PhoneIcon className="h-3.5 w-3.5 md:h-5 md:w-5" />
        </a>

        <button 
          onClick={toggleMenu}
          type="button"
          aria-label="Open navigation menu"
          className="md:hidden inline-flex items-center justify-center rounded-md p-2">
            <MenuIcon className="w-7 h-7"/>
        </button>
      </div>
    </nav>

      {/* Mobile Navigation Menu */}
      <div 
        className={`fixed inset-0 z-30 bg-black/40 transition-opacity duration-300 
          ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}   
        onClick={closeMenu}
        aria-hidden="true"
      />

      <div 
        className={`fixed top-0 right-0 z-50 h-full w-[75vw] max-w-sm bg-stone-900 shadow-xl transition-transform duration-300
          ${isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <p className="text-white font-semibold text-lg">Menu</p>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close navigation menu"
            className="rounded-md text-white hover:bg-white/10 p-2">
              <XIcon className="w-6 h-6"/>
          </button>
        </div>

        <div className="flex flex-col gap-4 px-6 py-6 ml-5">
          <a 
            href="#home"
            onClick={closeMenu}
            className="text-white hover:text-green-800"
            >
              Home
          </a>

          <a 
            href="#projects"
            onClick={closeMenu}
            className="text-white hover:text-green-800"
            >
              Projects
          </a>

          <a 
            href="#about"
            onClick={closeMenu}
            className="text-white hover:text-green-800"
            >
              About
          </a>

          <a 
            href="#contact"
            onClick={closeMenu}
            className="text-white hover:text-green-800"
            >
              Get In Touch
          </a>
        </div>
      </div>
    
    </>
    
  );
}

export default Navbar;