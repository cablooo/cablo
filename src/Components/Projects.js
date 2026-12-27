import React from 'react';
import { motion } from 'framer-motion';
import projectsData, { otherProjects } from '../data';
import Project from './Project';
import styled from 'styled-components';

const Projects = () => {
  const data = projectsData();
  const featured = data.filter((p) => p.featured);
  const more = data.filter((p) => !p.featured);

  return (
    <StyledProjects id="work" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>
            Selected <em>work</em>
          </h2>
          <span className="eyebrow">04 — Projects</span>
        </div>

        <div className="project-list">
          {featured.map((item, index) => (
            <Project key={item.name} index={index} {...item} />
          ))}
        </div>

        {more.length > 0 && (
          <>
            <div className="sub-head">
              <h3>More projects</h3>
              <span>{String(more.length).padStart(2, '0')} projects</span>
            </div>

            <div className="more-grid">
              {more.map((p, i) => {
                const host = p.url.replace(/(^\w+:|^)\/\//, '').replace(/\/$/, '');
                return (
                  <motion.a
                    key={p.name}
                    className="mini"
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="frame">
                      <div className="bar">
                        <span /><span /><span />
                        <div className="address">{host}</div>
                      </div>
                      <div className="shot">
                        <img src={p.cover} alt={`${p.name} screenshot`} loading="lazy" />
                      </div>
                    </div>
                    <div className="meta">
                      <div>
                        <h4>{p.name}</h4>
                        <p>{p.description}</p>
                      </div>
                      <span className="arrow" aria-hidden="true">↗</span>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </>
        )}

        <p className="also">
          <span>Also live:</span>
          {otherProjects.map((p) => (
            <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer">
              {p.name} <em>{p.note}</em>
            </a>
          ))}
        </p>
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

  .sub-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin: 7rem 0 2rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--border);

    h3 {
      font-family: var(--font-display);
      font-weight: 400;
      font-size: clamp(1.8rem, 3.5vw, 2.4rem);
      line-height: 1;
    }

    span {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--text-muted);
    }
  }

  .more-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2.5rem 1.75rem;
  }

  .mini {
    display: flex;
    flex-direction: column;
    gap: 1.1rem;

    &:hover {
      .frame {
        transform: translateY(-5px);
        border-color: rgba(142, 168, 255, 0.4);
      }
      .shot img { transform: scale(1.04); }
      h4 { color: var(--accent); }
      .arrow {
        color: var(--bg);
        background: var(--accent);
        border-color: var(--accent);
        transform: rotate(45deg);
      }
    }
  }

  .frame {
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid var(--border-strong);
    background: var(--bg-elev);
    box-shadow: 0 24px 60px -30px rgba(0, 0, 0, 0.8);
    transition: transform 0.6s var(--ease), border-color 0.4s;
  }

  .bar {
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0.5rem 0.75rem;
    border-bottom: 1px solid var(--border);
    background: rgba(255, 255, 255, 0.02);

    > span {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.14);
    }

    .address {
      flex: 1;
      min-width: 0;
      margin-left: 0.5rem;
      padding: 0.1rem 0.6rem;
      font-family: var(--font-mono);
      font-size: 0.62rem;
      color: var(--text-dim);
      background: rgba(255, 255, 255, 0.04);
      border-radius: 5px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  .shot {
    aspect-ratio: 16 / 10;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top;
      transition: transform 1s var(--ease);
    }
  }

  .meta {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;

    h4 {
      font-size: 1.05rem;
      font-weight: 500;
      margin-bottom: 0.25rem;
      transition: color 0.25s;
    }

    p {
      font-size: 0.9rem;
      color: var(--text-muted);
      line-height: 1.55;
    }
  }

  .arrow {
    flex-shrink: 0;
    width: 32px;
    height: 32px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    border: 1px solid var(--border-strong);
    font-size: 0.85rem;
    color: var(--text-muted);
    transition: transform 0.4s var(--ease), background 0.3s, color 0.3s, border-color 0.3s;
  }

  .also {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.6rem 1.4rem;
    margin-top: 3.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--border);
    font-size: 0.9rem;

    span {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--text-muted);
    }

    a {
      color: var(--text);
      transition: color 0.25s;

      em {
        font-style: normal;
        color: var(--text-dim);
      }

      &:hover { color: var(--accent); }
    }
  }

  @media (max-width: 960px) {
    .more-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }

  @media (max-width: 768px) {
    .project-list { gap: 4rem; }
    .sub-head { margin-top: 5rem; }
  }

  @media (max-width: 580px) {
    .more-grid { grid-template-columns: minmax(0, 1fr); }
  }
`;

export default Projects;
