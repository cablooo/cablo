import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

import htmlIcon from '../imgs/html-512.png';
import cssIcon from '../imgs/png-transparent-css-hd-logo-removebg-preview.png';
import jsIcon from '../imgs/JavaScript-logo.png';
import sassIcon from '../imgs/sass-1-logo-png-transparent.png';
import tailwindIcon from '../imgs/tailwind.png';
import reactIcon from '../imgs/react_logo-512.png';
import nextjsIcon from '../imgs/nextJs.png';
import pythonIcon from '../imgs/python.png';

const skills = [
  { name: 'HTML5', icon: htmlIcon, kind: 'Markup' },
  { name: 'CSS3', icon: cssIcon, kind: 'Styling' },
  { name: 'JavaScript', icon: jsIcon, kind: 'Language' },
  { name: 'Sass', icon: sassIcon, kind: 'Styling' },
  { name: 'Tailwind', icon: tailwindIcon, kind: 'Styling' },
  { name: 'React', icon: reactIcon, kind: 'Library' },
  { name: 'Next.js', icon: nextjsIcon, kind: 'Framework' },
  { name: 'Python', icon: pythonIcon, kind: 'Language' },
];

const Languages = () => {
  return (
    <StyledLanguages id="stack" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>
            Technologies <em>I use</em>
          </h2>
          <span className="eyebrow">01 — Stack</span>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="skill"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="idx">{String(index + 1).padStart(2, '0')}</span>
              <img src={skill.icon} alt="" className="icon" />
              <div className="meta">
                <span className="name">{skill.name}</span>
                <span className="kind">{skill.kind}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </StyledLanguages>
  );
};

const StyledLanguages = styled.section`
  .skills-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border-top: 1px solid var(--border);
    border-left: 1px solid var(--border);
  }

  .skill {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2.5rem;
    min-height: 190px;
    padding: 1.5rem;
    border-right: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    transition: background 0.4s var(--ease);

    &::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(18rem 10rem at 50% 120%, var(--accent-soft), transparent 70%);
      opacity: 0;
      transition: opacity 0.5s var(--ease);
      pointer-events: none;
    }

    &:hover {
      background: var(--surface);
      &::before { opacity: 1; }
      .icon { transform: translateY(-4px); filter: grayscale(0); opacity: 1; }
    }
  }

  .idx {
    position: absolute;
    top: 1.25rem;
    right: 1.5rem;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text-dim);
  }

  .icon {
    width: 44px;
    height: 44px;
    object-fit: contain;
    filter: grayscale(1);
    opacity: 0.75;
    transition: transform 0.5s var(--ease), filter 0.5s, opacity 0.5s;
  }

  .meta {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }

  .name {
    font-size: 1.1rem;
    font-weight: 500;
  }

  .kind {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
  }

  @media (max-width: 900px) {
    .skills-grid { grid-template-columns: repeat(2, 1fr); }
    .skill { min-height: 160px; }
  }

  @media (hover: none) {
    .icon { filter: none; opacity: 1; }
  }
`;

export default Languages;
