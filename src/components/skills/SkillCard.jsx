import { skills } from '@/data/skills';
import React from 'react';

const SkillCard = () => {
    return (
        <div className='container mx-auto card grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2'>
            {
                skills.map((skill)=>(
                    <div className=' bg-[#1F2937] rounded-2xl p-4 hover:border-purple-500 hover:-translate-y-1 cursor-pointer duration-300' key={skill.id}>
                        <div className='flex items-center gap-2'>
                            <span className={`text-2xl ${skill.color}`}>{skill.logo}</span>
                            <h1 className='text-2xl text-white'>{skill.name}</h1>
                        </div>
                        <p className='text-gray-400'>{skill.description}</p>
                    </div>
                ))
            }
        </div>
    );
};

export default SkillCard;