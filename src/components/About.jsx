import { motion } from 'framer-motion';
import { Terminal, Database, Layout, Server } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Terminal className="h-6 w-6 text-primary" />,
      title: "BCA (AI & ML) Graduate",
      description: "Strong academic foundation with a specialization in artificial intelligence and machine learning."
    },
    {
      icon: <Layout className="h-6 w-6 text-primary" />,
      title: "Full-Stack Passionate",
      description: "Dedicated to crafting seamless user experiences and robust backend architectures."
    },
    {
      icon: <Server className="h-6 w-6 text-primary" />,
      title: "Real-World Deployments",
      description: "Experience building and deploying functional web applications to production."
    },
    {
      icon: <Database className="h-6 w-6 text-primary" />,
      title: "Backend Focused",
      description: "Strong interest in database optimization, scalable systems, and API design."
    }
  ];

  return (
    <section id="about" className="py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">About Me</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-text mb-6">Driven by logic. Designed for users.</h3>
          <p className="text-lg text-text/70 leading-relaxed">
            I am a self-driven learner with leadership and project-building experience. My journey in technology started with a fascination for how things work under the hood, which naturally led me to full-stack development. I enjoy bridging the gap between complex backend logic and intuitive frontend interfaces.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-card-border p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h4 className="text-xl font-semibold text-text mb-3">{item.title}</h4>
              <p className="text-text/70">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
