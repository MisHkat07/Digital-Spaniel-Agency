import React from "react";
import teamImg from "../assets/office03.png";
import libraryImg from "../assets/office02.png";
import officeImg from "../assets/office01.png";
import punchImg from "../assets/office04.png";

const images = [
  {
    src: officeImg,
    alt: "Team working together",
    className: "row-span-2 col-span-2",
  },
  { src: teamImg, alt: "Modern office", className: "row-span-2 col-span-1" },
  {
    src: libraryImg,
    alt: "Library meeting",
    className: "row-span-1 col-span-1 border-2 border-blue-300",
  },
  {
    src: punchImg,
    alt: "Motivational wall",
    className: "row-span-1 col-span-1",
  },
];

export default function AboutMasonrySection() {
  return (
    <section className="py-12 md:py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2 text-center md:text-left leading-tight">
          What are
          <br />
          we all about?
        </h2>

        <div className="block md:hidden mt-8">
          <div className="space-y-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="w-full h-64 rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="hidden md:block lg:hidden mt-12">
          <div className="grid grid-cols-2 gap-6">

            <div className="row-span-2">
              <div className="w-full h-80 rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <img
                  src={images[0].src}
                  alt={images[0].alt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="w-full h-[152px] rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <img
                src={images[1].src}
                alt={images[1].alt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="w-full h-[152px] rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <img
                src={images[2].src}
                alt={images[2].alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="mt-6">
            <div className="w-full h-48 rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <img
                src={images[3].src}
                alt={images[3].alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="hidden lg:block mt-16">
          <div className="flex justify-center items-start gap-6 xl:gap-10">

            <div className="w-[600px] xl:w-[800px] h-[420px] xl:h-[560px] rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <img
                src={images[0].src}
                alt={images[0].alt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-6 xl:gap-10">
              <div className="w-[360px] xl:w-[480px] h-[200px] xl:h-[300px] rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <img
                  src={images[1].src}
                  alt={images[1].alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-[360px] xl:w-[480px] h-[200px] xl:h-[300px] rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <img
                  src={images[3].src}
                  alt={images[3].alt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="w-[260px] xl:w-[340px] h-[420px] xl:h-[560px] rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <img
                src={images[2].src}
                alt={images[2].alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-6 sm:gap-12 text-lg font-medium justify-center md:justify-start items-center">
          <a
            href="#about"
            className="text-gray-800 border-b-2 border-red-400 pb-1 hover:text-red-500 transition-colors duration-200"
          >
            About
          </a>
          <a
            href="#careers"
            className="text-gray-800 border-b-2 border-red-400 pb-1 hover:text-red-500 transition-colors duration-200"
          >
            Careers
          </a>
        </div>
      </div>
    </section>
  );
}
