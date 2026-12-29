import { motion } from 'framer-motion';
import { services } from '../../data/services';
import SectionTitle from '../ui/SectionTitle';

export default function Services() {
  return (
    <section id="services" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none" />

      <div className="container-custom">
        <SectionTitle
          title="Services"
          subtitle="What I can do for you"
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="glass rounded-xl p-6 h-full hover:bg-white/10 transition-all duration-300">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} p-3 mb-4 transition-transform group-hover:scale-110`}>
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-white text-lg font-bold">
                      {service.icon === 'SiJava' ? 'J' :
                       service.icon === 'SiPostman' ? '}' :
                       service.icon === 'SiSpringboot' ? 'S' :
                       service.icon === 'SiMicrosoftexchange' ? 'M' :
                       service.icon === 'SiDatabricks' ? 'D' :
                       service.icon === 'SiReact' ? '⚛' : '?'}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                <p className="text-sm text-gray-400 mb-4 leading-relaxed">{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-accent mt-1.5 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
