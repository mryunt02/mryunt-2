import { StaticImageData } from 'next/image';
import jotformicon from './icons/jotform-icon.png';
import filllabsicon from './icons/fill_labs_logo.jpeg';

interface Experience {
  id: string;
  logo: StaticImageData;
  url: string;
  skills: string[];
}

export const experience: Experience[] = [
  {
    id: 'fillLabs',
    logo: filllabsicon,
    url: 'https://www.fill-labs.com/',
    skills: ['React.js', 'Next.js', 'TypeScript', 'Go'],
  },
  {
    id: 'jotform',
    logo: jotformicon,
    url: 'https://www.jotform.com/',
    skills: ['React.js', 'Redux', 'Accessible HTML', 'CSS'],
  },
];
