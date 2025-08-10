import React, { useState } from "react";
import dashboardImg from "../assets/dashboard01.png";
import officeImg from "../assets/office01.png";
import newspaperImg from "../assets/newspaper.png";
import "../index.css";

const caseStudies = [
  {
    title: "Healthcare Dashboard",
    description:
      "A modern dashboard for healthcare professionals to manage appointments and patient data.",
    image: dashboardImg,
    link: "#",
  },
  {
    title: "Office Management",
    description:
      "A project focused on streamlining office workflows and communication.",
    image: officeImg,
    link: "#",
  },
  {
    title: "Digital Newspaper",
    description:
      "An innovative platform for digital news delivery and engagement.",
    image: newspaperImg,
    link: "#",
  },
];

export default function CaseStudiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevIndex = (activeIndex - 1 + caseStudies.length) % caseStudies.length;
  const nextIndex = (activeIndex + 1) % caseStudies.length;

  return (
    <section className="py-12 md:py-16 bg-white px-4 sm:px-6 lg:px-8">
      <h2 className="text-center text-3xl md:text-4xl font-bold mb-4">
        Case Studies
      </h2>
      <p className="text-center text-gray-600 mb-8 md:mb-12 max-w-2xl mx-auto text-sm md:text-base px-4">
        Every project is different. We like to work collaboratively with our
        clients, tailoring each project to suit the needs of you and your
        business.
      </p>

      <div className="block lg:hidden">
        <div className="max-w-md mx-auto">
          <div className="relative mb-6">
            <img
              src={caseStudies[activeIndex].image}
              alt={caseStudies[activeIndex].title}
              className="w-full h-64 sm:h-80 object-cover rounded-2xl shadow-2xl"
            />
          </div>
          <div className="text-center mb-6">
            <h3 className="text-xl sm:text-2xl font-bold mb-3 text-[#1a2a3a]">
              {caseStudies[activeIndex].title}
            </h3>
            <p className="mb-4 text-sm sm:text-base text-gray-600 px-2">
              {caseStudies[activeIndex].description}
            </p>
            <a
              href={caseStudies[activeIndex].link}
              className="text-[#1a2a3a] underline font-semibold text-sm sm:text-base"
            >
              Read more
            </a>
          </div>
          <div className="flex justify-center gap-3">
            <button
              onClick={() => setActiveIndex(prevIndex)}
              className="bg-gray-200 text-[#1a2a3a] rounded-md w-12 h-12 flex items-center justify-center text-xl shadow hover:bg-gray-300 transition"
            >
              &#60;
            </button>
            <div className="flex items-center gap-2">
              {caseStudies.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition ${
                    index === activeIndex ? "bg-[#1a2a3a]" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setActiveIndex(nextIndex)}
              className="bg-gray-200 text-[#1a2a3a] rounded-md w-12 h-12 flex items-center justify-center text-xl shadow hover:bg-gray-300 transition"
            >
              &#62;
            </button>
          </div>
        </div>
      </div>

  
      <div className="hidden lg:block xl:hidden">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-8">

            <div
              className="flex-shrink-0 opacity-50 hover:opacity-75 transition cursor-pointer"
              onClick={() => setActiveIndex(prevIndex)}
            >
              <img
                src={caseStudies[prevIndex].image}
                alt={caseStudies[prevIndex].title}
                className="w-48 h-36 object-cover rounded-xl shadow-lg"
              />
            </div>

            <div className="flex flex-col items-center max-w-md">
              <div className="relative mb-6">
                <img
                  src={caseStudies[activeIndex].image}
                  alt={caseStudies[activeIndex].title}
                  className="w-80 h-60 object-cover rounded-2xl shadow-2xl border-4 border-white"
                />
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-3 text-[#1a2a3a]">
                  {caseStudies[activeIndex].title}
                </h3>
                <p className="mb-4 text-gray-600 text-sm">
                  {caseStudies[activeIndex].description}
                </p>
                <a
                  href={caseStudies[activeIndex].link}
                  className="text-[#1a2a3a] underline font-semibold mb-6 inline-block"
                >
                  Read more
                </a>
                <div className="flex justify-center gap-2">
                  <button
                    onClick={() => setActiveIndex(prevIndex)}
                    className="bg-gray-200 text-[#1a2a3a] rounded-md w-10 h-10 flex items-center justify-center text-lg shadow hover:bg-gray-300 transition"
                  >
                    &#60;
                  </button>
                  <button
                    onClick={() => setActiveIndex(nextIndex)}
                    className="bg-gray-200 text-[#1a2a3a] rounded-md w-10 h-10 flex items-center justify-center text-lg shadow hover:bg-gray-300 transition"
                  >
                    &#62;
                  </button>
                </div>
              </div>
            </div>

            
            <div
              className="flex-shrink-0 opacity-50 hover:opacity-75 transition cursor-pointer"
              onClick={() => setActiveIndex(nextIndex)}
            >
              <img
                src={caseStudies[nextIndex].image}
                alt={caseStudies[nextIndex].title}
                className="w-48 h-36 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>

 
      <div className="hidden xl:block">
        <div className="relative flex items-center justify-center max-w-6xl mx-auto h-[480px]">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[320px] h-[360px] flex items-center justify-center opacity-40 z-0">
            <img
              src={caseStudies[prevIndex].image}
              alt={caseStudies[prevIndex].title}
              className="w-full h-full object-cover rounded-2xl shadow-lg"
            />
          </div>
          <div className="relative z-10 flex items-center justify-center w-[600px] h-[400px]">
            <img
              src={caseStudies[activeIndex].image}
              alt={caseStudies[activeIndex].title}
              className="w-full h-full object-cover rounded-2xl shadow-2xl border-4 border-white"
            />
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[360px] bg-[#1a2a3a] text-white rounded-2xl shadow-2xl flex flex-col justify-center p-10 z-20 border-l-4 border-white">
            <h3 className="text-2xl font-bold mb-2">
              {caseStudies[activeIndex].title}
            </h3>
            <p className="mb-6 text-base opacity-80">
              {caseStudies[activeIndex].description}
            </p>
            <a
              href={caseStudies[activeIndex].link}
              className="text-white underline font-semibold mb-8"
            >
              Read more
            </a>
            <div className="flex gap-2 absolute bottom-6 right-6">
              <button
                onClick={() => setActiveIndex(prevIndex)}
                className="bg-gray-200 text-[#1a2a3a] rounded-md w-10 h-10 flex items-center justify-center text-xl shadow hover:bg-gray-300 transition"
              >
                &#60;
              </button>
              <button
                onClick={() => setActiveIndex(nextIndex)}
                className="bg-gray-200 text-[#1a2a3a] rounded-md w-10 h-10 flex items-center justify-center text-xl shadow hover:bg-gray-300 transition"
              >
                &#62;
              </button>
            </div>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[320px] h-[360px] flex items-center justify-center opacity-40 z-0">
            <img
              src={caseStudies[nextIndex].image}
              alt={caseStudies[nextIndex].title}
              className="w-full h-full object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
