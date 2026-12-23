import { useRef, useState } from 'react';
import type { Project } from '../data';

/** Project image, with a play button when the project has a clip. */
export default function ProjectMedia({ project }: { project: Project }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  if (!project.image) return <p className="tile" aria-hidden="true">{project.title}</p>;
  if (!project.video) return <img src={project.image} alt={project.imageAlt} loading="lazy" />;

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => setPlaying(false));
    else el.pause();
  };

  return (
    <>
      <video
        ref={video}
        src={project.video}
        poster={project.image}
        aria-label={project.imageAlt}
        preload="none"
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="play"
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} ${project.title} clip`}
      >
        {playing ? 'Pause' : 'Play clip'}
      </button>
    </>
  );
}
