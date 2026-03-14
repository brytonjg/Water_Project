import { useEffect, useState } from "react";
import type { Project } from "./assets/types/Project";

function ProjectList() {

    const [projects, setProjects] = useState<Project[]>([]);

    const [pageSize, setPageSize] = useState<number>(10);

    const [pageNum, setPageNum] = useState<number>(1);

    const [totalItems, setTotalItems] = useState<number>(0);

    const [totalPages, setTotalPages] = useState<number>(0);

    useEffect(() => {
        const fetchProjects = async () => {
            const response = await fetch(`https://localhost:5000/Water/AllProjects?pageHowMany=${pageSize}&pageNum=${pageNum}`);
            const data = await response.json();
            setProjects(data.project ?? []);
            const total = data.totalNumProjects ?? 0;
            setTotalItems(total);
            setTotalPages(Math.ceil(total / pageSize));
        };
        fetchProjects();
    }, [pageSize, pageNum]);
    
    return(
    <>  
    <h1>Water Project</h1>
    <br />
    {projects.map((p) => (
        <div className="card" key={p.projectId} id="projectCard">
            <h2 className="card-title">{p.projectName}</h2>
            
            <div className="card-body">            
            <ul className = 'list-unstyled'>
                <strong>Type:</strong> <li>{p.projectType}</li>
                <strong>Regional Program:</strong> <li>{p.projectRegionalProgram}</li>
                <strong>Impact:</strong> <li>{p.projectImpact} Individuals Served</li>
                <strong>Phase:</strong> <li>{p.projectPhase}</li>
                <strong>Functionality Status:</strong> <li>{p.projectFunctionalityStatus}</li>
            </ul>
            </div>

        </div>
        
    ))}

    <nav className="mt-3">
        <ul className="pagination justify-content-center flex-wrap gap-1">
            <li className={`page-item ${pageNum === 1 ? "disabled" : ""}`}>
                <button type="button" className="page-link" onClick={() => setPageNum(pageNum - 1)} disabled={pageNum === 1}>Previous</button>
            </li>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <li key={n} className={`page-item ${pageNum === n ? "active" : ""}`}>
                    <button type="button" className="page-link" onClick={() => setPageNum(n)}>{n}</button>
                </li>
            ))}
            <li className={`page-item ${pageNum === totalPages || totalPages === 0 ? "disabled" : ""}`}>
                <button type="button" className="page-link" onClick={() => setPageNum(pageNum + 1)} disabled={pageNum === totalPages || totalPages === 0}>Next</button>
            </li>
        </ul>
    </nav>   

    <br />
    <label>Results Per Page: 
        <select value={pageSize} onChange={(p) => setPageSize(Number(p.target.value))}>
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="40">40</option>
        </select>
    </label>
    </>

    );
}

export default ProjectList;
