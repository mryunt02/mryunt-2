import weatherappimage from './icons/weatherapp.png';
import portfolio from './icons/portfolio.png';
import rick from './icons/rick.png';
import personal from './icons/personal.png';
import sampleReact from './icons/sampleReact.png';
import boxSizing from './icons/box-sizing.png';
import projectManagement from './icons/project_management.png';
import aiPrediction from './icons/image.png';
import a11y from './icons/a11y.png';
import fitTrack from './icons/fitness.png';
import { StaticImageData } from 'next/image';

interface Project {
  id: string;
  tools: string[];
  url: string;
  img: StaticImageData;
}

export const projects: Project[] = [
  {
    id: 'fitTrack',
    tools: ['React.js', 'JavaScript', 'Google Gemini AI', 'Tailwind.css'],
    url: 'https://fitness-nutrition-app.vercel.app/',
    img: fitTrack,
  },
  {
    id: 'projectManagement',
    tools: ['Next.js', 'TypeScript', 'Tailwind.css', 'Express.js'],
    url: 'https://project-management-system-7nxk.vercel.app/',
    img: projectManagement,
  },
  {
    id: 'aiMatchPrediction',
    tools: ['React.js', 'JavaScript', 'Express.js', 'Gemini AI'],
    url: 'https://ai-match-prediction.vercel.app/',
    img: aiPrediction,
  },
  {
    id: 'portfolio',
    tools: ['React.js', 'JavaScript', 'CSS', 'HTML'],
    url: 'https://mryunt02.github.io/portfolio-v2/',
    img: portfolio,
  },
  {
    id: 'rickAndMorty',
    tools: ['Next.js', 'JavaScript', 'CSS', 'HTML'],
    url: 'https://mryunt02.github.io/rickandmorty/',
    img: rick,
  },
  {
    id: 'aphelios',
    tools: ['React.js', 'JavaScript', 'CSS', 'HTML'],
    url: 'https://mryunt02.github.io/sample-react-v2/',
    img: sampleReact,
  },
  {
    id: 'a11yGuide',
    tools: ['HTML', 'CSS'],
    url: 'https://a11y-orcin.vercel.app/',
    img: a11y,
  },
  {
    id: 'weatherApp',
    tools: ['React.js', 'JavaScript', 'CSS', 'HTML'],
    url: 'https://mryunt02.github.io/weatherapp',
    img: weatherappimage,
  },
  {
    id: 'boxSizing',
    tools: ['JavaScript', 'CSS', 'HTML'],
    url: 'https://mryunt02.github.io/box-sizing/',
    img: boxSizing,
  },
];
