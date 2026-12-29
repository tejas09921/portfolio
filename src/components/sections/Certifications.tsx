import { motion } from 'framer-motion';
import { HiBadgeCheck, HiExternalLink } from 'react-icons/hi';
import { certifications } from '../../data/certifications';
import SectionTitle from '../ui/SectionTitle';

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding relative">
      <div className="container-custom">
        <SectionTitle
          title="Certifications"
          subtitle="Professional certifications that validate my expertise"
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="glass rounded-xl p-6 h-full hover:bg-white/10 transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0"
                    style={{ backgroundColor: `${cert.color}20` }}
                  >
                    <HiBadgeCheck className="w-6 h-6" style={{ color: cert.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-white leading-tight mb-1">{cert.title}</h3>
                    <p className="text-sm text-primary">{cert.issuer}</p>
                  </div>
                </div>

                <p className="text-sm text-gray-400 mb-4 leading-relaxed">{cert.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="text-xs text-gray-500">{cert.date}</span>
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:text-primary-light flex items-center gap-1 transition-colors"
                  >
                    Verify <HiExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
