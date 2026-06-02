import { motion } from 'framer-motion';
import { Award, Trophy, Users, Star } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      icon: <Users className="w-6 h-6 text-[#a2c2fc]" />,
      stat: "700+",
      title: "Students Impacted",
      subtitle: "President – IT Club",
      description: "Organized state-level hackathons, technology workshops, and coding challenges at St. Philomena College to accelerate the campus dev culture.",
      year: "2025"
    },
    {
      icon: <Trophy className="w-6 h-6 text-[#a2c2fc]" />,
      stat: "1st",
      title: "Hackathon Winner",
      subtitle: "Multiple Sprint Successes",
      description: "Secured top ranks in competitive state-level hackathons by designing, developing, and deploying fully functioning business products within 48 hours.",
      year: "2024"
    },
    {
      icon: <Award className="w-6 h-6 text-[#a2c2fc]" />,
      stat: "Govt",
      title: "NAIN Project Leader",
      subtitle: "Incubated Innovation",
      description: "Selected to lead a state-sponsored startup initiative under the New Age Innovation Network, mentored by IIIT Bangalore Innovation Centre experts.",
      year: "2025"
    }
  ];

  return (
    <section id="achievements" className="py-28 relative overflow-hidden bg-[#09090b]">
      {/* Visual background element */}
      <div className="absolute top-1/2 right-0 w-[450px] h-[450px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-bold text-[#a2c2fc] uppercase tracking-widest mb-3 block">
            MILESTONES
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Leadership & Achievements
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Proof of execution, leadership in action, and competitive building milestones.
          </p>
        </motion.div>

        {/* Milestone Grid */}
        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#0c0d12]/50 border border-zinc-850 p-8 rounded-3xl shadow-xl hover:border-zinc-700/60 hover:bg-[#111219]/80 transition-all duration-300 relative group overflow-hidden"
            >
              {/* Subtle top badge for year */}
              <div className="absolute top-6 right-6 text-[10px] font-mono text-zinc-500 border border-zinc-800 px-2 py-0.5 rounded-full bg-zinc-950/60 font-bold">
                {item.year}
              </div>

              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6">
                {item.icon}
              </div>

              {/* Big Stat metric */}
              <div className="flex items-baseline gap-1.5 mb-2">
                <span className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight group-hover:text-[#a2c2fc] transition-colors">
                  {item.stat}
                </span>
                <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                  {item.subtitle}
                </span>
              </div>

              <h4 className="text-sm font-bold text-white mb-3">
                {item.title}
              </h4>
              
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-normal">
                {item.description}
              </p>

              {/* Corner accent glow indicator */}
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tr from-indigo-500/5 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
