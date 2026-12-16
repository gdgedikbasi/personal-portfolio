
import '../styles/development.css';
import ProjectCard from '../components/ProjectCard';

const projects = [
  {
    id: 1,
    title: 'Smart Daily Planner',
    description:
      'A productivity-focused application designed to help users organize their daily tasks and manage their time more effectively.',
    technologies: ['React', 'JavaScript', 'CSS'],
    status: 'In Progress',
    github: '',
    demo: '',
  },
  {
    id: 2,
    title: 'SŌRA — Sushi Café',
    description:
      'A modern sushi café web application with an elegant design, inspired by East Asian aesthetics and soft pastel colors.',
    technologies: ['React', 'Node.js', 'JavaScript'],
    status: 'In Progress',
    github: '',
    demo: '',
  },
];

function Development() {
  return (
    <section className="development-section" id="development">
      <div className="development-container">

        <div className="development-heading">
          <span className="section-label">✦ DEVELOPMENT PORTFOLIO</span>

          <h2>Things I've Built.</h2>

          <p>
            A collection of projects where I explore ideas,
            develop my skills and turn concepts into code.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              {...project}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Development;
