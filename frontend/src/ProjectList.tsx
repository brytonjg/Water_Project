import { useEffect, useState } from "react";
import type { Project } from "./assets/types/Project";

function ProjectList() {

    const [projects, setProjects] = useState<Project[]>([]);

    useEffect(() => {
        const fetchProjects = async () => {
            const response = await fetch("https://localhost:5000/Water/FunctionalProjects");
            const data = await response.json();
            setProjects(data);
        };
        fetchProjects();
    }, []);
    
    return(
    <>  
    <h1>Water Project</h1>
    <br />
    {projects.map((p) => (
        <div key={p.projectId}>
            <h2>{p.projectName}</h2>
            <ul>
                <li>Type: {p.projectType}</li>
                <li>Regional Program: {p.projectRegionalProgram}</li>
                <li>Impact: {p.projectImpact} Individuals Served</li>
                <li>Phase: {p.projectPhase}</li>
                <li>Functionality Status: {p.projectFunctionalityStatus}</li>
            </ul>
        </div>
    ))}
    </>

    );
}

export default ProjectList;