import { useSearchParams } from 'react-router-dom';
import ProjectMedia from '../components/project-media';
import { disciplines, formatDate, projects, projectTypes, type Discipline, type ProjectType } from '../data';

// In-progress projects first, then newest first.
const all = [...projects].sort(
  (a, b) => Number(b.inProgress ?? false) - Number(a.inProgress ?? false) || (b.date ?? '').localeCompare(a.date ?? ''),
);
const areaLabels: Record<Discipline, string> = { games: 'Games', software: 'Software' };
const areas = Object.keys(disciplines) as Discipline[];
const types = (Object.keys(projectTypes) as ProjectType[]).filter((t) => all.some((p) => p.types.includes(t)));

const inArea = (area?: Discipline) => all.filter((p) => !area || p.discipline === area);
const ofType = (list: typeof all, type?: ProjectType) => list.filter((p) => !type || p.types.includes(type));

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const area = areas.find((a) => a === params.get('area'));
  const type = types.find((t) => t === params.get('type'));
  const shown = ofType(inArea(area), type);

  const show = (nextArea?: Discipline, nextType?: ProjectType) => {
    const next: Record<string, string> = {};
    if (nextArea) next.area = nextArea;
    // Drop the type when the chosen area has no projects of that type.
    if (nextType && ofType(inArea(nextArea), nextType).length) next.type = nextType;
    setParams(next, { replace: true });
  };

  return (
    <>
      <title>Projects | Joy Yang</title>
      <div className="projects-top">
        <div className="wrap">
          <h1>Projects</h1>
          <div className="controls">
            <div className="filters" role="group" aria-label="Filter by area">
              {[undefined, ...areas].map((a) => (
                <button key={a ?? 'all'} type="button" aria-pressed={area === a} onClick={() => show(a, type)}>
                  {a ? areaLabels[a] : 'All'} <span>{inArea(a).length}</span>
                </button>
              ))}
            </div>
            <div className="filters" role="group" aria-label="Filter by type">
              {[undefined, ...types].map((t) => {
                const count = ofType(inArea(area), t).length;
                return (
                  <button key={t ?? 'any'} type="button" aria-pressed={type === t} disabled={!count} onClick={() => show(area, t)}>
                    {t ? projectTypes[t] : 'Any type'} {t && <span>{count}</span>}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="sr-only" role="status">{`${shown.length} of ${all.length} projects shown`}</p>
        </div>
      </div>
      <ul className="wrap project-list">
        {shown.map((project) => (
          <li key={project.id}>
            <div className={`media ${project.id}`}>
              <ProjectMedia project={project} />
              {project.inProgress && <span className="badge">In progress</span>}
            </div>
            <h2>{project.title}</h2>
            <p className="meta">
              {[disciplines[project.discipline], ...project.types.map((t) => projectTypes[t]), ...(project.date ? [formatDate(project.date)] : [])].join(' · ')}
            </p>
            <p>{project.summary}</p>
            {project.role && <p>{project.role}</p>}
            <p>Built with {project.tools.join(', ')}</p>
            {project.link && (
              <a className="button" href={project.link.url} target="_blank" rel="noopener noreferrer">
                {project.link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
