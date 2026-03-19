import { useEffect, useState } from "react";
import type { Project } from "./types/Project";

function ProjectList() {
    const [projects, setProjects] = useState<Project[]>([]);

    useEffect(() => {
        const fetchProjects = async () => {
            const response = await fetch('http://localhost:5251/WaterController/AllProjects');
            const data = await response.json();
            setProjects(data);
        };
        fetchProjects();
    }, []);
    
    return (
        <>
            <h1>Water Projects</h1>
            <br />
            {projects.map((p) => 
            <div id="projectCard">
                <h3>{p.projectName}</h3>

                <ul>
                    <li>Project Type: {p.projectType}</li>
                    <li>Regional Program: {p.projectRegionalProgram}</li>
                    <li>Project Impact: {p.projectImpact}</li>
                    <li>Project Phase: {p.projectPhase}</li>
                    <li>Project Functionality Status: {p.projectFunctionalityStatus}</li>
                </ul>
            </div>
        )}
        </>
    );
}

export default ProjectList;