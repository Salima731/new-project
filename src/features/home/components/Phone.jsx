import phone from "../../../../public/phone.png";
import playStore from "../../../../public/playStore.png";
import apple from "../../../../public/apple.png";

function Phone() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-10 bg-[#F3C2C2] py-20 px-10">
    
      <div className="flex justify-center md:justify-end w-full md:w-1/2">
        <img src={phone} alt="Phone mockup" className="w-[300px] md:w-[380px]" />
      </div>

    
      <div className="text-left md:w-1/2 space-y-4">
        <h6 className="text-[#B22222] font-semibold tracking-wider">
          GET START TODAY
        </h6>
        <h4 className="text-xl md:text-4xl font-semibold text-[#2C2C2C]">
          Download our App
        </h4>
        <p className="  text-lg  text-red-950 max-w-md">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
        </p>

        {/* Store Buttons */}
        <div className="flex gap-4 mt-6">
          {/* App Store Button */}
          <div className="flex items-center bg-black text-white rounded-lg px-4 py-2 hover:scale-105 transition duration-300">
            <img src={apple} alt="App Store" className="w-6 h-6 mr-2" />
            <div className="pl-5 pr-5">
              <p className="text-xs text-gray-200">Download on the</p>
              <h3 className="text-xl ">App Store</h3>
            </div>
          </div>

          <div className="flex items-center bg-black text-white rounded-lg px-4 py-2 hover:scale-105 transition duration-300">
            <img src={playStore} alt="Play Store" className="w-7 h-6 mr-0" />
            <div className="pl-5 pr-5">
              <p className="text-xs text-gray-200">Download on the</p>
              <h3 className="text-xl ">Play Store</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Phone;
