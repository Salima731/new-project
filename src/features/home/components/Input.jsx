import linkedin from "../../../../public/linkedin.png";
import be from "../../../../public/be.png";
import insta from "../../../../public/insta.png";
import vec from "../../../../public/vec.png";
import logo from "../../../../public/logo.png";

function Input() {
  return (
    <div className="bg-white text-gray-900">
      {/* Newsletter Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center bg-[#AD3439] px-6 sm:px-10 md:px-16 py-10 gap-6">
        {/* Text */}
        <div className="text-center lg:text-left w-full lg:w-1/2">
          <h4 className="text-2xl font-semibold text-white mb-2">Newsletter</h4>
          <h6 className="text-white text-sm sm:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit
          </h6>
        </div>

        {/* Input form */}
        <form className="flex flex-col sm:flex-row items-center w-full lg:w-1/2 max-w-md gap-3 sm:gap-0">
          <input
            type="text"
            placeholder="Enter your email"
            className="flex-1 px-4 py-2 text-gray-800 border-2 border-gray-300 bg-white focus:outline-none focus:border-red-900 rounded-md sm:rounded-l-md"
          />
          <button
            type="submit"
            className="w-full sm:w-auto px-5 py-2 text-white bg-red-900 hover:bg-red-700 transition rounded-md sm:rounded-r-md"
          >
            Submit
          </button>
        </form>
      </div>

      {/* Links & Social Icons */}
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start px-6 sm:px-10 md:px-16 py-8 gap-6">
        {/* Links */}
        <ul className="flex flex-wrap justify-center md:justify-start gap-4 text-gray-700 text-sm sm:text-base">
          <li>About Us</li>
          <li>Contact</li>
          <li>FAQs</li>
          <li>Privacy Policy</li>
        </ul>

        {/* Social Icons */}
        <ul className="flex justify-center md:justify-end items-center gap-3">
          <li>
            <a href="#">
              <img src={linkedin} className="h-8 w-8 sm:h-10 sm:w-10" alt="LinkedIn" />
            </a>
          </li>
          <li>
            <a href="#">
              <img src={be} className="h-8 w-8 sm:h-10 sm:w-10" alt="Behance" />
            </a>
          </li>
          <li>
            <a href="#">
              <img src={insta} className="h-8 w-8 sm:h-10 sm:w-10" alt="Instagram" />
            </a>
          </li>
          <li>
            <a href="#">
              <img src={vec} className="h-8 w-8 sm:h-10 sm:w-10" alt="Vector" />
            </a>
          </li>
          <li>
            <a href="#">
              <img src={logo} className="h-16 w-16 sm:h-20 sm:w-20 object-contain" alt="Logo" />
            </a>
          </li>
        </ul>
      </div>

      {/* Footer Description */}
      <div className="px-6 sm:px-10 md:px-16 pb-8 text-center md:text-left">
        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
          exercitation. Contact us at
          <span className="text-red-700 font-semibold"> Contact us</span>
        </p>
      </div>
    </div>
  );
}

export default Input;
