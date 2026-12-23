import brew from './images/brew-beneath.webp';
import brewVideo from './images/brew-beneath.mp4';
import cave from './images/cave-of-songs.webp';
import cloudy from './images/cloudy.webp';
import convalescence from './images/convalescence.webp';
import sleep from './images/sleep-tracker.webp';
import spotify from './images/spotify.webp';
import spotifyVideo from './images/spotify.mp4';
import unipath from './images/unipath.webp';
import vrEscapeRoom from './images/vr-escape-room.webp';

export const disciplines = {
  games: 'Game',
  software: 'Software',
} as const;

export type Discipline = keyof typeof disciplines;

/** Filter labels. A filter button appears once a project uses it. */
export const projectTypes = {
  class: 'Class project',
  hackathon: 'Hackathon',
  jam: 'Game jam',
  personal: 'Personal project',
} as const;

export type ProjectType = keyof typeof projectTypes;

export interface Project {
  id: string;
  title: string;
  discipline: Discipline;
  /** Leave empty to list the project under "All" only. */
  types: ProjectType[];
  /** Adds an "In progress" label and lists the project first. */
  inProgress?: boolean;
  /** YYYY-MM, used for the label and for sorting newest first. */
  date?: string;
  tools: string[];
  summary: string;
  role?: string;
  /** Without an image, the project's title is shown on a plain tile. */
  image?: string;
  imageAlt?: string;
  /** Optional short gameplay or demo clip. */
  video?: string;
  link?: { label: string; url: string };
}

export const projects: Project[] = [
  {
    id: 'unipath',
    title: 'UniPath',
    discipline: 'software',
    types: ['personal'],
    inProgress: true,
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'MySQL', 'Docker'],
    summary: 'A web app that helps high school students turn college preparation into manageable tasks.',
    role: 'I work in a team of three. I contributed to the onboarding questionnaires and daily task interfaces, and helped define the scope of the first version.',
    image: unipath,
    imageAlt: 'The UniPath home page, with an invitation to take a five-minute quiz beside a winding roadmap.',
    link: { label: 'Visit UniPath', url: 'https://collegepath.me/' },
  },
  {
    id: 'mugic',
    title: 'MUGIC Cooking Game',
    discipline: 'games',
    types: ['class'],
    inProgress: true,
    tools: ['Godot', 'GDScript', 'MUGIC motion controller'],
    summary: 'A cooperative cooking game controlled with wearable motion sensors.',
    role: 'I designed the system architecture and built a prototype scene to test how pitch, yaw and other motion inputs can map to gameplay controls.',
  },
  {
    id: 'the-brew-beneath',
    title: 'The Brew Beneath',
    discipline: 'games',
    types: ['class'],
    date: '2026-03',
    tools: ['Unity', 'C#'],
    summary: 'A 2D simulation game about running a coffee shop, made with a team as a UCI capstone project.',
    role: 'I implemented UI components and core gameplay systems, focusing on user interaction, system integration and iterative testing with the team.',
    image: brew,
    imageAlt: 'Title screen of The Brew Beneath: a red-haired barista resting at the counter of a coffee shop.',
    video: brewVideo,
    link: { label: 'Play on itch.io', url: 'https://kyingie.itch.io/the-brew-beneath' },
  },
  {
    id: 'cave-of-songs',
    title: 'Cave of Songs',
    discipline: 'games',
    types: ['personal'],
    date: '2025-10',
    tools: ['Unity'],
    summary: 'A rhythm game set in a cave full of music.',
    role: 'I designed and developed the rhythm gameplay scene, including the core music mechanics and player timing. I also built a reusable music management system that handles transitions and synchronization across scenes.',
    image: cave,
    imageAlt: 'Title screen of Cave of Songs: glowing music notes on a dark, mossy cave floor.',
    link: { label: 'View on itch.io', url: 'https://muuum.itch.io/cave-of-songs' },
  },
  {
    id: 'convalescence',
    title: 'Convalescence',
    discipline: 'games',
    types: ['class'],
    date: '2025-04',
    tools: ['Unity'],
    summary: 'A 2D action RPG for PC.',
    role: 'I led the game system design, defining and structuring the core mechanics. I implemented character switching and designed the abilities and power-ups that give combat its strategic variety.',
    image: convalescence,
    imageAlt: 'Title screen of Convalescence: a pixel-art beach under a bright sky.',
    link: { label: 'View on itch.io', url: 'https://muuum.itch.io/convalescence' },
  },
  {
    id: 'vr-escape-room',
    title: 'VR Escape Room',
    discipline: 'games',
    types: ['class'],
    tools: ['Unity'],
    summary: 'A virtual reality escape room set in an old house, where you interact with objects using motion controllers.',
    role: 'I was the lead designer and developer.',
    image: vrEscapeRoom,
    imageAlt: 'Two VR controllers pointing at a dresser in a dark, old room, with the message “Can’t open this...”.',
  },
  {
    id: 'cloudy',
    title: 'Cloudy',
    discipline: 'software',
    types: ['hackathon'],
    date: '2026-03',
    tools: ['React', 'Vite'],
    summary: 'A web platform that helps college students find flexible, low-pressure study spaces.',
    role: 'I designed and implemented the frontend, aiming for a relaxing experience that encourages focus, flexibility and a sense of community.',
    image: cloudy,
    imageAlt: 'The Cloudy study lobby, with a search bar and cards for study rooms students can join.',
    link: { label: 'View code on GitHub', url: 'https://github.com/lemonfish3/CloudyApp' },
  },
  {
    id: 'sleep-tracker',
    title: 'Sleep Tracker',
    discipline: 'software',
    types: ['class'],
    date: '2025-11',
    tools: ['Ionic'],
    summary: 'An app for recording and monitoring sleep patterns.',
    role: 'I developed the interface, focusing on structured data input, intuitive forms and an experience people can keep up every day.',
    image: sleep,
    imageAlt: 'Two Sleep Tracker screens: a form for logging sleep, and a list of past logs.',
  },
  {
    id: 'spotify-data-visualization',
    title: 'Spotify Data Visualization',
    discipline: 'software',
    types: ['class'],
    date: '2025-10',
    tools: ['TypeScript', 'JavaScript', 'Spotify Web API'],
    summary: 'A web app for exploring and analyzing artist data from Spotify.',
    role: 'I built the frontend, focusing on efficient asynchronous data handling, performance and clear presentation of the data.',
    image: spotify,
    imageAlt: 'An artist page showing popularity, albums and a table of top tracks.',
    video: spotifyVideo,
  },
];

