import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const journey = [
  {
    label: 'Experience',
    entries: [
      {
        title: 'Freelance Full-Stack Developer',
        place: 'Self-employed · Remote',
        date: '2024 — Present',
        points: [
          'Gathered and analyzed client requirements and translated them into tailored technical solutions',
          'Designed, built and deployed complete websites and web applications, from front-end to back-end',
          'Integrated AI tools and automation into the workflow to shorten delivery time and raise quality',
          'Managed project timelines and client communication end-to-end, from first brief to launch',
        ],
      },
    ],
  },
  {
    label: 'Education',
    entries: [
      {
        title: 'B.Sc. Management Information Systems',
        place: 'University of Jeddah',
        date: '2025 — 2029 (expected)',
        points: ['Relevant coursework: MIS, Database Systems, Programming, Systems Analysis'],
      },
      {
        title: 'High School Diploma — Natural Science Track',
        place: 'Jeel AlJazerah Private School, Jeddah',
        date: '2022 — 2025',
        points: ['GPA 99.46% — Excellent+ (Highest Distinction)'],
      },
    ],
  },
  {
    label: 'Certifications',
    entries: [
      {
        title: 'Fundamentals of Artificial Intelligence',
        place: 'SDAIA — Saudi Data & AI Authority',
        date: 'Aug 2025',
        points: ['Part of the One Million Saudis in AI initiative'],
      },
      {
        title: 'Summer Enrichment Program',
        place: 'Saudi Aramco',
        date: 'Jun — Jul 2024',
        points: ['60 training hours in technology and professional development'],
      },
      {
        title: 'The Creative React and Redux Course',
        place: 'developedbyed',
        date: 'Apr 2024',
        points: ['Project-based course covering React and Redux application development'],
      },
    ],
  },
];

const Experience = () => {
  return (
    <StyledExperience id="experience" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>
            Experience &amp; <em>education</em>
          </h2>
          <span className="eyebrow">02 — Journey</span>
        </div>

        {journey.map((group) => (
          <motion.div
            key={group.label}
            className="row"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="label">
              <span>{group.label}</span>
              <span className="count">{String(group.entries.length).padStart(2, '0')}</span>
            </div>

            <div className="entries">
              {group.entries.map((e) => (
                <article key={e.title} className="entry">
                  <div className="entry-head">
                    <div>
                      <h3>{e.title}</h3>
                      <p className="place">{e.place}</p>
                    </div>
                    <span className="date">{e.date}</span>
                  </div>
                  {e.points.length > 0 && (
                    <ul>
                      {e.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </StyledExperience>
  );
};

const StyledExperience = styled.section`
  .row {
    display: grid;
    grid-template-columns: 220px 1fr;
    gap: 3rem;
    padding: 2.5rem 0;
    border-bottom: 1px solid var(--border);

    &:first-of-type { padding-top: 0.5rem; }
  }

  .label {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 0.45rem;
    font-family: var(--font-mono);
    font-size: 0.78rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--text-muted);
    align-self: start;
    position: sticky;
    top: 6rem;

    .count { color: var(--text-dim); }
  }

  .entries {
    display: flex;
    flex-direction: column;
    gap: 2.25rem;
  }

  .entry {
    position: relative;
    padding-left: 1.5rem;
    border-left: 1px solid var(--border);
    transition: border-color 0.4s var(--ease);

    &::before {
      content: '';
      position: absolute;
      left: -4px;
      top: 0.65rem;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--bg);
      border: 1px solid var(--text-dim);
      transition: background 0.3s, border-color 0.3s;
    }

    &:hover {
      border-left-color: rgba(142, 168, 255, 0.4);
      &::before {
        background: var(--accent);
        border-color: var(--accent);
      }
    }
  }

  .entry-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1.5rem;
    margin-bottom: 0.9rem;
  }

  h3 {
    font-family: var(--font-display);
    font-weight: 400;
    font-size: clamp(1.5rem, 2.6vw, 1.95rem);
    line-height: 1.1;
    letter-spacing: -0.005em;
  }

  .place {
    margin-top: 0.3rem;
    font-size: 0.95rem;
    font-style: italic;
    color: var(--text-muted);
  }

  .date {
    flex-shrink: 0;
    padding-top: 0.4rem;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.04em;
    color: var(--text-muted);
    white-space: nowrap;
  }

  ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    max-width: 46rem;

    li {
      position: relative;
      padding-left: 1.1rem;
      font-size: 0.97rem;
      line-height: 1.65;
      color: var(--text-muted);

      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0.8em;
        width: 6px;
        height: 1px;
        background: var(--accent);
      }
    }
  }

  @media (max-width: 860px) {
    .row {
      grid-template-columns: 1fr;
      gap: 1.5rem;
      padding: 2rem 0;
    }

    .label {
      position: static;
      justify-content: flex-start;
      padding-top: 0;
    }
  }

  @media (max-width: 560px) {
    .entry-head {
      flex-direction: column;
      gap: 0.4rem;
    }

    .date { padding-top: 0; }
  }
`;

export default Experience;
