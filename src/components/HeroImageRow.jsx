import { useState } from 'react';

const HeroImageRow = () => {
  const [hoverClass, setHoverClass] = useState('');
  const hoverImages = [
    { name: 'chefchauen', width: 407, height: 540 },
    { name: 'palawan', width: 720, height: 428 },
    { name: 'bike', width: 405, height: 540 },
    { name: 'sunset', width: 720, height: 465 },
    { name: 'angkor', width: 427, height: 540 },
    { name: 'cathedral', width: 487, height: 540 }
  ];

  return (
    <div className="hero-bottom">
      <div></div>
      <ul className="hero-bottom__images">
        {hoverImages.map(({ name, width, height }, idx) => {
          return (
            <li
              key={name}
              className={
                hoverClass.slice(-1) === idx.toString() ? hoverClass : ''
              }
              onMouseEnter={() => setHoverClass(`hovered${idx}`)}
              onMouseLeave={() => setHoverClass('')}
            >
              <img
                src={`/assets/${name}.webp`}
                alt={`Image of Mike: ${name}`}
                width={width}
                height={height}
                fetchPriority="low"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default HeroImageRow;
