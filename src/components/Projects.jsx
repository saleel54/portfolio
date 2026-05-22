import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const ProjectCard = ({ project, index }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col lg:flex-row gap-8 lg:gap-16 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
    >
      <div className="w-full lg:w-1/2 relative group">
        <div className="absolute inset-0 bg-primary/20 rounded-2xl transform translate-x-3 translate-y-3 transition-transform group-hover:translate-x-4 group-hover:translate-y-4 -z-10"></div>
        <div className="relative rounded-2xl overflow-hidden border border-card-border bg-card shadow-lg aspect-[4/3] group/carousel">
          <AnimatePresence mode="wait">
            <motion.img 
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={project.images[currentImageIndex]} 
              alt={`${project.title} - Image ${currentImageIndex + 1}`} 
              className="absolute inset-0 object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
            />
          </AnimatePresence>
          
          {/* Navigation Controls */}
          {project.images.length > 1 && (
            <>
              <button 
                onClick={(e) => { e.preventDefault(); prevImage(); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 z-20"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={(e) => { e.preventDefault(); nextImage(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 z-20"
              >
                <ChevronRight size={20} />
              </button>
              
              {/* Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {project.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.preventDefault(); setCurrentImageIndex(i); }}
                    className={`w-2 h-2 rounded-full transition-colors ${i === currentImageIndex ? 'bg-primary' : 'bg-white/50 hover:bg-white/80'}`}
                  />
                ))}
              </div>
            </>
          )}

          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm pointer-events-none z-10">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform pointer-events-auto">
              <FaGithub size={20} />
            </a>
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="p-3 bg-primary text-white rounded-full hover:scale-110 transition-transform pointer-events-auto">
              <ExternalLink size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex flex-col justify-center">
        <h4 className="text-2xl font-bold text-text mb-4">{project.title}</h4>
        <div className="bg-card border border-card-border p-6 rounded-xl shadow-sm mb-6">
          <p className="text-text/80 leading-relaxed">
            {project.description}
          </p>
        </div>
        
        <div className="mb-6">
          <h5 className="text-sm font-semibold text-text mb-3">Key Features:</h5>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {project.features.map((feature, fIndex) => (
              <li key={fIndex} className="flex items-center text-sm text-text/70">
                <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tech.map((tech, tIndex) => (
            <span 
              key={tIndex} 
              className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Localynk – Smart Labour Management",
      description: "A full-stack labour management platform designed to streamline workforce coordination, task assignment, and management workflows.",
      features: ["Authentication system", "Labour/task management", "Responsive dashboard", "Database optimization", "Session handling"],
      tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
      github: "https://github.com",
      demo: "https://example.com",
      images: [
        "/images/localynk.png",
        "/images/localynk1.png",
        "/images/localink3.png",
        "/images/localink4.png"
      ]
    },
    {
      title: "Ozar – Fashion E-Commerce",
      description: "A modern clothing store management and e-commerce system featuring product management, responsive UI, and secure backend functionality.",
      features: ["Product CRUD", "Order management", "Admin dashboard", "Responsive design", "Authentication"],
      tech: ["PHP", "MySQL", "HTML", "CSS", "Tailwind"],
      github: "https://github.com",
      demo: "https://example.com",
      images: [
        "/images/ozar.png",
        "/images/ozar1.png",
        "/images/ozar2.png",
        "/images/ozar3.png"
      ]
    },
    {
      title: "Trupix – Image Authenticity System",
      description: "An advanced machine learning system that verifies image authenticity, accurately identifying whether an image is real or AI-generated using custom trained datasets.",
      features: ["Real vs. AI detection", "Dataset-trained models", "Authenticity confidence score", "Interactive image analysis", "Detailed detection reports"],
      tech: ["Python", "TensorFlow", "FastAPI", "React", "Tailwind CSS"],
      github: "https://github.com",
      demo: "https://example.com",
      images: [
        "/images/trupix.png",
        "/images/trupix1.png",
        "/images/trupix2.png",
        "/images/trupix3.png"
      ]
    }
  ];

  return (
    <section id="projects" className="py-24 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 md:flex md:items-end md:justify-between"
        >
          <div>
            <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Portfolio</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-text">Featured Projects</h3>
          </div>
          <div className="mt-4 md:mt-0">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-primary hover:text-primary/80 font-medium transition-colors">
              View all on GitHub <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <div className="space-y-16 lg:space-y-24">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
