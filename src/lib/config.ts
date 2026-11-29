import { SiteConfig, Category } from './types';

export const siteConfig: SiteConfig = {
  name: 'AcadFlow',
  author: 'AcadFlow',
  tagline: 'Learn. Practise. Prepare.',
  domain: 'acadflow.in',
  url: 'https://acadflow.in',
  description: 'Prepare for ASRB–ICAR 2026 with structured study materials, syllabus explanations, exam updates, topic-wise notes, and practice questions in English.',
  socialLinks: {},
};

export const categories: Category[] = [
  { slug: 'asrb-icar-2026', name: 'ASRB–ICAR 2026', description: 'Complete preparation resources for ASRB–ICAR CCE 2026 examination', color: '#10243A' },
  { slug: 'recruitment-notifications', name: 'Recruitment & Notifications', description: 'Latest recruitment updates, notifications, and official announcements', color: '#20B8A5' },
  { slug: 'common-prelims', name: 'Common Prelims', description: 'Preparation resources for ASRB–ICAR Common Preliminary Examination', color: '#F4B942' },
  { slug: 'general-knowledge', name: 'General Knowledge', description: 'GK topics for ASRB Common Prelims preparation', color: '#10243A' },
  { slug: 'general-english', name: 'General English', description: 'English language preparation for competitive examinations', color: '#20B8A5' },
  { slug: 'quantitative-aptitude', name: 'Quantitative Aptitude', description: 'Numerical ability and quantitative aptitude preparation', color: '#F4B942' },
  { slug: 'general-agriculture', name: 'General Agriculture', description: 'Agriculture topics for ASRB Common Prelims', color: '#10243A' },
  { slug: 'it-mains', name: 'Information Technology Mains', description: 'IT functional group preparation for ASRB–ICAR Mains examination', color: '#20B8A5' },
  { slug: 'computer-fundamentals', name: 'Computer Fundamentals', description: 'Basic computer science concepts and fundamentals', color: '#10243A' },
  { slug: 'operating-systems', name: 'Operating Systems', description: 'Operating systems concepts for IT examination', color: '#20B8A5' },
  { slug: 'computer-networks', name: 'Computer Networks', description: 'Networking concepts and protocols', color: '#F4B942' },
  { slug: 'dbms-sql', name: 'DBMS & SQL', description: 'Database management systems and SQL preparation', color: '#10243A' },
  { slug: 'software-engineering', name: 'Software Engineering', description: 'Software engineering principles and practices', color: '#20B8A5' },
  { slug: 'data-structures-programming', name: 'Data Structures & Programming', description: 'Data structures and programming concepts', color: '#F4B942' },
  { slug: 'web-mobile-development', name: 'Web & Mobile Development', description: 'Web technologies and mobile development', color: '#10243A' },
  { slug: 'server-administration', name: 'Server Administration', description: 'Server management and system administration', color: '#20B8A5' },
  { slug: 'artificial-intelligence', name: 'Artificial Intelligence', description: 'AI and machine learning concepts', color: '#F4B942' },
  { slug: 'practice-mcqs', name: 'Practice MCQs', description: 'Practice multiple-choice questions for exam preparation', color: '#10243A' },
];

export const navItems = [
  { label: 'Home', href: '/' },
  {
    label: 'ASRB–ICAR 2026',
    href: '/category/asrb-icar-2026',
    children: [
      { label: 'Prelims', href: '/category/common-prelims' },
      { label: 'IT Mains', href: '/category/it-mains' },
    ],
  },
  { label: 'Study Materials', href: '/resources' },
  { label: 'About', href: '/about' },
];
