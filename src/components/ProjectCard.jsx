function ProjectCard({ project, onRemoveProject }) {
  return (
    <article className="project-card">
      <button
        type="button"
        className="project-image"
        aria-label={`Remove ${project.title}`}
        onClick={() => onRemoveProject(project.id)}
      >
        <span className="line line-one"></span>
        <span className="line line-two"></span>
      </button>
      <div className="project-text">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </article>
  );
}

export default ProjectCard;
