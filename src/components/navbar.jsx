import React from "react";
import {Link} from "react-router-dom"

function NavBar() {
    return(
        <nav className="bg-gray-900 text-white p-4 shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                
                <div className="space-x-4">
                    <Link to="/" className="hover:text-orange-400">Home</Link>
                    <Link to="/projects" className="hover:text-orange-400">Projects</Link>
                    <Link to="/resume" className="hover:text-orange-400">Resume</Link>
                    <Link to="/contact" className="hover:text-orange-400">Contact</Link>
                    <Link to="/skills" className="hover:text-orange-400">Skills</Link>
                </div>
            </div>
        </nav>

    );
}

export default NavBar;


