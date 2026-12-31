
import { motion } from "framer-motion";
import { Mail, MessageCircle, ArrowUpRight } from "lucide-react";

import {
  FaLinkedin,
  FaReact,
  FaJs,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaDatabase,
  FaNodeJs,
  FaGithub,
} from "react-icons/fa";

const floatingLogos = [
  { icon: FaReact, left: "12%", delay: 0, duration: 15, size: 42 },
  { icon: FaJs, left: "28%", delay: 3, duration: 18, size: 38 },
  { icon: FaJava, left: "45%", delay: 6, duration: 16, size: 43 },
  { icon: FaHtml5, left: "62%", delay: 1.5, duration: 17, size: 40 },
  { icon: FaCss3Alt, left: "80%", delay: 4.5, duration: 19, size: 42 },
  { icon: FaGitAlt, left: "92%", delay: 8, duration: 16, size: 38 },
  { icon: FaDatabase, left: "20%", delay: 10, duration: 20, size: 36 },
  { icon: FaNodeJs, left: "72%", delay: 11, duration: 18, size: 42 },
  { icon: FaGithub, left: "52%", delay: 13, duration: 17, size: 40 },
];

function FloatingTechLogos() {
  return (
    <div className="pointer-events-none absolute left-0 top-0 z-[1] h-screen w-full overflow-hidden">
      {floatingLogos.map((logo, index) => {
        const Icon = logo.icon;

        return (
          <motion.div
            key={index}
            initial={{
              y: "110vh",
              opacity: 0,
              rotate: -15,
              scale: 0.7,
            }}
            animate={{
              y: "-20vh",
              opacity: [0, 0.65, 0.65, 0],
              rotate: [-15, 5, -5, 15],
              scale: [0.7, 1, 1, 0.8],
            }}
            transition={{
              duration: logo.duration,
              delay: logo.delay,
              repeat: Infinity,
              ease: "linear",
              times: [0, 0.2, 0.75, 1],
            }}
            style={{
              left: logo.left,
              position: "absolute",
              bottom: 0,
            }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-violet-200 shadow-[0_0_25px_rgba(139,92,246,0.12)] backdrop-blur-sm"
          >
            <Icon size={logo.size} />
          </motion.div>
        );
      })}
    </div>
  );
}

function Contact() {
  const contacts = [
    {
      name: "LinkedIn",
      description:
        "Let's connect professionally and explore career opportunities.",
      icon: FaLinkedin,
      link: "https://www.linkedin.com/in/karthik--ganesh",
      color: "text-sky-300",
      hover: "hover:border-sky-400/50",
      glow: "group-hover:shadow-sky-500/10",
    },
    {
      name: "WhatsApp",
      description:
        "Have a quick discussion, collaboration idea, or project in mind?",
      icon: MessageCircle,
      link: "https://wa.me/6381698773",
      color: "text-green-400",
      hover: "hover:border-green-400/50",
      glow: "group-hover:shadow-green-500/10",
    },
    {
      name: "Email",
      description:
        "Reach out for hiring, freelance projects, or professional inquiries.",
      icon: Mail,
      link: "https://mail.google.com/mail/?view=cm&fs=1&to=karthikganesh1326@gmail.com",
      color: "text-violet-300",
      hover: "hover:border-violet-400/50",
      glow: "group-hover:shadow-violet-500/10",
    },
  ];

  return (
    <main
      className=" relative min-h-screen overflow-hidden bg-cover bg-center bg-fixed px-6 pb-20 pt-32 text-white sm:px-12 md:px-20"
      style={{
        backgroundImage: "url('/images/contact.jpg')",
      }}
    >
      {/* Dark Background Overlay */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[#080612]/65" />

      {/* Animated Floating Technology Logos */}
      <FloatingTechLogos />

      {/* Contact Content */}
      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <p className="mb-5 text-sm tracking-[0.35em] text-violet-300">
            LET'S CONNECT
          </p>

          <h1 className="text-4xl font-bold leading-tight sm:text-6xl">
            Have an Idea?
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
              Let's Build It Together.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-300">
            I'm always open to new opportunities, interesting projects,
            and meaningful conversations. Whether you want to collaborate,
            discuss an idea, or just say hello, my inbox is always open.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid gap-7 md:grid-cols-3">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <motion.a
                key={contact.name}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
                className={`group rounded-2xl border border-white/10 bg-[#100D20]/80 p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${contact.hover} ${contact.glow}`}
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4 transition duration-300 group-hover:scale-110">
                    <Icon size={30} className={contact.color} />
                  </div>

                  <ArrowUpRight
                    size={23}
                    className="text-gray-500 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                  />
                </div>

                <h2 className="mb-3 text-2xl font-semibold">
                  {contact.name}
                </h2>

                <p className="min-h-[72px] text-base leading-7 text-gray-400">
                  {contact.description}
                </p>

                <div className={`mt-7 text-sm font-semibold ${contact.color}`}>
                  Connect with me
                  <span className="ml-2 transition-all group-hover:ml-4">
                    →
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Closing Message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-24 text-center"
        >
          <div className="mx-auto mb-6 h-px max-w-xs bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />

          <p className="text-gray-400">
            Every great opportunity starts with a conversation.
          </p>

          <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">
            Looking forward to hearing from you.
          </h2>
        </motion.div>

      </div>
    </main>
  );
}

export default Contact;
