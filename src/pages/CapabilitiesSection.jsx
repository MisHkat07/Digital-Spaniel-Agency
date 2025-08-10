import React from "react";

const CapabilitiesSection = () => (
  <section className="capabilities-section bg-[#f5f7fa] py-12 md:py-16 lg:py-24">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16">
        <div className="flex flex-col justify-center order-1 lg:order-1">
          <div className="max-w-none lg:max-w-lg xl:max-w-xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-[#1a2530] mb-1 sm:mb-2">
              What are
            </h2>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-normal text-[#5a6c7a] mb-6 sm:mb-8">
              we capable of
            </h2>
            <p className="text-[#5a6c7a] text-base sm:text-lg lg:text-[1.1rem] leading-relaxed mb-8 sm:mb-10">
              By focusing on design as an enabler and putting a huge emphasis on
              our clients as co-producers, we create innovative, sustainable
              marketing that enhances brand experience and user engagement.
            </p>
            <a
              href="#process"
              className="text-[#1a2530] font-bold no-underline border-b-4 border-[#d32f4b] w-fit pb-1 hover:text-[#d32f4b] transition-colors duration-200"
            >
              Our process
            </a>
          </div>
        </div>

  
        <div className="order-2 lg:order-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-8 sm:gap-6 lg:gap-8">
         
            <div className="space-y-8">
     
              <div>
                <h4 className="text-[#1a2530] font-bold tracking-wide mb-4 sm:mb-6 text-sm">
                  BRAND
                </h4>
                <ul className="list-none p-0 m-0 space-y-3 sm:space-y-4">
                  <li className="text-[#5a6c7a] font-semibold flex items-center group cursor-pointer">
                    <span className="group-hover:text-[#d32f4b] transition-colors duration-200">
                      Brand Strategy
                    </span>
                    <span className="text-[1rem] ml-2 text-[#5a6c7a] group-hover:text-[#d32f4b] group-hover:translate-x-1 transition-all duration-200">
                      &#8594;
                    </span>
                  </li>
                  <li className="text-[#5a6c7a] font-semibold hover:text-[#d32f4b] transition-colors duration-200 cursor-pointer">
                    Logo & Name
                  </li>
                  <li className="text-[#5a6c7a] font-semibold hover:text-[#d32f4b] transition-colors duration-200 cursor-pointer">
                    Identity & Collateral
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[#1a2530] font-bold tracking-wide mb-4 sm:mb-6 text-sm">
                  DEVELOPMENT
                </h4>
                <ul className="list-none p-0 m-0 space-y-3 sm:space-y-4">
                  <li className="text-[#5a6c7a] font-semibold hover:text-[#d32f4b] transition-colors duration-200 cursor-pointer">
                    eCommerce
                  </li>
                  <li className="text-[#5a6c7a] font-semibold hover:text-[#d32f4b] transition-colors duration-200 cursor-pointer">
                    Web Development
                  </li>
                  <li className="text-[#5a6c7a] font-semibold hover:text-[#d32f4b] transition-colors duration-200 cursor-pointer">
                    Mobile Apps
                  </li>
                </ul>
              </div>
            </div>

            <div className="sm:mt-0 lg:mt-8 xl:mt-0">
              <div>
                <h4 className="text-[#1a2530] font-bold tracking-wide mb-4 sm:mb-6 text-sm">
                  MARKETING
                </h4>
                <ul className="list-none p-0 m-0 space-y-3 sm:space-y-4">
                  <li className="text-[#5a6c7a] font-semibold hover:text-[#d32f4b] transition-colors duration-200 cursor-pointer">
                    Digital
                  </li>
                  <li className="text-[#5a6c7a] font-semibold hover:text-[#d32f4b] transition-colors duration-200 cursor-pointer">
                    Market Research
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CapabilitiesSection;
