import { motion } from 'framer-motion';
import { HiCode, HiServer, HiCube, HiAcademicCap } from 'react-icons/hi';
import SectionTitle from '../ui/SectionTitle';

const highlights = [
  { icon: HiCode, label: 'Years Coding', value: '4+' },
  { icon: HiServer, label: 'Projects Built', value: '25+' },
  { icon: HiCube, label: 'Microservices', value: '15+' },
  { icon: HiAcademicCap, label: 'Certifications', value: '12+' },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <SectionTitle
          title="About Me"
          subtitle="Passionate about building systems that scale"
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="w-72 h-72 md:w-80 md:h-80 mx-auto lg:mx-0 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-3xl blur-2xl opacity-20 animate-pulse-glow" />
                <div className="relative w-full h-full rounded-3xl glass overflow-hidden flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="text-6xl mb-4">👨‍💻</div>
                    <div className="gradient-text text-2xl font-bold">TP</div>
                    <div className="text-gray-400 text-sm mt-1">Tejas Patil</div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl glass flex items-center justify-center animate-float">
                  <span className="gradient-text font-bold text-lg">4+</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              Computer Engineering Graduate &{' '}
              <span className="gradient-text">Backend Developer</span>
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              I am a passionate Java Backend Developer with a strong foundation in Computer Engineering.
              My expertise lies in building scalable distributed systems, microservices architectures,
              and robust REST APIs using the Spring ecosystem.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              I believe in clean code, SOLID principles, and crafting solutions that stand the test of time.
              From designing event-driven architectures with Kafka to containerizing applications with Docker
              and Kubernetes, I thrive on challenges that require deep technical thinking.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="glass rounded-xl p-4"
                >
                  <item.icon className="w-6 h-6 text-primary mb-2" />
                  <div className="text-2xl font-bold gradient-text">{item.value}</div>
                  <div className="text-sm text-gray-400">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
