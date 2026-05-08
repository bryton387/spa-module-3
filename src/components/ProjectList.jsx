import EmptyState from "./ProjectListEmpty";
import ProjectCard from "./ProjectCard";

function ProjectList({ projects, onRemoveProject }) {
  if (projects.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="project-list" aria-label="Project list">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onRemoveProject={onRemoveProject}
        />
      ))}
    </div>
  );
}

export default ProjectList;
