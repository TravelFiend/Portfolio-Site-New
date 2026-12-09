interface ProjectInfoModuleProps {
  projectName: string
  description: string
  closeModule(...args: unknown[]): unknown
}

const ProjectInfoModule = ({ projectName, description, closeModule }: ProjectInfoModuleProps) => {
  return (
    <div className="project-info">
      <div className="project-info__close" onClick={closeModule} />

      <div className="project-info__content">
        <h3>{projectName}</h3>
        <div onClick={closeModule}>
          {description.split('\n').map(line => (
            <p key={line.slice(0, 5)}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectInfoModule;
