import {
  FiCode,
  FiLayers,
  FiServer,
  FiDatabase,
  FiCpu,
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
  SiGooglegemini,
  SiOnnx,
} from 'react-icons/si'
import { TbApi, TbScan, TbEye, TbTestPipe, TbDatabaseCog, TbGitBranch } from 'react-icons/tb'

export const skillCategories = [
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
