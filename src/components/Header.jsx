import { useEffect, useRef, useState } from 'react';
import useScrollPosition from '../hooks/useScrollPosition';
import { MGLogo } from '../svgs/icons';
import MGColorResume from '../../public/assets/MGColorResume.pdf';
import useDimensions from '../hooks/useDimensions';

const Header = () => {
  const [isShown, setIsShown] = useState(false);
  const { isScrolled } = useScrollPosition(100);
  const { width } = useDimensions();
  const burgerRef = useRef(null);

  useEffect(() => {
    document.addEventListener('mousedown', handleClick);
    return () => {
      document.removeEventListener('mousedown', handleClick);
    };
  }, []);

  const handleClick = ({ target }) => {
    if (burgerRef.current.contains(target)) {
      return;
    }
    return setIsShown(false);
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
          <li>
            <a
              className={isScrolled ? 'greenResume' : 'whiteResume'}
              href={MGColorResume}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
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
