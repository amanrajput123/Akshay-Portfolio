import React, { useEffect } from 'react';
import './Skills.css';

const skills = [
  { name: 'Photoshop', percent: 95 },
  { name: 'Motion Graphic', percent: 75 },
  { name: 'Adobe XD', percent: 90 },
  { name: 'UX Design', percent: 85 },
  { name: 'HTML', percent: 80 },
  { name: 'Digital Marketing', percent: 90 },
];

const Skills = () => {
  useEffect(() => {
    const bars = document.querySelectorAll('.progress-bar-inner');
    bars.forEach((bar) => {
      const value = bar.getAttribute('data-value');
      bar.style.width = value + '%';
    });
  }, []);

  return (
    <section className="skills-section">
      <div className="skills-left">
        <h2><span>SKILLS</span></h2>
        <h3>All the skills that I have in that field of work are mentioned.</h3>
        <p>
          I build websites using custom coding, WordPress, and Shopify. I'm confident in frontend & backend, and always aim to improve design and user experience. My goal is to deliver high-performing and visually impressive websites.
        </p>
      </div>

      <div className="skills-right">
        {skills.map((skill, index) => (
          <div className="skill-bar" key={index}>
            <div className="skill-info">
              <span>{skill.name}</span>
              <span>{skill.percent}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-bar-inner" data-value={skill.percent}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
