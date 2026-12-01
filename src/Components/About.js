import React from 'react';
import pfp from '../imgs/pfp.jpg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faGithub, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

const socials = [
  { href: 'https://github.com/cablooo', icon: faGithub, label: 'GitHub' },
  { href: 'https://x.com/T_cablo', icon: faXTwitter, label: 'X' },
  { href: 'https://www.instagram.com/i_cabloi/', icon: faInstagram, label: 'Instagram' },
];

const stats = [
  { value: '6+', label: 'Years coding' },
  { value: '10', label: 'Live projects' },
  { value: '20+', label: 'Tools & technologies' },
];

const About = () => {
  return (
    <StyledAbout id="about">
      <motion.div
        className="wrap grid"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <div className="text">
          <motion.p className="kicker" variants={item}>
            <span className="line" /> Full-Stack Developer · Data Analyst · MIS Student
          </motion.p>

          <motion.h1 variants={item}>
            Yousef <em>Bafayad</em>
          </motion.h1>

          <motion.p className="lead" variants={item}>
            I'm 19, from Saudi Arabia, and I study MIS (Management Information Systems)
            at university. I started coding at 13 — about <strong>6 years</strong> ago —
            and grew from front-end into a <strong>full-stack developer</strong> who builds
            the whole product: interfaces, APIs and databases. I also{' '}
            <strong>analyze data</strong> with Python, SQL and spreadsheets, and I use{' '}
            <strong>AI</strong> every day to build faster and smarter.
          </motion.p>

          <motion.div className="actions" variants={item}>
            <a href="#work" className="btn primary">
              View my work <FontAwesomeIcon icon={faArrowRight} />
            </a>
            <a href="#contact" className="btn ghost">
              Get in touch
            </a>
          </motion.div>

          <motion.div className="socials" variants={item}>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
              >
                <FontAwesomeIcon icon={s.icon} />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="portrait"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.3 }}
        >
          <div className="frame">
            <img src={pfp} alt="Yousef Bafayad" draggable="false" />
          </div>
          <div className="tag">
            <span className="mono">Based in</span>
            <span>Saudi Arabia</span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="wrap stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.8 }}
      >
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <span className="value">{s.value}</span>
            <span className="label">{s.label}</span>
          </div>
        ))}
      </motion.div>
    </StyledAbout>
  );
};

const StyledAbout = styled.section`
  min-height: 100vh;
  padding: 9rem 0 4rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  scroll-margin-top: 0;

  .grid {
    display: grid;
    grid-template-columns: 1.35fr 1fr;
    gap: 4rem;
    align-items: center;
  }

  .kicker {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--text-muted);
    margin-bottom: 1.75rem;

    .line {
      width: 2.5rem;
      height: 1px;
      background: var(--accent);
    }
  }

  h1 {
    font-family: var(--font-display);
    font-weight: 400;
    font-size: clamp(3.4rem, 8.5vw, 7.5rem);
    line-height: 0.92;
    letter-spacing: -0.025em;
    margin-bottom: 2rem;

    em {
      font-style: italic;
      color: var(--accent);
    }
  }

  .lead {
    max-width: 36rem;
    font-size: 1.08rem;
    line-height: 1.75;
    color: var(--text-muted);
    margin-bottom: 2.5rem;

    strong {
      color: var(--text);
      font-weight: 500;
    }
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.9rem;
    margin-bottom: 2.5rem;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.85rem 1.5rem;
    border-radius: 999px;
    font-size: 0.92rem;
    font-weight: 500;
    transition: transform 0.3s var(--ease), background 0.3s, border-color 0.3s, color 0.3s;

    svg { font-size: 0.8em; transition: transform 0.3s var(--ease); }

    &:hover { transform: translateY(-2px); }
    &:hover svg { transform: translateX(3px); }
  }

  .primary {
    background: var(--text);
    color: var(--bg);
    &:hover { background: var(--accent); }
  }

  .ghost {
    border: 1px solid var(--border-strong);
    color: var(--text);
    &:hover { border-color: var(--text); }
  }

  .socials {
    display: flex;
    gap: 0.6rem;

    a {
      width: 42px;
      height: 42px;
      display: grid;
      place-items: center;
      border: 1px solid var(--border);
      border-radius: 50%;
      color: var(--text-muted);
      font-size: 1.05rem;
      transition: color 0.25s, border-color 0.25s, background 0.25s;

      &:hover {
        color: var(--text);
        border-color: var(--border-strong);
        background: var(--surface);
      }
    }
  }

  .portrait {
    position: relative;
    justify-self: end;
    width: 100%;
    max-width: 400px;
  }

  .frame {
    position: relative;
    aspect-ratio: 4 / 5;
    border-radius: 22px;
    overflow: hidden;
    border: 1px solid var(--border-strong);
    background: var(--bg-elev);

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(11, 11, 13, 0.55), transparent 45%);
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: grayscale(0.15) contrast(1.05);
      transition: transform 1.2s var(--ease), filter 0.6s;
    }

    &:hover img {
      transform: scale(1.04);
      filter: grayscale(0) contrast(1.05);
    }
  }

  .tag {
    position: absolute;
    left: -1.5rem;
    bottom: 2rem;
    display: flex;
    flex-direction: column;
    padding: 0.8rem 1.1rem;
    border-radius: 12px;
    background: rgba(18, 18, 22, 0.85);
    backdrop-filter: blur(10px);
    border: 1px solid var(--border-strong);
    font-size: 0.95rem;

    .mono {
      font-family: var(--font-mono);
      font-size: 0.68rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--text-dim);
    }
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin-top: 5rem;
    border-top: 1px solid var(--border);
  }

  .stat {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: 1.75rem 0 0;

    & + .stat {
      padding-left: 2rem;
      border-left: 1px solid var(--border);
    }

    .value {
      font-family: var(--font-display);
      font-size: 2.8rem;
      line-height: 1;
    }

    .label {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--text-muted);
    }
  }

  @media (max-width: 900px) {
    padding-top: 7rem;

    .grid {
      grid-template-columns: 1fr;
      gap: 3rem;
    }

    .portrait {
      justify-self: start;
      max-width: 320px;
      order: -1;
    }

    .tag { left: auto; right: -1rem; }

    .stats { margin-top: 3.5rem; }
  }

  @media (max-width: 480px) {
    .stat + .stat { padding-left: 1rem; }
    .stat .value { font-size: 2.1rem; }
    .stat .label { font-size: 0.65rem; }
    .portrait { max-width: 240px; }
  }
`;

export default About;
