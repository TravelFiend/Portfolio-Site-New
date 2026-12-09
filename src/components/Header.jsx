import { useEffect, useId, useRef, useState } from 'react';
import useScrollPosition from '../hooks/useScrollPosition';
import { MGLogo } from '../svgs/icons';
import MGColorResume from '../../public/assets/MGColorResume.pdf';
import ATSReadableResume from '../../public/assets/ATS_readable_resume.pdf';
import useDimensions from '../hooks/useDimensions';

const Header = () => {
  const [isShown, setIsShown] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const { isScrolled } = useScrollPosition(100);
  const { width } = useDimensions();
  const burgerRef = useRef(null);
  const resumeRef = useRef(null);
  const resumeButtonRef = useRef(null);
  const resumeMenuId = useId();

  useEffect(() => {
    const handleClickOutside = ({ target }) => {
      if (!resumeRef.current?.contains(target)) {
        setIsResumeOpen(false);
      }
      if (
        burgerRef.current?.contains(target) ||
        resumeRef.current?.contains(target)
      ) {
        return;
      }
      setIsShown(false);
    };

    const handleKeyDown = event => {
      if (event.key === 'Escape' && isResumeOpen) {
        setIsResumeOpen(false);
        resumeButtonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isResumeOpen]);

  const handleResumeSelect = () => {
    setIsResumeOpen(false);
    setIsShown(false);
  };

  return (
    <header className={isScrolled ? 'header-opaque' : 'header-container'}>
      <MGLogo />

      <nav>
        <ul className={isShown && width < 640 ? 'mobile-nav-open' : ''}>
          <li>
            <a className="whiteResume" href="#about">
              About
            </a>
          </li>
          <li>
            <a className="whiteResume" href="#work">
              Work
            </a>
          </li>
          <li className="resume-dropdown" ref={resumeRef}>
            <button
              ref={resumeButtonRef}
              type="button"
              className={`resume-dropdown__trigger ${isScrolled ? 'greenResume' : 'whiteResume'}`}
              aria-expanded={isResumeOpen}
              aria-controls={resumeMenuId}
              onClick={() => setIsResumeOpen(prev => !prev)}
            >
              <span>Resume</span>
              <svg
                className="resume-dropdown__chevron"
                aria-hidden="true"
                viewBox="0 0 12 8"
                width="12"
                height="8"
              >
                <path
                  d="M1 1.5L6 6.5L11 1.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div
              id={resumeMenuId}
              className={`resume-dropdown__menu ${isResumeOpen ? 'resume-dropdown__menu--open' : ''}`}
              hidden={!isResumeOpen}
            >
              <a
                className="resume-dropdown__item"
                href={MGColorResume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleResumeSelect}
              >
                <span className="resume-dropdown__title">Designed Resume</span>
                <span className="resume-dropdown__meta">Formatted PDF</span>
              </a>
              <a
                className="resume-dropdown__item"
                href={ATSReadableResume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleResumeSelect}
              >
                <span className="resume-dropdown__title">
                  ATS-Friendly Resume
                </span>
                <span className="resume-dropdown__meta">
                  Parser-optimized PDF
                </span>
              </a>
            </div>
          </li>
        </ul>
      </nav>

      <div
        className="burger"
        onClick={() => setIsShown(!isShown)}
        ref={burgerRef}
      >
        <div className="line1"></div>
        <div className="line2"></div>
        <div className="line3"></div>
      </div>
    </header>
  );
};

export default Header;
