import LatestWork from '@/components/home/LatestWork';
import React from 'react';

export const metadata = {
  title: "My Projects",
  description:
    "Explore web development projects built by Rabiul Hossain using modern frontend and full-stack technologies.",
};

const page = () => {
    return (
        <div>
            <LatestWork/>
        </div>
    );
};

export default page;