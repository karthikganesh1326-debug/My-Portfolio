
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Terminal } from "lucide-react";

import {
  FaJava,
  FaJs,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaChrome,
  FaCode,
  FaDatabase,
  FaTools,
} from "react-icons/fa";

// Technology logos for the animated display
const orbitLogos = [
  { icon: FaReact, x: "68%", y: "8%", delay: 0 },
  { icon: FaJs, x: "86%", y: "28%", delay: 0.5 },
  { icon: FaDatabase, x: "80%", y: "65%", delay: 1 },
  { icon: FaGitAlt, x: "52%", y: "82%", delay: 1.5 },
  { icon: FaJava, x: "17%", y: "65%", delay: 2 },
  { icon: FaHtml5, x: "10%", y: "30%", delay: 0.8 },
  { icon: FaCss3Alt, x: "35%", y: "12%", delay: 1.8 },
  { icon: FaChrome, x: "43%", y: "65%", delay: 2.5 },
];

function TechOrbit() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[520px] items-center justify-center">

      {/* Orbital circles */}
      <div className="absolute h-[95%] w-[95%] rounded-full border border-violet-400/10" />
      <div className="absolute h-[75%] w-[75%] rounded-full border border-violet-400/15" />
      <div className="absolute h-[55%] w-[55%] rounded-full border border-violet-400/20" />
      <div className="absolute h-[35%] w-[35%] rounded-full border border-cyan-300/20" />

      {/* Orbital glow */}
      <div className="absolute h-48 w-48 rounded-full bg-violet-600/20 blur-[80px]" />

      {/* Center icon */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          boxShadow: [
            "0 0 20px rgba(139,92,246,0.15)",
            "0 0 45px rgba(139,92,246,0.4)",
            "0 0 20px rgba(139,92,246,0.15)",
          ],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-10 flex h-24 w-24 items-center justify-center rounded-3xl border border-violet-300/30 bg-[#17112d]/90 text-violet-300 backdrop-blur-xl sm:h-28 sm:w-28"
      >
        <FaCode size={48} />
      </motion.div>

      {/* Slowly rotating technology logos */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{
          duration: 100,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {orbitLogos.map((logo, index) => {
          const Icon = logo.icon;

          return (
            <div
              key={index}
              className="absolute z-20"
              style={{
                left: logo.x,
                top: logo.y,
                transform: "translate(-50%, -50%)",
              }}
            >
              {/* Logo animation */}
              <motion.div
                initial={{ opacity: 0.4, scale: 0.9 }}
                animate={{
                  opacity: [0.4, 1, 0.4],
                  scale: [0.9, 1.08, 0.9],
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 4 + (index % 3),
                  delay: logo.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#17152b]/90 text-violet-200 shadow-[0_0_25px_rgba(139,92,246,0.2)] backdrop-blur-xl sm:h-[68px] sm:w-[68px]"
              >
                <Icon size={30} />
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      {/* Rotating decorative orbit */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute h-[88%] w-[88%] rounded-full border border-dashed border-violet-400/10"
      >
        <div className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_15px_#67e8f9]" />
      </motion.div>

    </div>
  );
}

function About() {
  // Technical skills
  const skills = [
    { name: "Java", icon: FaJava, color: "#ED8B00" },
    { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
    { name: "Spring Boot", icon: FaCode, color: "#6DB33F" },
    { name: "React.js", icon: FaReact, color: "#61DAFB" },
    { name: "Tailwind CSS", icon: FaCode, color: "#06B6D4" },
    { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
    { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
    { name: "SQL", icon: FaDatabase, color: "#4479A1" },
    { name: "MySQL", icon: FaDatabase, color: "#4479A1" },
    { name: "MongoDB", icon: FaDatabase, color: "#47A248" },
  ];

  // Development tools
  const tools = [
    { name: "IntelliJ IDEA", icon: FaCode, color: "#FE315D" },
    { name: "VS Code", icon: FaCode, color: "#23A9F2" },
    { name: "Postman", icon: FaTools, color: "#FF6C37" },
    { name: "Git", icon: FaGitAlt, color: "#F05032" },
    { name: "Chrome", icon: FaChrome, color: "#4285F4" },
    { name: "Claude", icon: FaCode, color: "#D97757" },
  ];

  // Reusable compact boxes
  const renderItems = (items) =>
    items.map((item, index) => {
      const Icon = item.icon;

      return (
        <motion.div
          key={item.name}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.06 }}
          whileHover={{ y: -4, scale: 1.04 }}
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#11111D]/80 px-4 py-3 backdrop-blur-md transition-all duration-300 hover:border-white/25 hover:bg-white/10"
        >
          <Icon size={23} style={{ color: item.color }} />

          <span className="whitespace-nowrap text-sm font-medium text-gray-200">
            {item.name}
          </span>
        </motion.div>
      );
    });

  return (
    <main
      className=" relative min-h-screen overflow-hidden bg-cover bg-center bg-fixed px-6 pb-24 pt-32 text-white sm:px-12 md:px-20"
      style={{ backgroundImage: "url('/images/about.jpg')" }}
    >
      {/* Background overlay */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-[#050610]/65" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* ABOUT ME */}
        <section className="mb-28 grid items-center gap-14 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-5 text-2xl tracking-[0.3em] text-violet-300">
              WHO I AM
            </p>

            <div className="space-y-5 text-base leading-8 text-gray-300">
              <p>
                I'm a Software Developer passionate about turning ideas into practical, reliable digital solutions. I enjoy exploring new technologies, solving problems, 
                and building applications that balance functionality with intuitive user experiences.
              </p>

              <p>
               I hold a Bachelor of Engineering in Computer Science and Engineering (B.E. CSE) from Info Institute of Engineering, Coimbatore.
              </p>

              <div className="mt-6">
                <p className="mb-4 text-gray-300">
                Beyond technology, I enjoy exploring different interests
                 that keep me motivated and bring fresh perspectives to life:</p>

                <div className="flex flex-col gap-3">
                  {[
                    { icon: "⚽", name: "Playing Football" },
                    { icon: "🎬", name: "Wacthing Movies" },
                    { icon: "✈️", name: "Traveling and Exploring New Places" },
                  ].map((hobby) => (
                    <span
                      key={hobby.name}
                      className="flex items-center gap-2 text-sm text-gray-300 transition-colors duration-300 hover:text-violet-400"
                    >
                      <span className="text-lg">{hobby.icon}</span>
                      {hobby.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* EXPLORE MY WORK BUTTON */}
            <Link
              to="/projects"
              className="group mt-9 inline-flex items-center gap-3 rounded-lg bg-violet-600 px-7 py-3.5 font-medium text-white shadow-lg shadow-violet-600/20 transition duration-300 hover:-translate-y-1 hover:bg-violet-500"
            >
              Explore My Work

              <ArrowRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </Link>
          </motion.div>

          {/* ANIMATED TECHNOLOGY ORBIT - REPLACES PROFILE IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <TechOrbit />
          </motion.div>
        </section>

        {/* TECHNICAL SKILLS */}
        <section className="mb-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-10 text-center"
          >
            <p className="mb-4 text-sm tracking-[0.3em] text-violet-300">
              MY EXPERTISE
            </p>

            <h2 className="text-3xl font-bold sm:text-4xl">
              Technical <span className="text-violet-400">Skill Set</span>
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3">
            {renderItems(skills)}
          </div>
        </section>

        {/* TOOLS I USE */}
        <section className="mb-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-10 text-center"
          >
            <p className="mb-4 text-sm tracking-[0.3em] text-violet-300">
              MY WORKSPACE
            </p>

            <h2 className="text-3xl font-bold sm:text-4xl">
              Tools I <span className="text-violet-400">Use</span>
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3">
            {renderItems(tools)}
          </div>
        </section>

        {/* CLOSING SECTION */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <Terminal
            size={36}
            className="mx-auto mb-6 text-violet-400"
          />

          <h2 className="text-3xl font-bold sm:text-4xl">
            Always Learning.
            <span className="block text-violet-400">
              Always Building.
            </span>
          </h2>

          <p className="mt-6 leading-8 text-gray-400">
            Every project is an opportunity to learn something new. I'm excited to keep exploring technology, building meaningful digital experiences, and connecting with people who share the same passion. Have an idea, opportunity, or project in mind? Let's connect and create something amazing together.
          </p>

          {/* CONTACT BUTTON */}
          <Link
            to="/contact"
            className="group mt-9 inline-flex items-center gap-3 rounded-full border border-violet-600/50 bg-violet-400/20 px-8 py-4 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:bg-violet-600 hover:shadow-lg hover:shadow-violet-500/30"
          >
            Contact Me

            <ArrowRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-2"
            />
          </Link>
        </motion.section>

      </div>
    </main>
  );
}

export default About;
