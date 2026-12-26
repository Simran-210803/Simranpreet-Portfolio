const publicURL = (value) => {
  try { const url=new URL(value);return url.protocol==='https:'||url.protocol==='http:'?url.href:''; } catch { return ''; }
};
export const profile={
 name:'Simranpreet Kaur Boparai',
 shortName:'Simranpreet',
 role:'Full Stack & Mobile Application Developer',
 email:'simranpreet4248@gmail.com',
 github:'https://github.com/Simran-210803',
 linkedin:'https://www.linkedin.com/in/simranpreet-kaur-boparai-a605b1355/',
 location:'Bhilai, Chhattisgarh, India',
 resumeURL:'/resume.pdf',
 resumeFilename:'Simranpreet-Kaur-Boparai-Resume.pdf',
 education:{degree:'B.Tech in Information Technology',college:'Rungta College of Engineering and Technology',period:'2023–2027',cgpa:'7.77'},
};
export const projects=[
 {id:'trafficx',name:'TrafficX AI',type:'Full stack · Computer vision',categories:['Web','AI'],color:'#a3f1de',index:'01',repo:profile.github+'/TrafficX-AI',live:publicURL(import.meta.env.VITE_TRAFFICX_URL || 'https://traffic-x-ai.vercel.app/'),
  summary:'Turning video into reviewed, evidence-backed traffic violation records.',
  description:'A MERN-based academic team prototype for monitoring traffic video, interpreting potential violations and supporting evidence-based human review. My contribution included dashboard workflows for camera controls, violation review and real-time frontend–backend communication.',
  stack:['React.js','Node.js','Express.js','MongoDB Atlas','Socket.IO','TensorFlow.js'],
  features:['Multi-camera monitoring, camera controls and traffic analytics','Browser-side vehicle detection and seven rule-based violation interpreters','Socket.IO alerts, evidence review, role-based access and SHA-256 tamper-evident hash chaining','Team project scope: 22 automated tests and 39 documented API calls'],
  flow:['Video sources','Browser detection','REST + realtime API','MongoDB records','Officer review'],
  limits:'Detection requires the browser dashboard; accuracy on real footage has not been independently measured. Helmet detection and low-resolution plate OCR have limitations. The hash chain is tamper-evident, not tamper-proof.',
  role:'Team academic project · full-stack workflows',kind:'traffic'},
 {id:'meemos',name:'Meemos',type:'Mobile & web · Creative ecosystem',categories:['Mobile','Web'],color:'#d5b4ff',index:'02',repo:profile.github+'/Meemos',live:publicURL(import.meta.env.VITE_MEEMOS_URL || 'https://meemos-web.vercel.app/'),
  summary:'A shared space for creatives, portfolios and collaboration opportunities.',
  description:'A cross-platform Expo and React Native prototype for the performing arts and film community, with professional portfolios, artist discovery, opportunities and collaboration. It uses a shared REST API backend and AI-assisted discovery.',
  stack:['React Native','Expo','TypeScript','Node.js','Express.js','MongoDB','Gemini API'],
  features:['Artist profiles, professional portfolios, opportunity discovery and collaboration workflows','Shared REST APIs, JWT authentication, database integration, search filters and role-based moderation','Gemini API integration for intelligent search, personalized recommendations, listing summarization and AI-assisted opportunity discovery'],
  flow:['Expo app / web','Application APIs','Shared database','Creative discovery'],
  limits:'A portfolio prototype; community growth, real-world opportunity coverage and app-store publication have not been verified.',
  role:'Personal project · cross-platform development',kind:'mobile'},
 {id:'invigilo',name:'Invigilo AI',type:'Full stack · Assessment technology',categories:['Web','AI'],color:'#a4c3ff',index:'04',repo:profile.github+'/Invigilo-AI',live:publicURL(import.meta.env.VITE_INVIGILO_URL || 'https://invigilo-ai-alpha.vercel.app/'),
  summary:'A privacy-conscious assessment workspace with optional AI observations.',
  description:'A MERN examination platform with timed MCQs, administrator management, role-based access, database-backed results and browser-side monitoring. Camera images are processed locally; observation labels are reviewed by humans.',
  stack:['React','Node.js','Express','MongoDB','TensorFlow.js','Socket.IO'],
  features:['Student and admin accounts, exam authoring and saved answers','Server-side time limits, grading and result history','Opt-in face/phone observations and real-time review dashboard'],
  flow:['Student assessment','Browser AI','JWT-protected API','MongoDB attempts','Human review'],
  limits:'Browser-reported observations can be inaccurate or manipulated. This is not a validated high-stakes exam enforcement system.',
  role:'Personal prototype · full-stack development',kind:'exam'},
 {id:'healthguard',name:'HealthGuard Nexus',type:'Full stack · AI-assisted healthcare',categories:['Web','AI'],color:'#f4b6a9',index:'03',repo:profile.github+'/HealthGuard-Nexus',live:publicURL(import.meta.env.VITE_HEALTHGUARD_URL || 'https://health-guard-nexus.vercel.app/'),
  summary:'Conversational symptom assessment and accessible preliminary health guidance.',
  description:'A MERN healthcare application prototype connecting role-based citizen, hospital and administrator portals. It provides multilingual symptom matching, rule-based risk assessment, non-diagnostic guidance and healthcare facility discovery.',
  stack:['React.js','Node.js','Express.js','MongoDB','JWT','Leaflet','PWA'],
  features:['Role-based citizen, hospital and administrator portals with JWT authentication and REST APIs','Multilingual symptom matching, rule-based risk assessment and location-based healthcare facility discovery','Hospital resource management, outbreak visualization and emergency contact management','SOS dialer and messaging links, plus PWA caching'],
  flow:['Web interface','User input','Backend APIs','Database','Guidance interface'],
  limits:'A non-diagnostic prototype, not a medical device or substitute for professional care. SOS dialer and messaging links do not establish guaranteed dispatch or emergency response.',
  role:'Personal project · full-stack development',kind:'health'}
].sort((a,b)=>a.index.localeCompare(b.index));
export const skillGroups=[
 {title:'Frontend & mobile',skills:['JavaScript','HTML','CSS','React.js','React Native','Expo']},
 {title:'Backend & database',skills:['Node.js','Express.js','MongoDB Atlas','REST APIs','JWT','bcrypt','Role-Based Access Control','Socket.IO']},
 {title:'Tools & fundamentals',skills:['Git','GitHub','VS Code','Postman','Vercel','Render','Java','DSA','OOP','DBMS','OS','Computer Networks']},
];
export const credentials=[
 ['Coding Spoon','MERN Full Stack Development; React Native & Mobile App Development'],
 ['Oracle','Generative AI Professional; OCI AI Foundations Associate; OCI Foundations Associate'],
 ['Gemini Academy','Generative AI Certifications'],
 ['Hacktoberfest','Open Source Badge'],
];
export const training=[
 ['AICTE EduSkills · Google for Developers','AI/ML virtual training','Jul–Sep 2025'],
 ['Jyesta Corporate Entity','Full-stack web development training','Aug–Oct 2025'],
];
