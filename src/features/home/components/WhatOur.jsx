import cheff from "../../../../public/cheff.png";
import man from "../../../../public/man.png";

function WhatOur() {
  return (
    <div className="bg-[#F3C2C2] px-4 sm:px-8 py-10">
      {/* Title */}
      <h4 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center sm:text-left text-red-900 pb-8">
        What our customer say?
      </h4>

      {/* Main Section */}
      <div className="bg-[#E8A9A9] flex flex-col lg:flex-row items-center justify-between rounded-xl shadow-md p-6 sm:p-10 mx-auto max-w-6xl relative">
        
        {/* Left: Text */}
        <div className="text-center lg:text-left mb-10 lg:mb-0 lg:w-1/2">
          <p className="text-lg sm:text-xl md:text-2xl text-red-950 leading-relaxed">
            “ Lorem ipsum dolor sit amet,<br className="hidden sm:block" />
            consectetur adipiscing elit, sed do<br className="hidden sm:block" />
            eiusmod tempor incididunt ut labore et<br className="hidden sm:block" />
            dolore magna aliqua. Ut enim ad minim veniam,<br className="hidden sm:block" />
            quis nostrud exercitation “
          </p>
          <h6 className="text-lg sm:text-xl md:text-2xl text-red-950 mt-6 font-semibold">
            - Devon Lane
          </h6>
        </div>

        {/* Right: Images */}
        <div className="relative flex flex-col items-center lg:items-end lg:w-1/2">
          {/* Chef image */}
          <img
            src={cheff}
            alt="Chef"
            className="w-52 sm:w-64 md:w-80 lg:w-[350px] h-auto object-contain"
          />

          {/* Man image (overlapping bottom) */}
          <img
            src={man}
            alt="Customer"
            className="absolute bottom-[-20px] sm:bottom-[-25px] lg:bottom-[-30px] 
                       left-1/2 lg:left-auto lg:right-[80px] transform -translate-x-1/2 
                       w-16 sm:w-20 md:w-24 lg:w-28 h-auto rounded-full 
                       border-4 border-[#E8A9A9] shadow-md bg-[#E8A9A9]"
          />
        </div>
      </div>
    </div>
  );
}

export default WhatOur;
