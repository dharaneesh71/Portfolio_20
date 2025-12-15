import React from 'react';
import { Link } from '../context/RouterContext';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { profileData, projectsData } from '../data';
import { 
  ChevronRight, Download, Github, Linkedin, GraduationCap, 
  Code2, Cpu, Wrench, Zap 
} from 'lucide-react';
import ProjectCard from '../components/ProjectCard';

// Animation Config
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.2 } 
  }
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { type: "spring", stiffness: 50 } 
  }
};

export default function Home() {
  const featuredProjects = projectsData.filter(p => p.featured);

  const skillsData = [
    {
      category: "Programming Languages",
      icon: <Code2 className="text-blue-500" size={24} />,
      items: ["Python", "C/C++", "JavaScript", "Java", "HTML/CSS", "SQL"]
    },
    {
      category: "Frameworks & Libraries",
      icon: <Cpu className="text-purple-500" size={24} />,
      items: ["NumPy", "Pandas", "OpenCV", "Scikit-learn", "TensorFlow", "PyTorch", "Matplotlib", "Node.js", "React"]
    },
    {
      category: "Tools & Technologies",
      icon: <Wrench className="text-orange-500" size={24} />,
      items: ["GCP", "Firebase", "MySQL", "Git", "Android Studio", "RESTful APIs"]
    },
    {
      category: "Additional Skills",
      icon: <Zap className="text-yellow-500" size={24} />,
      items: [
        "Gen AI", 
        "Agentic AI", 
        "Full Stack Development", 
        "API Integration", 
        "Data Structures", 
        "UI/UX Design", 
        "Agile Methodologies", 
        "DBMS", 
        "CI/CD"
      ]
    }
  ];

  return (
    <div className="relative z-10">
      
      {/* --- HERO SECTION --- */}
      {/* Reduced top padding further to pt-10 */}
      <section className="pt-10 pb-10 px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Text Content */}
          <div className="space-y-8">
            <motion.div variants={itemVariants}>
              <span className="px-4 py-2 rounded-full bg-blue-500/10 text-blue-300 dark:text-blue-300 text-sm font-mono border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                M.Eng Student at Virginia Tech
              </span>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-5xl sm:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Hi, I'm <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-purple-600 to-pink-600 animate-gradient-x">
                {profileData.name.split(' ')[0]}
              </span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg">
              {profileData.bio}
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <Link 
                to="/projects" 
                className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/25 flex items-center gap-2"
              >
                Explore Work <ChevronRight size={18} />
              </Link>
              <a 
                href={profileData.resume.pdf} 
                download 
                className="px-8 py-4 bg-gray-100 dark:bg-white/5 text-gray-800 dark:text-white border dark:border-white/10 rounded-xl font-bold hover:bg-gray-200 dark:hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <Download size={18} /> Resume
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div variants={itemVariants} className="flex gap-4 pt-4">
              {[
                { icon: Github, href: profileData.socials.github },
                { icon: Linkedin, href: profileData.socials.linkedin },
                { icon: GraduationCap, href: profileData.socials.scholar }
              ].map((social, i) => (
                <a 
                  key={i}
                  href={social.href}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 bg-gray-100 dark:bg-white/5 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/10 hover:text-blue-500 dark:hover:text-blue-400 transition-all border dark:border-white/5"
                >
                  <social.icon size={24} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* 3D Tilt Image */}
          <motion.div variants={itemVariants} className="flex justify-center lg:justify-end relative lg:-mt-24">
            <Tilt tiltMaxAngleX={25} tiltMaxAngleY={25} scale={1.05} transitionSpeed={2500} className="relative z-10">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-[80px] opacity-30 dark:opacity-30 animate-pulse"></div>
              <img
                src={profileData.headshot}
                alt="Profile"
                className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full object-cover border-4 border-white dark:border-white/10 shadow-2xl"
              />
            </Tilt>
          </motion.div>
        </motion.div>
      </section>

      {/* --- SKILLS SECTION --- */}
      <section className="py-8 px-4 sm:px-6 lg:px-8"> 
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Technical <span className="text-blue-500">Skills</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillsData.map((skill, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-white/10 p-8 rounded-2xl shadow-lg dark:shadow-none hover:border-blue-500/30 transition-all"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gray-100 dark:bg-white/5 rounded-xl">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {skill.category}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1.5 text-sm font-medium bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300 rounded-lg border border-transparent transition-colors cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* --- FEATURED PROJECTS --- */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">Featured Projects</h2>
            <Link to="/projects" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hidden sm:flex items-center gap-1">
              View all <ChevronRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <Tilt key={project.id} tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02} transitionSpeed={2500}>
                 <ProjectCard project={project} />
              </Tilt>
            ))}
          </div>
        </motion.div>
      </section>
      
    </div>
  );
}