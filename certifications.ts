import { StaticImageData } from 'next/image';
import recodedIcon from 'icons/re_coded_logo.jpeg';
import scrimbaLogo from 'icons/scrimba_logo.jpeg';
import freecodecamplogo from 'icons/free_code_camp_logo.jpeg';

interface Certificate {
  id: string;
  logo: StaticImageData;
  credentialURL: string;
  skills: string[] | null;
}

export const certificates: Certificate[] = [
  {
    id: 'aiFullstack',
    logo: recodedIcon,
    credentialURL: 'https://learn.re-coded.com/certificates/kkxxmfmd4h',
    skills: null,
  },
  {
    id: 'typescript',
    logo: scrimbaLogo,
    credentialURL: 'https://scrimba.com/certificates/cert-4b4b4b4b',
    skills: ['TypeScript'],
  },
  {
    id: 'advancedReact',
    logo: scrimbaLogo,
    credentialURL: '',
    skills: ['React'],
  },
  {
    id: 'jsAlgorithms',
    logo: freecodecamplogo,
    credentialURL: '',
    skills: ['JavaScript'],
  },
];
