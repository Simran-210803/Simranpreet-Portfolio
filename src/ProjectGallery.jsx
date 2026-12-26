import {useEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,Maximize2,X} from 'lucide-react';
import './project-gallery.css';

const shots={
 trafficx:[['trafficx-dashboard','Camera dashboard'],['trafficx-map-final','Congestion map'],['trafficx-violations','Violation review'],['trafficx-analytics-final','Traffic analytics'],['trafficx-login','Secure login and demo']],
 meemos:[['meemos-home','Creative dashboard · sample listings'],['meemos-explore','Opportunity explorer'],['meemos-profile','Artist profile'],['meemos-login','Sign in']],
 healthguard:[['healthguard-login','Clinical welcome and registration'],['healthguard-citizen-dashboard','Citizen health assistant'],['healthguard-hospital','Hospital portal · sample data'],['healthguard-public-health','Public-health portal · sample data'],['healthguard-finder','Facility finder · prototype data'],['healthguard-outbreak','Community reporting form']],
 invigilo:[['invigilo-student-dashboard','Student assessment workspace'],['invigilo-login','Student registration and sign in'],['invigilo-results','Results history · new account']]
};
export const screenshotCovers={healthguard:'/screenshots/healthguard-login.webp',invigilo:'/screenshots/invigilo-student-dashboard.webp'};
const shotURL=(file)=>'/screenshots/'+file+'.webp';

export default function ProjectGallery({project}){
 const items=shots[project.id]||[];
 const [index,setIndex]=useState(0),[expanded,setExpanded]=useState(false);
 const ref=useRef(null),trigger=useRef(null);
 const active=items[index];
 const move=(delta)=>setIndex(i=>(i+delta+items.length)%items.length);
 useEffect(()=>{if(expanded&&ref.current&&!ref.current.open)ref.current.showModal();},[expanded]);
 function close(){setExpanded(false);trigger.current?.focus()}
 function keyboard(e){if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}
 if(!active)return null;
 return <section className="live-gallery" aria-label={`${project.name} screenshots`} onKeyDown={keyboard}>
  <div className="live-gallery-head"><div><p className="live-gallery-kicker">Application walkthrough</p><h2>See it in action.</h2><p>Actual screenshots from the deployed web application; sample data and fictional test accounts where applicable.</p></div><span>{index+1} / {items.length}</span></div>
  <div className="live-gallery-frame"><div className="live-gallery-bar"><div className="live-gallery-dots" aria-hidden="true"><i/><i/><i/></div><span>{project.name}</span><button ref={trigger} onClick={()=>setExpanded(true)} aria-label="Enlarge screenshot"><Maximize2 size={17}/></button></div>
   <button className="live-gallery-image" onClick={()=>setExpanded(true)} aria-label={`Enlarge ${active[1]}`}><img src={shotURL(active[0])} alt={`${project.name}: ${active[1]}`} loading="lazy" decoding="async"/></button>
   <div className="live-gallery-controls"><button onClick={()=>move(-1)} aria-label="Previous screenshot"><ChevronLeft size={20}/></button><span aria-live="polite">{active[1]}</span><button onClick={()=>move(1)} aria-label="Next screenshot"><ChevronRight size={20}/></button></div>
  </div>
  <div className="live-gallery-thumbs" aria-label="Choose screenshot">{items.map(([file,label],i)=><button key={file} className={i===index?'selected':''} aria-pressed={i===index} onClick={()=>setIndex(i)}><img src={shotURL(file)} alt="" loading="lazy"/><span>{label}</span></button>)}</div>
  {expanded&&<dialog className="live-gallery-modal" ref={ref} aria-label={`${project.name}: expanded screenshot`} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===ref.current)close()}}><div className="live-gallery-modal-inner"><div className="live-gallery-controls"><strong>{active[1]}</strong><button autoFocus aria-label="Close screenshot" onClick={close}><X size={23}/></button></div><img src={shotURL(active[0])} alt={`${project.name}: ${active[1]}`}/><div className="live-gallery-controls"><button onClick={()=>move(-1)} aria-label="Previous screenshot"><ChevronLeft size={22}/></button><span>{index+1} / {items.length}</span><button onClick={()=>move(1)} aria-label="Next screenshot"><ChevronRight size={22}/></button></div></div></dialog>}
 </section>
}
