



import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import Tilt from "vanilla-tilt";
import {
  FaBars,
  FaTimes,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const tiltRefs = useRef([]);

  useEffect(() => {
    document.documentElement.scrollTo({ top: 0 });

    const handleScroll = () => {
      const sections = ["home", "about", "projects", "skills", "education", "experience", "contact"];
      const scrollPos = window.scrollY + 150;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Tilt for project cards
  useEffect(() => {
    tiltRefs.current.forEach((el) => {
      if (el) {
        Tilt.init(el, {
          max: 15,
          speed: 400,
          glare: true,
          "max-glare": 0.3,
          scale: 1.05,
        });
      }
    });
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  // Typewriter Effect
  const Typewriter = ({ text }) => {
    const [displayText, setDisplayText] = useState("");
    useEffect(() => {
      let i = 0;
      const timer = setInterval(() => {
        if (i < text.length) {
          setDisplayText(text.substring(0, i + 1));
          i++;
        } else {
          clearInterval(timer);
        }
      }, 100);
      return () => clearInterval(timer);
    }, [text]);
    return <span>{displayText}<span className="animate-pulse text-primary">|</span></span>;
  };

  return (
    <div className="min-h-screen bg-dark text-white relative overflow-hidden">
      {/* Particles Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: { value: "transparent" } },
          fpsLimit: 120,
          particles: {
            color: { value: "#00ff9d" },
            links: { color: "#00ff9d", distance: 150, enable: true, opacity: 0.2, width: 1 },
            move: { enable: true, speed: 1 },
            number: { density: { enable: true, area: 800 }, value: 40 },
            opacity: { value: 0.3 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 3 } },
          },
          detectRetina: true,
        }}
        className="absolute inset-0 -z-10"
      />

      {/* Navbar - Active Underline */}
      <header className="fixed top-0 w-full bg-black/90 backdrop-blur-lg z-50 border-b border-primary/30">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <img
              src="https://res.cloudinary.com/dyogq8hw7/image/upload/v1766679532/download_1_s21vj7.jpg"
              alt="Palakula Nomeswara Rao Logo"
              className="h-12 w-12 rounded-full object-cover border-3 border-primary shadow-2xl shadow-primary/60"
            />
          </div>

          <nav className="hidden md:flex space-x-10">
            {["home", "about", "projects", "skills", "education", "contact"].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`relative text-lg font-medium capitalize transition-colors duration-300 ${
                  activeSection === section ? "text-primary" : "text-gray-300 hover:text-primary"
                }`}
              >
                {section}
                <span className={`absolute left-0 -bottom-1 h-0.5 bg-primary transition-all duration-300 ${activeSection === section ? "w-full" : "w-0"} hover:w-full`}></span>
              </button>
            ))}
          </nav>

          <button className="md:hidden text-3xl" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden bg-black/95 backdrop-blur-md px-6 py-4 space-y-4 border-t border-primary/20">
            {["home", "about", "projects", "skills", "education", "contact"].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`block text-lg capitalize transition-colors ${activeSection === section ? "text-primary" : "text-gray-300 hover:text-primary"}`}
              >
                {section}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-center z-10 px-6"
        >
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-primary to-white bg-clip-text text-transparent drop-shadow-2xl"
          >
            Hi, I'm <span className="text-primary">Palakula Nomeswara Rao</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-2xl md:text-4xl mb-10 text-gray-300"
          >
            <Typewriter text="Python Full Stack Developer" />
          </motion.p>
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5 }}
            onClick={() => scrollToSection("projects")}
            className="bg-primary text-black px-10 py-5 rounded-full font-bold text-lg hover:scale-110 hover:shadow-2xl hover:shadow-primary/70 transition-all duration-500"
          >
            View My Work
          </motion.button>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark opacity-70"></div>
      </section>

      {/* About */}
      <motion.section
        id="about"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 px-6"
      >
        <div className="container mx-auto max-w-4xl">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white to-primary bg-clip-text text-transparent"
          >
            About Me
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-12 items-center bg-card/60 backdrop-blur-lg p-10 rounded-2xl border border-primary/20">
            <motion.img
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              src="https://res.cloudinary.com/dyogq8hw7/image/upload/v1762246641/nomesh_pkwchm.jpg"
              alt="Profile"
              className="rounded-full w-64 mx-auto border-4 border-primary shadow-2xl shadow-primary/50"
            />
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-lg leading-relaxed"
            >
              B.Tech graduate in Electrical and Electronics Engineering with hands on experience in frontend and backend web development. Skilled in HTML, CSS, JavaScript, React, Python, SQL, and REST APIs. Strong problem solving ability with experience building responsive web applications and academic systems. Adaptable, analytical, and motivated to grow in software development roles.
            </motion.p>
          </div>
        </div>
      </motion.section>

      {/* Projects */}
      <section id="projects" className="py-20 px-6 bg-black/50">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white to-primary bg-clip-text text-transparent"
          >
            Projects
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              ref={(el) => (tiltRefs.current[0] = el)}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group bg-card/60 backdrop-blur-lg rounded-2xl overflow-hidden border border-primary/20 hover:border-primary hover:shadow-2xl hover:shadow-primary/70 transition-all duration-500"
            >
              <div className="relative overflow-hidden">
                <img src="https://res.cloudinary.com/dyogq8hw7/image/upload/v1766680487/cloud4Coolkids_h57nqe.jpg" alt="Cloud4CoolKids" className="w-full h-48 object-cover group-hover:scale-110 transition duration-700" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition">Cloud4CoolKids (EdTech Platform)</h3>
                <p className="text-gray-300 mb-4">
                  HTML, CSS, JavaScript, React, Node.js, MySQL/PostgreSQL<br />
                  Developed a full stack educational platform with role based dashboards for Admin, Tutors, and Students using React and Node.js. Built RESTful APIs for managing users, courses, blogs, certificates, and file uploads with secure JWT based authentication. Implemented database driven CRUD operations and responsive UI design using Bootstrap and custom CSS.
                </p>
                <a href="#" className="text-primary hover:underline font-medium">View Live →</a>
              </div>
            </motion.div>

            <motion.div
              ref={(el) => (tiltRefs.current[1] = el)}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group bg-card/60 backdrop-blur-lg rounded-2xl overflow-hidden border border-primary/20 hover:border-primary hover:shadow-2xl hover:shadow-primary/70 transition-all duration-500"
            >
              <div className="relative overflow-hidden">
                <img src="https://res.cloudinary.com/dyogq8hw7/image/upload/v1766681997/doctor_q7g3w1.png" alt="Hospitals App" className="w-full h-48 object-cover group-hover:scale-110 transition duration-700" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition">Hospitals Appointment System</h3>
                <p className="text-gray-300 mb-4">
                  HTML, CSS, JavaScript, Bootstrap<br />
                  Built a responsive hospital appointment platform with user authentication, dashboard, and available hospitals view. Focused on clean UI, responsive design, and DOM manipulation for interactive experience.
                </p>
                <a href="https://hospitalsapp.ccbp.tech/" target="_blank" className="text-primary hover:underline font-medium">View Live →</a>
              </div>
            </motion.div>

            <motion.div
              ref={(el) => (tiltRefs.current[2] = el)}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="group bg-card/60 backdrop-blur-lg rounded-2xl overflow-hidden border border-primary/20 hover:border-primary hover:shadow-2xl hover:shadow-primary/70 transition-all duration-500"
            >
              <div className="relative overflow-hidden">
                <img src="https://res.cloudinary.com/dyogq8hw7/image/upload/v1766682597/web_yxqfnr.jpg" alt="Wikipedia Web Search" className="w-full h-48 object-cover group-hover:scale-110 transition duration-700" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition">Wikipedia Web Search Application</h3>
                <p className="text-gray-300 mb-4">
                  HTML, CSS, JavaScript, Bootstrap, REST API<br />
                  Built a web application that fetches and displays real time search results using the Wikipedia public API. Implemented dynamic search, error handling, and loading states using JavaScript for improved user experience. Designed a clean, responsive interface and optimized result rendering without page reloads.
                </p>
                <a href="https://wikipedia.ccbp.tech/" className="text-primary hover:underline font-medium">View Live →</a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <motion.section
        id="skills"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 px-6"
      >
        <div className="container mx-auto max-w-4xl">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white to-primary bg-clip-text text-transparent"
          >
            Skills
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "HTML",
              "CSS",
              "Bootstrap",
              "JavaScript",
              "React JS",
              "Python",
              "SQL",
              "NodeJS",
              "REST API Integration",
              "Responsive Web Design",
              "Git",
              "GitHub",
              "Visual Studio Code",
            ].map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card/60 backdrop-blur-lg py-6 text-center rounded-xl border border-primary/20 hover:border-primary hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-primary/50"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Education & Certifications - Full Content */}
      <motion.section
        id="education"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 px-6 bg-black/50"
      >
        <div className="container mx-auto max-w-4xl">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white to-primary bg-clip-text text-transparent"
          >
            Education & Certifications
          </motion.h2>
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card/60 backdrop-blur-lg p-6 rounded-2xl border border-primary/20 shadow-xl hover:shadow-primary/40 transition"
            >
              <h3 className="text-2xl font-bold mb-2">Acharya Nagarjuna University</h3>
              <p className="text-gray-300">
                Bachelor of Technology – Electrical and Electronics Engineering<br />
                Guntur, India<br />
                2019 – 2023
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-card/60 backdrop-blur-lg p-6 rounded-2xl border border-primary/20 shadow-xl hover:shadow-primary/40 transition"
            >
              <h3 className="text-2xl font-bold mb-2">Mother Teresa Junior College</h3>
              <p className="text-gray-300">
                Intermediate (MPC)<br />
                Tekkali, India<br />
                2017 – 2019
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-card/60 backdrop-blur-lg p-6 rounded-2xl border border-primary/20 shadow-xl hover:shadow-primary/40 transition"
            >
              <h3 className="text-2xl font-bold mb-2">Aruna Vidyalayam</h3>
              <p className="text-gray-300">
                Secondary School Certificate<br />
                Tekkali, India<br />
                2016 – 2017
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="bg-card/60 backdrop-blur-lg p-6 rounded-2xl border border-primary/20 shadow-xl hover:shadow-primary/40 transition"
            >
              <h3 className="text-2xl font-bold mb-2">Certifications</h3>
              <ul className="list-disc list-inside text-gray-300">
                <li>Frontend Technologies Certification – NxtWave CCBP 4.0 Academy</li>
                <li>Backend Technologies Certification – NxtWave CCBP 4.0 Academy</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Experience - Full Content */}
      <motion.section
        id="experience"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 px-6"
      >
        <div className="container mx-auto max-w-4xl">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white to-primary bg-clip-text text-transparent"
          >
            Experience
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-card/60 backdrop-blur-lg p-8 rounded-2xl border border-primary/20 shadow-xl hover:shadow-primary/40 transition"
          >
            <h3 className="text-2xl font-bold mb-2">Python Full Stack Developer Intern</h3>
            <p className="text-gray-300 mb-4">
              Visys Cloud Technologies<br />
              Nov 2025 – Apr 2026
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Developed and maintained full stack web applications using Python, HTML, CSS, JavaScript, and Bootstrap.</li>
              <li>Worked on backend development using Python to build RESTful APIs and handle server side logic.</li>
              <li>Integrated frontend components with backend APIs to ensure smooth data flow and responsive user interfaces.</li>
              <li>Designed and managed MySQL databases, including CRUD operations and basic query optimization.</li>
              <li>Implemented authentication, form validations, and error handling to improve application reliability.</li>
              <li>Collaborated with team members to debug issues, enhance features, and follow coding best practices.</li>
            </ul>
          </motion.div>
        </div>
      </motion.section>

      {/* Contact - Full Content */}
      <motion.section
        id="contact"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 px-6 bg-black/50"
      >
        <div className="container mx-auto max-w-2xl">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white to-primary bg-clip-text text-transparent"
          >
            Get In Touch
          </motion.h2>

          <motion.form
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-card/60 backdrop-blur-lg p-10 rounded-2xl border border-primary/20"
          >
            {/* Your full form fields with onBlur validation */}
            <div className="mb-6 relative">
              <input type="text" placeholder="Name" onBlur={(e) => { /* your code */ }} className="w-full p-4 bg-black/50 rounded-lg border border-primary/30 focus:border-primary outline-none transition" />
              <small className="error-msg text-red-500 text-sm mt-1 block"></small>
            </div>
            <div className="mb-6 relative">
              <input type="email" placeholder="Email" onBlur={(e) => { /* your code */ }} className="w-full p-4 bg-black/50 rounded-lg border border-primary/30 focus:border-primary outline-none transition" />
              <small className="error-msg text-red-500 text-sm mt-1 block"></small>
            </div>
            <div className="mb-6 relative">
              <textarea placeholder="Message" rows="6" onBlur={(e) => { /* your code */ }} className="w-full p-4 bg-black/50 rounded-lg border border-primary/30 focus:border-primary outline-none transition resize-none"></textarea>
              <small className="error-msg text-red-500 text-sm mt-1 block"></small>
            </div>
            <button type="submit" className="w-full bg-primary text-black py-4 rounded-lg font-bold hover:bg-primary/80 hover:scale-105 transition-all duration-300 shadow-lg shadow-primary/50">
              Send Message
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center space-x-12 mt-12"
          >
            <a href="mailto:nomeshpalakula@gmail.com" className="text-4xl hover:text-primary hover:scale-125 hover:shadow-2xl hover:shadow-primary/60 transition-all duration-300"><FaEnvelope /></a>
            <a href="tel:+919398132279" className="text-4xl hover:text-primary hover:scale-125 hover:shadow-2xl hover:shadow-primary/60 transition-all duration-300"><FaPhoneAlt /></a>
            <a href="https://www.linkedin.com/in/nomeswara-rao-palakula-953149396" target="_blank" rel="noopener noreferrer" className="text-4xl hover:text-primary hover:scale-125 hover:shadow-2xl hover:shadow-primary/60 transition-all duration-300"><FaLinkedin /></a>
            <a href="https://github.com/Nomeshpalakula" target="_blank" rel="noopener noreferrer" className="text-4xl hover:text-primary hover:scale-125 hover:shadow-2xl hover:shadow-primary/60 transition-all duration-300"><FaGithub /></a>
          </motion.div>
        </div>
      </motion.section>

      <footer className="py-8 text-center border-t border-primary/30 text-gray-400">
        <p>&copy; 2025 Palakula Nomeswara Rao. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;