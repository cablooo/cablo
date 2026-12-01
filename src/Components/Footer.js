import { motion } from 'framer-motion';
import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faGithub, faXTwitter } from '@fortawesome/free-brands-svg-icons';

const EMAIL = 'yosking22@gmail.com';

const Footer = () => {
  return (
    <StyledFooter id="contact" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>
            Let's <em>talk</em>
          </h2>
          <span className="eyebrow">04 — Contact</span>
        </div>

        <motion.div
          className="cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="pitch">
            Need a web app, a dashboard, or help making sense of your data? My inbox is always open.
          </p>
          <a className="email" href={`mailto:${EMAIL}`}>
            {EMAIL}
            <span className="arrow">
              <FontAwesomeIcon icon={faArrowRight} />
            </span>
          </a>
          <p className="more">
            There are more projects on my{' '}
            <a href="https://github.com/cablooo" target="_blank" rel="noopener noreferrer">
              GitHub account
            </a>{' '}
            if you'd like to see them.
          </p>
        </motion.div>

        <div className="bottom">
          <span>© {new Date().getFullYear()} Yousef Bafayad</span>
          <div className="links">
            <a href="https://github.com/cablooo" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FontAwesomeIcon icon={faGithub} />
            </a>
            <a href="https://x.com/T_cablo" target="_blank" rel="noopener noreferrer" aria-label="X">
              <FontAwesomeIcon icon={faXTwitter} />
            </a>
            <a href="https://www.instagram.com/i_cabloi/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
          </div>
          <a href="#about" className="top">Back to top ↑</a>
        </div>
      </div>
    </StyledFooter>
  );
};

const StyledFooter = styled.footer`
  padding-bottom: 2.5rem;

  .cta {
    padding: 2rem 0 6rem;
  }

  .pitch {
    max-width: 32rem;
    color: var(--text-muted);
    font-size: 1.1rem;
    margin-bottom: 2rem;
  }

  .email {
    display: inline-flex;
    align-items: center;
    gap: 1.25rem;
    font-family: var(--font-display);
    font-size: clamp(2rem, 6.5vw, 5.5rem);
    line-height: 1.05;
    letter-spacing: -0.02em;
    word-break: break-all;
    background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
    transition: color 0.3s, background-size 0.6s var(--ease);

    .arrow {
      flex-shrink: 0;
      width: clamp(2.6rem, 5vw, 4rem);
      height: clamp(2.6rem, 5vw, 4rem);
      display: grid;
      place-items: center;
      border-radius: 50%;
      border: 1px solid var(--border-strong);
      font-size: clamp(0.9rem, 1.6vw, 1.3rem);
      transition: transform 0.5s var(--ease), background 0.3s, color 0.3s, border-color 0.3s;
    }

    &:hover {
      color: var(--accent);
      background-size: 100% 1px;

      .arrow {
        transform: rotate(-45deg);
        background: var(--accent);
        border-color: var(--accent);
        color: var(--bg);
      }
    }
  }

  .more {
    margin-top: 2.5rem;
    color: var(--text-muted);
    font-size: 0.95rem;

    a {
      color: var(--text);
      border-bottom: 1px solid var(--border-strong);
      transition: border-color 0.25s, color 0.25s;
      &:hover { color: var(--accent); border-color: var(--accent); }
    }
  }

  .bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 1.75rem;
    border-top: 1px solid var(--border);
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.05em;
    color: var(--text-dim);

    .links {
      display: flex;
      gap: 1.25rem;
      font-size: 1rem;
    }

    a { transition: color 0.25s; }
    a:hover { color: var(--text); }
  }

  @media (max-width: 600px) {
    .cta { padding-bottom: 4rem; }
    .email { gap: 0.75rem; }
    .bottom {
      flex-direction: column;
      gap: 1rem;
    }
  }
`;

export default Footer;
