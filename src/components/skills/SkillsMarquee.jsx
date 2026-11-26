import { skills } from "@/data/skills";
import Marquee from "react-fast-marquee";

const SkillsMarquee = () => {
  return (
    <div className="mt-2 p-2 rounded-full">
      <Marquee>
        {skills.map((skill) => (
          <div key={skill.id} className="flex items-center gap-2 mx-2">
            <span className={`text-2xl ${skill.color}`}>{skill.logo}</span>
            <span className="font-medium">{skill.name}</span>|
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default SkillsMarquee;
