import { FaSearch } from "react-icons/fa";

function Navbar() {
  return (
    <div className="flex items-center justify-evenly px-4 py-2 bg-white shadow-md">

      {/* Logo */}
      <div>
        <img src="/assets/logo.png" alt="logo" className="w-11" />
      </div>

      {/* Tutorials */}
      <div>
        <select className="border px-2 py-1 rounded text-sm">
          <option>Tutorials</option>
        </select>
      </div>

      {/* References */}
      <div>
        <select className="border px-2 py-1 rounded text-sm">
          <option>References</option>
        </select>
      </div>

      {/* Certifications (fixed) */}
      <div>
        <select className="border px-2 py-1 rounded text-sm">
          <option>Certifications</option>
        </select>
      </div>

      {/* Certifications duplicate (as you wrote) */}
      <div>
        <select className="border px-2 py-1 rounded text-sm">
          <option>Certifications</option>
        </select>
      </div>

      {/* Search */}
      <div className="flex items-center border rounded-full px-2 py-1 bg-gray-100">
        <input
          type="search"
          className="bg-transparent outline-none px-2 w-28"
        />
        <FaSearch className="text-gray-500" />
      </div>

      {/* Menu */}
      <div className="text-xl cursor-pointer">⋮</div>

      {/* Links */}
      <div className="flex gap-3 text-sm">
        <a href="#" className="hover:text-green-600">Bootcamps</a>
        <a href="#" className="hover:text-green-600">Spaces</a>
        <a href="#" className="hover:text-green-600">Teachers</a>
        <a href="#" className="text-green-600 font-semibold">Upgrade</a>
        <a href="#" className="text-green-600 font-semibold">Get Certified</a>
      </div>

      {/* Button */}
      <button className="bg-green-600 text-white px-4 py-1 rounded-full hover:bg-green-700">
        Sign In
      </button>

    </div>
  );
}

export default Navbar;