export type ProjectCategory = 'All' | 'Web App' | 'Coursework' | 'Systems & CLI';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  role: string;
  timeframe: string;
  problemSolved: string;
  techStack: string[];
  githubUrl: string;
  liveDemoUrl: string;
}

export interface SkillGroup {
  id: 'languages' | 'tools' | 'core';
  title: string;
  description: string;
  items: string[];
}

export interface CourseItem {
  code: string;
  name: string;
  status: string;
}

export interface StudentProfile {
  name: string;
  year: string;
  degreeBranch: string;
  university: string;
  location: string;
  headlineRole: string;
  shortBio: string;
  aboutParagraphs: string[];
  education: {
    degree: string;
    university: string;
    yearAndSemester: string;
    expectedGraduation: string;
    academicStanding: string;
    coursework: CourseItem[];
  };
  skills: SkillGroup[];
  projects: ProjectItem[];
  contact: {
    email: string;
    linkedinLabel: string;
    linkedinUrl: string;
    githubLabel: string;
    githubUrl: string;
  };
}

/**
 * Replace these placeholders with your real academic details, projects, and links.
 */
export const STUDENT_PROFILE: StudentProfile = {
  name: '[Your Name]',
  year: '[Year, e.g., 2nd-Year]',
  degreeBranch: '[Degree/Branch, e.g., B.Tech Computer Science]',
  university: '[College/University Name]',
  location: '[City, Country]',
  headlineRole: '[Target Role, e.g., Computer Science Student & Aspiring Software Engineer]',
  shortBio:
    'I am a [Year, e.g., 2nd-year] [Degree/Branch, e.g., B.Tech Computer Science] student at [College/University Name]. I focus on building clean, reliable software and strengthening my fundamentals in algorithms, systems, and web engineering.',
  aboutParagraphs: [
    'I am currently pursuing my [Degree/Branch, e.g., B.Tech in Computer Science] at [College/University Name], where I explore how foundational computer science principles translate into practical software tools.',
    '[Add 2–3 sentences about what drew you to engineering, the technical topics you are currently studying, and the kinds of student teams, open-source contributions, or learning projects you want to build next.]',
  ],
  education: {
    degree: '[Degree/Branch, e.g., B.Tech in Computer Science & Engineering]',
    university: '[College/University Name]',
    yearAndSemester: '[Year, e.g., 2nd Year] · [Current Semester, e.g., Semester 4]',
    expectedGraduation: '[Expected Graduation, e.g., May 2028]',
    academicStanding: '[CGPA / Grade — Optional Placeholder]',
    coursework: [
      {
        code: 'CS-201',
        name: 'Data Structures & Algorithms',
        status: 'Core Coursework',
      },
      {
        code: 'CS-202',
        name: 'Object-Oriented Programming',
        status: 'Core Coursework',
      },
      {
        code: 'CS-204',
        name: 'Database Management Systems',
        status: 'Core Coursework',
      },
      {
        code: 'CS-206',
        name: 'Operating Systems',
        status: 'In Progress',
      },
      {
        code: 'CS-208',
        name: 'Computer Networks',
        status: 'In Progress',
      },
      {
        code: '[Code]',
        name: '[Add Elective or Lab Course]',
        status: 'Elective',
      },
    ],
  },
  skills: [
    {
      id: 'languages',
      title: 'Languages',
      description: 'Programming languages used in coursework and personal builds.',
      items: [
        'C / C++',
        'Python',
        'Java',
        'JavaScript',
        'TypeScript',
        'SQL',
        'HTML & CSS',
        '[Add Language]',
      ],
    },
    {
      id: 'tools',
      title: 'Tools & Frameworks',
      description: 'Development environments, libraries, and version control.',
      items: [
        'React',
        'Node.js',
        'Tailwind CSS',
        'Git & GitHub',
        'Linux / Bash',
        'PostgreSQL',
        'VS Code',
        '[Add Tool/Framework]',
      ],
    },
    {
      id: 'core',
      title: 'Core Subjects',
      description: 'Academic foundations covered across semesters.',
      items: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming',
        'Database Management Systems',
        'Operating Systems',
        'Computer Networks',
        'Discrete Mathematics',
        '[Add Core Subject]',
      ],
    },
  ],
  projects: [
    {
      id: 'project-1',
      title: '[Project Title 01 — e.g., Study Schedule & Coursework Planner]',
      category: 'Web App',
      role: '[Your Role, e.g., Solo Developer]',
      timeframe: '[Semester / Year]',
      problemSolved:
        '[Problem Solved: Explain the concrete problem this project solves—for example, helping students organize weekly lab deadlines, credit hours, and revision topics in one keyboard-friendly interface.]',
      techStack: ['React', 'TypeScript', 'Tailwind CSS', '[Backend / Storage]'],
      githubUrl: 'https://github.com/[your-username]/[project-1-repo]',
      liveDemoUrl: 'https://[your-project-1-demo].example.com',
    },
    {
      id: 'project-2',
      title: '[Project Title 02 — e.g., Campus Library Book Finder CLI]',
      category: 'Systems & CLI',
      role: '[Your Role, e.g., Team Lead / Core Contributor]',
      timeframe: '[Semester / Year]',
      problemSolved:
        '[Problem Solved: Describe how this project addresses a data-indexing, parsing, or automation challenge—such as searching catalog entries quickly from the terminal using indexed trees.]',
      techStack: ['C++', 'Python', 'SQLite', 'Git'],
      githubUrl: 'https://github.com/[your-username]/[project-2-repo]',
      liveDemoUrl: '',
    },
    {
      id: 'project-3',
      title: '[Project Title 03 — e.g., Lab Attendance & Grade Calculator]',
      category: 'Coursework',
      role: '[Your Role, e.g., Frontend & Schema Design]',
      timeframe: '[Semester / Year]',
      problemSolved:
        '[Problem Solved: Summarize the coursework or student-life problem solved—such as modeling semester grading weights and tracking lab submission requirements accurately.]',
      techStack: ['JavaScript', 'Node.js', 'SQL', 'HTML & CSS'],
      githubUrl: 'https://github.com/[your-username]/[project-3-repo]',
      liveDemoUrl: 'https://[your-project-3-demo].example.com',
    },
  ],
  contact: {
    email: '[your.email@university.edu]',
    linkedinLabel: 'linkedin.com/in/[your-handle]',
    linkedinUrl: 'https://www.linkedin.com/in/[your-handle]',
    githubLabel: 'github.com/[your-username]',
    githubUrl: 'https://github.com/[your-username]',
  },
};
