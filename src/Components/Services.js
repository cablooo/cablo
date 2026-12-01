import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLaptopCode,
  faChartLine,
  faWandMagicSparkles,
  faGraduationCap,
} from '@fortawesome/free-solid-svg-icons';

const services = [
  {
    icon: faLaptopCode,
    title: 'Full-Stack Development',
    text: 'End-to-end web apps — fast, polished front-ends in React and Next.js, backed by Node.js and Python APIs and SQL or NoSQL databases.',
    tags: ['React', 'Node.js', 'Python', 'Databases'],
  },
  {
    icon: faChartLine,
    title: 'Data Analysis',
    text: 'Cleaning, exploring and visualizing data with Pandas, NumPy, SQL and spreadsheets to turn raw numbers into clear decisions.',
    tags: ['Pandas', 'SQL', 'Excel'],
  },
  {
    icon: faWandMagicSparkles,
    title: 'AI-Powered Development',
    text: 'I work AI-first: pair-programming with AI coding assistants, building features on top of LLM APIs, and automating repetitive workflows.',
    tags: ['AI assistants', 'LLM APIs', 'Automation'],
  },
  {
    icon: faGraduationCap,
    title: 'MIS Student',
    text: 'Studying Management Information Systems — where business, data and technology meet — so I build with the business goal in mind, not just the code.',
    tags: ['Business', 'Systems', 'Strategy'],
  },
];

const Services = () => {
  return (
    <StyledServices id="services" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>
            What <em>I do</em>
          </h2>
          <span className="eyebrow">01 — Services</span>
        </div>

        <div className="grid">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              className="card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="top">
                <span className="icon">
                  <FontAwesomeIcon icon={s.icon} />
                </span>
                <span className="idx">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="tags">
                {s.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </StyledServices>
  );
};

const StyledServices = styled.section`
  .grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    border-top: 1px solid var(--border);
    border-left: 1px solid var(--border);
  }

  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    padding: 2.25rem;
    border-right: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    transition: background 0.4s var(--ease);

    &::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(26rem 14rem at 0% 0%, var(--accent-soft), transparent 70%);
      opacity: 0;
      transition: opacity 0.5s var(--ease);
      pointer-events: none;
    }

    &:hover {
      background: var(--surface);
      &::before { opacity: 1; }
      .icon {
        color: var(--bg);
        background: var(--accent);
        border-color: var(--accent);
      }
    }
  }

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 2.5rem;
  }

  .icon {
    width: 48px;
    height: 48px;
    display: grid;
    place-items: center;
    border-radius: 12px;
    border: 1px solid var(--border-strong);
    color: var(--accent);
    font-size: 1.1rem;
    transition: background 0.35s, color 0.35s, border-color 0.35s;
  }

  .idx {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text-dim);
  }

  h3 {
    font-family: var(--font-display);
    font-weight: 400;
    font-size: clamp(1.8rem, 3vw, 2.3rem);
    line-height: 1.05;
    letter-spacing: -0.01em;
    margin-bottom: 0.9rem;
  }

  p {
    color: var(--text-muted);
    line-height: 1.7;
    margin-bottom: 1.75rem;
    max-width: 30rem;
  }

  .tags {
    margin-top: auto;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    list-style: none;

    li {
      padding: 0.3rem 0.7rem;
      border: 1px solid var(--border);
      border-radius: 999px;
      font-family: var(--font-mono);
      font-size: 0.7rem;
      letter-spacing: 0.04em;
      color: var(--text-muted);
    }
  }

  @media (max-width: 800px) {
    .grid { grid-template-columns: 1fr; }
    .card { padding: 1.75rem; }
    .top { margin-bottom: 1.75rem; }
  }
`;

export default Services;
