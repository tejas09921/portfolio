import { motion } from 'framer-motion';
import { achievements } from '../../data/achievements';
import SectionTitle from '../ui/SectionTitle';
import AnimatedCounter from '../ui/AnimatedCounter';

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-accent/5 pointer-events-none" />

      <div className="container-custom">
        <SectionTitle
          title="Achievements"
          subtitle="Milestones and accomplishments"
          align="center"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-xl p-5 text-center hover:bg-white/10 transition-all group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${achievement.color}20` }}
              >
                <span className="text-xl" style={{ color: achievement.color }}>
                  {achievement.value.includes('+') ? (
                    achievement.value
                  ) : (
                    <AnimatedCounter
                      end={parseInt(achievement.value)}
                      suffix={achievement.value.includes('+') ? '+' : ''}
                    />
                  )}
                </span>
              </div>
              <h3 className="text-lg font-bold gradient-text">
                {achievement.value.includes('+') ? (
                  achievement.value
                ) : (
                  <>
                    <AnimatedCounter end={parseInt(achievement.value)} />
                    <span className="text-primary">+</span>
                  </>
                )}
              </h3>
              <p className="text-xs text-gray-400 mt-1">{achievement.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
