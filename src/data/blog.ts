export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  image: string;
  slug: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Building Scalable Microservices with Spring Boot and Kafka',
    excerpt: 'A comprehensive guide to designing and implementing event-driven microservices using Spring Boot and Apache Kafka for high-throughput systems.',
    content: 'Full article content here...',
    date: 'Mar 15, 2025',
    readTime: '8 min read',
    category: 'Backend',
    tags: ['Spring Boot', 'Kafka', 'Microservices', 'Java'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
    slug: 'building-scalable-microservices-spring-boot-kafka',
  },
  {
    id: 2,
    title: 'Mastering Spring Security: From Basics to Advanced',
    excerpt: 'Deep dive into Spring Security covering JWT authentication, OAuth2, method-level security, and best practices for enterprise applications.',
    content: 'Full article content here...',
    date: 'Feb 28, 2025',
    readTime: '12 min read',
    category: 'Security',
    tags: ['Spring Security', 'JWT', 'OAuth2', 'Authentication'],
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&h=400&fit=crop',
    slug: 'mastering-spring-security',
  },
  {
    id: 3,
    title: 'Optimizing Database Performance: Tips for MySQL & MongoDB',
    excerpt: 'Practical strategies for optimizing database queries, indexing, and schema design in both SQL and NoSQL databases.',
    content: 'Full article content here...',
    date: 'Feb 10, 2025',
    readTime: '10 min read',
    category: 'Database',
    tags: ['MySQL', 'MongoDB', 'Performance', 'Optimization'],
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&h=400&fit=crop',
    slug: 'optimizing-database-performance',
  },
  {
    id: 4,
    title: 'Containerization with Docker: A Developer\'s Guide',
    excerpt: 'Learn how to containerize Java Spring Boot applications, create efficient Dockerfiles, and manage multi-container setups.',
    content: 'Full article content here...',
    date: 'Jan 25, 2025',
    readTime: '7 min read',
    category: 'DevOps',
    tags: ['Docker', 'Containerization', 'DevOps', 'Spring Boot'],
    image: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=600&h=400&fit=crop',
    slug: 'containerization-with-docker',
  },
  {
    id: 5,
    title: 'Kubernetes for Java Developers: Getting Started',
    excerpt: 'A beginner-friendly guide to deploying Java microservices on Kubernetes with Helm charts and best practices.',
    content: 'Full article content here...',
    date: 'Jan 12, 2025',
    readTime: '9 min read',
    category: 'DevOps',
    tags: ['Kubernetes', 'Docker', 'Microservices', 'DevOps'],
    image: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=600&h=400&fit=crop',
    slug: 'kubernetes-for-java-developers',
  },
  {
    id: 6,
    title: 'Understanding CQRS and Event Sourcing Patterns',
    excerpt: 'Explore Command Query Responsibility Segregation and Event Sourcing patterns for building scalable distributed systems.',
    content: 'Full article content here...',
    date: 'Dec 20, 2024',
    readTime: '11 min read',
    category: 'Architecture',
    tags: ['CQRS', 'Event Sourcing', 'Architecture', 'Microservices'],
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&h=400&fit=crop',
    slug: 'understanding-cqrs-event-sourcing',
  },
];
