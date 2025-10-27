// import logo from "../../public/logo.png";
// import profile from "../../public/profile.png"
// export default function Header() {
//   return (
//     <header className="flex justify-between items-center px-6 py-3  shadow-md bg-[#F1D6D6]">
//       {/* Left side text */}
//       <img
//           src={logo}
//           alt="Profile"
//           className="w-20 h-10  border-gray-300"
//         />
     

//       {/* Right side profile */}
//       <div className="flex items-center space-x-3 ">
       
//         <div className="text-md font-semibold text-gray-800">
//         Home
//       </div>
//        <div className="text-md font-semibold text-gray-800">
//         Menu
//       </div>
//        <div className="text-md font-semibold text-gray-800">
//         Shop
//       </div>
//        <div className="text-md font-semibold text-gray-800">
//         About Us
//       </div>
//        <div className="text-md font-semibold text-gray-800">
//          <img
//           src={profile}
//           alt="Profile"
//           className="w-5 h-5  border-gray-300"
//         />
//       </div>
//       </div>
//     </header>
//   );
// }

import { useState } from "react";
import { Menu, X } from "lucide-react"; // icons
import logo from "../../public/logo.png";
import profile from "../../public/profile.png";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-[#F1D6D6] shadow-md">
      <div className="flex justify-between items-center px-4 sm:px-6 py-3">
        {/* Left side logo */}
        <img
          src={logo}
          alt="Logo"
          className="w-24 h-12 object-contain"
        />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6">
          <div className="text-md font-semibold text-gray-800">Home</div>
          <div className="text-md font-semibold text-gray-800">Menu</div>
          <div className="text-md font-semibold text-gray-800">Shop</div>
          <div className="text-md font-semibold text-gray-800">About Us</div>
          <img
            src={profile}
            alt="Profile"
            className="w-6 h-6 border border-gray-300 rounded-full"
          />
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-800 focus:outline-none"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-center space-y-4 pb-4 bg-[#F1D6D6] border-t border-gray-300">
          <div className="text-md font-semibold text-gray-800">Home</div>
          <div className="text-md font-semibold text-gray-800">Menu</div>
          <div className="text-md font-semibold text-gray-800">Shop</div>
          <div className="text-md font-semibold text-gray-800">About Us</div>
          <img
            src={profile}
            alt="Profile"
            className="w-6 h-6 border border-gray-300 rounded-full"
          />
        </div>
      )}
    </header>
  );
}

