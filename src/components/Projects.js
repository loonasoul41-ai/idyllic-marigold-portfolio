import React from 'react';
import '../styles/Projects.css';

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce application with React and Node.js',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe']
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Real-time collaborative task management tool',
      tags: ['React', 'Firebase', 'Tailwind CSS']
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Beautiful weather app with real-time data',
      tags: ['React', 'API Integration', 'Chart.js']
    },
    {
      id: 4,
      title: 'Social Media Analytics',
      description: 'Dashboard for analyzing social media metrics',
      tags: ['React', 'Python', 'PostgreSQL']
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.tags.map((tag, index) => (
                  <span key={index} className="tag">{tag}</span>
                ))}
              </div>
              <a href="#" className="project-link">View Project →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
