import React, { useState, useEffect } from "react";
import whellies01 from "../assets/whellies01.png";
import makerek from "../assets/makerek.png";
import newspaper from "../assets/newspaper.png";
import newspaper2 from "../assets/newspaper02.png";
import rider01 from "../assets/rider01.png";

const categories = ["All", "Branding", "Web Design", "Digital Marketing"];
const projects = [
  {
    title: "Make Ideas Happen",
    desc: "A local paper with big ideas needed. A sharp new brand to inspire readers.",
    image: newspaper2,
    category: "Branding",
    featured: true,
    button: true,
  },
  {
    title: "Project Boots",
    desc: "A vibrant branding project for a new footwear line. Bold colors and playful typography make this stand out.",
    image: whellies01,
    category: "Branding",
  },
  {
    title: "Finest Packaging",
    desc: "Creative packaging design for a gourmet food brand. Eye-catching visuals and premium feel.",
    image: makerek,
    category: "Web Design",
  },
  {
    title: "DÍNAMO Newspaper",
    desc: "A modern redesign for a classic newspaper. Fresh layout and engaging graphics for a new audience.",
    image: newspaper,
    category: "Branding",
  },
  {
    title: "3D Animation",
    desc: "A fun and dynamic 3D animation project for a digital campaign. Unique characters and vibrant scenes.",
    image: rider01,
    category: "Digital Marketing",
  },
];

const RecentProjectsSection = () => {
  const [active, setActive] = useState("All");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    setCurrentSlide(0);
  }, [active]);

  const maxSlides = Math.max(0, Math.ceil(filtered.length / itemsPerPage) - 1);

  const handleSlideChange = (direction) => {
    if (direction === "next") {
      setCurrentSlide((prev) => (prev >= maxSlides ? 0 : prev + 1));
    } else {
      setCurrentSlide((prev) => (prev <= 0 ? maxSlides : prev - 1));
    }
  };

  return (
    <section className="py-12 md:py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-16">
        <div className="mb-12">
          <div className="text-center lg:text-left mb-8">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-[#1a2530] mb-2">
              Some of our
            </h2>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-normal text-[#5a6c7a] mb-8">
              recent projects
            </h2>
          </div>
          <div className="flex flex-wrap sm:flex-nowrap justify-center lg:justify-start gap-4 sm:gap-8 border-b mb-8 w-full overflow-x-auto">
            {categories.map((cat) => (
              <div key={cat}>
                <button
                  onClick={() => setActive(cat)}
                  className={`pb-2 px-2 sm:px-4 text-sm sm:text-base font-medium text-[#5a6c7a] border-b-2 transition-all duration-300 whitespace-nowrap ${
                    active === cat
                      ? "border-[#d32f4b] text-[#1a2530] transform scale-105"
                      : "border-transparent hover:text-[#1a2530] hover:border-[#d32f4b]/50"
                  }`}
                >
                  {cat}
                </button>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="relative overflow-hidden">
            <div
              className={`grid gap-4 md:gap-6 lg:gap-8 transition-transform duration-500 ease-in-out ${
                itemsPerPage === 1
                  ? "grid-cols-1"
                  : itemsPerPage === 2
                  ? "grid-cols-2"
                  : "grid-cols-3"
              }`}
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {filtered.map((p, i) => (
                <div
                  key={i}
                  className={`group rounded-xl overflow-hidden relative bg-white aspect-square w-full max-w-none mx-auto border-none transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                    p.featured ? "ring-2 ring-[#d32f4b]/20" : ""
                  }`}
                  style={{ minHeight: 240 }}
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col justify-end p-4 transition-all duration-300 ${
                      p.featured
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0"
                    }`}
                  >
                    <h3 className="text-white text-base sm:text-lg font-semibold mb-1 transform transition-transform duration-300 group-hover:translate-y-0 translate-y-2">
                      {p.title}
                    </h3>
                    <p className="text-white text-xs sm:text-sm mb-2 transform transition-transform duration-300 delay-75 group-hover:translate-y-0 translate-y-2">
                      {p.desc}
                    </p>
                    {p.button && (
                      <button className="text-white font-bold underline text-xs sm:text-sm hover:text-[#d32f4b] transform transition-transform duration-300 delay-150 group-hover:translate-y-0 translate-y-2">
                        Full project
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-center mt-8 gap-4">
            <a
              href="#"
              className="text-[#1a2530] font-bold border-b-2 border-[#d32f4b] pb-1 hover:text-[#d32f4b] transition-colors duration-200"
            >
              See all work
            </a>
            <div className="flex items-center space-x-4">
              <div className="flex space-x-2">
                {Array.from({ length: maxSlides + 1 }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      currentSlide === index
                        ? "bg-[#d32f4b] scale-125"
                        : "bg-[#e5eaf0] hover:bg-[#5a6c7a]"
                    }`}
                  />
                ))}
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleSlideChange("prev")}
                  className="w-10 h-10 bg-[#e5eaf0] flex items-center justify-center rounded-md hover:bg-[#d32f4b] hover:text-white transition-all duration-300"
                >
                  <span className="text-xl">&#8592;</span>
                </button>
                <button
                  onClick={() => handleSlideChange("next")}
                  className="w-10 h-10 bg-[#1a2530] flex items-center justify-center rounded-md hover:bg-[#d32f4b] transition-all duration-300"
                >
                  <span className="text-white text-xl">&#8594;</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecentProjectsSection;
