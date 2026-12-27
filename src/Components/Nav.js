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
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The phone menu closes with Escape, or when the screen gets wide enough for the full bar
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const wide = window.matchMedia('(min-width: 721px)');
    const onWide = () => {
      if (wide.matches) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <StyledNav
      aria-label="Main"
      className={[scrolled && 'scrolled', open && 'open'].filter(Boolean).join(' ')}
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="wrap inner">
        <a href="#about" className="logo" onClick={close}>
          Yousef<span>.</span>
        </a>
        <ul id="nav-links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={close}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a className="cta" href="mailto:yousefMBafa@outlook.com">
          <span className="dot" /> Available for work
        </a>
        <button
          type="button"
          className="toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span />
        </button>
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
    white-space: nowrap;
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

  .toggle { display: none; }

  @media (min-width: 721px) and (max-width: 860px) {
    .cta { display: none; }
  }

  /* Phones: the links move into a menu, so none of them get cut off */
  @media (max-width: 720px) {
    &.open {
      background: var(--bg);
      border-bottom-color: var(--border);
    }

    .inner { gap: 1rem; }
    .logo { margin-right: auto; }

    .toggle {
      position: relative;
      display: block;
      flex-shrink: 0;
      width: 44px;
      height: 44px;
      margin-right: -0.6rem;
      background: none;
      border: 0;
      cursor: pointer;

      span {
        position: absolute;
        left: 12px;
        width: 20px;
        height: 1.5px;
        background: var(--text);
        transition: transform 0.35s var(--ease);
      }
      span:first-child { top: 18px; }
      span:last-child { top: 25px; }
    }

    &.open .toggle {
      span:first-child { transform: translateY(3.5px) rotate(45deg); }
      span:last-child { transform: translateY(-3.5px) rotate(-45deg); }
    }

    ul {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      flex-direction: column;
      gap: 0;
      padding: 0.5rem 1.25rem 1.25rem;
      border: 0;
      border-bottom: 1px solid var(--border);
      border-radius: 0;
      background: var(--bg);
      visibility: hidden;
      opacity: 0;
      transform: translateY(-8px);
      transition: opacity 0.25s, transform 0.35s var(--ease), visibility 0.25s;

      li + li { border-top: 1px solid var(--border); }

      a {
        padding: 0.85rem 0;
        border-radius: 0;
        font-family: var(--font-display);
        font-size: 1.6rem;
        line-height: 1.2;
        color: var(--text);

        &:hover {
          color: var(--accent);
          background: none;
        }
      }
    }

    &.open ul {
      visibility: visible;
      opacity: 1;
      transform: none;
    }
  }
`;

export default Nav;
