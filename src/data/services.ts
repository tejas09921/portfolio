export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  features: string[];
  gradient: string;
}

export const services: Service[] = [
  {
    id: 1,
    title: 'Java Backend Development',
    description: 'Building robust, scalable, and maintainable backend systems using Java and Spring ecosystem with enterprise-grade architecture.',
    icon: 'SiJava',
    features: ['Custom Java application development', 'Enterprise software architecture', 'Performance optimization & tuning', 'Legacy system modernization'],
    gradient: 'from-blue-500 to-purple-600',
  },
  {
    id: 2,
    title: 'REST API Development',
    description: 'Designing and implementing RESTful APIs following industry best practices with comprehensive documentation and testing.',
    icon: 'SiPostman',
    features: ['RESTful API design & development', 'API documentation (Swagger/OpenAPI)', 'API security & rate limiting', 'Performance monitoring & analytics'],
    gradient: 'from-orange-500 to-red-500',
  },
  {
    id: 3,
    title: 'Spring Boot Development',
    description: 'Expert Spring Boot application development with production-ready features, auto-configuration, and embedded servers.',
    icon: 'SiSpringboot',
    features: ['Spring Boot microservices', 'Spring Security implementation', 'Spring Data JPA & Hibernate', 'Spring Cloud integration'],
    gradient: 'from-green-500 to-emerald-600',
  },
  {
    id: 4,
    title: 'Microservices Architecture',
    description: 'Designing and implementing distributed microservices systems with event-driven architecture and container orchestration.',
    icon: 'SiMicrosoftexchange',
    features: ['Service decomposition strategy', 'Event-driven architecture with Kafka', 'Containerization with Docker', 'Kubernetes orchestration'],
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    id: 5,
    title: 'Database Design',
    description: 'Database architecture and optimization for both SQL and NoSQL databases with focus on performance and scalability.',
    icon: 'SiDatabricks',
    features: ['Database schema design & modeling', 'Query optimization & indexing', 'Data migration & ETL pipelines', 'Backup & recovery strategies'],
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    id: 6,
    title: 'Full Stack Development',
    description: 'End-to-end application development combining robust backend systems with modern, responsive frontend interfaces.',
    icon: 'SiReact',
    features: ['Frontend development with React', 'Full-stack integration', 'CI/CD pipeline setup', 'Cloud deployment (AWS/Azure)'],
    gradient: 'from-pink-500 to-rose-600',
  },
];
