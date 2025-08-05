import React from 'react';
import './Resume.css'; // You can customize this CSS or use Tailwind if needed.

const educationData = [
  {
    title: 'Master of Computer Science',
    year: '2015 - 2016',
    institute: 'University of XYZ',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ligula nulla, tincidunt id faucibus sed, suscipit feugiat turpis.',
  },
  {
    title: 'Bachelor of Computer Science',
    year: '2010 - 2014',
    institute: 'University of ABC',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ligula nulla, tincidunt id faucibus sed, suscipit feugiat turpis.',
  },
  {
    title: 'Diploma in Computer Science',
    year: '2006 - 2010',
    institute: 'XYZ Institution',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ligula nulla, tincidunt id faucibus sed, suscipit feugiat turpis.',
  },
];

const experienceData = [
  {
    title: 'Senior UX/UI Designer',
    year: 'Jan 2020 - Present',
    company: 'Bergnaum, Hills and Howe',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ligula nulla, tincidunt id faucibus sed, suscipit feugiat turpis.',
  },
  {
    title: 'Product Designer',
    year: 'Jan 2016 - December 2019',
    company: 'Langosh, Sipes and Raynor',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ligula nulla, tincidunt id faucibus sed, suscipit feugiat turpis.',
  },
  {
    title: 'UI/UX Designer',
    year: 'Jan 2014 - December 2015',
    company: 'Strosin, Maggio and Homenick',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ligula nulla, tincidunt id faucibus sed, suscipit feugiat turpis.',
  },
];

const Resume = () => {
  return (
    <section className="resume-section">
      <h2 className="section-title">
        <span className="highlight">RESUME</span>
      </h2>
      <div className="resume-grid">
        <div className="resume-column">
          <h3 className="column-title">🎓 Education</h3>
          <div className="timeline">
            {educationData.map((item, index) => (
              <div className="timeline-item" key={index}>
                <h4 className="timeline-title">{item.title}</h4>
                <span className="timeline-year">{item.year}</span>
                <h5 className="timeline-institute">{item.institute}</h5>
                <p className="timeline-description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="resume-column">
          <h3 className="column-title">💼 Experience</h3>
          <div className="timeline">
            {experienceData.map((item, index) => (
              <div className="timeline-item" key={index}>
                <h4 className="timeline-title">{item.title}</h4>
                <span className="timeline-year">{item.year}</span>
                <h5 className="timeline-institute">{item.company}</h5>
                <p className="timeline-description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
