import { SiGithub, SiX } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { motion } from 'framer-motion';

const socials = [
  { icon: SiGithub, href: 'https://github.com/tejas09921', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/tejas-patil-74711b253/', label: 'LinkedIn' },
  { icon: SiX, href: 'https://x.com/tejaspatil099', label: 'Twitter' },
];

export default function FloatingSocials() {
  return (
    <div className="fixed left-4 md:left-8 bottom-0 z-40 hidden md:flex flex-col items-center gap-6 after:content-[''] after:w-px after:h-20 after:bg-gradient-to-b after:from-primary after:to-transparent">
      {socials.map((social, i) => (
        <motion.a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 + i * 0.1 }}
          className="text-gray-400 hover:text-primary transition-colors"
          whileHover={{ y: -3 }}
          aria-label={social.label}
        >
          <social.icon className="w-5 h-5" />
        </motion.a>
      ))}
    </div>
  );
}
