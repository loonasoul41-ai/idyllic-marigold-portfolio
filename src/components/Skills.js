import React from 'react';
import '../styles/Skills.css';

function Skills() {
  const skills = {
    'Frontend': ['React', 'JavaScript', 'CSS3', 'HTML5', 'Tailwind CSS', 'Redux'],
    'Backend': ['Node.js', 'Python', 'Express', 'Django', 'PostgreSQL', 'MongoDB'],
    'Tools & Others': ['Git', 'Docker', 'AWS', 'Figma', 'GraphQL', 'REST APIs']
  };

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>My Skills</h2>
        <div className="skills-grid">
          {Object.entries(skills).map(([category, skillList]) => (
            <div key={category} className="skill-category">
              <h3>{category}</h3>
              <ul>
                {skillList.map((skill, index) => (
                  <li key={index}>
                    <span className="skill-dot">●</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
