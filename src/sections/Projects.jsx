
import { motion } from "framer-motion";
import {
  ExternalLink,
  ArrowUpRight,
  Code2,
  Sparkles,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
 {
  title: "HireFlow",
  category: "Full Stack Development",
  description:
    "A comprehensive HR interview management platform that simplifies the recruitment process through centralized candidate tracking, interview scheduling, interviewer assignments, evaluation management, and real-time notifications. Designed to help HR teams organize hiring activities, monitor interview progress, and manage the entire interview workflow efficiently.",
  tech: ["React", "Tailwind CSS", "shadcn/ui", "Java", "Spring Boot", "Spring Security", "JWT", "MySQL"],
  image: "/images/hr.jpeg",
  github: "https://github.com/karthikganesh1326-debug/HIRE-FLOW",
  demo: "",
},
{
  title: "TRI-CORE Automations",
  category: "Automation Platform",
  description:
    "A dedicated web platform developed for TRI-CORE to streamline workflows, simplify business operations, and provide users with an organized and intuitive digital experience.",
  tech: [
    "React",
    "Java",
    "Spring Boot",
    "JavaScript",
    "MySQL", 
    "Bootstrap",
    "Tailwind CSS",
  ],
  image: "/images/tri.jpeg",
  github: "https://github.com/karthikganesh1326-debug/TRI-CORE",
  demo: "",
},
{
  title: "HOMIES",
  category: "Full Stack Development",
  description:
    "A social networking platform designed to bring people together through interactive digital experiences. Users can create and share posts, upload short-form videos and stories, manage profiles, follow other users, and engage with content through likes and comments. Features a personalized feed, user discovery, and seamless social interactions.",
  tech: ["React", "Spring Boot","Bootstrap", "MySQL", "JWT"],
  image: "/images/homie pj.jpeg",
  github: "https://github.com/karthikganesh1326-debug/HOMIES",
  demo: "",
},
  {
    title: "Secure Healthcare RAG System",
    category: "Core AI/ML Research Project | Feb 2026",
    description:
      "A secure healthcare document management and clinical report generation system powered by Retrieval-Augmented Generation. Combines hybrid semantic retrieval with LLaMA 3.3 to generate context-grounded clinical summaries across five user roles.",
    tech: [
      "Python",
      "FastAPI",
      "React",
      "MongoDB",
      "ChromaDB",
      "LLaMA 3.3",
      "Groq API",
      "JWT",
      "Sentence Transformers",
    ],
    icon: "🏥",
    github: "",
    demo: "",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

function Projects() {
  return (
    <main
      className="relative min-h-screen overflow-hidden bg-cover bg-center bg-fixed px-6 pb-28 pt-32 text-white sm:px-12 md:px-20"
      style={{ backgroundImage: "url('/images/project.jpg')" }}
    >
      {/* Background Overlay */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-[#050610]/65" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-2 text-sm font-medium uppercase tracking-[0.3em] text-violet-300">
            <Sparkles size={16} />
            My Creative Universe
            <Sparkles size={16} />
          </div>

          <h1 className="mb-5 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Things I've{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">
              Built.
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base">
            A collection of projects where ideas turn into reality.
            Exploring technologies, solving problems, and building
            meaningful digital experiences.
          </p>
        </motion.div>

        {/* Project Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid items-stretch gap-7 md:grid-cols-2"
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={cardVariants}
              whileHover={{ y: -7 }}
              transition={{ duration: 0.3 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] shadow-[0_10px_40px_rgba(0,0,0,0.2)] backdrop-blur-md transition-all duration-300 hover:border-violet-400/40 hover:bg-white/[0.07] hover:shadow-[0_15px_45px_rgba(139,92,246,0.12)]"
            >
              {/* Project Visual */}
              <div className="relative flex h-[350px] shrink-0 items-center justify-center overflow-hidden bg-violet-500/5 px-4">

                {project.image ? (
                  <motion.div
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ duration: 0.35 }}
                    className="relative flex w-full max-w-[400px] flex-col items-center"
                  >
                    {/* Monitor Screen */}
                    <div className="w-full overflow-hidden rounded-xl border border-white/20 bg-[#171923] p-1.5 shadow-[0_15px_50px_rgba(0,0,0,0.5)]">

                      {/* Browser Top Bar */}
                      <div className="flex h-7 items-center gap-1.5 rounded-t-md bg-[#242632] px-3">
                        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />

                        <div className="ml-3 flex h-4 flex-1 items-center justify-center rounded-sm bg-[#171923]">
                          <span className="text-[9px] tracking-wide text-gray-500">
                            {project.title}
                          </span>
                        </div>
                      </div>

                      {/* Website Screenshot */}
                      <div className="aspect-video w-full overflow-hidden rounded-b-md bg-white">
                          <motion.img
                            src={project.image}
                            alt={`${project.title} website preview`}
                            width={1472}
                            height={699}
                            loading="lazy"
                            whileHover={{ scale: 1.03 }}
                            transition={{ duration: 0.5 }}
                            className="block h-full w-full object-contain"/>
                        </div>
                    </div>

                    {/* Monitor Stand */}
                    <div className="h-4 w-8 bg-gradient-to-b from-[#777985] to-[#292b35]" />

                    {/* Monitor Base */}
                    <div className="h-2 w-24 rounded-full border border-white/10 bg-gradient-to-b from-[#777985] to-[#292b35]" />
                  </motion.div>
                ) : (
                  /* Default Project Icon */
                  <div className="relative flex h-40 w-40 items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-violet-400/20 bg-violet-500/10 transition-all duration-500 group-hover:scale-110 group-hover:border-violet-400/40" />

                    <div className="absolute inset-3 rounded-full border border-cyan-300/10" />

                    <span className="relative text-6xl transition-transform duration-500 group-hover:scale-110">
                      {project.icon}
                    </span>
                  </div>
                )}
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">

                {/* Category */}
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                  {project.category}
                </p>

                {/* Title */}
                <h2 className="mb-4 text-2xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-violet-300">
                  {project.title}
                </h2>

                {/* Description */}
                <p className="mb-6 text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-violet-400/15 bg-violet-500/10 px-3 py-1.5 text-xs text-violet-200 transition-colors duration-300 hover:border-violet-400/40 hover:bg-violet-500/20"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="mt-auto flex flex-wrap gap-3 pt-7">

                  {/* GitHub */}
                  <a
                    href={project.github || undefined}
                    target={project.github ? "_blank" : undefined}
                    rel={project.github ? "noopener noreferrer" : undefined}
                    onClick={(e) => {
                      if (!project.github) e.preventDefault();
                    }}
                    className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all duration-300 ${
                      project.github
                        ? "border-white/15 bg-white/5 text-white hover:border-violet-400/50 hover:bg-violet-500/15"
                        : "cursor-not-allowed border-white/10 bg-white/[0.02] text-gray-500"
                    }`}
                  >
                    <FaGithub size={17} />
                    GitHub
                    <ExternalLink size={14} />
                  </a>

                  {/* Live Demo */}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-violet-500 px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-violet-400 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]"
                    >
                      Live Demo
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>

              {/* Bottom Accent */}
              <div className="h-[2px] w-0 bg-gradient-to-r from-violet-500 to-cyan-300 transition-all duration-500 group-hover:w-full" />
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 text-center"
        >
          <Code2 className="mx-auto mb-4 text-violet-300" size={30} />

          <h3 className="mb-3 text-2xl font-semibold text-white">
            More Ideas. More Creations.
          </h3>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-gray-400">
            Always exploring, learning, and building something new.
            Every project is another opportunity to turn an idea into reality.
          </p>
        </motion.div>
      </div>
    </main>
  );
}

export default Projects;
