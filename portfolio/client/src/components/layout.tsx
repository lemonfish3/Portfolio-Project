import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { contact } from '../data';

const scrollToContact = () => document.getElementById('contact')?.scrollIntoView();

export default function Layout() {
  const { pathname, search } = useLocation();

  // Start each page at the top, unless it was opened from a #contact link.
  useEffect(() => {
    if (window.location.hash === '#contact') scrollToContact();
    else window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <Link className="wordmark" to="/" onClick={() => window.scrollTo(0, 0)}>Joy Yang</Link>
        <nav aria-label="Main">
          <NavLink to="/games">Games</NavLink>
          <NavLink to="/software">Software</NavLink>
          <Link to={{ pathname, search, hash: '#contact' }} onClick={scrollToContact}>Contact</Link>
        </nav>
      </header>
      <main id="main"><Outlet /></main>
      <footer id="contact" className="contact">
        <div className="wrap">
          <h2>Get in touch</h2>
          <a className="email" href={`mailto:${contact.email}`}>{contact.email}</a>
          <ul>
            <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={contact.resume} target="_blank" rel="noopener noreferrer">Resume</a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}
