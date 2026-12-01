import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const links = [
  { href: '#services', label: 'What I do' },
  { href: '#experience', label: 'Journey' },
  { href: '#stack', label: 'Stack' },
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
];

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <StyledNav
      className={scrolled ? 'scrolled' : ''}
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="wrap inner">
        <a href="#about" className="logo">
          Yousef<span>.</span>
        </a>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a className="cta" href="mailto:yousefMBafa@outlook.com">
          <span className="dot" /> Available for work
        </a>
      </div>
    </StyledNav>
  );
};

const StyledNav = styled(motion.nav)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  transition: background 0.4s var(--ease), border-color 0.4s var(--ease);
  border-bottom: 1px solid transparent;

  &.scrolled {
    background: rgba(11, 11, 13, 0.72);
    backdrop-filter: blur(14px) saturate(140%);
    -webkit-backdrop-filter: blur(14px) saturate(140%);
    border-bottom-color: var(--border);
  }

  .inner {
    height: 68px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
  }

  .logo {
    font-family: var(--font-display);
    font-size: 1.6rem;
    letter-spacing: -0.01em;
    span { color: var(--accent); }
  }

  ul {
    display: flex;
    gap: 0.25rem;
    list-style: none;
    padding: 0.3rem;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--surface);

    a {
      display: block;
      padding: 0.4rem 1rem;
      font-size: 0.88rem;
      color: var(--text-muted);
      border-radius: 999px;
      transition: color 0.25s, background 0.25s;

      &:hover {
        color: var(--text);
        background: rgba(255, 255, 255, 0.06);
      }
    }
  }

  .cta {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    font-size: 0.85rem;
    color: var(--text-muted);
    transition: color 0.25s;

    &:hover { color: var(--text); }
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #4ade80;
    box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.6);
    animation: pulse 2.2s infinite;
  }

  @keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.5); }
    70% { box-shadow: 0 0 0 8px rgba(74, 222, 128, 0); }
    100% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0); }
  }

  @media (max-width: 860px) {
    .cta { display: none; }
  }

  @media (max-width: 640px) {
    .inner { gap: 1rem; }
    .logo { font-size: 1.35rem; flex-shrink: 0; }
    ul {
      min-width: 0;
      overflow-x: auto;
      scrollbar-width: none;
      &::-webkit-scrollbar { display: none; }
    }
    ul a {
      padding: 0.35rem 0.65rem;
      font-size: 0.8rem;
      white-space: nowrap;
    }
  }
`;

export default Nav;
