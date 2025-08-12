import { motion } from "framer-motion";

export default function Invite() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-32 px-6 bg-gray-950 text-white text-center min-h-[80vh]"
    >
      {/* 🔮 Glowing Background Blobs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-20 left-1/2 w-96 h-96 bg-pink-600 opacity-20 rounded-full blur-3xl transform -translate-x-1/2 animate-pulse" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-400 opacity-20 rounded-full blur-2xl animate-ping" />
        <div className="absolute bottom-10 left-1/2 w-[500px] h-[500px] bg-purple-800 opacity-10 rounded-full blur-[200px] transform -translate-x-1/2" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-900/30 via-pink-800/10 to-purple-900/20 blur-2xl" />
      </div>

      {/* ✨ Invite Content */}
      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-extrabold mb-8 bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-md"
        >
          Let’s Build Something Brilliant
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg sm:text-xl text-indigo-100 max-w-2xl mx-auto mb-10"
        >
          If you’re looking for a passionate, animated, frontend-focused intern who blends creativity with code — I’m just one email away.
        </motion.p>

        <motion.a
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          href="mailto:santhoshmariappan13@gmail.com"
          className="inline-block relative px-8 py-3 bg-indigo-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:bg-indigo-700 transition-all duration-300 overflow-hidden"
        >
          <span className="relative z-10">📨 Send Internship Invite</span>
          {/* ✨ Button shimmer effect */}
          <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer pointer-events-none" />
        </motion.a>
      </div>
    </section>
  );
}
