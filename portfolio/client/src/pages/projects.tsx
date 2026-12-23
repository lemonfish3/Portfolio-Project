import { NavLink, useSearchParams } from 'react-router-dom';
import ProjectMedia from '../components/project-media';
import { formatDate, projects, projectTypes, type Discipline, type ProjectType } from '../data';

const headings: Record<Discipline, string> = {
  games: 'Games',
  software: 'Software projects',
};

export default function Projects({ discipline }: { discipline: Discipline }) {
  const [params, setParams] = useSearchParams();

  const all = projects
    .filter((p) => p.discipline === discipline)
    .sort((a, b) => b.date.localeCompare(a.date));
  const types = (Object.keys(projectTypes) as ProjectType[]).filter((t) => all.some((p) => p.types.includes(t)));
  const active = types.find((t) => t === params.get('type'));
  const shown = active ? all.filter((p) => p.types.includes(active)) : all;

  const filters: { type?: ProjectType; label: string; count: number }[] = [
    { label: 'All', count: all.length },
    ...types.map((type) => ({
      type,
      label: projectTypes[type],
      count: all.filter((p) => p.types.includes(type)).length,
    })),
  ];

  return (
    <div className={`projects ${discipline}`}>
      <title>{`${headings[discipline]} | Joy Yang`}</title>
      <div className="projects-top">
        <div className="wrap">
          <h1>{headings[discipline]}</h1>
          <div className="controls">
            <nav className="switch" aria-label="Project area">
              <NavLink to="/games">Games</NavLink>
              <NavLink to="/software">Software</NavLink>
            </nav>
            <div className="filters" role="group" aria-label="Filter by type">
              {filters.map(({ type, label, count }) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={active === type}
                  onClick={() => setParams(type ? { type } : {}, { replace: true, preventScrollReset: true })}
                >
                  {label} <span>{count}</span>
                </button>
              ))}
            </div>
          </div>
          <p className="sr-only" role="status">{`${shown.length} of ${all.length} projects shown`}</p>
        </div>
      </div>
      <ul className="wrap project-list">
        {shown.map((project) => (
          <li key={project.id}>
            <div className={`media ${project.id}`}><ProjectMedia project={project} /></div>
            <div className="details">
              <h2>{project.title}</h2>
              <p className="meta">
                {[formatDate(project.date), ...project.types.map((t) => projectTypes[t])].join(', ')}
              </p>
              <p>{project.summary}</p>
              <p>{project.role}</p>
              <p className="tools">Built with {project.tools.join(', ')}</p>
              {project.link && (
                <a className="button" href={project.link.url} target="_blank" rel="noopener noreferrer">
                  {project.link.label}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
