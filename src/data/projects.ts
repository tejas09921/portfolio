export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  techStack: string[];
  category: string;
  image: string;
  gradient: string;
  githubUrl: string;
  liveUrl: string;
  stats: { label: string; value: string }[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Microservices Platform',
    description: 'Industry-grade e-commerce platform built with microservices architecture, featuring distributed systems design, event-driven communication, and cloud-native deployment.',
    longDescription: 'A comprehensive e-commerce platform designed with microservices architecture, implementing CQRS, event sourcing, and saga patterns for distributed transactions. The system handles millions of concurrent users with horizontal scaling capabilities.',
    features: [
      'Distributed microservices architecture with 8+ services',
      'Event-driven communication using Kafka',
      'CQRS pattern with separate read/write models',
      'API Gateway with rate limiting and authentication',
      'Redis caching layer for high performance',
      'Containerized deployment with Docker & Kubernetes',
      'CI/CD pipeline with automated testing',
      'Prometheus & Grafana monitoring',
    ],
    techStack: ['Java', 'Spring Boot', 'Spring Cloud', 'Microservices', 'Kafka', 'Redis', 'Docker', 'Kubernetes', 'MySQL', 'MongoDB', 'JUnit', 'Mockito'],
    category: 'Backend',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
    gradient: 'from-blue-600 to-purple-600',
    githubUrl: 'https://github.com/tejas09921?tab=repositories',
    liveUrl: 'https://github.com/tejas09921?tab=repositories',
    stats: [
      { label: 'Services', value: '8+' },
      { label: 'API Endpoints', value: '200+' },
      { label: 'Tests', value: '500+' },
      { label: 'Users Supported', value: '1M+' },
    ],
  },
  {
    id: 2,
    title: 'Java Email Sending System',
    description: 'A secure email sending application built with Spring Boot, enabling users to send HTML emails with attachments through SMTP integration.',
    longDescription: 'A production-ready email service developed using Spring Boot and JavaMail API. The application supports HTML email templates, file attachments, SMTP authentication, input validation, and robust exception handling for reliable email delivery.',
    features: [
     'Send plain text and HTML emails',
  'Support for file attachments',
  'SMTP authentication with secure email delivery',
  'Input validation and error handling',
  'RESTful API for email sending',
  'Clean layered architecture following best practices',
  'Easy integration with frontend applications',
  'Production-ready Spring Boot backend',
    ],
    techStack: [  'Java',
  'Spring Boot',
  'Spring Mail',
  'JavaMail API',
  'SMTP',
  'REST APIs',
  'Maven',
  'Lombok',
  'Postman',
  'Git'],
    category: 'Full Stack',
    image: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=600&h=400&fit=crop',
    gradient: 'from-green-500 to-emerald-600',
    githubUrl: 'https://github.com/tejas09921/email_Sending_System.git',
    liveUrl: 'https://github.com/tejas09921/email_Sending_System.git',
    stats: [
      { label: 'Users', value: '10K+' },
      { label: 'Messages/sec', value: '1K+' },
      { label: 'Uptime', value: '99.9%' },
      { label: 'Latency', value: '<50ms' },
    ],
  },
  {
    id: 3,
    title: 'Adventure Booking Website',
    description: 'Full-stack adventure travel booking platform with secure authentication, payment integration, and interactive itinerary management.',
    longDescription: 'A comprehensive booking platform for adventure activities, featuring user authentication, payment gateway integration, dynamic pricing, and an interactive dashboard for managing bookings and itineraries.',
    features: [
      'JWT-based authentication & authorization',
      'Payment gateway integration (Stripe)',
      'Dynamic pricing & availability calendar',
      'Interactive itinerary builder',
      'Review & rating system',
      'Email notifications & confirmations',
      'Admin dashboard with analytics',
      'Multi-language support',
    ],
    techStack: ['Java', 'Spring Boot', 'Spring Security', 'MySQL', 'Redis', 'React', 'Tailwind CSS', 'Stripe API'],
    category: 'Full Stack',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    gradient: 'from-orange-500 to-red-600',
    githubUrl: 'https://github.com/tejas09921/Adventour-booking',
    liveUrl: 'https://cool-churros-838cf6.netlify.app/',
    stats: [
      { label: 'Bookings', value: '5K+' },
      { label: 'Activities', value: '100+' },
      { label: 'Users', value: '15K+' },
      { label: 'Reviews', value: '2K+' },
    ],
  },
  {
    id: 4,
    title: 'AI Video Recommendation System',
    description: 'Intelligent video recommendation engine using collaborative filtering and content-based algorithms, handling millions of user interactions.',
    longDescription: 'A sophisticated recommendation system that analyzes user behavior, video metadata, and viewing patterns to deliver personalized content suggestions using machine learning algorithms.',
    features: [
      'Collaborative filtering algorithm',
      'Content-based recommendation engine',
      'Real-time user behavior tracking',
      'A/B testing framework for models',
      'Scalable data pipeline with Kafka',
      'RESTful API for recommendations',
      'Performance monitoring dashboard',
      'Hybrid recommendation approach',
    ],
    techStack: ['Java', 'Spring Boot', 'Python', 'TensorFlow', 'Kafka', 'MongoDB', 'Redis', 'Docker', 'Kubernetes'],
    category: 'Backend',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&h=400&fit=crop',
    gradient: 'from-purple-600 to-pink-600',
    githubUrl: 'https://github.com/tejaspatil/ai-recommendation',
    liveUrl: 'https://ai-recs.tejaspatil.dev',
    stats: [
      { label: 'Precision', value: '92%' },
      { label: 'Videos', value: '50K+' },
      { label: 'Users', value: '100K+' },
      { label: 'Interactions', value: '5M+' },
    ],
  },
];

export const projectCategories = ['All', 'Backend', 'Full Stack'];
