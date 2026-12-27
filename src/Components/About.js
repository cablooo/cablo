import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faGithub, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import { faArrowRight, faArrowDown } from '@fortawesome/free-solid-svg-icons';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { liveCount } from '../data';

const ease = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

const codeLines = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.6 } },
};

const codeLine = {
  hidden: { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
};

export const socials = [
  { href: 'https://github.com/cablooo', icon: faGithub, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/yousef-bafayad-9417991b3/', icon: faLinkedin, label: 'LinkedIn' },
  { href: 'https://x.com/T_cablo', icon: faXTwitter, label: 'X' },
];

const stats = [
  { value: '6+', label: 'Years coding' },
  { value: String(liveCount), label: 'Live projects' },
  { value: '2024', label: 'Freelancing since' },
];

// Each line is a list of [tokenType, text] pairs
const profile = [
  [['p', '{']],
  [['k', '  "name"'], ['p', ': '], ['s', '"Yousef Bafayad"'], ['p', ',']],
  [['k', '  "roles"'], ['p', ': ['], ['s', '"Full-Stack"'], ['p', ', '], ['s', '"Data"'], ['p', ', '], ['s', '"AI"'], ['p', '],']],
  [['k', '  "studying"'], ['p', ': '], ['s', '"MIS @ University of Jeddah"'], ['p', ',']],
  [['k', '  "freelance"'], ['p', ': '], ['s', '"Mostaql · 2024 → now"'], ['p', ',']],
  [['k', '  "location"'], ['p', ': '], ['s', '"Jeddah, KSA"'], ['p', ',']],
  [['k', '  "available"'], ['p', ': '], ['b', 'true']],
  [['p', '}'], ['cursor', '']],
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
            I'm 19, from Jeddah, Saudi Arabia. I study MIS (Management Information Systems)
            at the <strong>University of Jeddah</strong> and work as a freelance developer on
            Mostaql. I started coding at 13 — about <strong>6 years</strong> ago — and grew
            from front-end into a <strong>full-stack developer</strong> who builds the whole
            product: interfaces, APIs and databases. I also <strong>analyze data</strong> with
            Python, SQL and spreadsheets, and I use <strong>AI</strong> every day to build
            faster and smarter.
          </motion.p>

          <motion.div className="actions" variants={item}>
            <a href="#work" className="btn primary">
              View my work <FontAwesomeIcon icon={faArrowRight} />
            </a>
            <a
              href={`${process.env.PUBLIC_URL}/CV_Yousef_Bafayad.pdf`}
              className="btn ghost down"
              download
            >
              Download CV <FontAwesomeIcon icon={faArrowDown} />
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.3 }}
        >
          <div className="editor">
            <div className="bar">
              <span /><span /><span />
              <div className="tab">about-me.json</div>
            </div>
            <motion.pre
              className="code"
              variants={codeLines}
              initial="hidden"
              animate="visible"
              aria-label="Profile summary"
            >
              {profile.map((tokens, i) => (
                <motion.div key={i} className="ln" variants={codeLine}>
                  <span className="num" aria-hidden="true">{i + 1}</span>
                  <code>
                    {tokens.map(([type, text], j) => (
                      <span key={j} className={`t-${type}`}>{text}</span>
                    ))}
                  </code>
                </motion.div>
              ))}
            </motion.pre>
          </div>
          <div className="tag">
            <span className="mono">Based in</span>
            <span>Jeddah, Saudi Arabia</span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="wrap"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.8 }}
      >
        <div className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <span className="value">{s.value}</span>
              <span className="label">{s.label}</span>
            </div>
          ))}
        </div>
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
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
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
      flex-shrink: 0;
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
    font-size: 1.05rem;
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
    &.down:hover svg { transform: translateY(2px); }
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

  /* ---------- Profile code card ---------- */
  .portrait {
    position: relative;
    width: 100%;
    max-width: 470px;
    justify-self: end;
  }

  .editor {
    container-type: inline-size;
    position: relative;
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid var(--border-strong);
    background: linear-gradient(180deg, #141419, #0f0f13);
    box-shadow:
      0 40px 90px -35px rgba(0, 0, 0, 0.9),
      0 0 0 1px rgba(255, 255, 255, 0.02) inset;

    &::before {
      content: '';
      position: absolute;
      inset: -40% -20% auto auto;
      width: 70%;
      height: 70%;
      background: radial-gradient(circle, rgba(142, 168, 255, 0.16), transparent 65%);
      pointer-events: none;
    }
  }

  .bar {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0.75rem 1rem;
    border-bottom: 1px solid var(--border);
    background: rgba(255, 255, 255, 0.02);

    > span {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.14);
    }

    .tab {
      margin-left: 0.9rem;
      padding: 0.2rem 0.75rem;
      font-family: var(--font-mono);
      font-size: 0.72rem;
      color: var(--text-muted);
      border: 1px solid var(--border);
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.03);
    }
  }

  .code {
    margin: 0;
    padding: 1.4rem 0 1.6rem;
    font-family: var(--font-mono);
    font-size: 0.86rem;
    /* The longest line is 43 characters: scale it to the card so it never scrolls */
    font-size: clamp(0.6rem, calc((100cqw - 4rem) / 26), 0.86rem);
    line-height: 1.95;
    overflow-x: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar { display: none; }
  }

  .ln {
    display: flex;
    padding-right: 1.25rem;

    .num {
      flex-shrink: 0;
      width: 2.75rem;
      padding-right: 1rem;
      text-align: right;
      color: var(--text-dim);
      user-select: none;
    }

    code {
      font-family: inherit;
      white-space: pre;
    }
  }

  .t-p { color: var(--text-dim); }
  .t-k { color: var(--text); }
  .t-s { color: var(--accent); }
  .t-b { color: #4ade80; }

  .t-cursor {
    display: inline-block;
    width: 8px;
    height: 1.1em;
    margin-left: 4px;
    vertical-align: text-bottom;
    background: var(--accent);
    animation: blink 1.1s steps(1) infinite;
  }

  @keyframes blink {
    50% { opacity: 0; }
  }

  .tag {
    position: absolute;
    right: 1.5rem;
    bottom: -1.5rem;
    display: flex;
    flex-direction: column;
    padding: 0.8rem 1.1rem;
    border-radius: 12px;
    background: rgba(18, 18, 22, 0.9);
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

  /* ---------- Stats ---------- */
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

  @media (max-width: 1180px) {
    .kicker { font-size: 0.72rem; letter-spacing: 0.1em; }
  }

  @media (max-width: 960px) {
    padding-top: 7.5rem;

    .grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 4rem;
    }

    .portrait {
      justify-self: start;
      max-width: 520px;
    }

    .tag { right: 1rem; }

    .stats { margin-top: 4.5rem; }
  }

  @media (max-width: 480px) {
    .kicker { font-size: 0.68rem; letter-spacing: 0.08em; }
    .code {
      font-size: 0.74rem;
      font-size: clamp(0.6rem, calc((100cqw - 2.4rem) / 26), 0.74rem);
    }
    .ln { padding-right: 0.5rem; }
    .ln .num { width: 1.9rem; padding-right: 0.6rem; }
    .stat + .stat { padding-left: 1rem; }
    .stat .value { font-size: 2.1rem; }
    .stat .label { font-size: 0.65rem; }
  }

  @media (max-width: 380px) {
    .actions { gap: 0.6rem; }
    .btn { padding: 0.8rem 1.05rem; }
  }
`;

export default About;
