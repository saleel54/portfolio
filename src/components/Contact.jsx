import { motion } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, Globe } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const roles = [
    "Full Stack Development",
    "Software Development",
    "AI Product Development",
    "SaaS Engineering",
    "Startup Roles"
  ];

  const socialLinks = [
    { name: "Email Me", url: "mailto:saleelt54@gmail.com", icon: <Mail size={16} /> },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/yoosuf-ali-saleel-80a393279", icon: <FaLinkedin size={16} /> },
    { name: "GitHub", url: "https://github.com/saleel54", icon: <FaGithub size={16} /> },
    { name: "Portfolio", url: "https://yoosufali.vercel.app", icon: <Globe size={16} /> }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    const mailtoUrl = `mailto:saleelt54@gmail.com?subject=${encodeURIComponent(
      `[Portfolio Inquiry] ${subject}`
    )}&body=${encodeURIComponent(
      `Hi Yoosuf,\n\nYou have received a new message from your portfolio website:\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\n---\nSent via yoosufali.vercel.app`
    )}`;

    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden bg-[#09090b]">
      {/* Background radial spotlights */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full radial-glow --glow-color-[rgba(99,102,241,0.05)] blur-[100px] pointer-events-none"></div>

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
            GET IN TOUCH
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Let's build together
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Have a project in mind, an opportunity, or just want to connect? Hit the form below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Role Checklist & Social Profile Grid */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-[#0c0d12]/50 border border-zinc-850 p-6 sm:p-8 rounded-3xl"
            >
              <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
                <span className="w-1.5 h-6 rounded bg-[#a2c2fc]"></span>
                Open to Opportunities
              </h3>
              
              {/* Checkbox list */}
              <div className="space-y-3 mb-8">
                {roles.map((role, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-[#a2c2fc] flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-zinc-300 font-medium">{role}</span>
                  </div>
                ))}
              </div>

              {/* Direct links */}
              <div className="space-y-4 pt-6 border-t border-zinc-800/60">
                <div className="flex items-center gap-3.5 text-xs text-zinc-400">
                  <MapPin size={16} className="text-zinc-500" />
                  <span>Mangalore, Karnataka, India</span>
                </div>
                <div className="flex items-center gap-3.5 text-xs text-zinc-400">
                  <Mail size={16} className="text-zinc-500" />
                  <a href="mailto:saleelt54@gmail.com" className="hover:text-[#a2c2fc] transition-colors">
                    saleelt54@gmail.com
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Social Pill buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-2 gap-3"
            >
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#0c0d12]/45 border border-zinc-850 hover:border-zinc-700 hover:bg-[#111219]/60 text-zinc-300 hover:text-white px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all shadow"
                >
                  {social.icon}
                  {social.name}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Sleek Form with Glow Inputs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 w-full"
          >
            <form 
              className="bg-[#0c0d12]/50 border border-zinc-850 p-6 sm:p-8 rounded-3xl shadow-xl space-y-6" 
              onSubmit={handleSubmit}
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 bg-zinc-900/40 border border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#a2c2fc]/20 focus:border-[#a2c2fc] transition-all text-xs sm:text-sm text-white"
                    placeholder="Yoosuf Ali Saleel"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Your Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-3 bg-zinc-900/40 border border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#a2c2fc]/20 focus:border-[#a2c2fc] transition-all text-xs sm:text-sm text-white"
                    placeholder="saleelt54@gmail.com"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  className="w-full px-4 py-3 bg-zinc-900/40 border border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#a2c2fc]/20 focus:border-[#a2c2fc] transition-all text-xs sm:text-sm text-white"
                  placeholder="AI Product Opportunity"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows="5" 
                  className="w-full px-4 py-3 bg-zinc-900/40 border border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#a2c2fc]/20 focus:border-[#a2c2fc] transition-all text-xs sm:text-sm text-white resize-none"
                  placeholder="Hey, let's collaborate on building an AI agent..."
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#a2c2fc] hover:bg-[#b5d0ff] text-zinc-950 font-semibold px-8 py-3.5 rounded-xl transition-all duration-300 text-sm tracking-wide shadow-lg shadow-[#a2c2fc]/10 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
