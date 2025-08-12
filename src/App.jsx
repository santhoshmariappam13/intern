// src/App.jsx
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Invite from "./components/Invite";
import Footer from "./components/Footer";
export default function App() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-blue-100 to-indigo-200">
      {/* ANIMATED BACKGROUND LAYER */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute w-[60vw] h-[60vw] bg-indigo-300 rounded-full blur-3xl opacity-20 top-[-10%] left-[-20%] animate-pulse"></div>
        <div className="absolute w-[80vw] h-[80vw] bg-purple-400 rounded-full blur-3xl opacity-20 bottom-[-20%] right-[-25%] animate-ping"></div>
      </div>

      <Hero />
      <About />
      <Skills />
      <Invite />
      <Footer />
    </main>
  );
}
