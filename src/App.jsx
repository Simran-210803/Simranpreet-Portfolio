import {useState,useEffect,useRef,useMemo} from 'react';
import {
 ArrowUpRight,ArrowDown,ArrowRight,Code2,Github,Linkedin,
 Mail,Moon,Sun,Menu,X,MapPin,GraduationCap,Terminal,
 Layers,Smartphone,Activity,ShieldCheck,Route,HeartPulse,
 Check,Copy,Trophy,ExternalLink,ChevronLeft,ChevronRight,
 Monitor,BookOpen,Download,Command,Send,Grid2X2,
 MonitorSmartphone,MoveUpRight,ChevronsUpDown
} from 'lucide-react';

import {profile,projects,skillGroups,credentials,training} from './data';
import Universe from './Universe';
import Particles from './Particles';
import ProjectGallery,{screenshotCovers} from './ProjectGallery';

const icons={
 traffic:Route,
 mobile:Smartphone,
 exam:ShieldCheck,
 health:HeartPulse
};

const palettes={
 traffic:'mint',
 mobile:'violet',
 exam:'blue',
 health:'rose'
};

const navigation=[
 ['/','Home'],
 ['/work','Work'],
 ['/about','About'],
 ['/contact','Contact']
];

const projectNotes={
 trafficx:[
  'Video sources are handled in the traffic-monitoring interface.',
  'TensorFlow.js detects vehicle observations in browser video; rule interpreters evaluate patterns.',
  'Express REST routes and Socket.IO connect dashboard interactions and alerts.',
  'MongoDB stores violation records and supporting evidence metadata.',
  'An officer reviews observations before verification; the chain is tamper-evident.'
 ],
 meemos:[
  'React Native and Expo provide mobile and browser experiences.',
  'Express REST APIs support user accounts, JWT authentication, search filters and role-based moderation.',
  'MongoDB stores the project’s application records.',
  'Gemini-assisted discovery, recommendations and listing summaries complement artist profiles and opportunity workflows.'
 ],
 invigilo:[
  'The student selects a published exam, and the server controls the attempt deadline.',
  'Opt-in TensorFlow.js and COCO-SSD observations are processed on the device.',
  'JWT-protected Express routes save answers and observation labels.',
  'MongoDB maintains exam, attempt, account and observation records.',
  'Administrators review observations separately from automated answer grading.'
 ],
 healthguard:[
  'A conversational interface collects symptom-related user input.',
  'Multilingual symptom matching and rule-based risk assessment provide preliminary, non-diagnostic guidance.',
  'Node.js and Express provide role-based REST APIs for citizen, hospital and administrator workflows.',
  'MongoDB supports application records, hospital resource and emergency contact management.',
  'Leaflet-based facility discovery and SOS dialer/messaging links support access to care. They do not guarantee emergency dispatch.'
 ]
};

