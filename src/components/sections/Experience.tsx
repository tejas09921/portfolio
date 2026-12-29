import { motion } from 'framer-motion';
import { HiBriefcase, HiAcademicCap } from 'react-icons/hi';
import { experiences } from '../../data/experience';
import SectionTitle from '../ui/SectionTitle';

const typeIcons = {
  work: HiBriefcase,
  internship: HiBriefcase,
  education: HiAcademicCap,
};

const typeColors = {
  work: 'from-primary to-accent',
  internship: 'from-secondary to-primary',
  education: 'from-accent to-pink-500',
};

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="container-custom">
        <SectionTitle
          title="Experience"
          subtitle="My professional journey and growth"
          align="center"
        />

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />

          {experiences.map((exp, index) => {
            const Icon = typeIcons[exp.type];

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-12 md:pl-20 pb-12 last:pb-0"
              >
                <div className={`absolute left-2 md:left-6 w-5 h-5 rounded-full bg-gradient-to-br ${typeColors[exp.type]} flex items-center justify-center border-4 border-[#0a0a0f]`}>
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>

                <div className="glass rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                  <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-4 h-4 text-primary" />
                        <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                      </div>
                      <p className="text-primary text-sm">{exp.company}</p>
                    </div>
                    <span className="text-xs text-gray-500 bg-white/5 px-3 py-1 rounded-full">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-gray-400 text-sm mb-4">{exp.description}</p>

                  <ul className="space-y-2 mb-4">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        {achievement}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
