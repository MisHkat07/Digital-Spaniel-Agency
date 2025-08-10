import { useState, useEffect } from "react";
import Spaniel01 from "../assets/Spaniel01_gradient.png";
import Logo from "../assets/Digital Spaniel logo/Digital Spaniel logo01-01.png";

export default function HomeSection() {
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showNav, setShowNav] = useState(true);
  const [isTop, setIsTop] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1280);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY === 0) {
        setIsTop(true);
        setShowNav(true);
        return;
      } else {
        setIsTop(false);
      }

      if (isDesktop) {
        if (currentScrollY > lastScrollY) {
          
          setShowNav(false);
          setIsMobileMenuOpen(false); 
        } else {
 
          setShowNav(true);
        }
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, isDesktop]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && !event.target.closest(".mobile-menu-container")) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <section className="min-h-screen font-sans flex flex-col relative">
      <header
        className={`flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-10 xl:px-32 py-4 sm:py-5 w-full transition-all duration-300 ${
          isDesktop ? (showNav ? "translate-y-0" : "-translate-y-full") : ""
        }`}
        style={{
          position: isDesktop ? (isTop ? "absolute" : "fixed") : "fixed",
          top: "0",
          left: "0",
          right: "0",
          backgroundColor: isDesktop
            ? isTop
              ? "transparent"
              : "#ffffff"
            : "#ffffff",
          color: isDesktop ? (isTop ? "#ffffff" : "#000000") : "#000000",
          backdropFilter: isDesktop
            ? isTop
              ? "none"
              : "blur(10px)"
            : "blur(10px)",
          boxShadow: isDesktop
            ? isTop
              ? "none"
              : "0 2px 20px rgba(0,0,0,0.1)"
            : "0 2px 20px rgba(0,0,0,0.1)",
          zIndex: isMobileMenuOpen ? 25 : 30,
        }}
      >
        <div className="bg-white px-3 sm:px-4 py-2 rounded flex-shrink-0">
          <img
            src={Logo}
            alt="Digital Spaniel Logo"
            className="h-10 sm:h-12 md:h-14 lg:h-16 xl:h-20 w-auto"
          />
        </div>

        <nav className="hidden xl:flex space-x-8 2xl:space-x-12 text-base font-normal">
          <a
            href="#"
            className="border-b-2 border-current pb-1 hover:opacity-80 transition-opacity"
          >
            Services
          </a>
          <a
            href="#"
            className="hover:border-b-2 hover:border-current pb-1 transition-all duration-200"
          >
            Work
          </a>
          <a
            href="#"
            className="hover:border-b-2 hover:border-current pb-1 transition-all duration-200"
          >
            About
          </a>
          <a
            href="#"
            className="hover:border-b-2 hover:border-current pb-1 transition-all duration-200"
          >
            Blog
          </a>
          <a
            href="#"
            className="hover:border-b-2 hover:border-current pb-1 transition-all duration-200"
          >
            Contact
          </a>
        </nav>

        <button
          className="xl:hidden z-40 p-2 -m-2 mobile-menu-container"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <div className="w-6 h-6 relative">
            <span
              className={`absolute left-0 w-6 h-0.5 bg-black transform transition-all duration-300 ${
                isMobileMenuOpen ? "top-3 rotate-45" : "top-1"
              }`}
            ></span>
            <span
              className={`absolute left-0 top-3 w-6 h-0.5 bg-black transition-opacity duration-300 ${
                isMobileMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            ></span>
            <span
              className={`absolute left-0 w-6 h-0.5 bg-black transform transition-all duration-300 ${
                isMobileMenuOpen ? "top-3 -rotate-45" : "top-5"
              }`}
            ></span>
          </div>
        </button>

        <div
          className={`xl:hidden fixed inset-0 z-30 transition-all duration-300 ${
            isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        >

          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={closeMobileMenu}
          ></div>


          <div
            className={`mobile-menu-container absolute top-0 right-0 h-full bg-white shadow-2xl transform transition-transform duration-300 ${
              isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
            } w-80 sm:w-96 max-w-[85vw]`}
          >
            <div className="flex flex-col h-full">
  
              <div className="p-6 border-b border-gray-200 bg-white">
                <h2 className="text-xl font-semibold text-gray-900">Menu</h2>
              </div>

    
              <nav className="flex flex-col py-6 bg-white px-6 space-y-6 flex-1">
                <a
                  href="#"
                  className="text-lg font-medium text-gray-900 hover:text-pink-500 transition-colors border-b-2 border-pink-500 pb-2"
                  onClick={closeMobileMenu}
                >
                  Services
                </a>
                <a
                  href="#"
                  className="text-lg font-medium text-gray-900 hover:text-pink-500 transition-colors pb-2 hover:border-b-2 hover:border-pink-500"
                  onClick={closeMobileMenu}
                >
                  Work
                </a>
                <a
                  href="#"
                  className="text-lg font-medium text-gray-900 hover:text-pink-500 transition-colors pb-2 hover:border-b-2 hover:border-pink-500"
                  onClick={closeMobileMenu}
                >
                  About
                </a>
                <a
                  href="#"
                  className="text-lg font-medium text-gray-900 hover:text-pink-500 transition-colors pb-2 hover:border-b-2 hover:border-pink-500"
                  onClick={closeMobileMenu}
                >
                  Blog
                </a>
                <a
                  href="#"
                  className="text-lg font-medium text-gray-900 hover:text-pink-500 transition-colors pb-2 hover:border-b-2 hover:border-pink-500"
                  onClick={closeMobileMenu}
                >
                  Contact
                </a>
              </nav>

              <div className="p-6 border-t bg-white border-gray-200">
                <a
                  href="#"
                  className="inline-block text-gray-800 font-semibold transition duration-300 text-base relative group"
                  onClick={closeMobileMenu}
                >
                  Let's talk
                  <span className="absolute left-0 -bottom-1 w-16 h-0.5 bg-pink-500"></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-col xl:flex-row flex-1 pt-20 sm:pt-24 xl:pt-0">
        <div className="relative w-full min-h-screen xl:hidden">
          <img
            src={Spaniel01}
            alt="Dog Running"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="relative z-10 flex flex-col justify-center px-6 sm:px-8 md:px-12 lg:px-16 min-h-screen py-20">
            <div className="ml-0 sm:ml-8 md:ml-16 lg:ml-20">
              <p className="text-pink-500 uppercase tracking-wide text-xs sm:text-sm font-medium">
                Brand, Dev, Ecom, Marketing
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-white leading-tight mt-4 sm:mt-6">
                We unleash
                <br />
                <span className="text-gray-200 font-normal">
                  business potential
                </span>
              </h1>
              <p className="text-gray-100 mt-4 sm:mt-6 max-w-lg md:max-w-xl text-sm sm:text-base md:text-lg leading-relaxed">
                We create brand experiences which are memorable and distinct.
                Our experienced team create and develop brands with personality
                and resonance.
              </p>
              <a
                href="#"
                className="mt-6 sm:mt-8 inline-block text-white font-semibold transition duration-300 text-sm sm:text-base md:text-lg relative group"
              >
                Let's talk
                <span
                  className="absolute left-0 -bottom-1 w-full h-[2px] bg-pink-500 group-hover:bg-pink-500"
                  style={{ maxWidth: "70px" }}
                ></span>
              </a>
            </div>
          </div>
        </div>

        <div className="hidden xl:flex xl:flex-row flex-1">
          <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-16 xl:px-32 bg-white w-full xl:w-1/2">
            <div className="ml-0 sm:ml-16 lg:ml-20 xl:ml-32">
              <p className="text-pink-500 uppercase tracking-wide text-sm font-medium">
                Brand, Dev, Ecom, Marketing
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-5xl 2xl:text-6xl font-medium text-[#292929] leading-tight mt-4 sm:mt-6">
                We unleash
                <br />
                <span className="text-[#6C6C6C] font-normal">
                  business potential
                </span>
              </h1>
              <p className="text-gray-600 mt-4 sm:mt-6 max-w-lg xl:max-w-md 2xl:max-w-lg text-sm sm:text-base lg:text-lg xl:text-base 2xl:text-lg leading-relaxed">
                We create brand experiences which are memorable and distinct.
                Our experienced team create and develop brands with personality
                and resonance.
              </p>
              <a
                href="#"
                className="mt-6 sm:mt-8 inline-block text-gray-800 font-semibold transition duration-300 text-sm sm:text-base lg:text-lg xl:text-base 2xl:text-lg relative group"
              >
                Let's talk
                <span
                  className="absolute left-0 -bottom-1 w-full h-[2px] bg-pink-500 group-hover:bg-pink-500"
                  style={{ maxWidth: "70px" }}
                ></span>
              </a>
            </div>
          </div>

          <div className="relative w-full xl:w-1/2 h-auto">
            <img
              src={Spaniel01}
              alt="Dog Running"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