function routeFromHash(){
 const h=location.hash.replace(/^#/,'');
 return h.startsWith('/')?h:'/';
}

function go(path){
 if(routeFromHash()===path){
  window.scrollTo({top:0,behavior:'smooth'});
  return;
 }
 location.hash=path;
}

function RouteLink({to,children,className='',...rest}){
 return (
  <a {...rest} href={'#'+to} className={className}>
   {children}
  </a>
 );
}

function useRoute(){
 const [route,setRoute]=useState(routeFromHash);

 useEffect(()=>{
  const handle=()=>{
   setRoute(routeFromHash());
   window.scrollTo({top:0,behavior:'instant'});
  };

  addEventListener('hashchange',handle);
  return()=>removeEventListener('hashchange',handle);
 },[]);

 return route;
}

function Social({url,Icon,label}){
 return (
  <a
   href={url}
   className="social-button"
   target="_blank"
   rel="noopener noreferrer"
   aria-label={label}
  >
   <Icon size={19}/>
  </a>
 );
}

function Action({children,to,href,secondary=false}){
 const cl='action '+(secondary?'secondary':'primary');

 return to?(
  <RouteLink className={cl} to={to}>
   {children}
  </RouteLink>
 ):(
  <a
   className={cl}
   href={href}
   target={href?.startsWith('mailto:')?undefined:'_blank'}
   rel="noopener noreferrer"
  >
   {children}
  </a>
 );
}

function ResumeDownload(){
 return profile.resumeURL?(
  <a
   className="action secondary"
   href={profile.resumeURL}
   download={profile.resumeFilename}
  >
   <Download size={19}/> Download resume
  </a>
 ):null;
}

function ProjectArt({p,large=false}){
 const Icon=icons[p.kind];
 const actual=screenshotCovers[p.id];

 return (
  <div
   className={
    'art project-photo '+p.kind+
    (large?' large':'')+
    (actual?' real-screenshot':'')
   }
   style={{'--project':p.color}}
  >
   <img
    className="project-cover"
    src={actual||'/projects/'+p.id+'.webp'}
    alt={p.name+(actual?' application screenshot':' conceptual artwork')}
    loading="lazy"
    decoding="async"
   />

   <span className="concept-label">
    <Icon size={14}/>
    {actual?'Application screenshot':'Concept artwork'}
   </span>
  </div>
 );
}

function ProjectBanner({p}){
 const actual=screenshotCovers[p.id];

 return (
  <div
   className={
    'banner project-banner '+p.kind+
    (actual?' real-screenshot':'')
   }
   style={{'--project':p.color}}
  >
   <img
    className="project-banner-image"
    src={actual||'/projects/'+p.id+'.webp'}
    alt=""
   />

   <div className="project-banner-shade"/>

   <div className="project-banner-name" aria-hidden="true">
    {p.name}<span>.</span>
   </div>
  </div>
 );
}

// HEADER

function Header({route,theme,setTheme}){
 const [open,setOpen]=useState(false);

 useEffect(()=>{
  setOpen(false);
 },[route]);

 return (
  <header className="top">

   <RouteLink to="/" className="wordmark">
    <span className="mark">
     S<span>.</span>
    </span>

    <span>
     Simranpreet<span className="accent">.</span>
    </span>
   </RouteLink>

   <nav
    aria-label="Main navigation"
    className={open?'nav open':'nav'}
   >
    {navigation.map(([path,label])=>(
     <RouteLink
      key={path}
      to={path}
      className={
       (
        route===path||
        (path==='/work'&&route.startsWith('/work/'))
       )?'active':''
      }
     >
      {label}
     </RouteLink>
    ))}
   </nav>

   <div className="head-right">

    <button
     className="round-button"
     onClick={()=>setTheme(t=>t==='dark'?'light':'dark')}
     aria-label={
      theme==='dark'?
      'Switch to light theme':
      'Switch to dark theme'
     }
    >
     {theme==='dark'?<Sun size={19}/>:<Moon size={19}/>}
    </button>

    <RouteLink className="head-contact" to="/contact">
     Let's talk <ArrowUpRight size={16}/>
    </RouteLink>

    <button
     className="round-button mobile-menu"
     onClick={()=>setOpen(v=>!v)}
     aria-label={open?'Close menu':'Open menu'}
     aria-expanded={open}
    >
     {open?<X/>:<Menu/>}
    </button>

   </div>
  </header>
 );
}

// HOME PAGE

function Home(){
 return (
  <div className="home-screen">

   <section className="hero">

    <div className="hero-bg">
     <Particles/>
    </div>

    <div className="hero-copy">

     <div className="eyebrow">
      <span className="status-light"/>
      B.TECH IT · CLASS OF 2027
     </div>

     <h1>
      <span className="reveal-word">Simranpreet.</span>
      <span className="name-rest">Kaur Boparai</span>
     </h1>

     <div className="role-line">
      Full Stack <span>&</span> Mobile Developer
     </div>

     <p>
      Web, mobile and AI-integrated applications. I build
      end-to-end experiences with the MERN stack,
      React Native and Expo.
     </p>

     <div className="hero-actions">

      <Action to="/work">
       Explore projects <ArrowUpRight size={19}/>
      </Action>

      <Action secondary href={profile.github}>
       <Github size={19}/> GitHub
      </Action>

      <ResumeDownload/>

     </div>

     <div className="hero-meta">
      <MapPin size={15}/> {profile.location}
     </div>

    </div>

   </section>

   <div
    className="marquee"
    aria-label="React, React Native, Expo, Node.js, MongoDB, TensorFlow.js"
   >
    <div aria-hidden="true">
     {[0,1].map(n=>(
      <span key={n}>
       {[
        'React',
        'React Native',
        'Expo',
        'Node.js',
        'MongoDB',
        'TensorFlow.js'
       ].map(t=>(
        <b key={t}>{t}</b>
       ))}
      </span>
     ))}
    </div>
   </div>

   <section className="home-feature">

    <div className="section-top">

     <div>
      <p className="eyebrow">SELECTED WORK</p>
      <h2>Ideas in motion.</h2>
     </div>

     <RouteLink to="/work" className="text-link">
      View all projects <ArrowUpRight size={18}/>
     </RouteLink>

    </div>

    <div className="home-previews">

     {projects.slice(0,2).map(p=>(
      <RouteLink
       className="home-project"
       to={'/work/'+p.id}
       key={p.id}
      >
       <ProjectArt p={p}/>

       <div>
        <h3>{p.name}</h3>
        <ArrowUpRight size={22}/>
       </div>

       <p>{p.summary}</p>
      </RouteLink>
     ))}

    </div>

   </section>
  </div>
 );
}

// WORK PAGE

function Work(){

 const [category,setCategory]=useState('All');
 const [open,setOpen]=useState(projects[0].id);

 const visible=category==='All'?
  projects:
  projects.filter(p=>p.categories.includes(category));

 const current=visible.some(p=>p.id===open)?
  open:
  visible[0]?.id;

 return (
  <section className="page work-screen">

   <div className="banner">
    <Particles words={['WORK','BUILD','SHIP']}/>
   </div>

   <div className="page-heading">
    <div>
     <h1>Selected work<span>.</span></h1>
     <p>Hover or tap a panel to open it.</p>
    </div>
   </div>

   <div className="work-tools">

    <div className="filters" aria-label="Project categories">

     {['All','Web','Mobile','AI'].map(c=>(
      <button
       aria-pressed={category===c}
       key={c}
       className={category===c?'active':''}
       onClick={()=>setCategory(c)}
      >
       {c}
      </button>
     ))}

    </div>

    <span>
     {visible.length} {visible.length===1?'project':'projects'}
    </span>

   </div>

   <div className="panels">

    {visible.map(p=>{

     const on=p.id===current;

     return (
      <article
       key={p.id}
       className={on?'panel open':'panel'}
       style={{'--project':p.color}}
       onPointerEnter={e=>{
        if(e.pointerType==='mouse')setOpen(p.id);
       }}
      >

       {on?(
        <>
         <ProjectArt p={p} large/>

         <div className="panel-info">

          <h2>{p.name}</h2>
          <p>{p.summary}</p>

          <div className="panel-stack">
           {p.stack.map(t=>(
            <span key={t}>{t}</span>
           ))}
          </div>

          <div className="panel-links">

           <RouteLink to={'/work/'+p.id}>
            Case study <ArrowUpRight size={18}/>
           </RouteLink>

           <a
            href={p.repo}
            target="_blank"
            rel="noopener noreferrer"
           >
            <Github size={17}/> Code
           </a>

           {p.live&&(
            <a
             href={p.live}
             target="_blank"
             rel="noopener noreferrer"
            >
             <ExternalLink size={17}/> Live demo
            </a>
           )}

          </div>

         </div>
        </>
       ):(
        <button
         className="panel-tab"
         onClick={()=>setOpen(p.id)}
         onFocus={()=>setOpen(p.id)}
        >
         <span>{p.name}</span>
        </button>
       )}

      </article>
     );
    })}

   </div>

  </section>
 );
}

// PROJECT CASE STUDY

function CaseStudy({p}){

 const [active,setActive]=useState(0);
 const [section,setSection]=useState('architecture');

 const index=projects.findIndex(x=>x.id===p.id);
 const next=projects[(index+1)%projects.length];

 return (
  <section
   className="page case-screen"
   style={{'--project':p.color}}
  >

   <ProjectBanner p={p}/>

   <div className="case-top">

    <RouteLink to="/work" className="text-link">
     <ChevronLeft size={18}/> Back to work
    </RouteLink>

    <span>{p.type}</span>

   </div>

   <div className="case-hero">

    <div>

     <h1>{p.name}<span>.</span></h1>
     <p>{p.description}</p>

     <div className="case-actions">

      <Action href={p.repo} secondary>
       <Github size={18}/>
       Source code
       <ArrowUpRight size={17}/>
      </Action>

      {p.live&&(
       <Action href={p.live}>
        Live demo <ArrowUpRight size={17}/>
       </Action>
      )}

     </div>

    </div>

    <ProjectArt p={p} large/>

   </div>

   <div className="case-info">

    <div>
     <span>CONTRIBUTION</span>
     <strong>{p.role}</strong>
    </div>

    <div>

     <span>TECHNOLOGY</span>

     <div className="chips">
      {p.stack.map(t=>(
       <span key={t}>{t}</span>
      ))}
     </div>

    </div>

   </div>

   <div
    className="tab-row"
    role="tablist"
    aria-label="Case study detail"
   >

    {[
     ['architecture','Architecture'],
     ['features','Features'],
     ['limitations','Limitations']
    ].map(([k,label])=>(
     <button
      role="tab"
      aria-selected={section===k}
      key={k}
      className={section===k?'active':''}
      onClick={()=>setSection(k)}
     >
      {label}
     </button>
    ))}

   </div>

   <div
    key={section}
    className="case-panel"
    role="tabpanel"
   >

    {section==='architecture'?(
     <>
      <h2>Explore the flow</h2>

      <div className="architecture">

       {p.flow.map((step,i)=>(
        <div className="step-wrap" key={step}>

         <button
          className={active===i?'active':''}
          aria-pressed={active===i}
          onClick={()=>setActive(i)}
         >
          <span className="step-dot"/>
          {step}
         </button>

         {i<p.flow.length-1&&<ArrowRight size={16}/>}

        </div>
       ))}

      </div>

      <div className="step-explanation" key={active}>

       <span className="eyebrow">
        {p.flow[active]}
       </span>

       <h3>{projectNotes[p.id][active]}</h3>

      </div>
     </>
    ):section==='features'?(
     <>
      <h2>What it demonstrates</h2>

      <div className="feature-grid">
       {p.features.map((f,i)=>(
        <article
         style={{'--delay':i*80+'ms'}}
         key={f}
        >
         <Check size={22}/>
         <p>{f}</p>
        </article>
       ))}
      </div>
     </>
    ):(
     <>
      <h2>Where it stands</h2>
      <p className="limit-copy">{p.limits}</p>
     </>
    )}

   </div>

   <ProjectGallery key={p.id} project={p}/>

   <RouteLink
    className="next-case"
    to={'/work/'+next.id}
   >

    <div>
     <span>Next project</span>
     <h2>{next.name}</h2>
    </div>

    <ArrowUpRight size={34}/>

   </RouteLink>

  </section>
 );
}

// ABOUT PAGE

function About(){

 const [group,setGroup]=useState(0);
 const [picked,setPicked]=useState(null);

 const techIcons=[Monitor,Layers,Terminal];
 const CurrentIcon=techIcons[group];

 function selectGroup(i){
  setGroup(i);
  setPicked(null);
 }

 return (
  <section className="page about-screen">

   <div className="banner">
    <Particles words={['ABOUT','LEARN','GROW']}/>
   </div>

   <div className="page-heading">
    <div>
     <p className="eyebrow">ABOUT</p>
     <h1>Always<br/>in progress<span>.</span></h1>
    </div>
   </div>

   <div className="bio-grid">

    <div className="bio-copy">

     <h2>I'm Simranpreet Kaur Boparai.</h2>

     <p>
      An Information Technology undergraduate at
      Rungta College of Engineering and Technology,
      focused on full-stack and cross-platform
      mobile development.
     </p>

     <p>
      I work with React, React Native, Node.js and MongoDB,
      building projects that connect interfaces, APIs,
      databases and deployment. I'm strengthening Java
      and DSA fundamentals alongside implementation skills.
     </p>

    </div>

    <div className="education">

     <GraduationCap size={32}/>

     <div>

      <p>B.Tech · Information Technology</p>

      <h3>
       Rungta College of Engineering and Technology
      </h3>

      <div className="education-metrics">
       <span>2023–2027</span>
       <span>CGPA 7.77/10</span>
      </div>

     </div>

    </div>

   </div>

   <section className="toolkit">

    <div className="section-top">
     <div>
      <p className="eyebrow">SKILLS</p>
      <h2>Technical toolkit.</h2>
     </div>
    </div>

    <div className="skill-lab">

     <div className="skill-tabs">

      {skillGroups.map((g,i)=>{

       const Icon=techIcons[i];

       return (
        <button
         key={g.title}
         className={i===group?'active':''}
         onClick={()=>selectGroup(i)}
        >
         <Icon size={20}/>
         <span>{g.title}</span>
         <ChevronRight size={15}/>
        </button>
       );
      })}

     </div>

     <div className="skill-field">

      <div className="skill-field-bg">

       <Universe
        mode="sphere"
        palette={
         group===0?'violet':
         group===1?'blue':'mint'
        }
        interactive={false}
       />

      </div>

      <div className="skill-content" key={group}>

       <div className="skill-emblem">
        <CurrentIcon size={33}/>
       </div>

       <h3>{skillGroups[group].title}</h3>

       <div className="interactive-skills">

        {skillGroups[group].skills.map((s,i)=>(
         <button
          key={s}
          className={picked===s?'active':''}
          style={{'--delay':i*32+'ms'}}
          onClick={()=>setPicked(s)}
          aria-pressed={picked===s}
         >
          {s}
         </button>
        ))}

       </div>

       {picked&&(
        <div className="skill-selected" role="status">
         <Check size={16}/>
         {picked} · {skillGroups[group].title}
        </div>
       )}

      </div>

     </div>

    </div>

   </section>

   <div className="credentials">

    <section>

     <h2>Certifications</h2>

     {credentials.map(([name,desc])=>(
      <div className="timeline-record" key={name}>

       <div className="timeline-node"/>

       <div>
        <h3>{name}</h3>
        <p>{desc}</p>
       </div>

      </div>
     ))}

    </section>

    <section>

     <h2>Training</h2>

     {training.map(([org,title,dates])=>(
      <div className="timeline-record" key={org}>

       <div className="timeline-node"/>

       <div>
        <h3>{title}</h3>
        <p>{org}</p>
        <small>{dates}</small>
       </div>

      </div>
     ))}

     <div className="achievement">

      <Trophy size={30}/>

      <div>
       <h3>3rd place · TruthLens</h3>
       <p>Rungta College fake news detection project competition.</p>
      </div>

     </div>

     <div className="other-achievements">

      <span>
       Shaastrarth 2025 · National-Level Technical Conference
      </span>

      <span>Hack2Skill Challenge</span>

     </div>

    </section>

   </div>

  </section>
 );
}

// CONTACT PAGE

function Contact(){

 const [subject,setSubject]=useState(
  'Software development opportunity'
 );

 const [message,setMessage]=useState('');
 const [copied,setCopied]=useState(false);

 const mail=
  'mailto:'+profile.email+
  '?subject='+encodeURIComponent(subject)+
  '&body='+encodeURIComponent(message);

 async function copy(){

  try{
   await navigator.clipboard.writeText(profile.email);
   setCopied(true);
   setTimeout(()=>setCopied(false),2200);
  }catch{
   location.href='mailto:'+profile.email;
  }

 }

 return (
  <section className="page contact-screen">

   <div className="banner">
    <Particles words={['HELLO','HIRE ME']}/>
   </div>

   <div className="contact-stage">

    <div>

     <p className="eyebrow">CONTACT</p>

     <h1>
      Let's build<br/>something<span>.</span>
     </h1>

     <p>
      Open to 2027 graduate and entry-level full-stack,
      mobile development and software engineering opportunities.
     </p>

     <div className="contact-email">

      <button className="email-button" onClick={copy}>

       {profile.email}

       {copied?<Check size={19}/>:<Copy size={19}/>}

      </button>

      <span role="status" className="copy-status">
       {copied?'Email copied':''}
      </span>

     </div>

     <div className="contact-socials">

      <Social
       url={profile.linkedin}
       Icon={Linkedin}
       label="LinkedIn"
      />

      <Social
       url={profile.github}
       Icon={Github}
       label="GitHub"
      />

      <Social
       url={'mailto:'+profile.email}
       Icon={Mail}
       label="Email"
      />

     </div>

     <div className="contact-resume">
      <ResumeDownload/>
     </div>

    </div>

   </div>

   <div className="message-panel">

    <h2>Send a message</h2>

    <p>
     Opens your email app with the message ready to send.
    </p>

    <form onSubmit={e=>{
     e.preventDefault();
     location.href=mail;
    }}>

     <label>
      Subject
      <input
       value={subject}
       required
       onChange={e=>setSubject(e.target.value)}
      />
     </label>

     <label>
      Message
      <textarea
       rows={6}
       value={message}
       required
       placeholder="Tell me about your opportunity or idea…"
       onChange={e=>setMessage(e.target.value)}
      />
     </label>

     <button className="action primary" type="submit">
      Open email <Send size={18}/>
     </button>

    </form>

   </div>

  </section>
 );
}

// UPDATED COPYRIGHT FOOTER

function Footer(){

 return (
  <footer
   style={{
    display:'flex',
    flexDirection:'column',
    alignItems:'center',
    justifyContent:'center',
    gap:'6px',
    padding:'28px 20px',
    borderTop:'1px solid var(--line)',
    background:'var(--bg)',
    color:'var(--muted)',
    textAlign:'center',
    fontSize:'13px'
   }}
  >

   <p>
    © {new Date().getFullYear()} {profile.name}.
    All rights reserved.
   </p>

   <span
    style={{
     fontSize:'11px',
     opacity:0.8
    }}
   >
    Designed &amp; developed by Simranpreet.
   </span>

  </footer>
 );
}

// QUICK NAVIGATION

function Palette({close}){

 const [query,setQuery]=useState('');
 const ref=useRef(null);

 const items=[
  ...navigation.map(([path,label])=>({path,label})),
  ...projects.map(p=>({
   path:'/work/'+p.id,
   label:p.name
  }))
 ].filter(x=>
  x.label.toLowerCase().includes(query.toLowerCase())
 );

 useEffect(()=>{
  if(ref.current&&!ref.current.open){
   ref.current.showModal();
  }

  return()=>{};
 },[]);

 function choose(path){
  close();
  go(path);
 }

 return (
  <dialog
   aria-label="Quick navigation"
   className="palette"
   ref={ref}
   onCancel={e=>{
    e.preventDefault();
    close();
   }}
   onClick={e=>{
    if(e.target===ref.current)close();
   }}
  >

   <div>

    <header>

     <Command size={21}/>

     <input
      autoFocus
      placeholder="Jump to a page or project…"
      value={query}
      onChange={e=>setQuery(e.target.value)}
      onKeyDown={e=>{
       if(e.key==='Enter'&&items[0]){
        choose(items[0].path);
       }
      }}
     />

     <button
      className="round-button"
      aria-label="Close search"
      onClick={close}
     >
      <X size={18}/>
     </button>

    </header>

    <div className="palette-results">

     {items.map(item=>(
      <button
       key={item.path}
       onClick={()=>choose(item.path)}
      >
       {item.label}
       <ArrowUpRight size={16}/>
      </button>
     ))}

     {!items.length&&<p>No matching pages.</p>}

    </div>

   </div>

  </dialog>
 );
}

// INTRO ANIMATION

function Intro(){

 const [show,setShow]=useState(()=>{
  try{
   return (
    !sessionStorage.getItem('intro-seen') &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
   );
  }catch{
   return false;
  }
 });

 useEffect(()=>{

  if(!show)return;

  const end=()=>{
   try{
    sessionStorage.setItem('intro-seen','1');
   }catch{}

   setShow(false);
  };

  const t=setTimeout(end,5200);

  addEventListener('keydown',end);

  return()=>{
   clearTimeout(t);
   removeEventListener('keydown',end);
  };

 },[show]);

 if(!show)return null;

 return (
  <div
   className="intro"
   onClick={()=>{
    try{
     sessionStorage.setItem('intro-seen','1');
    }catch{}

    setShow(false);
   }}
  >

   <p>Simranpreet Kaur Boparai</p>
   <p>presents</p>
   <p>Web. Mobile. AI.</p>

   <button type="button">
    Skip intro
   </button>

  </div>
 );
}

// MAIN APPLICATION

export default function App(){

 const route=useRoute();

 const [theme,setTheme]=useState(
  ()=>localStorage.getItem('portfolio-theme')||'dark'
 );

 const [palette,setPalette]=useState(false);
 const [progress,setProgress]=useState(0);

 // Theme persistence
 useEffect(()=>{
  document.documentElement.dataset.theme=theme;
  localStorage.setItem('portfolio-theme',theme);
 },[theme]);

 // Ctrl + K quick navigation
 useEffect(()=>{

  const handler=e=>{

   if(
    (e.ctrlKey||e.metaKey)&&
    e.key.toLowerCase()==='k'
   ){
    e.preventDefault();
    setPalette(v=>!v);
   }

  };

  window.addEventListener('keydown',handler);

  return()=>window.removeEventListener('keydown',handler);

 },[]);

 // Scroll progress
 useEffect(()=>{

  const fn=()=>{

   const total=
    document.documentElement.scrollHeight-innerHeight;

   setProgress(
    total>0?scrollY/total*100:0
   );

  };

  fn();

  window.addEventListener('scroll',fn,{passive:true});
  window.addEventListener('resize',fn);

  return()=>{
   window.removeEventListener('scroll',fn);
   window.removeEventListener('resize',fn);
  };

 },[route]);

 // Page titles
 useEffect(()=>{

  const name=
   route.startsWith('/work/')?
    projects.find(p=>route.endsWith('/'+p.id))?.name:
   route==='/work'?'Projects':
   route==='/about'?'About':
   route==='/contact'?'Contact':
   'Developer Portfolio';

  document.title=
   name+' — Simranpreet Kaur Boparai';

 },[route]);

 // Interactive project card animations
 useEffect(()=>{

  if(
   matchMedia(
    '(prefers-reduced-motion: reduce), (hover: none)'
   ).matches
  )return;

  let card;

  const reset=()=>{
   if(card){
    card.style.transform='';
    card=null;
   }
  };

  const move=e=>{

   const next=e.target.closest?.(
    '.home-project,.grid-project'
   );

   if(next!==card)reset();
   if(!next)return;

   card=next;

   const r=card.getBoundingClientRect();

   const x=(e.clientX-r.left)/r.width-.5;
   const y=(e.clientY-r.top)/r.height-.5;

   card.style.transform=
    `perspective(900px) rotateX(${-y*7}deg) rotateY(${x*7}deg)`;

  };

  addEventListener('pointermove',move);

  return()=>{
   removeEventListener('pointermove',move);
   reset();
  };

 },[]);

 // Mouse-following light effect
 useEffect(()=>{

  const light=e=>{

   const s=document.documentElement.style;

   s.setProperty('--mx',e.clientX+'px');
   s.setProperty('--my',e.clientY+'px');

  };

  addEventListener('pointermove',light);

  return()=>removeEventListener('pointermove',light);

 },[]);

 const p=route.startsWith('/work/')?
  projects.find(p=>route==='/work/'+p.id):
  null;

 return (
  <>

   <a
    className="skip-link"
    href="#page-content"
    onClick={e=>{
     e.preventDefault();
     document.getElementById('page-content')?.focus();
    }}
   >
    Skip to content
   </a>

   <div
    className="scroll-progress"
    style={{width:progress+'%'}}
   />

   <Intro/>

   <div className="film" aria-hidden="true"/>

   <Header
    route={route}
    theme={theme}
    setTheme={setTheme}
   />

   <button
    className="command-button"
    onClick={()=>setPalette(true)}
    aria-label="Open quick navigation"
   >
    <Command size={16}/>
    <span>Quick navigation</span>
    <kbd>Ctrl K</kbd>
   </button>

   <main
    id="page-content"
    tabIndex={-1}
    key={route}
    className="page-transition"
   >

    {route==='/'?<Home/>:
     route==='/work'?<Work/>:
     p?<CaseStudy p={p} key={p.id}/>:
     route==='/about'?<About/>:
     route==='/contact'?<Contact/>:
     (
      <section className="page">
       <h1>Page not found.</h1>
       <Action to="/">Back home</Action>
      </section>
     )
    }

   </main>

  function Footer() {
  return (
    <footer
      style={{
        padding: "28px 20px",
        textAlign: "center",
        borderTop: "1px solid var(--line)",
        background: "var(--bg)",
        color: "var(--muted)",
        fontSize: "13px",
      }}
    >
      <p>
        © {new Date().getFullYear()} Simranpreet Kaur Boparai.
        All rights reserved.
      </p>
    </footer>
  );
}