import { Link } from 'react-router-dom';
import Landscape from '../components/landscape';
import { contact, experience, formatDate, highlightIds, projects } from '../data';
import photo from '../images/joy.webp';

const highlights = highlightIds.flatMap((id) => projects.filter((p) => p.id === id));

export default function Home() {
  return (
    <>
      <title>Joy Yang | Games and software</title>
      <section className="hero">
        <Landscape />
        <div className="wrap hero-grid">
          <div className="intro">
            <h1>Hi, I’m Joy Yang. I make games and software.</h1>
            <p>
              I’m a fourth-year Game Design and Software Engineering student at the University of
              California, Irvine. I love building interactive, meaningful digital experiences, and I
              enjoy the energy of game jams and hackathons, where ideas quickly turn into real projects.
            </p>
            <div className="actions">
              <Link className="button" to="/projects">See my projects</Link>
              <a className="text-link" href={contact.itch} target="_blank" rel="noopener noreferrer">itch.io</a>
            </div>
          </div>
          <img className="portrait" src={photo} width="900" height="1200" alt="Joy Yang in a denim jacket, with a lake and desert hills behind." />
        </div>
      </section>

      <h2 className="sr-only">Highlighted projects</h2>
      {highlights.map((project) => (
        <section key={project.id} className={`highlight ${project.id}`}>
          <div className="wrap highlight-grid">
            <img src={project.image} alt={project.imageAlt} />
            <div>
              <h3>{project.title}</h3>
              <p className="meta">{[...(project.date ? [formatDate(project.date)] : []), project.tools.join(', ')].join(' · ')}</p>
              <p>{project.summary}</p>
              {project.role && <p>{project.role}</p>}
              <div className="actions">
                {project.link && (
                  <a className="button" href={project.link.url} target="_blank" rel="noopener noreferrer">
                    {project.link.label}
                  </a>
                )}
                <Link className="text-link" to={`/projects?area=${project.discipline}`}>
                  All {project.discipline === 'games' ? 'games' : 'software projects'}
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="experience">
        <div className="wrap">
          <h2>Experience</h2>
          <ul>
            {experience.map((job) => (
              <li key={job.organization}>
                <div>
                  <h3>{job.title}</h3>
                  <p className="meta">{job.organization}</p>
                  <p>{job.dates}</p>
                </div>
                <div>
                  <p>{job.summary}</p>
                  <p className="tools">{job.tools.join(', ')}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
