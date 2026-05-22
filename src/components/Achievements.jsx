import { motion } from 'framer-motion';
import { Award, Trophy, Users } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "President – IT Club",
      description: "Led the college IT club, organizing tech events, workshops, and fostering a collaborative learning environment for students.",
      year: "2025"
    },
    {
      icon: <Trophy className="w-8 h-8 text-primary" />,
      title: "Hackathon Winner",
      description: "Secured first place in a state-level hackathon by developing an innovative solution for local businesses within 48 hours.",
      year: "2024"
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: "NAIN Project Contributor",
      description: "Selected and contributed to a project under the New Age Innovation Network (NAIN), focusing on scalable tech solutions.",
      year: "2024"
    }
  ];

  return (
    <section id="achievements" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Milestones</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-text">Achievements & Leadership</h3>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-card-border p-8 rounded-2xl shadow-sm hover:border-primary/30 transition-colors relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform translate-x-4 -translate-y-4 group-hover:scale-110 duration-500">
                {item.icon}
              </div>
              
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                {item.icon}
              </div>
              
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-xl font-bold text-text">{item.title}</h4>
                <span className="text-sm font-medium text-primary px-2 py-1 bg-primary/10 rounded-md">
                  {item.year}
                </span>
              </div>
              
              <p className="text-text/70 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
