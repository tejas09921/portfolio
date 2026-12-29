export interface Skill {
  name: string;
  icon: string;
  category: string;
  level: number; // 1-100
  color: string;
}

export const skills: Skill[] = [
  // Backend Core
  { name: 'Java', icon: 'SiOpenjdk', category: 'Backend', level: 95, color: '#007396' },
  { name: 'Spring Boot', icon: 'SiSpringboot', category: 'Backend', level: 92, color: '#6DB33F' },
  { name: 'Spring Security', icon: 'SiSpringsecurity', category: 'Backend', level: 88, color: '#6DB33F' },
  { name: 'Spring Cloud', icon: 'SiSpring', category: 'Backend', level: 85, color: '#6DB33F' },
  { name: 'Microservices', icon: 'SiMicrosoftexchange', category: 'Backend', level: 90, color: '#FF6F00' },
  { name: 'Hibernate', icon: 'SiHibernate', category: 'Backend', level: 88, color: '#59666C' },
  { name: 'JPA', icon: 'SiJava', category: 'Backend', level: 87, color: '#007396' },
  { name: 'REST APIs', icon: 'SiPostman', category: 'Backend', level: 93, color: '#FF6C37' },

  // Database
  { name: 'MySQL', icon: 'SiMysql', category: 'Database', level: 90, color: '#4479A1' },
  { name: 'MongoDB', icon: 'SiMongodb', category: 'Database', level: 85, color: '#47A248' },
  { name: 'Redis', icon: 'SiRedis', category: 'Database', level: 80, color: '#DC382D' },

  // Message Queue
  { name: 'Kafka', icon: 'SiApachekafka', category: 'Message Queue', level: 82, color: '#231F20' },
  { name: 'RabbitMQ', icon: 'SiRabbitmq', category: 'Message Queue', level: 78, color: '#FF6600' },

  // DevOps & Tools
  { name: 'Docker', icon: 'SiDocker', category: 'DevOps', level: 85, color: '#2496ED' },
  { name: 'Kubernetes', icon: 'SiKubernetes', category: 'DevOps', level: 75, color: '#326CE5' },
  { name: 'Git', icon: 'SiGit', category: 'Tools', level: 92, color: '#F05032' },
  { name: 'GitHub', icon: 'SiGithub', category: 'Tools', level: 90, color: '#181717' },
  { name: 'Maven', icon: 'SiApache', category: 'Tools', level: 88, color: '#C71A36' },
  { name: 'Postman', icon: 'SiPostman', category: 'Tools', level: 90, color: '#FF6C37' },
  { name: 'Linux', icon: 'SiLinux', category: 'Tools', level: 80, color: '#FCC624' },
  { name: 'AWS', icon: 'SiAmazonwebservices', category: 'DevOps', level: 72, color: '#FF9900' },

  // Frontend
  { name: 'React', icon: 'SiReact', category: 'Frontend', level: 78, color: '#61DAFB' },
  { name: 'Tailwind CSS', icon: 'SiTailwindcss', category: 'Frontend', level: 82, color: '#06B6D4' },
  { name: 'HTML', icon: 'SiHtml5', category: 'Frontend', level: 90, color: '#E34F26' },
  { name: 'CSS', icon: 'SiCss3', category: 'Frontend', level: 88, color: '#1572B6' },
  { name: 'JavaScript', icon: 'SiJavascript', category: 'Frontend', level: 85, color: '#F7DF1E' },
  { name: 'TypeScript', icon: 'SiTypescript', category: 'Frontend', level: 80, color: '#3178C6' },
];

export const skillCategories = [
  { name: 'All', icon: 'SiCodeium' },
  { name: 'Backend', icon: 'SiServerless' },
  { name: 'Database', icon: 'SiDatabricks' },
  { name: 'Message Queue', icon: 'SiApachekafka' },
  { name: 'DevOps', icon: 'SiDocker' },
  { name: 'Tools', icon: 'SiToolsdotnet' },
  { name: 'Frontend', icon: 'SiReact' },
];
