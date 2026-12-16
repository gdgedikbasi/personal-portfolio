
function ProjectCard({ title, description, technologies, image, github, demo }) {
  return (
    <article className="project-card">
      <div className="project-card-image">
        {image ? (
          <img src={image} alt={`${title} screenshot`} />
        ) : (
          <div className="project-image-placeholder">
            <span>Project Preview</span>
          </div>
        )}
      </div>

      <div className="project-card-content">
        <h3>{title}</h3>
        <p>{description}</p>

        <div className="project-technologies">
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <div className="project-card-links">
          {github && (
            <a href={github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          )}

          {demo && (
            <a href={demo} target="_blank" rel="noreferrer">
              Live Demo ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
