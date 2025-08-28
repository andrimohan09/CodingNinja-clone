import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-8 lg:px-16 xl:px-24">
        
        {/* Left Section: Logo and Navigation Items */}
        <div className="flex items-center space-x-12">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="/icons/logo.svg"
              alt="Coding Ninjas Logo"
              className="h-8"
            />
          </div>
          
          {/* Navigation Buttons */}
          <div className="flex space-x-8 items-center">
            <button className="flex items-center hover:text-gray-600 text-gray-800 text-lg font-medium">
              Job Bootcamp
              <span className="ml-2">
                <img className='h-3 w-3' src="/icons/down-arrow.png" alt="dropdown" />
              </span>
            </button>
            
            <button className="flex items-center hover:text-gray-600 text-gray-800 text-lg font-medium">
              IIT Certifications
              <span className="ml-2">
                <img className='h-3 w-3' src="/icons/down-arrow.png" alt="dropdown" />
              </span>
            </button>
            
            <button className="flex items-center hover:text-gray-600 text-gray-800 text-lg font-medium">
              New Launches
              <span className="ml-2">
                <img className='h-3 w-3' src="/icons/down-arrow.png" alt="dropdown" />
              </span>
            </button>
          </div>
        </div>

        {/* Right Section: Login Button */}
        <button className="bg-orange-500 hover:bg-orange-600 text-white py-2 px-6 rounded-lg text-lg font-medium">
          Login
        </button>
      </div>
    </nav>
  )
}

export default Navbar;