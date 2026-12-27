import { motion } from 'framer-motion';
import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';

const ease = [0.22, 1, 0.36, 1];

const Project = ({ index, name, description, url, repo, stack = [], cover }) => {
  // Projects without a live demo link to their code instead
  const link = url || repo;
  const host = link.replace(/(^\w+:|^)\/\//, '').replace(/\/$/, '');

  return (
    <StyledProject
      className={index % 2 ? 'flip' : ''}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease }}
    >
      <a className="media" href={link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name}`}>
        <div className="browser">
          <span /><span /><span />
          <div className="address">{host}</div>
        </div>
        <div className="shot">
          <img src={cover} alt={`${name} screenshot`} loading="lazy" />
        </div>
      </a>

      <div className="info">
        <span className="num">{String(index + 1).padStart(2, '0')}</span>
        <h3>{name}</h3>
        <p>{description}</p>

        <div className="footer">
          {stack.length > 0 ? (
            <ul className="tech">
              {stack.map((t) => (
                <li key={t} className="chip">{t}</li>
              ))}
            </ul>
          ) : <span />}
          <div className="links">
            {url && repo && (
              <a className="source" href={repo} target="_blank" rel="noopener noreferrer">
                Source
              </a>
            )}
            <a className="visit" href={link} target="_blank" rel="noopener noreferrer">
              {url ? 'Live demo' : 'View code'} <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
            </a>
          </div>
        </div>
      </div>
    </StyledProject>
  );
};

const StyledProject = styled(motion.article)`
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 4rem;
  align-items: center;

  &.flip {
    grid-template-columns: 1fr 1.4fr;
    .media { order: 2; }
  }

  .media {
    display: block;
    border-radius: var(--radius);
    overflow: hidden;
    border: 1px solid var(--border-strong);
    background: var(--bg-elev);
    box-shadow: 0 30px 80px -30px rgba(0, 0, 0, 0.8);
    transition: transform 0.6s var(--ease), border-color 0.4s, box-shadow 0.6s var(--ease);

    &:hover {
      transform: translateY(-6px);
      border-color: rgba(142, 168, 255, 0.4);
      box-shadow: 0 40px 90px -30px rgba(142, 168, 255, 0.18);
      .shot img { transform: scale(1.03); }
    }
  }

  .browser {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0.65rem 0.9rem;
    border-bottom: 1px solid var(--border);
    background: rgba(255, 255, 255, 0.02);

    > span {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.14);
    }

    .address {
      flex: 1;
      margin-left: 0.75rem;
      padding: 0.2rem 0.75rem;
      font-family: var(--font-mono);
      font-size: 0.7rem;
      color: var(--text-dim);
      background: rgba(255, 255, 255, 0.04);
      border-radius: 6px;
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

  .info {
    display: flex;
    flex-direction: column;
  }

  .num {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    color: var(--accent);
    margin-bottom: 1rem;
  }

  h3 {
    font-family: var(--font-display);
    font-weight: 400;
    font-size: clamp(2.2rem, 4vw, 3.2rem);
    line-height: 1;
    letter-spacing: -0.01em;
    margin-bottom: 1.1rem;
  }

  p {
    color: var(--text-muted);
    font-size: 1.02rem;
    line-height: 1.7;
    margin-bottom: 2rem;
  }

  .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 1.25rem;
    border-top: 1px solid var(--border);
  }

  .tech {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    list-style: none;
  }

  .chip {
    padding: 0.3rem 0.7rem;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: var(--surface);
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.03em;
    color: var(--text-muted);
  }

  .links {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    flex-shrink: 0;
  }

  .source {
    font-size: 0.9rem;
    color: var(--text-muted);
    transition: color 0.25s;

    &:hover { color: var(--text); }
  }

  .visit {
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.9rem;
    font-weight: 500;
    color: var(--text);
    transition: color 0.25s, gap 0.3s var(--ease);

    svg { font-size: 0.75em; }

    &:hover {
      color: var(--accent);
      gap: 0.75rem;
    }
  }

  @media (max-width: 900px) {
    &, &.flip {
      grid-template-columns: 1fr;
      gap: 1.75rem;
    }
    &.flip .media { order: 0; }
  }
`;

export default Project;
