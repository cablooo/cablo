import React from 'react';
import projectsData from '../data';
import Project from './Project';
import styled from 'styled-components';

const Projects = () => {
  const data = projectsData();

  return (
    <StyledProjects id="work" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>
            Selected <em>work</em>
          </h2>
          <span className="eyebrow">02 — Projects</span>
        </div>

        <div className="project-list">
          {data.map((item, index) => (
            <Project key={item.name} index={index} {...item} />
          ))}
        </div>
      </div>
    </StyledProjects>
  );
};

const StyledProjects = styled.section`
  .project-list {
    display: flex;
    flex-direction: column;
    gap: 6rem;
  }

  @media (max-width: 768px) {
    .project-list { gap: 4rem; }
  }
`;

export default Projects;
