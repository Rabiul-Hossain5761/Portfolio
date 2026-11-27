import SkillCard from '@/components/skills/SkillCard';
import SkillsMarquee from '@/components/skills/SkillsMarquee';
import React from 'react';

export const metadata = {
  title: "Technical Skills",
  description:
    "Explore Rabiul Hossain's technical skills in React, Next.js, JavaScript, Node.js, Express.js and MongoDB.",
};

const SkillsPage = () => {
    return (
        <div className='container mx-auto py-6'>
            <h1 className='text-3xl font-bold text-center'>My Tech Stack</h1>
            <SkillsMarquee/>
            <SkillCard/>
        </div>
    );
};

export default SkillsPage;