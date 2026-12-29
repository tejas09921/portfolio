export interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  value: string;
  color: string;
}

export const achievements: Achievement[] = [
  {
    id: 1,
    title: 'Projects Completed',
    description: 'Successfully delivered production-ready projects',
    icon: 'HiCode',
    value: '25+',
    color: '#6366f1',
  },
  {
    id: 2,
    title: 'GitHub Stars',
    description: 'Across open-source repositories',
    icon: 'HiStar',
    value: '500+',
    color: '#f59e0b',
  },
  {
    id: 3,
    title: 'Happy Clients',
    description: 'Satisfied clients and collaborators',
    icon: 'HiUserGroup',
    value: '30+',
    color: '#10b981',
  },
  {
    id: 4,
    title: 'Certifications',
    description: 'Professional certifications earned',
    icon: 'HiBadgeCheck',
    value: '12+',
    color: '#8b5cf6',
  },
  {
    id: 5,
    title: 'Code Commits',
    description: 'Contributions across all projects',
    icon: 'HiPencil',
    value: '3K+',
    color: '#06b6d4',
  },
  {
    id: 6,
    title: 'Technologies',
    description: 'Technologies I work with regularly',
    icon: 'HiCube',
    value: '25+',
    color: '#ec4899',
  },
];
