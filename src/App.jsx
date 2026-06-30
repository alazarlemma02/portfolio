import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { TbArrowUp } from 'react-icons/tb';
import PortfolioSections from './sections';
import ScrollMascot from './components/ScrollMascot';

function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') {
      return 'light';
    }

    return window.localStorage.getItem('theme') ?? 'light';
  });

  useEffect(() => {
    const isDark = theme === 'dark';

    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    function updateBackToTopVisibility() {
      setShowBackToTop(window.scrollY > window.innerHeight * 0.7);
    }

    updateBackToTopVisibility();
    window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateBackToTopVisibility);
    };
  }, []);

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;

    if (!document.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    root.classList.add(`theme-reveal-${nextTheme}`);

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    transition.finished.finally(() => {
      root.classList.remove('theme-reveal-dark', 'theme-reveal-light');
    });
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }

  return (
    <>
      <PortfolioSections theme={theme} onToggleTheme={toggleTheme} />
      <ScrollMascot />
      <button
        type="button"
        className={`page-back-to-top ${showBackToTop ? 'page-back-to-top-visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
      >
        <TbArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>
    </>
  );
}

export default App;
