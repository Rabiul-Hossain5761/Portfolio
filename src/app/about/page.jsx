import AboutIntro from "@/components/about/AboutIntro";
import Education from "@/components/about/Education";
import React from "react";

const AboutPage = () => {
  return (
    <div className="container mx-auto py-5">
        <AboutIntro/>
        <Education/>
      
    </div>
  );
};

export default AboutPage;
