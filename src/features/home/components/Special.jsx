

import biriyani from "../../../../public/biriyani.png";

function Special() {
  return (
    <div className="relative bg-[#DDA7A8] px-4 sm:px-8 py-10 overflow-hidden">
      {/* Arrows */}
      <div className="absolute top-4 sm:top-6 right-4 sm:right-10 flex gap-2 sm:gap-4">
        <button className="border-2 border-red-700 text-red-800 text-lg sm:text-2xl hover:bg-red-700 hover:text-white rounded-full p-1.5 sm:p-2 transition duration-300">
          ←
        </button>
        <button className="border-2 border-red-700 text-red-800 text-lg sm:text-2xl hover:bg-red-200 rounded-full p-1.5 sm:p-2 transition duration-300">
          →
        </button>
      </div>

      {/* Title */}
      <h4 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center sm:text-left pt-3 pb-8 sm:pb-10 text-black">
        Special deals
      </h4>

      {/* Cards */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-12">
        {/* First Card */}
        <div className="rounded-2xl shadow-lg hover:shadow-2xl p-6 sm:p-8 bg-[#f7dcdc]">
          <img
            className="w-64 sm:w-72 md:w-96 h-48 sm:h-56 md:h-72 object-cover rounded-lg"
            src={biriyani}
            alt="Special Dish 1"
          />
          <div className="flex justify-center mt-6">
            <button className="border-2 border-red-800 hover:bg-red-400 text-white py-2 px-6 rounded-full w-40 sm:w-48 text-center bg-red-800">
              order now
            </button>
          </div>
        </div>

        {/* Second Card */}
        <div className="rounded-2xl shadow-lg hover:shadow-2xl p-6 sm:p-8 bg-[#f7dcdc] opacity-80">
          <img
            className="w-64 sm:w-72 md:w-96 h-48 sm:h-56 md:h-72 object-cover rounded-lg"
            src={biriyani}
            alt="Special Dish 2"
          />
          <div className="flex justify-center mt-6">
            <button className="border-2 border-red-800 hover:bg-red-400 text-white py-2 px-6 rounded-full w-40 sm:w-48 text-center bg-red-800">
              order now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Special;
