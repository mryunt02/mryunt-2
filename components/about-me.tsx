/* eslint-disable react/no-unescaped-entities */
'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import Image from 'next/image';
import mryunt from '../icons/mryunt.png';
import { Book, Download, Globe, Mail, MapPin, Sprout } from 'lucide-react';
import { Button } from './ui/button';
import { Link } from '@/i18n/routing';
import darthVader from '../icons/darth-vader.png';
import { useTranslations } from 'next-intl';

const AboutMe: React.FC = () => {
  const t = useTranslations('AboutMe');

  return (
    <Card className='flex justify-between flex-col-reverse sm:flex-row'>
      <div>
        <CardHeader className='pl-4 pt-4 pb-0 sm:pl-8 sm:pt-8 sm:pb-8'>
          <h1 className='text-lg sm:text-4xl absolute top-0 pt-3 sm:static sm:pt-0'>
            {t('greeting')} <span className='text-[#D7721D]'>{t('name')}</span>
            <i className='text-xs sm:text-sm block text-[#a9a9a9]'>
              {t('title')}
            </i>
          </h1>
        </CardHeader>
        <CardContent className='pl-4 sm:px-8 pb-8 flex flex-col gap-2'>
          <h2 className='max-w-[500px] text-sm sm:text-base'>
            {t('description')}
          </h2>
          <div className='flex gap-1 items-center text-sm sm:text-base'>
            <MapPin width={20} />
            <p>{t('location')}</p>
          </div>
          <div className='flex gap-1 items-center text-sm sm:text-base'>
            <Book width={20} />
            <p>{t('education')}</p>
          </div>
          <div className='flex gap-1 items-center text-sm sm:text-base'>
            <Sprout width={20} />
            <p>{t('learning')}</p>
          </div>
          <div className='flex gap-1 items-center text-sm sm:text-base h-6'>
            <Globe width={20} />
            <p className='flex items-center gap-1'>
              {t('findMe')}{' '}
              <Button asChild variant='link'>
                <Link href='https://www.linkedin.com/in/byunt' target='_blank'>
                  Linkedin
                </Link>
              </Button>
            </p>
          </div>
          <div className='flex gap-1 items-center text-sm sm:text-base'>
            <Image
              src={darthVader}
              alt='darth-vader'
              width={24}
              className='dark:invert'
            />
            <i>{t('funFact')}</i>
          </div>
        </CardContent>
        <CardFooter className='sm:pl-8 px-8 flex flex-col items-start gap-2 pl-3 text-sm sm:text-base sm:mt-4'>
          <div>
            <Button asChild className='bg-[#D7721D] hover:bg-[#dc8944]'>
              <Link href='mailto:yuntbugrahan@gmail.com'>
                <Mail className='mr-2 h-4 w-4' /> {t('sendEmail')}
              </Link>
            </Button>
            <Button asChild variant='ghost'>
              <a href='cv.pdf' download='cv'>
                <Download className='mr-2 h-4 w-4' /> {t('downloadCV')}
              </a>
            </Button>
          </div>
        </CardFooter>
      </div>
      <div className='py-8 p-8 pb-0 sm:pb-8 m-auto sm:w-auto'>
        <Image
          src={mryunt}
          alt='mryunt-photo'
          className='pointer-events-none'
        />
      </div>
    </Card>
  );
};

export default AboutMe;
