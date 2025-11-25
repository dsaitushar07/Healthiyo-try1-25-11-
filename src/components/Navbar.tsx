// export default function Navbar() {
//   return (
//     <nav className="w-full fixed top-0 z-40 bg-white/70 backdrop-blur-md border-b border-gray-200">
//       <div className="max-w-4xl border rounded-full mx-auto px-6 py-4 my-4 flex justify-between items-center">
//         <a
//           href="#hero"
//           className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
//         >
//           <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center pulse-animation">
//             <i className="fas fa-heartbeat text-white text-xl"></i>
//           </div>
//           <h1 className="text-2xl font-bold tracking-tight">HealthIYO</h1>
//         </a>

//         <div className="space-x-6 hidden md:flex font-medium">
//           <a href="#features" className="hover:text-blue-600">
//             Features
//           </a>
//           <a href="#about" className="hover:text-blue-600">
//             About
//           </a>
//           <a href="#waitlist" className="hover:text-blue-600">
//             Join Waitlist
//           </a>
//         </div>
//       </div>
//     </nav>
//   );
// }

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 z-40 bg-white/70 backdrop-blur-md">
      {/* Navbar container */}
      <div
        className="max-w-4xl mx-auto px-6 flex justify-between items-center 
                   border rounded-full my-2 shadow-sm shadow-cyan-700"
        style={{ height: "65px" }} // <<--- CONTROL NAVBAR HEIGHT HERE
      >
        {" "}
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center">
            <i className="fas fa-heartbeat text-white text-xl"></i>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">HealthIYO</h1>
        </a>
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 font-medium">
          <a href="#features" className="hover:text-blue-600">
            Features
          </a>
          <a href="#about" className="hover:text-blue-600">
            About
          </a>
          <a href="#waitlist" className="hover:text-blue-600">
            Join Waitlist
          </a>
        </div>
        {/* Mobile menu button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          <i className="fas fa-bars text-2xl text-gray-700"></i>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="flex flex-col items-start px-6 py-4 space-y-4">
            <a
              href="#features"
              onClick={() => setOpen(false)}
              className="text-gray-700 hover:text-blue-600"
            >
              Features
            </a>
            <a
              href="#about"
              onClick={() => setOpen(false)}
              className="text-gray-700 hover:text-blue-600"
            >
              About
            </a>
            <a
              href="#waitlist"
              onClick={() => setOpen(false)}
              className="text-gray-700 hover:text-blue-600"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
