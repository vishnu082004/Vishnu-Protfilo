import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, BadgeCheck, Code2, Database, Lightbulb, Mail, MapPin, Phone, Rocket, Server, Star, Target, Users, Wrench } from 'lucide-react';
import profileCutout from './assets/images/WhatsApp Image 2026-12-07 at 2.37.53 PM.png';
import aboutPortrait from './assets/images/WhatsApp Image 2026-12-07 at 12.54.40 PM.png';

const projects = [
  {
    slug: 'hospital-management-system', number: '01', title: 'Hospital Management System', visual: 'hospital',
    summary: 'A full-stack web application for patient registration, doctor management, appointment scheduling and hospital administration.',
    tech: ['React.js', 'Python', 'Django', 'PostgreSQL'],
    contribution: 'Built a web-based hospital management system for staff workflows, including patient registration, record management and appointment scheduling.',
    features: ['Managed 500+ patient records with a normalized SQL schema', 'Patient registration and records management', 'Appointment scheduling for hospital staff'],
  },
  {
    slug: 'integrated-learning-development-platform', number: '02', title: 'Integrated Learning & Development Platform', visual: 'learning',
    summary: 'An online learning platform featuring course management, student progress tracking and AI-powered learning recommendations.',
    tech: ['Python', 'Django', 'React.js', 'SQL'],
    contribution: 'Built a web-based e-learning platform with user login, course management and progress tracking. Added AI-driven course recommendations based on user interests and career goals.',
    features: ['User login and course management', 'Learning progress tracking', 'Responsive frontend and course recommendations'],
  },
];
const skills = [
  { title: 'Frontend Development', icon: Code2, description: 'Creating clean, responsive, and user-friendly web interfaces.', list: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
  { title: 'Backend Development', icon: Server, description: 'Developing application logic, APIs, and secure server-side functionality.', list: ['Python', 'Django', 'REST API'] },
  { title: 'Database Management', icon: Database, description: 'Working with databases to store, organize, and manage application data.', list: ['SQL', 'MySQL'] },
  { title: 'Tools & Practices', icon: Wrench, description: 'Using development tools and professional practices to build and maintain applications.', list: ['Git', 'GitHub', 'VS Code', 'Agile', 'SDLC', 'CI/CD'] },
];
const journey = [
  ['01', 'Sage Gfx Digital Solutions', 'Current · 6 Months', 'Software Developer', '', 'Developing web applications and backend functionality, integrating React interfaces with Python, Django, and SQL.'],
  ['02', 'Edutants', 'February–April 2026 · 3 Months', 'Python Full Stack Developer Intern', '', 'Contributed to web application development and maintenance using Python, Django, HTML, CSS, JavaScript, and SQL.'],
  ['03', 'Besant Technology', 'May–September 2026', 'Full Stack Python', 'Course Completed', 'Completed the Full Stack Python course.'],
  ['04', 'TechVolt Software', 'December 2024 · 1 Month', 'Front-End Developer Intern', '', 'Developed responsive web pages and interactive components while improving website usability and frontend structure.'],
  ['05', 'Education', '2022–2026', 'B.Tech – Information Technology', 'Excel Engineering College, Namakkal · CGPA 7.8/10', ''],
  ['06', '12th Standard', '2022', 'Higher Secondary Certificate (HSC)', 'Amirtha Vidhya Vikaas Higher Secondary School · 76%', ''],
  ['07', '10th Standard', '2020', 'Secondary School Leaving Certificate (SSLC)', 'Amirtha Vidhya Vikaas Higher Secondary School · 73%', ''],
];
const certificates = [
  ['Python Full Stack Developer', 'Edu Tantr', 'FULL STACK'],
  ['Web Development (Front End)', 'Techvolt Software', 'FRONT END'],
  ['Full Stack Development', 'GUVI', 'DEVELOPMENT'],
];

function projectFromPath() {
  const slug = window.location.pathname.split('/').filter(Boolean).at(-1);
  return projects.find((project) => project.slug === slug) || null;
}

export default function App() {
  const [projectPage, setProjectPage] = useState(projectFromPath);
  const [motionReady, setMotionReady] = useState(false);
  useEffect(() => {
    const onPopState = () => {
      setProjectPage(projectFromPath());
      if (window.location.hash === '#projects') requestAnimationFrame(() => document.getElementById('projects')?.scrollIntoView());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (projectPage || !('IntersectionObserver' in window)) return;
    const counterFrames = new Set();
    const revealNodes = document.querySelectorAll('main>section:not(.hero), .site-footer, .about-copy .section-label, .about-copy h2, .about-copy>p, .workspace, .skills .section-intro>*, .projects .section-intro>*, .skill-card, .project-card, .timeline-item, .stat, .achievement>* , .certificate-card, .quality, .footer-contact-details>* , .footer-contact-item');
    revealNodes.forEach((node) => node.classList.add('motion-target'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add('is-visible');
        observer.unobserve(target);
        if (!target.classList.contains('stat')) return;
        const valueNode = target.querySelector('[data-count]');
        if (!valueNode || valueNode.dataset.counted) return;
        valueNode.dataset.counted = 'true';
        const end = Number(valueNode.dataset.count);
        const suffix = valueNode.dataset.suffix || '';
        const startTime = performance.now();
        const duration = 1050;
        const tick = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - (1 - progress) ** 3;
          valueNode.textContent = `${Math.round(end * eased)}${suffix}`;
          if (progress < 1) {
            const nextFrame = requestAnimationFrame(tick);
            counterFrames.add(nextFrame);
          }
        };
        const firstFrame = requestAnimationFrame(tick);
        counterFrames.add(firstFrame);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
    revealNodes.forEach((node) => observer.observe(node));

    const projectCards = document.querySelectorAll('.project-card');
    const onProjectMove = (event) => {
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const card = event.currentTarget.closest('.project-card');
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      card.style.setProperty('--tilt-x', `${(0.5 - y) * 4}deg`);
      card.style.setProperty('--tilt-y', `${(x - 0.5) * 5}deg`);
    };
    const onProjectLeave = (event) => {
      const card = event.currentTarget.closest('.project-card');
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    };
    projectCards.forEach((card) => {
      const hitArea = card.querySelector('.project-hit');
      hitArea?.addEventListener('pointermove', onProjectMove);
      hitArea?.addEventListener('pointerleave', onProjectLeave);
    });

    const progressBar = document.querySelector('.scroll-progress');
    const timeline = document.querySelector('.timeline');
    let scrollFrame = 0;
    const updateScrollEffects = () => {
      scrollFrame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar) progressBar.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
      if (timeline) {
        const bounds = timeline.getBoundingClientRect();
        const available = window.innerHeight + bounds.height;
        const progress = Math.max(0, Math.min((window.innerHeight - bounds.top) / available, 1));
        timeline.style.setProperty('--timeline-progress', progress);
      }
    };
    const onScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollEffects);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateScrollEffects();
    setMotionReady(true);
    return () => {
      observer.disconnect();
      projectCards.forEach((card) => {
        const hitArea = card.querySelector('.project-hit');
        hitArea?.removeEventListener('pointermove', onProjectMove);
        hitArea?.removeEventListener('pointerleave', onProjectLeave);
      });
      window.removeEventListener('scroll', onScroll);
      counterFrames.forEach((frameId) => cancelAnimationFrame(frameId));
      cancelAnimationFrame(scrollFrame);
    };
  }, [projectPage]);

  const openProject = (project) => {
    window.history.pushState({}, '', `/projects/${project.slug}`);
    setProjectPage(project);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const backToProjects = () => {
    window.history.pushState({}, '', '/#projects');
    setProjectPage(null);
    requestAnimationFrame(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }));
  };

  return <div className={`site-shell${motionReady ? ' motion-ready' : ''}`}>
    {!projectPage && <div className="scroll-progress" aria-hidden="true"/>}
    {!projectPage&&<main>
      <section className="hero" id="home">
        <div className="hero-copy"><div className="pill"><i/> SOFTWARE DEVELOPER <span>|</span> REACT DEVELOPER</div>
          <h1 className="hero-title-line">Building Digital Solutions</h1><h1 className="hero-title-line">Through Creative</h1><h1 className="hero-title-line"><em>Development.</em></h1><span className="yellow-stroke"/>
          <p>I specialize in building modern, responsive web applications that combine clean design with powerful functionality. With hands-on experience in React, JavaScript, Python and backend technologies, I turn ideas into practical digital solutions. I enjoy solving challenging problems, learning new technologies and developing applications that create real value. My focus is on writing clean code, improving user experiences and delivering meaningful results.</p>
          <div className="hero-buttons"><a className="button yellow" href="#projects">Explore My Work <ArrowRight size={16}/></a><a className="button outline" href="#contact">Let's Talk <ArrowRight size={16}/></a><a className="button resume-button" href="/Vishnu_M_Resume.pdf" target="_blank" rel="noreferrer">View Resume <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="hero-art"><div className="hero-orb"/><div className="diagonal d1"/><div className="diagonal d2"/><div className="dots">{Array.from({length: 15}, (_, i) => <i key={i}/>)}</div><img src={profileCutout} alt="Vishnu in his grey suit and tie"/></div>
      </section>
      <section className="qualities-section section" aria-label="Key qualities">
        <div className="qualities">{[[Lightbulb,'Creative Thinking','Finding smart approaches to development challenges.'],[Code2,'Clean Coding','Building structured and maintainable applications.'],[Target,'Problem Solving','Turning complex challenges into practical solutions.'],[Rocket,'Continuous Learning','Always exploring new tools and technologies.']].map(([Icon,title,copy])=><article className="quality" key={title}><span><Icon/></span><div><b>{title}</b><small>{copy}</small></div></article>)}</div>
      </section>
      <section className="about section" id="about">
        <div className="workspace"><img className="workspace-image" src={aboutPortrait} alt="Vishnu in a casual shirt"/><i className="sq sq1"/><i className="sq sq2"/></div>
        <div className="about-copy"><SectionLabel>ABOUT ME</SectionLabel><h2>Turning Ideas Into <em>Meaningful Digital Experiences.</em></h2><p>I'm a passionate software developer who enjoys transforming ideas into practical, user-friendly digital solutions. I believe great development is not just about writing code, but about understanding problems and creating solutions that make a real difference.</p><p>With hands-on experience in <strong>React.js, JavaScript, Python, Django and FastAPI</strong>, I enjoy building responsive web applications, exploring new technologies and improving my development skills.</p><p>I focus on writing clean, maintainable code, creating smooth user experiences and continuously learning to keep up with modern technology. I'm always excited to take on new challenges, collaborate with others and turn creative ideas into impactful applications.</p></div>
      </section>
      <section className="skills section" id="skills"><div className="section-intro"><SectionLabel>MY TECHNICAL EXPERTISE</SectionLabel><h2>My Technical <em>Expertise.</em></h2><p>I build responsive web applications and practical software solutions using modern technologies. Explore the tools and skills I have developed through academic projects, internships, and hands-on experience.</p></div><div className="skill-grid">{skills.map(({title,icon:Icon,description,list})=><article className="skill-card" key={title}><div className="skill-card-heading"><div className="skill-icon"><Icon/></div><h3>{title}</h3></div><p>{description}</p><div className="skill-tags">{list.map((skill)=><span key={skill}>{skill}</span>)}</div></article>)}</div></section>
      <section className="projects section" id="projects"><div className="section-intro projects-intro"><SectionLabel>MY PROJECTS</SectionLabel><h2>Featured <em>Projects.</em></h2><p>Academic and practical full-stack projects showcasing my skills in web development, database management, and problem-solving.</p></div><div className="project-grid">{projects.map((project)=><ProjectCard key={project.number} project={project} onSelect={()=>openProject(project)}/>)}</div></section>
      <section className="journey section" id="experience"><div className="journey-intro"><SectionLabel>MY JOURNEY – EXPERIENCE & EDUCATION</SectionLabel><h2>My <em>Journey.</em></h2><p>My development experience and education, shown in reverse chronological order.</p></div>
        <div className="timeline">{journey.map(([number,organization,date,role,context,description],index)=><article className={`timeline-item ${index%2===0?'left':'right'}`} key={number}><i/><div className="timeline-card"><b>{organization}</b><span>{role}</span>{context&&<span>{context}</span>}{description&&<p>{description}</p>}</div><div className="timeline-date">{date}</div></article>)}</div>
      </section>
      <section className="milestone-stats section" aria-label="Portfolio statistics"><div className="stat-grid">{[[Code2,'5','Projects'],[BadgeCheck,'10+','Certifications'],[Star,'3','Internships']].map(([Icon,num,label])=><div className="stat" key={label}><Icon/><b data-count={parseInt(num,10)} data-suffix={num.endsWith('+')?'+':''}>{num}</b><span>{label}</span></div>)}</div></section>
      <section className="achievement section" id="achievements"><SectionLabel>MY ACHIEVEMENTS</SectionLabel><h2><em>Milestones.</em></h2><p>Certifications and milestones from my learning and development journey.</p><div className="certificate-grid">{certificates.map(([title,provider,category])=><article className="certificate-card" key={title}><div className="certificate-art"><span className="certificate-category">{category}</span><BadgeCheck/><b>Certificate</b><i/><i/><span className="certificate-seal">✓</span></div><h3>{title}</h3><small>{provider}</small></article>)}</div></section>
    </main>}
    {!projectPage&&<footer className="site-footer" id="contact">
      <div className="footer-contact"><div className="footer-contact-details"><SectionLabel>GET IN TOUCH</SectionLabel><h2>Let’s build something <em>meaningful.</em></h2><p>I'm open to discussing software development opportunities and projects.</p><div className="footer-contact-links"><a className="footer-contact-item" href="mailto:vishnur72004@gmail.com"><Mail/><span><b>Email</b><small>vishnur72004@gmail.com</small></span></a><a className="footer-contact-item" href="tel:+919361595811"><Phone/><span><b>Phone</b><small>+91 93615 95811</small></span></a><div className="footer-contact-item"><MapPin/><span><b>Location</b><small>Chennai, Tamil Nadu</small></span></div><a className="footer-contact-item" href="https://linkedin.com/in/vishnum2004" target="_blank" rel="noreferrer"><span className="linkedin-mark">in</span><span><b>LinkedIn</b><small>View profile</small></span></a></div></div></div>
    </footer>}
    {projectPage&&<ProjectDetailsPage project={projectPage} onBack={backToProjects}/>}
  </div>;
}

