import { useState } from "react";
import Link from "next/link";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-gradient-to-r from-blue-900 via-purple-900 to-pink-900 p-8 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        {/* Company Name */}
        <h1 className="text-white text-2xl font-bold">Link Labs</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          <Link href="/" className="text-white hover:text-gray-300">
            Home
          </Link>
          <Link href="/team" className="text-white hover:text-gray-300">
            Our Team
          </Link>
          <Link href="/projects" className="text-white hover:text-gray-300">
            Our Projects
          </Link>
          {/* Add more links as needed */}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-white focus:outline-none"
          >
            {isOpen ? (
              <XMarkIcon className="h-8 w-8" />
            ) : (
              <Bars3Icon className="h-8 w-8" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-900 p-4 flex flex-col items-start">
          <ul className="space-y-4">
            <li>
              <Link
                href="/"
                className="text-white text-center hover:text-gray-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/team"
                className="text-white text-center hover:text-gray-300"
              >
                Our Team
              </Link>
            </li>
            <li>
              <Link
                href="/projects"
                className="text-white text-center hover:text-gray-300"
              >
                Our Projects
              </Link>
            </li>
            {/* Add more links as needed */}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
