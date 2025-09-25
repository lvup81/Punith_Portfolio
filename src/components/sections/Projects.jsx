import { RevealOnScroll } from "./RevealOnScroll";
import { motion } from "framer-motion";

export const Projects = () => {
  const projects = [
    {
      title: "Book Store Management System",
      description:
        "A full-stack web application for managing book inventory, reducing manual tracking effort by 60% through automated inventory management.",
      tech: ["Spring Boot", "MySQL", "React", "HTML/CSS"],
      githubUrl: "https://github.com/lvup81/BookStoreManagement",
    },
    {
      title: "Event Management System",
      description:
        "A full-stack platform with role-based access, event scheduling, and venue management, enabling a 40% reduction in coordination effort.",
      tech: ["React", "Spring Boot", "MySQL"],
      githubUrl: "https://github.com/lvup81/EventManagementSystem",
    },
    {
      title: "Salon Appointment Booking System",
      description:
        "A microservices-based salon booking platform with real-time updates and secure booking, improving appointment booking efficiency by 50%.",
      tech: ["Spring Boot", "React", "Docker", "RabbitMQ", "Keycloak"],
      githubUrl: "https://github.com/lvup81/SalonProject",
    },
    {
      title: "Microservice Performance Research",
      description:
        "An investigation into caching and batching strategies to enhance microservice performance, showing reduced latency and improved throughput.",
      tech: ["Java", "Spring Boot", "Redis"],
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20 bg-gray-900 text-white"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Featured Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="glass p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)] transition-all bg-gray-800/50"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.3, type: "spring", stiffness: 80 }}
              >
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm transition hover:bg-blue-500/20 hover:-translate-y-0.5 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-center">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                    >
                      View Project on GitHub →
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