function SectionLabel({children}) { return <p className="section-label"><i/>{children}</p>; }
function ProjectCard({project,onSelect}) { return <article className="project-card"><button className="project-hit" onClick={onSelect} aria-label={`View ${project.title} details`}><ProjectVisual project={project}/><div className="project-info"><h3>{project.title}</h3><p>{project.summary}</p><div className="tags">{project.tech.slice(0,3).map((tag)=><span key={tag}>{tag}</span>)}</div><b>View Details <ArrowRight size={14}/></b></div></button></article>; }
function ProjectVisual({project}) { return <div className={`project-visual ${project.visual}`} aria-hidden="true"><div className="mock-top"><i/><i/><i/></div><div className="mock-ui"><aside><i/><i/><i/><i/></aside><div className="mock-content"><b/><div className="mock-cards"><i/><i/><i/></div><div className="mock-chart"><i/><i/><i/><i/><i/><i/></div></div></div></div>; }
function ProjectDetailsPage({project,onBack}) {
  return <main className="project-details-page">
    <header className="project-details-header"><a className="brand" href="/#home"><span className="brand-mark">V</span><b>VISHNU</b></a><button className="button outline" onClick={onBack}>← Back to Projects</button></header>
    <div className="project-details-content"><SectionLabel>PROJECT {project.number} · SELECTED WORK</SectionLabel><h1>{project.title}</h1><p className="project-details-lead">{project.summary}</p>
      <article className="project-detail-card"><ProjectVisual project={project}/><div className="project-detail-copy"><SectionLabel>PROJECT OVERVIEW</SectionLabel><h2>{project.title}</h2><p>{project.contribution}</p><h3>Key Features</h3><ul>{project.features.map((feature)=><li key={feature}>{feature}</li>)}</ul><h3>Technologies</h3><div className="tags">{project.tech.map((tech)=><span key={tech}>{tech}</span>)}</div><p className="project-detail-note">Repository and live demo links are not available in the provided project details.</p></div></article>
      <a className="button yellow project-back-link" href="/#projects" onClick={(event)=>{event.preventDefault();onBack();}}>Back to Projects <ArrowRight size={15}/></a>
    </div>
  </main>;
}
