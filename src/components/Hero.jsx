import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef, useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function Hero() {
  const bgRef = useRef(null);

  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  // 🧲 Floating orb tracking the cursor
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const orbX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const orbY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const x = useTransform(orbX, [0, window.innerWidth], [-100, 100]);
  const y = useTransform(orbY, [0, window.innerHeight], [-100, 100]);

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section className="relative overflow-hidden min-h-screen flex items-center justify-center text-white bg-gray-950 px-6">
      {/* 🧊 Particle Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: { enable: false },
          background: { color: "transparent" },
          fpsLimit: 60,
          particles: {
            number: { value: 60 },
            size: { value: 3 },
            color: { value: "#ffffff" },
            opacity: { value: 0.3 },
            move: { enable: true, speed: 1 },
            links: {
              enable: true,
              color: "#ffffff",
              distance: 150,
              opacity: 0.2,
              width: 1,
            },
          },
        }}
        className="absolute top-0 left-0 w-full h-full z-0"
      />

      {/* 🔮 Glowing Background Layers */}
      <div className="absolute inset-0 z-0">
        <motion.div
          ref={bgRef}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.3, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="absolute top-[-150px] left-[-150px] w-[400px] h-[400px] bg-indigo-500 rounded-full blur-3xl animate-pulse"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.7 }}
          className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-pink-500 rounded-full blur-3xl animate-ping"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.9 }}
          className="absolute top-1/2 left-1/2 w-[700px] h-[700px] bg-blue-700 rounded-full blur-[250px] transform -translate-x-1/2 -translate-y-1/2"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.1 }}
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-900/20 via-pink-700/10 to-indigo-800/20 blur-3xl z-0"
        />
      </div>

      {/* 🪩 Floating Cursor Orb */}
      <motion.div
        style={{ x, y }}
        className="pointer-events-none fixed z-10 top-1/2 left-1/2 w-32 h-32 bg-gradient-to-br from-purple-500 via-indigo-400 to-pink-500 rounded-full blur-3xl opacity-40 animate-pulse"
        whileHover={{
          scale: 1.2,
          opacity: 0.6,
          transition: { duration: 0.3 },
        }}
        whileTap={{
          scale: 0.9,
          opacity: 0.3,
        }}
      />

      {/* 🌟 Hero Content */}
      <div className="relative z-10 max-w-3xl text-center">
        <motion.h1
          initial={{ opacity: 0, scale: 0.8, y: -40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl sm:text-6xl font-extrabold leading-tight bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-md"
        >
          Welcome to <span className="text-white">DCI Intern Experts</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="mt-6 text-lg sm:text-xl font-light text-indigo-100"
        >
          Turning ideas into interactive magic. Experience innovation through design and code.
        </motion.p>

        <motion.a
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          href="#contact"
          className="mt-10 inline-block px-8 py-3 bg-indigo-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:bg-indigo-700 transition-all duration-300 relative overflow-hidden"
        >
          <span className="relative z-10">Let’s Work Together</span>
          {/* ✨ Shimmer effect */}
          <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
        </motion.a>
      </div>
    </section>
  );
}