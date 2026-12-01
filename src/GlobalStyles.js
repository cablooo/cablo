import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
:root {
  --bg: #0b0b0d;
  --bg-elev: #121216;
  --surface: rgba(255, 255, 255, 0.03);
  --border: rgba(255, 255, 255, 0.08);
  --border-strong: rgba(255, 255, 255, 0.16);
  --text: #ededef;
  --text-muted: #8b8b94;
  --text-dim: #5c5c66;
  --accent: #8ea8ff;
  --accent-soft: rgba(142, 168, 255, 0.12);

  --font-display: 'Instrument Serif', Georgia, serif;
  --font-body: 'Inter', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;

  --max-w: 1180px;
  --radius: 14px;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}

*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.15) transparent;
}

*::-webkit-scrollbar { width: 6px; }
*::-webkit-scrollbar-thumb {
  background-color: rgba(255, 255, 255, 0.15);
  border-radius: 20px;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.6;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Soft ambient glow + faint grid behind everything */
body::before {
  content: '';
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(60rem 40rem at 85% -10%, rgba(142, 168, 255, 0.10), transparent 60%),
    radial-gradient(40rem 30rem at -10% 30%, rgba(142, 168, 255, 0.05), transparent 60%),
    linear-gradient(var(--border) 1px, transparent 1px) 0 0 / 100% 120px;
  mask-image: linear-gradient(to bottom, black, transparent 90%);
  opacity: 0.9;
}

::selection {
  background: var(--accent);
  color: #0b0b0d;
}

a {
  color: inherit;
  text-decoration: none;
}

img { display: block; max-width: 100%; }

.wrap {
  width: 100%;
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 0 2rem;
}

.section {
  padding: 7rem 0;
  scroll-margin-top: 4rem;
}

.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 2rem;
  padding-bottom: 1.5rem;
  margin-bottom: 3rem;
  border-bottom: 1px solid var(--border);

  .eyebrow {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--text-muted);
  }

  h2 {
    font-family: var(--font-display);
    font-weight: 400;
    font-size: clamp(2.4rem, 5vw, 3.6rem);
    line-height: 1;
    letter-spacing: -0.01em;

    em { color: var(--accent); }
  }
}

@media (max-width: 768px) {
  .wrap { padding: 0 1.25rem; }
  .section { padding: 4.5rem 0; }
  .section-head {
    flex-direction: column-reverse;
    gap: 0.75rem;
    margin-bottom: 2rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
`;

export default GlobalStyle;
