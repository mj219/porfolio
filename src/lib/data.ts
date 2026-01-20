import type { Project, Skill, Certification, Experience, Education } from '@/types';

export const sampleProjects: Project[] = [
  {
    id: '1',
    title: 'Online Clearance System',
    description: 'Web-based clearance system to streamline student clearance processing with user authentication and role-based access for students and administrators.',
    longDescription: 'Designed and developed a web-based clearance system to streamline student clearance processing. Implemented user authentication and role-based access for students and administrators. Developed CRUD functionalities using PHP and MySQL for managing clearance records. Designed responsive user interfaces using HTML and CSS. Tested system functionality and validated data accuracy.',
    techStack: ['PHP', 'MySQL', 'HTML', 'CSS'],
    featured: true,
    createdAt: '2021-07-01',
    updatedAt: '2025-12-01',
    viewCount: 0,
  },
];

export const sampleSkills: Skill[] = [
  { id: '1', name: 'HTML', category: 'frontend', level: 'intermediate' },
  { id: '2', name: 'CSS', category: 'frontend', level: 'intermediate' },
  { id: '3', name: 'PHP', category: 'backend', level: 'intermediate' },
  { id: '4', name: 'Java', category: 'backend', level: 'beginner' },
  { id: '5', name: 'MySQL', category: 'database', level: 'intermediate' },
  { id: '6', name: 'Visual Studio Code', category: 'tools', level: 'advanced' },
  { id: '7', name: 'XAMPP', category: 'tools', level: 'intermediate' },
  { id: '8', name: 'Microsoft Office', category: 'tools', level: 'advanced' },
  { id: '9', name: 'Troubleshooting', category: 'tools', level: 'intermediate' },
  { id: '10', name: 'Debugging', category: 'tools', level: 'intermediate' },
  { id: '11', name: 'System Documentation', category: 'tools', level: 'intermediate' },
  { id: '12', name: 'Web Development', category: 'frontend', level: 'intermediate' },
];

export const sampleExperience: Experience[] = [
  {
    id: '1',
    company: 'St. Anne College Lucena, Inc.',
    position: 'Student Developer',
    description: 'Designed and developed a web-based clearance system to streamline student clearance processing. Implemented user authentication and role-based access for students and administrators. Developed CRUD functionalities using PHP and MySQL for managing clearance records. Designed responsive user interfaces using HTML and CSS. Tested system functionality and validated data accuracy.',
    startDate: '2021-07-01',
    endDate: '2025-12-01',
    current: false,
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS'],
  },
];

export const sampleEducation: Education[] = [
  {
    id: '1',
    institution: 'St. Anne College Lucena, Inc.',
    degree: 'Bachelor of Science in Information Technology',
    expectedGraduation: '2026',
    current: true,
  },
];

export const sampleCertifications: Certification[] = [
  { id: '1', name: 'Virtual Security: Navigating Challenges in the Digital Realm', year: '2025' },
  { id: '2', name: 'Create Safer Digital Space in the Age of Artificial Intelligence', year: '2025' },
  { id: '3', name: 'Internet of Things Conference', year: '2025' },
];

// Initialize data in Redis
export async function initializeData() {
  const { redis, CACHE_KEYS, CACHE_TTL } = await import('./redis');

  try {
    const projectsExist = await redis.exists(CACHE_KEYS.PROJECTS);

    if (!projectsExist) {
      await redis.set(CACHE_KEYS.PROJECTS, sampleProjects, CACHE_TTL.DAY);
      await redis.set(CACHE_KEYS.SKILLS, sampleSkills, CACHE_TTL.DAY);
      await redis.set(CACHE_KEYS.EXPERIENCE, sampleExperience, CACHE_TTL.DAY);

      console.log('Sample data initialized in Redis');
    }
  } catch (error) {
    console.error('Error initializing data:', error);
  }
}
