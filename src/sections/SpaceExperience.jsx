import { useEffect, useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionValueEvent,
} from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { Mail } from "lucide-react";

function TiltImage({ src, alt, className, loading = "lazy" }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothX = useSpring(rotateX, {
    stiffness: 180,
    damping: 18,
  });

  const smoothY = useSpring(rotateY, {
    stiffness: 180,
    damping: 18,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    rotateY.set(((x - centerX) / centerX) * 5);
    rotateX.set(-((y - centerY) / centerY) * 5);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.img
      src={src}
      alt={alt}
      width={1600}
      height={1600}
      loading={loading}
      fetchPriority={loading === "eager" ? "high" : "auto"}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: smoothX,
        rotateY: smoothY,
        transformPerspective: 800,
      }}
      whileHover={{
        scale: 1.025,
      }}
      transition={{
        scale: { duration: 0.3 },
      }}
      className={className}
    />
  );
}

function SpaceExperience() {
  // Typing animation
  const roles = [
  "Software Developer",
  "Java Developer",
  "Full Stack Developer",
]
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timer;

    if (!deleting && displayText === currentRole) {
      timer = setTimeout(() => {
        setDeleting(true);
      }, 2500);
    } else if (!deleting) {
      timer = setTimeout(() => {
        setDisplayText(
          currentRole.substring(0, displayText.length + 1)
        );
      }, 100);
    } else if (displayText.length > 0) {
      timer = setTimeout(() => {
        setDisplayText(
          currentRole.substring(0, displayText.length - 1)
        );
      }, 50);
    } else {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, deleting, roleIndex]);

  // Scroll tracking
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [loadSecondBackground, setLoadSecondBackground] = useState(false);
  const [loadThirdBackground, setLoadThirdBackground] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (progress >= 0.15) setLoadSecondBackground(true);
    if (progress >= 0.55) setLoadThirdBackground(true);
  });

  // Smooth scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 35,
    damping: 25,
    mass: 0.8,
  });

  // Background image transitions
  const image1 = useTransform(
    smoothProgress,
    [0, 0.25, 0.38],
    [1, 1, 0]
  );

  const image2 = useTransform(
    smoothProgress,
    [0.25, 0.40, 0.62, 0.78],
    [0, 1, 1, 0]
  );

  const image3 = useTransform(
    smoothProgress,
    [0.65, 0.82, 1],
    [0, 1, 1]
  );

  // Section animation
  const fade = {
    hidden: {
      opacity: 0,
      y: 45,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: "easeOut",
      },
    },
  };

  // Twinkling stars
  const stars = Array.from({ length: 35 }, (_, i) => ({
    id: i,
    left: `${(i * 37) % 100}%`,
    top: `${(i * 53) % 100}%`,
    duration: 3 + (i % 5),
    delay: (i % 4) * 0.5,
  }));

  // Subtle image hover animation
  const imageHover = {
    scale: 1.03,
    rotate: 2,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  };

  return (
    <main
      ref={containerRef}
      className=" relative min-h-[300vh] bg-[#050610] text-white"
    >
      {/* FIXED SCROLLING BACKGROUND */}
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* Background Image 1 */}
        <motion.img
          src="/images/space11.jpg"
          alt=""
          width={2688}
          height={1512}
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: image1 }}
        />

        {/* Background Image 2 */}
        <motion.img
          src={loadSecondBackground ? "/images/space12.jpg" : undefined}
          alt=""
          width={2688}
          height={1512}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: image2 }}
        />

        {/* Background Image 3 */}
        <motion.img
          src={loadThirdBackground ? "/images/space8.jpg" : undefined}
          alt=""
          width={2688}
          height={1512}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: image3 }}
        />

        {/* Dark overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050610]/85 via-[#050610]/45 to-[#050610]/20" />

        <div className="pointer-events-none absolute inset-0 bg-[#050610]/20" />

        {/* Animated stars */}
        <div className="pointer-events-none absolute inset-0">
          {stars.map((star) => (
            <motion.div
              key={star.id}
              className="absolute h-[2px] w-[2px] rounded-full bg-white"
              style={{
                left: star.left,
                top: star.top,
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
              }}
              transition={{
                duration: star.duration,
                delay: star.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>

      {/* CONTENT SECTIONS */}
      <div className="relative z-10 -mt-[100vh]">

        {/* HOME SECTION */}
        <section
          id="home"
          className="flex h-screen items-center px-8 sm:px-16 md:px-24"
        >
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 md:grid-cols-[1.3fr_0.7fr] md:gap-12">

            {/* LEFT SIDE - NAME AND ROLES */}
            <motion.div
              variants={fade}
              initial="hidden"
              animate="visible"
              className="max-w-4xl translate-y-10"
            >
              <p className="mb-9 text-sm font-medium tracking-[0.3em] text-violet-300 sm:text-base">
                HEY THERE!
              </p>

              <h1 className="mb-10 text-5xl font-bold leading-tight tracking-tight sm:text-7xl md:text-8xl">
                I'm{" "}
                <span className="bg-gradient-to-r from-violet-400 to-indigo-300 bg-clip-text text-transparent">
                  Karthik.
                </span>
              </h1>

              <div className="min-h-[55px] text-2xl font-semibold tracking-wide text-gray-200 sm:text-4xl">
                {displayText}
                <span className="ml-1 animate-pulse text-violet-400">
                  |
                </span>
              </div>
            </motion.div>

           <TiltImage
  src="/images/kg2.png"
  alt="Karthik"
  loading="eager"
  className="h-auto w-full max-w-[260px] rounded-2xl object-cover"
/>

          </div>
        </section>

        {/* ABOUT SECTION */}
        <section
          id="about"
          className="flex min-h-screen items-center px-8 py-24 sm:px-16 md:px-24"
        >
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-20">

            {/* LEFT SIDE - ABOUT CONTENT */}
            <motion.div
              variants={fade}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="max-w-3xl"
            >

              <h2 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                LET ME {" "}
                <span className="font-semibold text-violet-400">
                  INTRODUCE{" "}
                </span>
                MYSELF
              </h2>

              <div className="mt-8 space-y-5 text-base leading-8 text-gray-300 sm:text-lg">

                <p>
                  I'm a Software Developer passionate about building practical, reliable, and user-focused applications. I enjoy solving problems,
                   exploring new technologies, and turning ideas into functional software solutions.
                </p>

                <p>
                  I’m proficient in{" "}
                  <span className="font-semibold text-cyan-300">
                    Java
                  </span>
                  ,{" "}
                  <span className="font-semibold text-cyan-300">
                    Spring Boot
                  </span>
                  ,{" "}
                  <span className="font-semibold text-cyan-300">
                    React.js
                  </span>
                  ,{" "}
                  <span className="font-semibold text-cyan-300">
                    JavaScript
                  </span>
                  , and{" "}
                  <span className="font-semibold text-cyan-300">
                    MySQL
                  </span>
                  , allowing me to work across both backend and frontend
                  development.
                </p>

                <p>
                  I'm particularly interested in building{" "}
                  <span className="font-semibold bg-gradient-to-r from-fuchsia-400 to-fuchsia-300 bg-clip-text text-transparent">
                    Full-Stack Web Applications
                  </span>
                  , designing{" "}
                  <span className="font-semibold text-fuchsia-400">
                    REST APIs
                  </span>
                  , and developing{" "}
                  <span className="font-semibold text-fuchsia-400">
                    Scalable Backend Systems
                  </span>
                  . I enjoy understanding how things work behind the
                  scenes and continuously improving the way I write
                  and structure code.
                </p>

                <p>
                  Beyond coding, I'm always curious to learn something
                  new, experiment with ideas, and transform what I learn
                  into{" "}
                  <span className="font-semibold text-indigo-300">
                    real-world projects.
                  </span>
                </p>

              </div>
            </motion.div>

           <TiltImage
  src="/images/kg3.png"
  alt="Karthik"
  className="h-auto w-full max-w-[280px] rounded-2xl object-cover"
/>

          </div>
        </section>

        {/* SOCIAL SECTION */}
        <section
          id="socials"
          className="flex h-screen flex-col items-center justify-center px-8 text-center"
        >
          <motion.div
            variants={fade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <p className="mb-5 text-sm font-medium tracking-[0.3em] text-violet-300">
              FIND ME ACROSS THE UNIVERSE
            </p>

            <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Let's{" "}
              <span className="text-violet-400">
                connect.
              </span>
            </h2>

            <div className="mt-12 flex items-center justify-center gap-8 sm:gap-12">

              <a
                href="https://github.com/karthikganesh1326-debug"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-3xl text-gray-300 transition-all duration-300 hover:-translate-y-2 hover:text-violet-400 sm:text-4xl"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/karthik--ganesh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-3xl text-gray-300 transition-all duration-300 hover:-translate-y-2 hover:text-violet-400 sm:text-4xl"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=karthikganesh1326@gmail.com"
                aria-label="Email"
                className="text-gray-300 transition-all duration-300 hover:-translate-y-2 hover:text-violet-400"
              >
                <Mail size={36} />
              </a>

            </div>
          </motion.div>
        </section>

      </div>
    </main>
  );
}

export default SpaceExperience;
