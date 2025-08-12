import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;

    gsap.fromTo(
      el,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  const tech = ["HTML", "CSS", "JavaScript", "React", "Tailwind", "Framer Motion"];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden py-32 px-6 min-h-screen bg-gray-950 text-white"
    >
      {/* 🔮 Glowing Background Blobs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-indigo-500 opacity-20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-10 right-0 w-72 h-72 bg-purple-400 opacity-20 rounded-full blur-2xl animate-ping" />
        <div className="absolute bottom-10 left-1/2 w-[600px] h-[600px] bg-pink-700 opacity-10 rounded-full blur-[200px] transform -translate-x-1/2" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-900/20 via-pink-700/10 to-indigo-800/20 blur-3xl" />
      </div>

      {/* 🧠 Skills Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-extrabold mb-12 bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-md"
        >
          What I Bring
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {tech.map((skill, i) => (
            <motion.div
              key={skill}
              className="p-6 bg-white/10 backdrop-blur-xl rounded-2xl shadow-lg border border-white/10 text-indigo-100 font-semibold hover:scale-105 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
