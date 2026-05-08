import { useState } from "react";
import Header from "./components/Header";
import ProjectForm from "./components/ProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import { starterProjects } from "./data/projects";

function App() {
  const [projects, setProjects] = useState(starterProjects);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProjects = projects.filter((project) => {
    const text = `${project.title} ${project.description}`.toLowerCase();
    return text.includes(searchTerm.toLowerCase().trim());
  });

  function handleAddProject(newProject) {
    setProjects((currentProjects) => [...currentProjects, newProject]);
  }

  function handleRemoveProject(projectId) {
    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== projectId)
    );
  }

  return (
    <div className="app">
      <Header />
      <main className="content">
        <ProjectForm onAddProject={handleAddProject} />
        <section className="project-section">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          <ProjectList projects={filteredProjects} onRemoveProject={handleRemoveProject} />
        </section>
      </main>
    </div>
  );
}

export default App;
