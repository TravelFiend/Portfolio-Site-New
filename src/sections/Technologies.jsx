import useIntersectionObserver from '../hooks/useIntersectionObserver';

const TECH_ICONS = [
  { icon: 'html5', text: 'HTML', width: 160, height: 160 },
  { icon: 'css', text: 'CSS', width: 160, height: 160 },
  { icon: 'js', text: 'Javascript', width: 160, height: 160 },
  { icon: 'node', text: 'Node.js', width: 320, height: 99 },
  { icon: 'express', text: 'Express.js', width: 160, height: 160 },
  { icon: 'git', text: 'Git', width: 160, height: 160 },
  { icon: 'github', text: 'Github', width: 160, height: 160 },
  { icon: 'heroku', text: 'Heroku', width: 160, height: 160 },
  { icon: 'jest', text: 'Jest', width: 160, height: 160 },
  { icon: 'liquid', text: 'Liquid', width: 154, height: 160 },
  { icon: 'mongodb', text: 'MongoDB', width: 160, height: 160 },
  { icon: 'nextjs', text: 'NextJS', width: 160, height: 160 },
  { icon: 'postman', text: 'Postman', width: 160, height: 160 },
  { icon: 'python', text: 'Python', width: 160, height: 160 },
  { icon: 'qunit', text: 'QUnit', width: 160, height: 160 },
  { icon: 'react', text: 'React', width: 160, height: 160 },
  { icon: 'redux', text: 'Redux', width: 168, height: 160 },
  { icon: 'sanity', text: 'Sanity', width: 160, height: 160 },
  { icon: 'shopify', text: 'Shopify', width: 141, height: 160 },
  { icon: 'tailwind', text: 'Tailwind', width: 200, height: 131 },
  { icon: 'travis', text: 'Travis CI', width: 160, height: 160 }
];

const Technologies = () => {
  const { entry, setNode } = useIntersectionObserver({
    root: null,
    rootMargin: '0px',
    threshold: 0.5
  });

  const hasAnimated = Boolean(entry.isIntersecting);

  return (
    <div id="technologies" className="section-technologies" ref={setNode}>
      {TECH_ICONS.map(({ icon, text, width, height }, index) => {
        return (
          <div key={text.slice(0, 7)}>
            <img
              className={`${text === 'Tailwind' ? 'tailwindIcon' : ''}${text === 'Node.js' ? 'nodeIcon' : ''} ${hasAnimated ? 'animate' : ''}`}
              style={{ animationDelay: `${index * .06}s` }}
              src={`/assets/${icon}.webp`}
              alt={`${text} icon`}
              width={width}
              height={height}
              loading="lazy"
            />
            <p
              className={hasAnimated ? 'animate' : ''}
              style={{ animationDelay: `${index * .06}s` }}
            >
              {text}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default Technologies;
