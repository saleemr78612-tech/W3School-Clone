import { FaYoutube, FaLinkedin, FaDiscord, FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";

export default function RightBar() {
  return (
    <div className="w-64 bg-gray-200 p-3">
      
      {/* Top Card */}
      <div className="bg-[#2d2f3f] rounded-lg p-5 text-center text-white">
        
        {/* Logo */}
        <h1 className="text-3xl font-bold text-green-400">
          W<span className="text-sm align-super">3</span>
        </h1>
        <p className="text-green-400 text-sm mb-4">schools</p>

        {/* Text */}
        <h2 className="text-lg font-semibold">
          Every Course.
          <br />
          Every Certificate.
        </h2>

        {/* Lock Icon */}
        <div className="text-6xl my-6">🔒</div>

        {/* Button */}
        <button className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-md text-sm font-medium">
          Get Started
        </button>
      </div>

      {/* Color Picker */}
      <div className="text-center mt-6">
        <h3 className="font-semibold tracking-wide">COLOR PICKER</h3>

        <div className="flex justify-center mt-3">
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-red-500 via-yellow-400 via-green-400 via-blue-500 to-purple-600"></div>
        </div>
      </div>

      {/* Social Icons */}
      <div className="flex justify-center gap-3 mt-6 text-xl">
        <FaYoutube />
        <FaLinkedin />
        <FaDiscord />
        <FaFacebook />
        <FaInstagram />
        <FaTiktok />
      </div>

      {/* Remove Ads */}
      <p className="text-center text-blue-600 mt-4 text-sm cursor-pointer hover:underline">
        REMOVE ADS
      </p>
    </div>
  );
}