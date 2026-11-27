import AboutIntro from "@/components/about/AboutIntro";
import Education from "@/components/about/Education";
import React from "react";

export const metadata = {
  title: "About Me",
  description:
    "Learn about Rabiul Hossain, a Full-Stack Developer from Bangladesh, his background, journey and passion for web development.",
};

const AboutPage = () => {
  return (
    <div className="container mx-auto py-5">
        <AboutIntro/>
        <Education/>
      
    </div>
  );
};

export default AboutPage;
