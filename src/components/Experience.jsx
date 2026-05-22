import { motion } from 'framer-motion';

const Experience = () => {
  const timeline = [
    {
      title: "BCA (AI & ML) Graduate",
      company: "St.Philomena College Puttur",
      date: "2023 - 2026",
      description: "Completed Bachelor of Computer Applications with a specialization in Artificial Intelligence and Machine Learning. Gained strong fundamentals in programming, data structures, and algorithms."
    },
    {
      title: "President – IT Club",
      company: "College IT Association",
      date: "2025 - 2026",
      description: "Organized multiple technical workshops, hackathons, and coding competitions. Led a team of 20+ core committee members to enhance the technical culture on campus."
    },
    {
      title: "Full Stack Developer (Freelance/Projects)",
      company: "Self-Employed",
      date: "2024 - Present",
      description: "Designed, developed, and deployed full-stack web applications including Localynk and Ozar using PHP, MySQL, React, and modern CSS frameworks."
    },
    {
      title: "NAIN Project Contributor",
      company: "New Age Innovation Network",
      date: "2024",
      description: "Collaborated with peers and mentors to develop a startup-oriented technical solution. Focused on backend architecture and database design."
    }
  ];

  return (
    <section id="experience" className="py-24 bg-card/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">My Journey</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-text">Education & Experience</h3>
        </motion.div>

        <div className="relative border-l border-card-border ml-3 md:ml-0 md:pl-0 md:border-l-0">
          {/* Timeline center line for desktop */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-card-border"></div>

          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`mb-10 md:mb-16 relative flex md:justify-between items-center w-full ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Dot */}
              <div className="absolute left-[-5px] md:left-1/2 md:-ml-2 w-4 h-4 rounded-full bg-primary ring-4 ring-background z-10"></div>

              {/* Content */}
              <div className="w-full pl-8 md:pl-0 md:w-[45%]">
                <div className={`bg-card p-6 rounded-xl border border-card-border shadow-sm hover:shadow-md transition-shadow relative ${
                  index % 2 === 0 
                    ? 'md:text-left' 
                    : 'md:text-right'
                }`}>
                  <span className="text-sm font-semibold text-primary mb-1 block">
                    {item.date}
                  </span>
                  <h4 className="text-xl font-bold text-text mb-1">{item.title}</h4>
                  <h5 className="text-sm text-text/70 font-medium mb-3">{item.company}</h5>
                  <p className="text-text/80 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
