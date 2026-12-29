export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Senior Engineering Manager',
    company: 'TechCorp Solutions',
    content: 'Tejas is one of the most talented backend developers I\'ve worked with. His deep understanding of microservices architecture and Spring Boot is exceptional. He consistently delivers high-quality code and has a remarkable ability to solve complex technical challenges.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    rating: 5,
  },
  {
    id: 2,
    name: 'Rahul Verma',
    role: 'Technical Lead',
    company: 'WebStudio Innovations',
    content: 'Working with Tejas was a fantastic experience. He has a strong command of Java ecosystem and always follows best practices. His contributions to our backend systems were invaluable, and his code quality is among the best I\'ve seen from an intern.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ananya Patel',
    role: 'Software Architect',
    company: 'CloudScale Systems',
    content: 'Tejas demonstrated exceptional skill in designing scalable microservices. His knowledge of Kafka, Redis, and distributed systems is impressive. He\'s a quick learner who brings fresh perspectives to architectural discussions and delivers production-ready solutions.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    rating: 5,
  },
  {
    id: 4,
    name: 'Vikram Joshi',
    role: 'Open Source Maintainer',
    company: 'Spring Community',
    content: 'Tejas is an active and thoughtful open-source contributor. His pull requests are well-structured, thoroughly tested, and demonstrate a deep understanding of Spring Framework internals. He\'s exactly the kind of developer the Java community needs.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    rating: 5,
  },
];
