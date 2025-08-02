import React from "react"
import NavBar from "./NavBar";
const projects = [
    {
        title: "Facelog",
        description:
           "FACELOG is a university face recognition attendance system built as a group project. I worked on the facial recognition module of the system. Front-end was developed with Figma, Flask, HTML5, CSS3 and Javascript. Collaborated with project team to Integrate a python face recognition library and backend using Python and MySQL."
     },
     {
        title: "RunIT - To-Do List App",
        description: 
            "Desktop app built with V-Basic for managing personal tasks. Integrated SQLite for local storage. Implemented add, update, delete, and search features.",
        tech: ["Visual Basic", "SQLite"],
     },

];

const Projects = () => {
    return (
        <section className = "py-20 px-6 bg-gray-950 text-white">
            <h2 className="text-4xl font-bond text-center mb-12 text-blue-400">Projects</h2>
            <div className="grid gap-8 md:grid-cols-2">
                {projects.map((project, index) => (
                    <div key={index} className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
                        <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                        <p className="mb-4 text-gray-300">{project.description}</p>
                        <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech, i) => (
                                <span
                                    key={i}
                                    className="text-sm bg-blue-500/20 text-blue-300 px-2 py-1 rounded-md">
                                        {tech}
                                    </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            </section>
        );
    };

    export default Projects;