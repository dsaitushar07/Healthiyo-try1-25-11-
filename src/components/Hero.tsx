// export default function Hero() {
//   return (
//     <section className="min-h-screen flex items-center justify-center ">
//       <div className="max-w-3xl mx-auto text-center px-6">
//         <div className="inline-block mb-6 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-medium border border-blue-200">
//           Launching Soon!
//         </div>

//         <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6">
//           Health Is&nbsp;
//           <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//             Your Own
//           </span>
//         </h1>

//         <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
//           Your personal space for real, reliable health guidance built with
//           certified experts and thoughtful AI.
//         </p>

//         <div className="flex flex-col sm:flex-row gap-4 justify-center">
//           <a
//             href="#waitlist"
//             className="px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all"
//           >
//             Join Waitlist
//           </a>

//           <a
//             href="#features"
//             className="px-8 py-4 rounded-xl border border-gray-300 font-medium hover:bg-gray-100 transition-all"
//           >
//             Explore Features
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }

export default function Hero() {
  return (
    <section
      className="min-h-screen flex items-center mt-6 justify-center"
      id="hero"
    >
      <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
        {/* Badge with subtle hover effect */}
        <div className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 rounded-full bg-white shadow-sm border border-blue-100 backdrop-blur-sm">
          <span className="w-2 h-2 animate-ping rounded-full bg-green-700"></span>
          <span className="text-sm font-semibold text-blue-700 tracking-wide">
            &nbsp;Launching Soon
          </span>
        </div>

        {/* Main heading with enhanced typography */}
        <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tight mb-8">
          <span className="text-slate-600 mb-2">Health Is&nbsp;</span>
          <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
            Your Own
          </span>
        </h1>

        {/* Subheading with improved spacing */}
        <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto font-light">
          Your personal space for real, reliable health guidance built with
          certified experts and thoughtful AI.
        </p>

        {/* CTA buttons with enhanced styling */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#waitlist"
            className="group px-10 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-200"
          >
            <span className="flex items-center gap-2">
              Join Waitlist
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>
          </a>

          <a
            href="#features"
            className="px-10 py-4 rounded-2xl bg-white border-2 border-gray-200 font-semibold text-gray-700 hover:border-blue-300 hover:text-blue-700 hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
          >
            Explore Features
          </a>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 flex items-center justify-center gap-8 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5 text-blue-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>Certified Experts</span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5 text-blue-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                clipRule="evenodd"
              />
            </svg>
            <span>Privacy First</span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5 text-blue-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span>AI-Powered</span>
          </div>
        </div>
      </div>
    </section>
  );
}
