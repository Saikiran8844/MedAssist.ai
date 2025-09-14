"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <header className="absolute w-full z-20 backdrop-blur bg-white/70 shadow-sm">
      <nav className="absolute top-0 left-0 w-full flex items-center justify-between px-12 py-6 z-50 bg-transparent">
        {/* Logo */}
        <div className="text-[#915EFF] text-2xl font-bold">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-extrabold tracking-wide"
          >
            <Link href="/">MediAssist.AI</Link>
          </motion.div>
        </div>

        {/* Links */}
        <div className="hidden md:flex space-x-8 text-white-100 font-medium">
          <motion.div
            className="hidden md:flex space-x-8 text-white-800 font-medium"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div whileHover={{ scale: 1.1, color: "#4f46e5" }}>
              <Link href="/">Home</Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1, color: "#4f46e5" }}>
              <Link href="/upload">Upload Report</Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1, color: "#4f46e5" }}>
              <Link href="/analysis/demo">Report Analysis</Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Right */}
        {/* Right-side CTAs */}
        <div className="flex space-x-4 text-sm">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link href="/signin" className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-[#915EFF] transition">
              Sign In
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link href="/learn" className="text-gray-500 hover:text-gray-700 transition">
              Learn More
            </Link>
          </motion.div>
        </div>
      </nav>
    </header>
  );
}
