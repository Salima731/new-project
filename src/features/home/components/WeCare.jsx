import card1 from "../../../../public/card1.png";
import card2 from "../../../../public/card2.png";
import card3 from "../../../../public/card3.png";

function WeCare() {
  return (
    <div className="relative flex flex-col lg:flex-row items-center justify-between px-4 sm:px-8 py-10 sm:py-12 bg-[#DDA7A8] overflow-hidden">
      {/* Arrows */}
      <div className="absolute top-4 sm:top-6 right-4 sm:right-10 flex gap-2 sm:gap-4">
        <button className="border-2 border-red-700 text-red-800 text-lg sm:text-2xl hover:bg-red-700 hover:text-white rounded-full p-1.5 sm:p-2 transition duration-300">
          ←
        </button>
        <button className="border-2 border-red-700 text-red-800 text-lg sm:text-2xl hover:bg-red-200 rounded-full p-1.5 sm:p-2 transition duration-300">
          →
        </button>
      </div>

      {/* Left Text Section */}
      <div className="flex flex-col items-center lg:items-start text-center lg:text-left mb-8 lg:mb-0 lg:w-1/3">
        <h2 className="text-red-800 mb-2 text-base sm:text-lg">Categories</h2>
        <h4 className="text-2xl sm:text-3xl md:text-4xl text-black mb-6">
          We Care Your Choice
        </h4>

        <div className="flex flex-col gap-3 sm:gap-4 w-full sm:w-auto items-center lg:items-start">
          <button className="bg-red-800 hover:bg-red-400 text-white py-2 px-6 rounded-full w-48 sm:w-60 text-center">
            Vegetarian
          </button>
          <button className="border-2 border-red-800 hover:bg-red-400 text-red-800 py-2 px-6 rounded-full w-48 sm:w-60 text-center">
            Fast Food
          </button>
          <button className="border-2 border-red-800 hover:bg-red-400 text-red-800 py-2 px-6 rounded-full w-48 sm:w-60 text-center">
            Italian
          </button>
          <button className="border-2 border-red-800 hover:bg-red-400 text-red-800 py-2 px-6 rounded-full w-48 sm:w-60 text-center">
            American
          </button>
          <button className="border-2 border-red-800 hover:bg-red-400 text-red-800 py-2 px-6 rounded-full w-48 sm:w-60 text-center">
            Dessert
          </button>
        </div>
      </div>

      {/* Divider Line (only on large screens) */}
      <div className="hidden lg:block mx-6 w-[6px] h-[300px] bg-red-800 rounded-full"></div>

      {/* Right Images Section */}
      <div className="flex flex-col sm:flex-col lg:flex-row justify-center items-center gap-6 mt-8 lg:mt-0 w-full lg:w-auto">
        <img
          src={card1}
          alt="Food 1"
          className="w-64 sm:w-72 md:w-80 h-52 sm:h-64 md:h-80 object-cover rounded-lg shadow-md"
        />
        <img
          src={card2}
          alt="Food 2"
          className="w-64 sm:w-72 md:w-80 h-52 sm:h-64 md:h-80 object-cover rounded-lg shadow-md"
        />
        <img
          src={card3}
          alt="Food 3"
          className="w-64 sm:w-72 md:w-80 h-52 sm:h-64 md:h-80 object-cover rounded-lg shadow-md"
        />
      </div>
    </div>
  );
}

export default WeCare;
