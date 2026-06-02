import { Mail, Globe } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "GitHub", url: "https://github.com/saleel54", icon: <FaGithub size={18} /> },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/yoosuf-ali-saleel-80a393279", icon: <FaLinkedin size={18} /> },
    { name: "Email", url: "mailto:saleelt54@gmail.com", icon: <Mail size={18} /> },
    { name: "Portfolio", url: "https://yoosufali.vercel.app", icon: <Globe size={18} /> }
  ];

  return (
    <footer className="bg-[#09090b] border-t border-zinc-900/60 py-12 relative overflow-hidden">
      {/* Background Dots */}
      <div className="absolute inset-0 bg-dots opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand Label */}
        <div className="text-center md:text-left">
          <a href="#" className="text-lg font-black tracking-tight text-white block mb-1">
            Yoosuf Ali Saleel
          </a>
          <p className="text-xs text-zinc-500 font-semibold tracking-wider uppercase mb-1">
            YAStudio // AI Product Builder
          </p>
          <p className="text-[10px] text-zinc-600">
            Building intelligent software solutions and scaling production systems.
          </p>
        </div>

        {/* Links & Copyright */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex space-x-4">
            {socialLinks.map((link, idx) => (
              <a 
                key={idx}
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-zinc-500 hover:text-white transition-colors p-2 rounded-lg bg-zinc-900/40 border border-zinc-850 hover:border-zinc-800 hover:scale-105 transition-transform"
                title={link.name}
              >
                <span className="sr-only">{link.name}</span>
                {link.icon}
              </a>
            ))}
          </div>
          
          <div className="text-[10px] text-zinc-600 flex flex-col items-center md:items-end gap-1">
            <p>&copy; {currentYear} Yoosuf Ali Saleel. All rights reserved.</p>
            <p className="flex items-center gap-1 font-mono">
              built_with: [react, tailwind_v4, framer_motion]
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
