import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchTestimonials,
  setActiveIndex,
  nextTestimonial,
  selectTestimonials,
  selectTestimonialsLoading,
  selectTestimonialsError,
  selectActiveIndex,
  selectAutoRotate,
  selectRotationInterval,
  selectTestimonialIndices,
  clearError,
} from "../redux/testimonialsSlice";

import paulImg from "../assets/testimonial_face01.png";
import johnnyImg from "../assets/testimonial_face02.png";
import maryImg from "../assets/testimonial_face03.png";

const fallbackImages = [paulImg, johnnyImg, maryImg];

export default function TestimonialSection() {
  const dispatch = useDispatch();
  const testimonials = useSelector(selectTestimonials);
  const loading = useSelector(selectTestimonialsLoading);
  const error = useSelector(selectTestimonialsError);
  const activeIndex = useSelector(selectActiveIndex);
  const autoRotate = useSelector(selectAutoRotate);
  const rotationInterval = useSelector(selectRotationInterval);
  const {
    left: leftIdx,
    center: centerIdx,
    right: rightIdx,
  } = useSelector(selectTestimonialIndices);

  const timerRef = useRef(null);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    dispatch(fetchTestimonials());
  }, [dispatch]);

  useEffect(() => {
    if (!autoRotate || testimonials.length === 0 || loading) {
      return;
    }

    timerRef.current = setInterval(() => {
      dispatch(nextTestimonial());
    }, rotationInterval);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [dispatch, autoRotate, rotationInterval, testimonials.length, loading]);

  const handleDotClick = (index) => {
    if (loading || index === activeIndex) return;

    setIsFading(true);

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    setTimeout(() => {
      dispatch(setActiveIndex(index));
      setIsFading(false);

      if (autoRotate) {
        timerRef.current = setInterval(() => {
          dispatch(nextTestimonial());
        }, rotationInterval);
      }
    }, 350);
  };

  const getImageSrc = (testimonial, index) => {
    if (testimonial.img && testimonial.img.startsWith("/assets/")) {
      return fallbackImages[index % fallbackImages.length] || testimonial.img;
    }
    return testimonial.img || fallbackImages[index % fallbackImages.length];
  };

  if (loading) {
    return (
      <section className="py-12 md:py-16 bg-white text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-8 md:mb-10">
          Kind words
          <br />
          <span className="font-normal text-gray-500">from our clients</span>
        </h2>
        <div className="flex justify-center items-center min-h-[300px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-800"></div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="py-12 md:py-16 bg-white text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-8 md:mb-10">
          Kind words
          <br />
          <span className="font-normal text-gray-500">from our clients</span>
        </h2>
        <div className="flex justify-center items-center min-h-[300px]">
          <div className="text-center">
            <p className="text-red-600 mb-4">
              Failed to load testimonials: {error}
            </p>
            <button
              onClick={() => {
                dispatch(clearError());
                dispatch(fetchTestimonials());
              }}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  // No testimonials state
  if (!testimonials || testimonials.length === 0) {
    return (
      <section className="py-12 md:py-16 bg-white text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-8 md:mb-10">
          Kind words
          <br />
          <span className="font-normal text-gray-500">from our clients</span>
        </h2>
        <div className="flex justify-center items-center min-h-[300px]">
          <p className="text-gray-600">
            No testimonials available at the moment.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-16 bg-white text-center px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-8 md:mb-10">
        Kind words
        <br />
        <span className="font-normal text-gray-500">from our clients</span>
      </h2>

      <div className="block md:hidden">
        <div className="max-w-sm mx-auto mb-8">
          <div
            className={`bg-gray-800 text-white rounded-xl shadow-xl px-6 py-8 transition-all duration-300 ${
              isFading ? "opacity-0 scale-95" : "opacity-100 scale-100"
            }`}
          >
            <blockquote className="italic text-base mb-6 leading-relaxed">
              "{testimonials[activeIndex]?.quote}"
            </blockquote>
            <img
              src={getImageSrc(testimonials[activeIndex], activeIndex)}
              alt={testimonials[activeIndex]?.name}
              className="w-14 h-14 rounded-full object-cover border-4 border-white mb-3 mx-auto"
              onError={(e) => {
                e.target.src =
                  fallbackImages[activeIndex % fallbackImages.length];
              }}
            />
            <div className="font-semibold text-base mb-1">
              {testimonials[activeIndex]?.name}
            </div>
            <div className="text-sm text-gray-300">
              {testimonials[activeIndex]?.title}
            </div>
            {testimonials[activeIndex]?.company && (
              <div className="text-xs text-gray-400 mt-1">
                {testimonials[activeIndex].company}
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => handleDotClick(i)}
              disabled={loading}
              className={`w-3 h-3 rounded-full focus:outline-none transition-colors duration-200 disabled:cursor-not-allowed ${
                activeIndex === i ? "bg-gray-800" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="hidden md:block lg:hidden">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-8">

            {leftIdx >= 0 && testimonials[leftIdx] && (
              <div
                className="flex-shrink-0 w-16 h-20 bg-gray-100 rounded-lg opacity-60 hover:opacity-80 cursor-pointer transition-all duration-200 overflow-hidden"
                onClick={() => handleDotClick(leftIdx)}
              >
                <div className="flex flex-col items-center justify-center h-full p-2">
                  <img
                    src={getImageSrc(testimonials[leftIdx], leftIdx)}
                    alt={testimonials[leftIdx].name}
                    className="w-8 h-8 rounded-full object-cover border-2 border-gray-200 mb-1"
                    onError={(e) => {
                      e.target.src =
                        fallbackImages[leftIdx % fallbackImages.length];
                    }}
                  />
                  <div className="text-xs text-gray-600 font-medium truncate w-full text-center">
                    {testimonials[leftIdx].name.split(" ")[0]}
                  </div>
                </div>
              </div>
            )}

            <div
              className={`flex-1 max-w-lg bg-gray-800 text-white rounded-xl shadow-xl px-8 py-10 mx-4 transition-all duration-300 ${
                isFading ? "opacity-0 scale-95" : "opacity-100 scale-100"
              }`}
            >
              <blockquote className="italic text-lg mb-6 leading-relaxed">
                "{testimonials[centerIdx]?.quote}"
              </blockquote>
              <img
                src={getImageSrc(testimonials[centerIdx], centerIdx)}
                alt={testimonials[centerIdx]?.name}
                className="w-16 h-16 rounded-full object-cover border-4 border-white mb-3 mx-auto"
                onError={(e) => {
                  e.target.src =
                    fallbackImages[centerIdx % fallbackImages.length];
                }}
              />
              <div className="font-semibold text-base mb-1">
                {testimonials[centerIdx]?.name}
              </div>
              <div className="text-sm text-gray-300">
                {testimonials[centerIdx]?.title}
              </div>
              {testimonials[centerIdx]?.company && (
                <div className="text-xs text-gray-400 mt-1">
                  {testimonials[centerIdx].company}
                </div>
              )}
            </div>

            {rightIdx >= 0 && testimonials[rightIdx] && (
              <div
                className="flex-shrink-0 w-16 h-20 bg-gray-100 rounded-lg opacity-60 hover:opacity-80 cursor-pointer transition-all duration-200 overflow-hidden"
                onClick={() => handleDotClick(rightIdx)}
              >
                <div className="flex flex-col items-center justify-center h-full p-2">
                  <img
                    src={getImageSrc(testimonials[rightIdx], rightIdx)}
                    alt={testimonials[rightIdx].name}
                    className="w-8 h-8 rounded-full object-cover border-2 border-gray-200 mb-1"
                    onError={(e) => {
                      e.target.src =
                        fallbackImages[rightIdx % fallbackImages.length];
                    }}
                  />
                  <div className="text-xs text-gray-600 font-medium truncate w-full text-center">
                    {testimonials[rightIdx].name.split(" ")[0]}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => handleDotClick(i)}
                disabled={loading}
                className={`w-3 h-3 rounded-full focus:outline-none transition-colors duration-200 disabled:cursor-not-allowed ${
                  activeIndex === i ? "bg-gray-800" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="hidden lg:block">
        <div
          className="flex justify-center gap-6 xl:gap-8 mb-8 items-end"
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            marginBottom: "3.5rem",
          }}
        >
          {leftIdx >= 0 && testimonials[leftIdx] && (
            <div
              className="flex-1 max-w-xs bg-gray-100 text-gray-800 rounded-xl shadow-md px-6 py-8 flex flex-col items-center opacity-80 scale-90 cursor-pointer hover:opacity-90 transition-all duration-200"
              onClick={() => handleDotClick(leftIdx)}
            >
              <blockquote className="italic text-base mb-6 leading-relaxed">
                "{testimonials[leftIdx].quote}"
              </blockquote>
              <img
                src={getImageSrc(testimonials[leftIdx], leftIdx)}
                alt={testimonials[leftIdx].name}
                className="w-12 h-12 rounded-full object-cover border-4 border-gray-200 mb-2"
                onError={(e) => {
                  e.target.src =
                    fallbackImages[leftIdx % fallbackImages.length];
                }}
              />
              <div className="font-semibold text-base">
                {testimonials[leftIdx].name}
              </div>
              <div className="text-sm text-gray-500">
                {testimonials[leftIdx].title}
              </div>
            </div>
          )}

          {centerIdx >= 0 && testimonials[centerIdx] && (
            <div
              className={`flex-1 max-w-md bg-gray-800 text-white rounded-xl shadow-xl px-12 py-14 flex flex-col items-center scale-110 z-10 transition-all duration-300 ${
                isFading ? "opacity-0 scale-95" : "opacity-100 scale-110"
              }`}
            >
              <blockquote className="italic text-lg mb-8 leading-relaxed">
                "{testimonials[centerIdx].quote}"
              </blockquote>
              <img
                src={getImageSrc(testimonials[centerIdx], centerIdx)}
                alt={testimonials[centerIdx].name}
                className="w-16 h-16 rounded-full object-cover border-4 border-white mb-2"
                onError={(e) => {
                  e.target.src =
                    fallbackImages[centerIdx % fallbackImages.length];
                }}
              />
              <div className="font-semibold text-base">
                {testimonials[centerIdx].name}
              </div>
              <div className="text-sm text-gray-300">
                {testimonials[centerIdx].title}
              </div>
              {testimonials[centerIdx]?.company && (
                <div className="text-xs text-gray-400 mt-1">
                  {testimonials[centerIdx].company}
                </div>
              )}
            </div>
          )}


          {rightIdx >= 0 && testimonials[rightIdx] && (
            <div
              className="flex-1 max-w-xs bg-gray-100 text-gray-800 rounded-xl shadow-md px-6 py-8 flex flex-col items-center opacity-80 scale-90 cursor-pointer hover:opacity-90 transition-all duration-200"
              onClick={() => handleDotClick(rightIdx)}
            >
              <blockquote className="italic text-base mb-6 leading-relaxed">
                "{testimonials[rightIdx].quote}"
              </blockquote>
              <img
                src={getImageSrc(testimonials[rightIdx], rightIdx)}
                alt={testimonials[rightIdx].name}
                className="w-12 h-12 rounded-full object-cover border-4 border-gray-200 mb-2"
                onError={(e) => {
                  e.target.src =
                    fallbackImages[rightIdx % fallbackImages.length];
                }}
              />
              <div className="font-semibold text-base">
                {testimonials[rightIdx].name}
              </div>
              <div className="text-sm text-gray-500">
                {testimonials[rightIdx].title}
              </div>
            </div>
          )}
        </div>

        <div
          className="flex justify-center gap-2 mt-2"
          style={{ minHeight: "32px" }}
        >
          {testimonials.map((_, i) => (
            <button
              key={i}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => handleDotClick(i)}
              disabled={loading}
              className={`w-3 h-3 rounded-full focus:outline-none transition-colors duration-200 disabled:cursor-not-allowed ${
                activeIndex === i ? "bg-gray-800" : "bg-gray-300"
              }`}
              style={{ display: "inline-block" }}
            />
          ))}
        </div>
      </div>

      {process.env.NODE_ENV === "development" && (
        <div className="mt-8 text-xs text-gray-400 text-center">
          Active: {activeIndex + 1}/{testimonials.length} | Auto-rotate:{" "}
          {autoRotate ? "ON" : "OFF"}
        </div>
      )}
    </section>
  );
}
