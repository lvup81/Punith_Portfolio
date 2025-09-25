import { RevealOnScroll } from "./RevealOnScroll";
import { motion } from "framer-motion";

// Icons
import reactIcon from "../../assets/react.png";
import springIcon from "../../assets/spring.png";
import dockerIcon from "../../assets/docker.png";
import javaIcon from "../../assets/java.png";
import mysqlIcon from "../../assets/mysql.png";

export const Home = () => {
  // Array of skill icons
  const skills = [reactIcon, springIcon, dockerIcon, javaIcon, mysqlIcon];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <RevealOnScroll>
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          {/* Left side - Text */}
          <div className="text-center md:text-left z-10">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent leading-tight">
              Hi, I'm Punith Tech
            </h1>

            <p className="text-gray-400 text-lg mb-8 max-w-lg">
              Passionate developer skilled in Java, Spring Boot, and learning
              React.js (beginner–intermediate) for full-stack development.  
              Strong in OOP, data structures, and algorithms with a focus on
              clean, efficient code.  
              Adaptable, collaborative, and always eager to learn.  
            </p>

            <div className="flex justify-center md:justify-start space-x-4">
              <a
                href="#projects"
                className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition-all duration-200 
               hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:bg-blue-500/10"
              >
                Contact Me
              </a>


            </div>
          </div>

          {/* Right side - Profile Image */}
          <div className="flex justify-center md:justify-end relative">
            <img
              src="/profile.jpeg"
              alt="Punith Tech"
              className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full shadow-lg border-4 border-blue-500/30"
            />

            {/* Floating Skill Icons */}
            {skills.map((icon, index) => {
              // Random start X offset
              const startX = Math.random() * 100 - 50; // -50px to +50px
              // Random duration
              const duration = 3 + Math.random() * 2; // 3s to 5s

              return (
                <motion.img
                  key={index}
                  src={icon}
                  alt={`skill-${index}`}
                  className="w-12 h-12 absolute bottom-10 rounded-full"
                  initial={{ y: 0, x: startX, opacity: 0 }}
                  animate={{ y: -200 - Math.random() * 100, opacity: 1 }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: duration,
                    delay: index * 0.5,
                    ease: "easeOut",
                  }}
                />
              );
            })}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
