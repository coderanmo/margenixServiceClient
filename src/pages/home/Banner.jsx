
import { motion } from "framer-motion";
import { Link } from "react-router";

export default function Banner() {
  return (
    <section className="w-full min-h-[70vh] flex items-center justify-center text-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-4 py-16 relative overflow-hidden">

  {/* Background Glow */}
  <div className="absolute inset-0 flex justify-between opacity-10 pointer-events-none">
    <div className="w-44 h-44 bg-white rounded-full blur-2xl mt-10 ml-10"></div>
    <div className="w-60 h-60 bg-white rounded-full blur-3xl mb-10 mr-10"></div>
  </div>

  {/* Single Unified Banner Part */}
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }} 
    animate={{ opacity: 1, scale: 1 }} 
    transition={{ duration: 0.8 }}
    className="max-w-3xl w-full px-4 relative z-10"
  >

    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
      Welcome to <span className="text-yellow-300">MarsGenix</span>
    </h1>

    <p className="mt-4 text-base sm:text-lg md:text-xl text-gray-200">
      Your trusted hyperlocal helper platform for fast & reliable daily services.
    </p>

    <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center w-full px-2">
      <Link to={'/services'}><button className="cursor-pointer w-full sm:w-auto bg-white text-blue-600 font-semibold px-6 py-3 rounded-xl text-lg hover:bg-gray-100 shadow-lg">
        Get Started
      </button></Link>

      <Link to={'/services'}><button className="cursor-pointer w-full sm:w-auto bg-yellow-400 text-black font-semibold px-6 py-3 rounded-xl text-lg hover:bg-yellow-300 shadow-lg">
        Explore Services
      </button></Link>
    </div>

  </motion.div>

</section>
  );
}
