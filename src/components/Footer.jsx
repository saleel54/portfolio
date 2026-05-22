import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-card-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <a href="#" className="text-2xl font-bold text-text tracking-tighter block mb-2">
            YAS<span className="text-primary">.dev</span>
          </a>
          <p className="text-sm text-text/60">
            Building scalable web experiences.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <div className="flex space-x-6 mb-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-text/50 hover:text-primary transition-colors">
              <span className="sr-only">GitHub</span>
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-text/50 hover:text-primary transition-colors">
              <span className="sr-only">LinkedIn</span>
              <FaLinkedin size={20} />
            </a>
            <a href="mailto:saleelt54@gmail.com" className="text-text/50 hover:text-primary transition-colors">
              <span className="sr-only">Email</span>
              <Mail size={20} />
            </a>
          </div>
          <div className="text-sm text-text/50 flex flex-col items-center md:items-end space-y-1">
            <p>&copy; {currentYear} Yoosuf Ali Saleel. All rights reserved.</p>
            <p>Built with React & Tailwind CSS</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
