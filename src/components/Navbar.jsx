import { useState, useEffect } from 'react';
import { Menu, X, Code, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Work', href: '#projects' },
    { name: 'Tech', href: '#skills' },
    { name: 'Journey', href: '#experience' },
    { name: 'Achievements', href: '#achievements' },
  ];

  const handleMobileLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    
    const targetElement = document.querySelector(href);
    if (targetElement) {
      setTimeout(() => {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }, 150); // Smooth scroll after the menu starts collapsing
    }
  };

  return (
    <nav className={`fixed w-full z-50 top-0 transition-all duration-300 ${
      isScrolled 
        ? 'py-3 bg-[#09090b]/85 backdrop-blur-md border-b border-zinc-800/40 shadow-lg shadow-black/10' 
        : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-12 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="text-xl font-bold tracking-tight text-white hover:opacity-95 transition-opacity flex items-center gap-2">
              <span className="font-display font-semibold tracking-tighter">Yoosuf Ali Saleel</span>
            </a>
          </div>
          
          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-zinc-400 hover:text-white transition-colors text-sm font-medium tracking-wide relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#a2c2fc] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Right Action Button & Developer Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex space-x-2 text-zinc-500 mr-2">
              <Code size={16} className="hover:text-zinc-300 transition-colors cursor-pointer" />
              <Monitor size={16} className="hover:text-zinc-300 transition-colors cursor-pointer" />
            </div>
            
            <a
              href="#contact"
              className="bg-[#a2c2fc] hover:bg-[#b5d0ff] text-zinc-950 font-semibold px-5 py-1.5 rounded-full transition-all duration-300 text-sm tracking-wide shadow-md shadow-[#a2c2fc]/10 hover:shadow-[#a2c2fc]/20 hover:scale-[1.02] active:scale-[0.98]"
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu & Contact Toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <a
              href="#contact"
              className="bg-[#a2c2fc] text-zinc-950 font-semibold px-4 py-1.5 rounded-full text-xs transition-all"
            >
              Contact
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-400 hover:text-white p-2 rounded-lg transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-[#09090b]/95 border-b border-zinc-800/80 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleMobileLinkClick(e, link.href)}
                  className="block px-3 py-2.5 rounded-lg text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800/30 transition-all border border-transparent hover:border-zinc-800/40"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
