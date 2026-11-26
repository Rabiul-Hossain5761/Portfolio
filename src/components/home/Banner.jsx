import { Button } from "@heroui/react";
import Link from "next/link";
import React from "react";
import { FaDownload } from "react-icons/fa";

const Banner = () => {
  return (
    <div className="hero bg-base-200">
      <div className="hero-content flex-col lg:flex-row">
        <div>
          <img 
          src="/images/rabiul.png" 
          alt="Rabiul Hossain"
          className="w-96 h-96 lg:w-[500px] lg:h-[500px] object-contain"

          />
        </div>
        <div>
          <h1 className="text-purple-500 font-bold">HELLO, I'M</h1>
          <h1 className="text-5xl font-bold">Rabiul Hossain</h1>
          <h1 className="text-purple-500 text-2xl font-bold">Full-Stack Developer</h1>
          <p className="py-6">
            I build modern, responsive, and user-friendly web applications with React, Next.js and modern technologies.
            
          </p>
          <div className="items-center flex gap-2">
            <Link href="/projects"><button className="btn btn-primary rounded-full">My Work</button></Link>
            <button className="btn btn-outline rounded-full">Resume <span><FaDownload/></span></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
