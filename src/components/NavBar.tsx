import { useState } from "react";
import Link from "next/link";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/router";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const router = useRouter();

  const items = [
    { name: "Home", url: "/" },
    { name: "Our Team", url: "/team" },
    { name: "Projects", url: "/projects" },
    { name: "Contact Us", url: "/contact" },
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-900 via-purple-900 to-pink-900 p-8 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        {/* Company Name */}
        <h1
          onClick={() => router.push("/")}
          className="text-white text-2xl font-bold cursor-pointer"
        >
          Link Labs
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {items.map((item, index) => (
            <Link
              key={index}
              href={item.url}
              className="text-white hover:text-gray-300"
            >
              {item.name}
            </Link>
          ))}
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
            {items.map((item, index) => (
              <li key={index}>
                <Link
                  href={item.url}
                  className="text-white text-center hover:text-gray-300"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
