export interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
  techStack: string[];
  type: 'work' | 'education' | 'internship';
}

export const experiences: Experience[] = [
  {
    id: 1,
    role: 'Survey developer ',
    company: 'Blue Resurch Byte Private Limited',
    location: 'Ahmedabad, India',
    period: 'Aug 2025 - Present',
    description: 'Working on developing dynamic survey applications, implementing survey logic, and ensuring accurate data collection.',
    achievements: [
      'Developed and maintained dynamic survey applications with responsive and user-friendly interfaces',
  'Implemented complex survey logic, conditional branching, and validation rules',
  'Integrated RESTful APIs for secure survey data collection and management',
  'Optimized database queries to improve survey performance and response processing',
  'Collaborated with cross-functional teams to deliver high-quality survey solutions within deadlines',
    ],
    techStack: [  'Survey Programming',
  'HTML5',
  'CSS3',
  'JavaScript',
  'Survey Logic',
  'Conditional Branching',
  'Skip Logic',
  'Data Validation',
  'REST APIs'],
    type: 'internship',
  },
  {
    id: 2,
    role: 'Backend Development Intern',
    company: 'PW Skills',
    location: 'Pune, India',
    period: 'Jan 2024 - Mar 2024',
    description: 'Collaborated on building backend systems for web applications, focusing on API development and database management.',
    achievements: [
      'Built RESTful APIs for client projects with Spring Boot',
      'Designed and optimized MySQL database schemas for 5+ projects',
      'Implemented JWT-based authentication and authorization',
      'Integrated third-party APIs including payment gateways',
      'Participated in code reviews and agile sprint planning',
    ],
    techStack: ['Java', 'Spring Boot', 'Spring Security', 'MySQL', 'Postman', 'Git', 'JIRA'],
    type: 'internship',
  },
  {
    id: 3,
    role: 'B.Tech in Computer Engineering',
    company: 'DBATU Technical University',
    location: 'Lonere, India',
    period: '2021 - 2025',
    description: 'Pursuing Bachelor of Technology in Computer Engineering with focus on distributed systems and software engineering.',
    achievements: [
      'CGPA: 7.62/10',
      'Led the university coding club with 50+ members',
      'Won collage level hackathon',
      'Published research paper on microservices optimization',
      'Completed certification in AWS Cloud Practitioner',
    ],
    techStack: ['Java', 'Data Structures', 'Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks'],
    type: 'education',
  },
  {
    id: 4,
    role: 'Open Source Contributor',
    company: 'GitHub',
    location: 'Remote',
    period: '2023 - Present',
    description: 'Active contributor to open-source Java projects, focusing on Spring Boot utilities and developer tools.',
    achievements: [
      'Contributed to 5+ popular Spring Boot open-source projects',
      'Created 3 open-source project with 500+ GitHub stars',
      'Resolved 50+ issues and merged 100+ pull requests',
      'Mentored 20+ new contributors in open-source best practices',
    ],
    techStack: ['Java', 'Spring Boot', 'Git', 'GitHub Actions', 'Maven', 'Gradle'],
    type: 'work',
  },
];
