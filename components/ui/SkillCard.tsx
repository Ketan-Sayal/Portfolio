import React from "react";

interface SkillCardProps {
  icon: React.ReactNode;
  category: string;
  skill: string;
}

const SkillCard = ({ icon, category, skill }: SkillCardProps) => {
  return (
    <div className="relative bg-[#1b2230] rounded-xl p-6 w-[260px] border border-white/10 shadow-lg hover:scale-105 transition-all">

      {/* Left glowing border */}
      <div className="absolute left-0 top-0 h-full w-[3px] bg-blue-500 rounded-l-xl" />

      {/* Content */}
      <div className="flex flex-col gap-3">

        <div className="text-blue-400 text-xl">
          {icon}
        </div>

        <p className="text-xs text-gray-400 uppercase tracking-wider">
          {category}
        </p>

        <h3 className="text-lg font-semibold text-white">
          {skill}
        </h3>

      </div>
    </div>
  );
};

export default SkillCard;