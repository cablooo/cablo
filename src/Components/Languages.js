import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCode,
  faServer,
  faDatabase,
  faChartLine,
  faRobot,
} from '@fortawesome/free-solid-svg-icons';

const groups = [
  {
    title: 'Front-end',
    icon: faCode,
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind', 'Sass'],
  },
  {
    title: 'Back-end',
    icon: faServer,
    items: ['Node.js', 'Express', 'Python', 'FastAPI', 'Django', 'Flask', 'REST APIs'],
  },
  {
    title: 'Databases',
    icon: faDatabase,
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Supabase'],
  },
  {
    title: 'Data',
    icon: faChartLine,
    items: ['Python', 'Pandas', 'NumPy', 'SQL', 'Excel', 'Google Sheets'],
  },
  {
    title: 'AI',
    icon: faRobot,
    items: ['AI coding assistants', 'LLM APIs', 'Workflow automation'],
  },
];

const Languages = () => {
  return (
    <StyledStack id="stack" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>
            Tools <em>I work with</em>
          </h2>
          <span className="eyebrow">02 — Stack</span>
        </div>

        <div className="groups">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              className="group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="head">
                <span className="icon">
                  <FontAwesomeIcon icon={g.icon} />
                </span>
                <span className="count">{String(g.items.length).padStart(2, '0')}</span>
              </div>
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </StyledStack>
  );
};

const StyledStack = styled.section`
  .groups {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    border-top: 1px solid var(--border);
    border-left: 1px solid var(--border);
  }

  .group {
    position: relative;
    padding: 1.75rem 1.5rem 2rem;
    border-right: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    transition: background 0.4s var(--ease);

    &::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(16rem 10rem at 50% 110%, var(--accent-soft), transparent 70%);
      opacity: 0;
      transition: opacity 0.5s var(--ease);
      pointer-events: none;
    }

    &:hover {
      background: var(--surface);
      &::before { opacity: 1; }
      .icon { color: var(--accent); }
    }
  }

  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 2rem;
  }

  .icon {
    font-size: 1.15rem;
    color: var(--text-muted);
    transition: color 0.35s;
  }

  .count {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text-dim);
  }

  h3 {
    font-family: var(--font-display);
    font-weight: 400;
    font-size: 1.75rem;
    line-height: 1;
    margin-bottom: 1.25rem;
  }

  ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.55rem;

    li {
      position: relative;
      padding-left: 1rem;
      font-size: 0.95rem;
      color: var(--text-muted);

      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0.7em;
        width: 5px;
        height: 1px;
        background: var(--text-dim);
      }
    }
  }

  @media (max-width: 1100px) {
    .groups { grid-template-columns: repeat(3, 1fr); }
  }

  @media (max-width: 760px) {
    .groups { grid-template-columns: repeat(2, 1fr); }
  }

  @media (max-width: 460px) {
    .groups { grid-template-columns: 1fr; }
    ul {
      flex-direction: row;
      flex-wrap: wrap;
      gap: 0.4rem 1.2rem;
    }
  }
`;

export default Languages;
