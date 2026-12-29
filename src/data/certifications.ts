export interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  credentialUrl: string;
  description: string;
  skills: string[];
  image: string;
  color: string;
}

export const certifications: Certification[] = [
  {
    id: 1,
    title: 'Electronic Arts - Software Engineering Job Simulation',
    issuer: 'Forage',
    date: 'Dec 2024',
    credentialId: 'izP42dkJiLt9Z3CQE',
    credentialUrl: 'https://sl1nk.com/1zcr8la',
    description: 'Successfully completed the Forage Software Engineering Job Simulation, working on real-world software engineering tasks including feature design, game object implementation, inventory system enhancement, and live bug fixing.',
    skills: ['Java',
  'Object-Oriented Programming',
  'Software Development',],
    image: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/j43dGscQHtJJ57N54/a77WE3de8qrxWferQ_j43dGscQHtJJ57N54_W8v2yMjRJtBTsGiQg_1731310793254_completion_certificate.pdf',
    color: '#FF9900',
  },
  {
    id: 2,
    title: 'Spring Professional Certification',
    issuer: 'PW Skills',
    date: 'Mar 2024',
    credentialId: 'SPR-2024-56789',
    credentialUrl: 'https://pwskills.com/learn/certificate/ff3b943a-6fdf-46d5-8d4d-fe3b09abd2e1/',
    description: 'Validates expertise in Spring Framework, Spring Boot, Spring Security, and enterprise application development.',
    skills: ['Spring Boot', 'Spring Security', 'Spring MVC', 'Spring Data JPA', 'AOP'],
    image: 'https://pwskills.com/learn/certificate/ff3b943a-6fdf-46d5-8d4d-fe3b09abd2e1/',
    color: '#6DB33F',
  },
  {
    id: 3,
    title: 'Kiran Certified Professional: Java SE Developer',
    issuer: 'Kiran',
    date: 'Oct 2024',
    credentialId: 'OCP-JAVA-2024-78901',
    credentialUrl: 'https://drive.google.com/file/d/1b-e1aRd_e7lYeu0vUw5AeHasEeI_PMsW/view?usp=sharing',
    description: 'Industry-standard certification demonstrating advanced Java programming skills and best practices.',
    skills: ['Java', 'OOP', 'Collections', 'Streams', 'Multithreading', 'JVM'],
    image: 'https://drive.google.com/drive/u/0/home',
    color: '#007396',
  },
];
