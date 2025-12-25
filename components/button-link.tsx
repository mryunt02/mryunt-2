'use client';

import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AboutMe from './about-me';
import MySkills from './my-skills';
import MyProjects from './my-projects';
import MyExperience from './my-experience';
import MyCertifications from './my-certifications';
import { useTranslations } from 'next-intl';

export function TabsDemo() {
  const t = useTranslations('Navigation');

  return (
    <Tabs defaultValue='account'>
      <TabsList className='grid sm:w-[400px] grid-cols-1'>
        <TabsTrigger value='account'>{t('aboutMe')}</TabsTrigger>
      </TabsList>
      <TabsContent
        value='account'
        className='absolute left-0 right-0 px-2 sm:px-5'
      >
        <AboutMe />
        <MySkills />
        <MyProjects />
        <MyCertifications />
        <MyExperience />
      </TabsContent>
    </Tabs>
  );
}
