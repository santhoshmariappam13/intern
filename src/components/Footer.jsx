import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden py-10 px-6 bg-gray-950 text-white text-center">
      {/* ✨ Glowing Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-80px] left-1/2 w-80 h-80 bg-indigo-500 opacity-20 rounded-full blur-3xl -translate-x-1/2 animate-pulse" />
        <div className="absolute bottom-[-80px] right-0 w-72 h-72 bg-purple-500 opacity-10 rounded-full blur-2xl animate-ping" />
      </div>

      {/* 🌐 Footer Content */}
      <div className="relative z-10 flex justify-center gap-8 mb-4">
        <motion.a
          href="https://linkedin.com/in/santhosh-m-2b1471220"
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.2 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="text-indigo-300 hover:text-white text-2xl transition-all duration-300"
        >
          <FaLinkedin />
        </motion.a>

        <motion.a
          href="https://github.com/santhoshmariappam13"
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.2 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="text-indigo-300 hover:text-white text-2xl transition-all duration-300"
        >
          <FaGithub />
        </motion.a>

        <motion.a
          href="mailto:santhoshmariappan13@gmail.com"
          whileHover={{ scale: 1.2 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="text-indigo-300 hover:text-white text-2xl transition-all duration-300"
        >
          <FaEnvelope />
        </motion.a>
      </div>

      <p className="relative z-10 text-sm text-indigo-100">
        © {new Date().getFullYear()} Santhosh M | DCI Intern Experts 🚀
      </p>
    </footer>
  );
}