/** The projects shown on the landing page, in order. */
export const highlightIds = ['the-brew-beneath', 'cloudy'];

export interface Job {
  title: string;
  organization: string;
  dates: string;
  summary: string;
  tools: string[];
}

/** Work experience on the landing page, newest first. */
export const experience: Job[] = [
  {
    title: 'Research Assistant',
    organization: 'HEAT Lab',
    dates: 'Jun 2026 to Sep 2026',
    summary: 'I developed web features for a bilingual language assessment platform used by researchers. I added a Chinese story assessment module, improved audio recording with pause controls and multiple recordings, and built a backend handler that uploads assessment assets to AWS S3.',
    tools: ['React', 'Flask', 'AWS S3'],
  },
  {
    title: 'Web Developer Intern',
    organization: 'Yonristic Global Tech',
    dates: 'Feb 2026 to Jun 2026',
    summary: 'I designed and customized a production e-commerce website, fixed functionality and responsive design issues, and shipped tested updates.',
    tools: ['Shopify Liquid', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Learning Assistant, ICS 33',
    organization: 'UC Irvine',
    dates: 'Mar 2026 to Jun 2026',
    summary: 'I helped students in an intermediate programming course debug Python programs and identify syntax, logic and design errors.',
    tools: ['Python'],
  },
];

export const contact = {
  email: 'muqingyang2018@gmail.com',
  linkedin: 'https://www.linkedin.com/in/joy-yang-a73894294/',
  github: 'https://github.com/lemonfish3',
  resume: 'https://drive.google.com/file/d/1bvOAyi3Fo8fAZb8BteA5iqtHfRbIxN34/view?usp=sharing',
};

export function formatDate(date: string) {
  const [year, month] = date.split('-').map(Number);
  return new Date(year, month - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}
