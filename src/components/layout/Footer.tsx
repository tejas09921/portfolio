import { SiGithub, SiX } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';
import { motion } from 'framer-motion';
import { navLinks } from '../../data/navigation';

const socialLinks = [
  { icon: SiGithub, href: 'https://github.com/tejas09921', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/tejas-patil-74711b253', label: 'LinkedIn' },
  { icon: SiX, href: 'https://x.com/tejaspatil099', label: 'Twitter' },
  { icon: HiMail, href: 'mailto:tejas09921@email.com', label: 'Email' },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <motion.button
              onClick={() => handleNavClick('#hero')}
              className="text-2xl font-bold gradient-text tracking-tight"
              whileHover={{ scale: 1.05 }}
            >
              TP<span className="text-white/40 font-light">.dev</span>
            </motion.button>
            <p className="mt-4 text-gray-400 max-w-md leading-relaxed">
              Java Backend Developer passionate about building scalable microservices,
              REST APIs, and distributed systems. Open to collaborations and opportunities.
            </p>
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg glass glass-hover flex items-center justify-center text-gray-400 hover:text-primary transition-all"
                  whileHover={{ y: -3 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.slice(0, 6).map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">More</h3>
            <ul className="space-y-3">
              {navLinks.slice(6).map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Tejas Patil. Built with ❤️ using React & TypeScript
          </p>
          <p className="text-gray-500 text-sm">
            Crafted for excellence
          </p>
        </div>
      </div>
    </footer>
  );
}
