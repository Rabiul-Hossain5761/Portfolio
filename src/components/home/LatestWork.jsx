import { projects } from '@/data/projects';
import { Button } from '@heroui/react';
import React from 'react';

const LatestWork = () => {
    return (
        <div className='container mx-auto'>
            <h1 className='text-center font-bold text-2xl py-6'>SOME OF MY LATEST WORK</h1>
            <div className='grid grid cols-1 lg:grid-cols-3 gap-4 p-2'>
                {
                    projects.map((project)=>(
                        <div key={project.id}>
                            <img src={project.image} alt="English"
                            className='' />
                            <div className='p-4'>
                                <div className='flex items-center gap-2'>
                                    {project.logo}
                                    <h1 className='text-purple-500'>{project.title}</h1>
                                </div>
                                <h1>{project.description}</h1>
                                <div className='flex items-center gap-2'>
                                    <a href={project.liveLink}
                                    target="_blank"
                                    rel="noopener noreferrer">
                                        <Button className='flex items-center gap-2'>
                                            {project.liveIcon}
                                            View Live
                                        </Button>
                                    </a>
                                    <a href={project.githubLink}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    >
                                        <button className='btn btn-outline flex items-center gap-2'>
                                            {project.githubIcon}
                                            Github

                                        </button>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default LatestWork;