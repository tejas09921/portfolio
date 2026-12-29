import { motion } from 'framer-motion';
import { SiGithub } from 'react-icons/si';
import { HiStar, HiCode, HiUserGroup, HiChartBar } from 'react-icons/hi';
import SectionTitle from '../ui/SectionTitle';

const githubStats = [
  { icon: HiStar, label: 'Total Stars', value: '500+', color: '#f59e0b' },
  { icon: HiCode, label: 'Total Commits', value: '3,000+', color: '#6366f1' },
  { icon: HiUserGroup, label: 'Pull Requests', value: '100+', color: '#10b981' },
  { icon: HiChartBar, label: 'Repositories', value: '40+', color: '#8b5cf6' },
];

const languages = [
  { name: 'Java', percentage: 60, color: '#007396' },
  { name: 'JavaScript', percentage: 15, color: '#F7DF1E' },
  { name: 'TypeScript', percentage: 10, color: '#3178C6' },
  { name: 'Python', percentage: 8, color: '#3776AB' },
  { name: 'HTML/CSS', percentage: 5, color: '#E34F26' },
  { name: 'Others', percentage: 2, color: '#6B7280' },
];

export default function GitHub() {
  return (
    <section id="github" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="container-custom">
        <SectionTitle
          title="GitHub Analytics"
          subtitle="My open source activity and contributions"
          align="center"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {githubStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-5 text-center hover:bg-white/10 transition-all"
            >
              <stat.icon className="w-6 h-6 mx-auto mb-2" style={{ color: stat.color }} />
              <div className="text-2xl font-bold gradient-text">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <SiGithub className="w-5 h-5" />
              Most Used Languages
            </h3>

            <div className="space-y-4">
              {languages.map((lang) => (
                <div key={lang.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-300">{lang.name}</span>
                    <span className="text-sm text-gray-500">{lang.percentage}%</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-6">Contribution Graph</h3>

            <div className="grid grid-cols-7 gap-1.5">
              {Array.from({ length: 35 }, (_, i) => {
                const intensity = Math.random();
                let bgClass = 'bg-white/5';
                if (intensity > 0.8) bgClass = 'bg-primary';
                else if (intensity > 0.6) bgClass = 'bg-primary/60';
                else if (intensity > 0.3) bgClass = 'bg-primary/30';
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.02 }}
                    className={`w-full aspect-square rounded-sm ${bgClass}`}
                    title={`${Math.floor(intensity * 10)} contributions`}
                  />
                );
              })}
            </div>

            <div className="flex items-center justify-end gap-1.5 mt-4 text-xs text-gray-500">
              <span>Less</span>
              <div className="w-3 h-3 rounded-sm bg-white/5" />
              <div className="w-3 h-3 rounded-sm bg-primary/30" />
              <div className="w-3 h-3 rounded-sm bg-primary/60" />
              <div className="w-3 h-3 rounded-sm bg-primary" />
              <span>More</span>
            </div>

            <p className="text-center text-gray-500 text-sm mt-6">
              Consistent contributor with a focus on Java and Spring Boot projects
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <a
            href="https://github.com/tejas09921"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass glass-hover text-white font-medium"
          >
            <SiGithub className="w-5 h-5" />
            View Full GitHub Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
}
