
import Image from "next/image";
import React from "react";

const AboutIntro = () => {
  return (
    <div className="grid gap-2 grid-cols-1 lg:grid-cols-2">
      <div className="h-full bg-gray-800 flex justify-center items-center p-8">
        <Image
        src="/images/rabiul.png"
        alt="Rabiul Hossain"
        height={1200}
        width={1200}
        className="max-w-full h-auto object-contain"
        />
      </div>
      <div className="items-center space-y-4 p-2">
        <h1 className="text-purple-500 font-bold">ABOUT ME</h1>
        <h1 className="text-4xl font-bold">Building Digital Excellence</h1>
        <p>
          I am Rabiul Hossain, a passionate Full-Stack Developer who enjoys
          building modern, responsive, and user-friendly web applications.
        </p>
        <p>
          I work with React.js and Next.js to create engaging frontend
          experiences, and I use Node.js, Express.js, and MongoDB to develop
          backend solutions.
        </p>
        <p>
          I enjoy learning new technologies, solving problems, and turning ideas
          into functional digital products. I am always working to improve my
          skills and grow as a developer.
        </p>
        <p>
          My goal is to build meaningful digital experiences and become a better
          developer every day.
        </p>
        <div className="my-6 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-gray-800 rounded-3xl p-4">
            <h1 className="font-bold">1+</h1>
            <p>Years Experience</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-3xl">
            <h1 className="font-bold">5+</h1>
            <p>Projects Completed</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-3xl">
            <h1 className="font-bold">2+</h1>
            <p>Happy Clients</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutIntro;
