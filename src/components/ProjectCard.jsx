
import { useEffect, useState } from 'react';

function ProjectCard({
  title,
  description,
  technologies,
  image,
  images = [],
  github,
  demo,
}) {
  const allImages = [image, ...images].filter(Boolean);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    if (allImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % allImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [allImages.length]);

  return (
    <article className="project-card">
      <div className="project-card-image">
        {allImages.length > 0 ? (
          allImages.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`${title} screenshot ${index + 1}`}
              className={currentImage === index ? 'active' : ''}
            />
          ))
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
