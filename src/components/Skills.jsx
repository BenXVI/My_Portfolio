import React from "react";
import {Code2, Paintbrush, GitBranch } from "lucide-react";
import NavBar from "./NavBar";

const skills = [
   
    {
        title: "Front-End",
        icon: <Code2 className="w-6 h-6 text-blue-400" />,
        items: ["HTML", "CSS", "Javascript", "React"],
    },
    {
        title: "Version Control & Tools",
        icon: <GitBranch className="w-6 h-6 text-grey-400" />,
        items: ["Git", "Github", "VS Code", "Terminal"],
    
    },
    {
        title: "Languages",
        icon: <Paintbrush className="w-6 h-6 text-green-400" />,
        items: ["Python"],
    },
];

const Skills = () => {
    return (
        <section className="py-20 px-6 bg-gray-900 text-white">
            <h2 className="text-4xl font-bold text-center mb-12 text-green-400">My Skills</h2>
            <div className="grid gap-8 md:grid-cols-3">
                {skills.map((skill, index) => (
                    <div 
                        key={index}
                        className="bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-xl transition"
                        >
                            <div className= "flex items-center gap-3 mb-4">
                                {skill.icon}
                                <h3 className="text-xl font-semibold">{skill.title}</h3>
                                </div>
                                <ul className="text-xl font-semibold text-gray-300 space-y-1">
                                    {skill.items.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                    </ul>
                                </div>
                                
                            
                         ))}
             </div>
        </section>
    )
};

export default Skills;