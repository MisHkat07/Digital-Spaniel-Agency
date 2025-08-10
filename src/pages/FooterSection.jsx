import React from "react";

export default function FooterSection() {
  return (
    <footer className="bg-gray-100 pt-12 md:pt-16 pb-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-12">
      
          <div className="w-full lg:flex-1 text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-2 leading-tight">
              We're a brands
              <br />
              <span className="font-normal text-gray-500">best friend</span>
            </h2>
            <a
              href="#contact"
              className="inline-block mt-6 lg:mt-8 text-gray-800 font-medium border-b-2 border-pink-600 hover:text-pink-600 transition-colors duration-200 text-base lg:text-lg"
            >
              Let's talk
            </a>
          </div>
          <div className="w-full lg:flex-1">
            <div className="block lg:hidden space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-4 tracking-wide text-sm">
                    EXPLORE
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>
                      <a
                        href="#services"
                        className="hover:text-pink-600 transition-colors duration-200 text-base"
                      >
                        Services
                      </a>
                    </li>
                    <li>
                      <a
                        href="#work"
                        className="hover:text-pink-600 transition-colors duration-200 text-base"
                      >
                        Work
                      </a>
                    </li>
                    <li>
                      <a
                        href="#about"
                        className="hover:text-pink-600 transition-colors duration-200 text-base"
                      >
                        About
                      </a>
                    </li>
                    <li>
                      <a
                        href="#blog"
                        className="hover:text-pink-600 transition-colors duration-200 text-base"
                      >
                        Blog
                      </a>
                    </li>
                    <li>
                      <a
                        href="#careers"
                        className="hover:text-pink-600 transition-colors duration-200 text-base"
                      >
                        Careers
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-4 tracking-wide text-sm">
                    SERVICES
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>
                      <a
                        href="#brand"
                        className="hover:text-pink-600 transition-colors duration-200 text-base"
                      >
                        Brand
                      </a>
                    </li>
                    <li>
                      <a
                        href="#development"
                        className="hover:text-pink-600 transition-colors duration-200 text-base"
                      >
                        Development
                      </a>
                    </li>
                    <li>
                      <a
                        href="#marketing"
                        className="hover:text-pink-600 transition-colors duration-200 text-base"
                      >
                        Marketing
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-8">
                <h3 className="font-semibold text-gray-800 mb-4 tracking-wide text-sm">
                  QUESTIONS?
                </h3>
                <ul className="space-y-4 text-gray-600">
                  <li className="text-center sm:text-left">
                    <span className="font-semibold text-gray-800 block mb-1">
                      Call Us
                    </span>
                    <a
                      href="tel:0121345678"
                      className="text-base hover:text-pink-600 transition-colors duration-200"
                    >
                      0121 345 678
                    </a>
                  </li>
                  <li className="text-center sm:text-left">
                    <span className="font-semibold text-gray-800 block mb-1">
                      Email Us
                    </span>
                    <a
                      href="mailto:info@digitalspaniel.co.uk"
                      className="hover:text-pink-600 transition-colors duration-200 text-base break-all sm:break-normal"
                    >
                      info@digitalspaniel.co.uk
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="hidden lg:grid grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold text-gray-800 mb-3 tracking-wide text-sm">
                  EXPLORE
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li>
                    <a
                      href="#services"
                      className="hover:text-pink-600 transition-colors duration-200"
                    >
                      Services
                    </a>
                  </li>
                  <li>
                    <a
                      href="#work"
                      className="hover:text-pink-600 transition-colors duration-200"
                    >
                      Work
                    </a>
                  </li>
                  <li>
                    <a
                      href="#about"
                      className="hover:text-pink-600 transition-colors duration-200"
                    >
                      About
                    </a>
                  </li>
                  <li>
                    <a
                      href="#blog"
                      className="hover:text-pink-600 transition-colors duration-200"
                    >
                      Blog
                    </a>
                  </li>
                  <li>
                    <a
                      href="#careers"
                      className="hover:text-pink-600 transition-colors duration-200"
                    >
                      Careers
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-3 tracking-wide text-sm">
                  SERVICES
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li>
                    <a
                      href="#brand"
                      className="hover:text-pink-600 transition-colors duration-200"
                    >
                      Brand
                    </a>
                  </li>
                  <li>
                    <a
                      href="#development"
                      className="hover:text-pink-600 transition-colors duration-200"
                    >
                      Development
                    </a>
                  </li>
                  <li>
                    <a
                      href="#marketing"
                      className="hover:text-pink-600 transition-colors duration-200"
                    >
                      Marketing
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-3 tracking-wide text-sm">
                  QUESTIONS?
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li>
                    <span className="font-semibold text-gray-800 block">
                      Call Us
                    </span>
                    <a
                      href="tel:0121345678"
                      className="hover:text-pink-600 transition-colors duration-200"
                    >
                      0121 345 678
                    </a>
                  </li>
                  <li>
                    <span className="font-semibold text-gray-800 block">
                      Email Us
                    </span>
                    <a
                      href="mailto:info@digitalspaniel.co.uk"
                      className="hover:text-pink-600 transition-colors duration-200"
                    >
                      info@digitalspaniel.co.uk
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row justify-between items-center mt-12 pt-6 border-t border-gray-200 gap-4 sm:gap-0">
          <div className="text-gray-400 text-xs sm:text-sm text-center sm:text-left">
            Copyright © Digital Spaniel 2019. All rights reserved.
          </div>
          <div className="flex gap-4 sm:gap-6">
            <a
              href="#"
              aria-label="Facebook"
              className="text-gray-400 hover:text-pink-600 transition-colors duration-200 text-xl sm:text-2xl"
            >
              <i className="fab fa-facebook-f"></i>
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="text-gray-400 hover:text-pink-600 transition-colors duration-200 text-xl sm:text-2xl"
            >
              <i className="fab fa-twitter"></i>
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="text-gray-400 hover:text-pink-600 transition-colors duration-200 text-xl sm:text-2xl"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="text-gray-400 hover:text-pink-600 transition-colors duration-200 text-xl sm:text-2xl"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
