import { educations } from '@/data/educations';
import React from 'react';
import { GiGraduateCap } from 'react-icons/gi';
import { SlCalender } from 'react-icons/sl';

const Education = () => {
    return (
        <div className='container mx-auto py-6'>
            <div className='flex items-center text-2xl font-bold gap-2'>
                <GiGraduateCap className=''/>
                <h1>Education</h1>
            </div>
            <div className='grid grid-cols-1 gap-5 lg:grid-cols-3 py-5'>
                {
                    educations.map((education)=>(
                        <div key={education.id} className='bg-gray-800 p-5 rounded-4xl'>
                            <div className='flex items-center gap-2'>
                                <div className='rounded-full p-2 bg-white'>
                                    <h1 className='text-purple-500'>{education.logo}</h1>
                                </div>
                                <div>
                                    <h1 className='font-bold'>{education.degree}</h1>
                                    <p>{education.institution}</p>
                                    <div className='flex items-center gap-2'>
                                        <SlCalender/>
                                        {education.duration}                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
            
        </div>
    );
};

export default Education;