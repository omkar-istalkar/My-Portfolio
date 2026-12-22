export const profile = {
  name: 'Omkar Istalkar',
  designation: 'Software Engineer – I',
  company: 'Dexpert Systems',
  email: 'omkar.istalkar@gmail.com',
  github: 'https://github.com/omkar-istalkar',
  linkedin: 'https://linkedin.com/in/omkar-istalkar',
  resume: import.meta.env.BASE_URL + 'resume.pdf',
  portrait: import.meta.env.BASE_URL + 'portrait.webp',
  intro: 'Building scalable, secure and user-focused enterprise applications with Java, Spring Boot, React and REST APIs.',
  about: 'I am a Computer Science and Engineering graduate with Honours in Artificial Intelligence and Machine Learning. At Dexpert Systems, I lead end-to-end development of a government HRMS project, translating client requirements into technical solutions, coordinating development, testing and delivery. I enjoy building secure APIs and solving complex engineering problems.',
};

export const roles = ['Software Engineer', 'Full-Stack Developer', 'Java Developer', 'Backend Developer'];

export const skills = {
  Languages: ['Java', 'Python', 'JavaScript'],
  Frontend: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  Backend: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs', 'JWT', 'RBAC'],
  Databases: ['MySQL', 'MongoDB', 'Firebase'],
  Tools: ['Git', 'Postman', 'VS Code', 'Android Studio'],
};

export const achievements = [
  { value: 350, suffix: '+', label: 'LeetCode problems solved' },
  { value: 15, suffix: '+', label: 'REST APIs developed' },
  { value: 2, label: 'Bank payment API integrations' },
  { value: 7.99, decimals: 2, label: 'Engineering CGPA' },
  { value: 5, suffix: ' ★', label: 'Java on HackerRank' },
  { value: 4, suffix: ' ★', label: 'Python on HackerRank' },
];

export const projects = [
  {
    name: 'Solom Services – Auth Platform', period: 'May 2026 – Present',
    description: 'Centralized authentication and authorization platform for secure application access.',
    tags: ['Java', 'Spring Boot', 'React', 'JWT', 'SQL'],
    features: ['User registration and login', 'Token-based authentication', 'Role-based access control and permission management', 'Secure REST APIs'],
    code: 'https://github.com/omkar-istalkar/SolomServices_Backend',
    url: 'https://solom.dpdns.org/',
  },
  {
    name: 'Government HRMS', period: 'Professional project · Dexpert Systems',
    description: 'Enterprise human resource management application supporting employee administration and business workflows.',
    tags: ['React', 'REST APIs', 'SQL'],
    features: ['End-to-end module development', 'Employee data processing', 'Retirement and pension workflows', 'Client requirement analysis, testing and delivery'],
  },
  {
    name: 'SportsFest – Sports Event Management', period: 'Feb 2026 – Apr 2026',
    description: 'Full-stack application for sports event management, registrations and approval workflows.',
    tags: ['Java', 'Spring Boot', 'REST APIs'],
    features: ['Admin and user dashboards', 'Dynamic registration forms', 'Customizable fields', 'Event approval workflows'],
  },
];

export const experience = [
  { title: 'Software Engineer – I', company: 'Dexpert Systems', period: 'Jul 2026 – Present', points: ['Lead end-to-end development of a government HRMS project.', 'Gather client requirements and translate business needs into technical solutions.', 'Develop backend services, REST APIs and React components.', 'Coordinate team activities, integration, testing and delivery.'] },
  { title: 'Software Developer Intern', company: 'Dexpert Systems', period: 'Jan 2026 – Jun 2026', points: ['Developed and maintained 15+ RESTful APIs.', 'Implemented JWT authentication and integrated two bank payment gateway APIs.', 'Built frontend components and contributed to debugging and optimization.'] },
  { title: 'Full Stack Intern', company: 'EY GDS + AICTE (Edunet Foundation)', period: 'Feb 2025 – Mar 2025', points: ['Completed a six-week Next Gen Employability Program.', 'Built and deployed MERN applications.', 'Applied API design, JWT authentication and data validation practices.'] },
];

export const education = [
  { title: 'B.E. Computer Science & Engineering', school: 'Trinity Academy of Engineering, Pune', period: '2022 – 2026', detail: '7.99 CGPA · First Class with Distinction · Honours in AI & ML' },
  { title: 'Senior Secondary (XII)', school: 'Dayanand Science College, Latur', period: '2022', detail: '67%' },
  { title: 'Secondary (X)', school: 'Saraswati High School, Latur', period: '2020', detail: '94%' },
];

export const certifications = [
  ['Cloud Computing', 'NPTEL · Jan 2025'],
  ['Database Management System', 'NPTEL · Jul 2024'],
  ['Programming, Data Structures and Algorithms Using Python', 'NPTEL · Jan 2024'],
  ['Java (Basic)', 'HackerRank'],
  ['Python (Basic)', 'HackerRank'],
];
