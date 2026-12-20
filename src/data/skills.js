import {
  FiCode,
  FiLayers,
  FiServer,
  FiDatabase,
  FiCpu,
  FiTool,
  FiBookOpen,
} from 'react-icons/fi'
import { FaJava } from 'react-icons/fa'
import {
  SiC,
  SiJavascript,
  SiPython,
  SiHtml5,
  SiCss,
  SiReact,
  SiVite,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiMongodb,
  SiPostgresql,
  SiSqlalchemy,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiRender,
  SiCloudinary,
  SiGooglegemini,
  SiOnnx,
} from 'react-icons/si'
import {
  TbApi,
  TbScan,
  TbEye,
  TbTestPipe,
  TbDatabaseCog,
  TbGitBranch,
  TbDatabase,
  TbBinaryTree,
  TbCube,
  TbPuzzle,
} from 'react-icons/tb'

export const skillCategories = [
  // Row 1
  {
    id: 'programming-languages',
    category: 'Programming Languages',
    icon: FiCode,
    skills: [
      { name: 'Java', icon: FaJava },
      { name: 'C', icon: SiC },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Python', icon: SiPython },
    ],
  },
  {
    id: 'frontend-development',
    category: 'Frontend Development',
    icon: FiLayers,
    skills: [
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss },
      { name: 'React.js', icon: SiReact },
      { name: 'Vite', icon: SiVite },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    id: 'backend-development',
    category: 'Backend Development',
    icon: FiServer,
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'REST APIs', icon: TbApi },
    ],
  },

  // Row 2
  {
    id: 'databases',
    category: 'Databases',
    icon: FiDatabase,
    skills: [
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'PostgreSQL', icon: SiPostgresql },
    ],
  },
  {
    id: 'orm-database-tools',
    category: 'ORM & Database Tools',
    icon: TbDatabaseCog,
    skills: [
      { name: 'SQLAlchemy', icon: SiSqlalchemy },
      { name: 'Alembic', icon: TbGitBranch },
    ],
  },
  {
    id: 'developer-tools-deployment',
    category: 'Developer Tools & Deployment',
    icon: FiTool,
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Postman', icon: SiPostman },
      { name: 'Vercel', icon: SiVercel },
      { name: 'Render', icon: SiRender },
      { name: 'Cloudinary', icon: SiCloudinary },
    ],
  },

  // Row 3
  {
    id: 'cs-fundamentals',
    category: 'CS Fundamentals',
    icon: FiBookOpen,
    skills: [
      { name: 'DBMS', fullName: 'Database Management Systems (DBMS)', icon: TbDatabase },
      { name: 'DSA', fullName: 'Data Structures & Algorithms (DSA)', icon: TbBinaryTree },
      { name: 'OOP', fullName: 'Object-Oriented Programming (OOP)', icon: TbCube },
      { name: 'Problem Solving', fullName: 'Problem Solving', icon: TbPuzzle },
    ],
  },
  {
    id: 'ai-computer-vision',
    category: 'AI & Computer Vision',
    icon: FiCpu,
    skills: [
      { name: 'Gemini API', icon: SiGooglegemini },
      { name: 'Tesseract.js', icon: TbScan },
      { name: 'YOLOv8n', icon: TbEye },
      { name: 'ONNX Runtime', icon: SiOnnx },
    ],
  },
  {
    id: 'testing-automation',
    category: 'Testing & Automation',
    icon: TbTestPipe,
    skills: [{ name: 'Playwright', icon: TbTestPipe }],
  },
]
