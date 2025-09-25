import { RevealOnScroll } from "./RevealOnScroll";
import { motion } from "framer-motion";

export const About = () => {
  const frontendSkills = ["React.js", "JavaScript", "HTML", "CSS"];
  const backendSkills = [
    "Java",
    "Spring Boot",
    "Microservices",
    "Hibernate",
    "MySQL",
    "Docker",
    "RabbitMQ",
  ];

  // Motion variants for staggered animation
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } },
  };

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            About Me
          </h2>

          <motion.div
            className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.p
              className="text-gray-300 mb-6"
              variants={itemVariants}
            >
              I am <strong>S.V. Punith Kumar</strong>, an enthusiastic Computer
              Science undergraduate at <strong>RGUKT, RK Valley</strong> with
              strong expertise in <strong>Java, Spring Boot, and Microservices</strong>,
              and growing experience in{" "}
              <strong>React.js (beginner–intermediate)</strong>. Passionate about
              building scalable applications, problem-solving, and continuous
              learning, I enjoy creating impactful software solutions and working
              in collaborative environments.
            </motion.p>

            {/* Skills */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={containerVariants}
            >
              <motion.div
                className="rounded-xl p-6 hover:-translate-y-1 transition-all"
                variants={itemVariants}
              >
                <h3 className="text-xl font-bold mb-4">Frontend</h3>
                <div className="flex flex-wrap gap-2">
                  {frontendSkills.map((tech, key) => (
                    <motion.span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 
                        hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                      variants={itemVariants}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="rounded-xl p-6 hover:-translate-y-1 transition-all"
                variants={itemVariants}
              >
                <h3 className="text-xl font-bold mb-4">Backend</h3>
                <div className="flex flex-wrap gap-2">
                  {backendSkills.map((tech, key) => (
                    <motion.span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 
                        hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                      variants={itemVariants}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Education & Highlights */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.div
              className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all"
              variants={itemVariants}
            >
              <h3 className="text-xl font-bold mb-4">🏫 Education</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  <strong>B.Tech (CSE)</strong> – RGUKT, RK Valley (2022–2026)
                  <br />
                  CGPA: 8.3 / 10
                </li>
                <li>
                  <strong>PUC (Intermediate)</strong> – RGUKT, RK Valley (2020–2022)
                  <br />
                  CGPA: 9.54 / 10
                </li>
                <li>
                  <strong>SSC (10th)</strong> – Jyothi High School (2019–2020)
                  <br />
                  CGPA: 10 / 10
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all"
              variants={itemVariants}
            >
              <h3 className="text-xl font-bold mb-4">📌 Highlights</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  Team Lead – Smart India Hackathon 2024, proposed project on
                  Indian Culture & Heritage.
                </li>
                <li>
                  Research on microservice performance (Java + Redis, submitted
                  to IEEE TSE).
                </li>
                <li>
                  Active in cricket tournaments and passionate about poetry
                  writing.
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
