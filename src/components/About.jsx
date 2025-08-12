import { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;

    gsap.fromTo(
      el,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );

    // Floating effect
    const bg = bgRef.current;
    let angle = 0;
    const float = () => {
      angle += 0.01;
      const x = Math.sin(angle) * 10;
      const y = Math.cos(angle) * 10;
      if (bg) bg.style.transform = `translate(${x}px, ${y}px)`;
      requestAnimationFrame(float);
    };
    float();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden py-32 px-6 min-h-screen text-white bg-gray-950 flex items-center justify-center"
    >
      {/* 🧊 Particles */}
      <Particles
        id="tsparticles-about"
        init={particlesInit}
        options={{
          fullScreen: { enable: false },
          background: { color: "transparent" },
          fpsLimit: 60,
          particles: {
            number: { value: 50 },
            size: { value: 2 },
            color: { value: "#ffffff" },
            opacity: { value: 0.2 },
            move: { enable: true, speed: 0.6 },
            links: {
              enable: true,
              color: "#ffffff",
              distance: 140,
              opacity: 0.2,
              width: 1,
            },
          },
        }}
        className="absolute top-0 left-0 w-full h-full z-0"
      />

      {/* 🔮 Animated Blobs + Glow */}
      <div className="absolute inset-0 z-0">
        <div
          ref={bgRef}
          className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-indigo-500 opacity-30 rounded-full blur-3xl animate-pulse"
        />
        <div className="absolute bottom-[-150px] right-[-150px] w-[500px] h-[500px] bg-pink-500 opacity-20 rounded-full blur-3xl animate-ping" />
        <div className="absolute top-1/2 left-1/2 w-[700px] h-[700px] bg-blue-700 opacity-10 rounded-full blur-[250px] transform -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-900/20 via-pink-700/10 to-indigo-800/20 blur-3xl z-0" />
      </div>

      {/* 💬 About Content */}
      <div className="relative z-10 max-w-3xl text-center">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9, y: -30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl sm:text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-md"
        >
          Why Me?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-lg sm:text-xl font-light text-indigo-100 leading-relaxed"
        >
          I specialize in creating immersive, modern UIs powered by animation and design synergy.
          Using <strong>React.js</strong>, <strong>Tailwind CSS</strong>, and motion tools like
          <span className="text-indigo-300 font-semibold"> Framer Motion </span>
          & <span className="text-pink-300 font-semibold">GSAP</span>,
          I bridge creativity and code into elegant user experiences.
        </motion.p>
      </div>
    </section>
  );
}
