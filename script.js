/* =====================================================
   L. KARTHIKA — PORTFOLIO SCRIPT
   Full Add / Edit / Delete for every section
   All data in localStorage — persists across sessions
   ===================================================== */

// ============================================================
// DEFAULT DATA — edit this to set your initial content
// ============================================================
const DEFAULT_DATA = {
  skills: [
    { id: 1, name: "HTML",                icon: "🌐", pct: 88 },
    { id: 2, name: "CSS",                 icon: "🎨", pct: 82 },
    { id: 3, name: "JavaScript",          icon: "⚡", pct: 75 },
    { id: 4, name: "C Programming",       icon: "💻", pct: 80 },
    { id: 5, name: "C++",                 icon: "⚙️", pct: 72 },
    { id: 6, name: "Python",              icon: "🐍", pct: 70 },
    { id: 7, name: "Java",                icon: "☕", pct: 68 },
    { id: 8, name: "Embedded C",          icon: "🔌", pct: 60 },
    { id: 9, name: "GIS",                 icon: "🗺️", pct: 78 },
    { id:10, name: "Remote Sensing",      icon: "🛰️", pct: 72 },
    { id:11, name: "Google Earth Engine", icon: "🌍", pct: 68 },
    { id:12, name: "QGIS",               icon: "📍", pct: 70 },
    { id:13, name: "Data Analysis",       icon: "📊", pct: 65 },
  ],
  softSkills: [
    { id: 1, name: "Problem Solving",  icon: "fas fa-puzzle-piece", desc: "Analytical approach to complex challenges" },
    { id: 2, name: "Teamwork",         icon: "fas fa-users",        desc: "Collaborative mindset in group projects" },
    { id: 3, name: "Communication",    icon: "fas fa-comments",     desc: "Clear and effective technical communication" },
    { id: 4, name: "Adaptability",     icon: "fas fa-sync-alt",     desc: "Quick learner across new technologies" },
    { id: 5, name: "Leadership",       icon: "fas fa-star",         desc: "Guiding teams toward shared goals" },
    { id: 6, name: "Time Management",  icon: "fas fa-clock",        desc: "Balancing academics, projects & internships" },
  ],
  education: [
    { id: 1, year: "2024 – 2028", school: "National Engineering College", degree: "B.E. Computer Science & Engineering", location: "Kovilpatti, Tamil Nadu", badge: "CGPA: 8.61" },
    { id: 2, year: "2022 – 2024", school: "Higher Secondary Education",   degree: "Class XII — Science Stream (PCM + CS)", location: "Tamil Nadu", badge: "Add your % here" },
    { id: 3, year: "Up to 2022",  school: "School Education",             degree: "Class X — SSLC", location: "Tamil Nadu", badge: "Add your % here" },
  ],
  projects: [
    { id: 1, name: "Blockchain-based Certificate Verification System",  desc: "Decentralized system to issue and verify academic certificates using blockchain, preventing fraud.",                                     tech: "Blockchain, HTML, CSS, JavaScript", icon: "🔗", github: "https://github.com/karthiga32007-star", demo: "" },
    { id: 2, name: "MedChain — Patient-Controlled Medical Record System", desc: "Patient-controlled interoperable medical record system for affordable healthcare using blockchain.",                                    tech: "Blockchain, HTML, CSS, JavaScript", icon: "🏥", github: "https://github.com/karthiga32007-star", demo: "" },
    { id: 3, name: "Geospatial Mapathon — Tirunelveli Road Damage",    desc: "Remote sensing analysis of road damage using satellite imagery and GIS tools. Notable Participant in FOSSEE 2024.",                    tech: "QGIS, Remote Sensing, Google Earth Engine", icon: "🛰️", github: "https://github.com/karthiga32007-star", demo: "" },
    { id: 4, name: "Student Internship Progress Management System",    desc: "Web-based system to track and manage student internship progress and performance for colleges.",                                        tech: "HTML, CSS, JavaScript", icon: "📋", github: "https://github.com/karthiga32007-star", demo: "" },
    { id: 5, name: "Smart Parking Management System",                  desc: "Intelligent parking slot system showing real-time availability with booking functionality.",                                          tech: "HTML, CSS, JavaScript", icon: "🅿️", github: "https://github.com/karthiga32007-star", demo: "" },
    { id: 6, name: "Portfolio Weather App",                            desc: "Real-time weather application with location search and 7-day forecast using weather APIs.",                                          tech: "HTML, CSS, JavaScript, API", icon: "🌤️", github: "https://github.com/karthiga32007-star", demo: "" },
    { id: 7, name: "Online Quiz Application",                          desc: "Interactive quiz platform with timer, score tracking, multiple categories and leaderboard.",                                          tech: "HTML, CSS, JavaScript", icon: "📝", github: "https://github.com/karthiga32007-star", demo: "" },
    { id: 8, name: "Stopwatch Website",                                desc: "Fully functional stopwatch with start, stop, lap, and reset features built with pure HTML/CSS/JS.",                                  tech: "HTML, CSS, JavaScript", icon: "⏱️", github: "https://github.com/karthiga32007-star", demo: "" },
    { id: 9, name: "Tic Tac Toe Game",                                 desc: "Classic two-player Tic Tac Toe with win detection, draw detection and restart functionality.",                                       tech: "HTML, CSS, JavaScript", icon: "⭕", github: "https://github.com/karthiga32007-star", demo: "" },
    { id:10, name: "Responsive Landing Page",                          desc: "A fully responsive and modern landing page built with HTML and CSS showcasing UI/UX design skills.", tech: "HTML, CSS", icon: "📄", github: "https://github.com/karthiga32007-star", demo: "" },
  ],
  internships: [
    { id: 1, company: "Prodigy InfoTech", role: "Web Development Intern", duration: "2024 — Completed", desc: "Completed a hands-on internship focused on web development. Built responsive web pages, implemented JavaScript functionality, and delivered multiple mini-projects.", tech: "HTML, CSS, JavaScript", icon: "fas fa-laptop-code", cert: "" },
    { id: 2, company: "FOSSEE Geospatial Mapathon", role: "Notable Participant", duration: "2024", desc: "Participated in the FOSSEE Geospatial Mapathon and was recognized as a Notable Participant. Analyzed road damage in Tirunelveli using remote sensing and GIS tools.", tech: "QGIS, Remote Sensing, GIS, Satellite Imagery", icon: "fas fa-map", cert: "" },
  ],
  certifications: [
    { id: 1, name: "Prodigy InfoTech Internship Certificate",         issuer: "Prodigy InfoTech",    date: "2024", icon: "fas fa-certificate", link: "" },
    { id: 2, name: "FOSSEE Geospatial Mapathon — Notable Participant", issuer: "FOSSEE, IIT Bombay", date: "2024", icon: "fas fa-award",       link: "" },
    { id: 3, name: "NPTEL Course (Add course name)",                   issuer: "NPTEL",              date: "---",  icon: "fas fa-graduation-cap", link: "" },
  ],
  achievements: [
    { id: 1, icon: "fas fa-trophy",   title: "Notable Participant — FOSSEE Geospatial Mapathon", desc: "Recognized by IIT Bombay for GIS-based road damage analysis in Tirunelveli.", year: "2024" },
    { id: 2, icon: "fas fa-briefcase", title: "Internship Completion — Prodigy InfoTech",        desc: "Successfully completed a web development internship delivering multiple projects.", year: "2024" },
    { id: 3, icon: "fas fa-star",      title: "CGPA 8.61 — National Engineering College",        desc: "Maintaining a strong academic record in B.E. Computer Science & Engineering.",    year: "2024–2028" },
  ],
  learning: [
    { id: 1, icon: "🤖", title: "Machine Learning",       desc: "Exploring ML fundamentals, scikit-learn, and real-world datasets.",       status: "planned" },
    { id: 2, icon: "☁️", title: "Cloud Computing (AWS)",  desc: "Learning AWS fundamentals and cloud deployment strategies.",              status: "planned" },
    { id: 3, icon: "⚛️", title: "React.js",              desc: "Building dynamic UIs with React, hooks and component architecture.",       status: "inprogress" },
    { id: 4, icon: "🗄️", title: "Database (SQL & NoSQL)", desc: "MySQL, MongoDB and database design for full-stack projects.",             status: "inprogress" },
    { id: 5, icon: "🛰️", title: "Advanced GIS",           desc: "Deep-dive into satellite imagery analysis and spatial data processing.", status: "inprogress" },
    { id: 6, icon: "🔗", title: "Blockchain Development",  desc: "Solidity, smart contracts and Ethereum development.",                    status: "planned" },
  ],
};

// ============================================================
// DATA STORAGE — localStorage so edits persist
// ============================================================
function loadData() {
  try {
    const saved = localStorage.getItem('karthika_portfolio_v2');
    return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(DEFAULT_DATA));
  } catch { return JSON.parse(JSON.stringify(DEFAULT_DATA)); }
}
function saveData() {
  localStorage.setItem('karthika_portfolio_v2', JSON.stringify(DATA));
  showToast('Changes saved!');
}
function nextId(arr) { return arr.length ? Math.max(...arr.map(x => x.id)) + 1 : 1; }

let DATA = loadData();
let editMode = false;
let modalType = null;
let modalEditId = null;

// ============================================================
// BOOT
// ============================================================
window.addEventListener('DOMContentLoaded', () => {
  if (typeof RESUME_DATA !== 'undefined') {
    const frame = document.getElementById('resume-frame');
    const dl    = document.getElementById('res-dl');
    const open  = document.getElementById('res-open');
    const hero  = document.getElementById('hero-resume-btn');
    if (frame) frame.src  = RESUME_DATA;
    if (dl)    dl.href    = RESUME_DATA;
    if (open)  open.href  = RESUME_DATA;
    if (hero)  hero.href  = RESUME_DATA;
  }
  initAll();
});

function initAll() {
  initParticles();
  initNavbar();
  initTyping();
  renderAll();
  initObserver();
  initCounters();
  initSkillTabs();
  initEditMode();
  initContactForm();
  initBackTop();
}

function renderAll() {
  renderSkills();
  renderSoftSkills();
  renderEducation();
  renderProjects();
  renderInternships();
  renderCerts();
  renderAchievements();
  renderLearning();
}

// ============================================================
// PARTICLES
// ============================================================
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, pts = [];
  const resize = () => { W = canvas.width = innerWidth; H = canvas.height = innerHeight; };
  resize();
  window.addEventListener('resize', resize);
  class P {
    constructor() { this.reset(); }
    reset() { this.x=Math.random()*W; this.y=Math.random()*H; this.r=Math.random()*1.2+.3; this.vx=(Math.random()-.5)*.28; this.vy=(Math.random()-.5)*.28; this.a=Math.random()*.45+.08; }
    step() { this.x+=this.vx; this.y+=this.vy; if(this.x<0||this.x>W||this.y<0||this.y>H) this.reset(); }
    draw() { ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.fillStyle=`rgba(212,160,23,${this.a})`; ctx.fill(); }
  }
  for(let i=0;i<80;i++) pts.push(new P());
  (function loop() {
    ctx.clearRect(0,0,W,H);
    pts.forEach(p=>{ p.step(); p.draw(); });
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++) {
      const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);
      if(d<120){ ctx.beginPath(); ctx.strokeStyle=`rgba(212,160,23,${.07*(1-d/120)})`; ctx.lineWidth=.5; ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y); ctx.stroke(); }
    }
    requestAnimationFrame(loop);
  })();
}

// ============================================================
// NAVBAR
// ============================================================
function initNavbar() {
  const nb = document.getElementById('navbar');
  const tog = document.getElementById('nav-toggle');
  const lnk = document.getElementById('nav-links');
  window.addEventListener('scroll', () => { nb.classList.toggle('scrolled', scrollY>40); updateActiveLink(); });
  tog.addEventListener('click', () => { tog.classList.toggle('open'); lnk.classList.toggle('open'); });
  lnk.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { tog.classList.remove('open'); lnk.classList.remove('open'); }));
}
function updateActiveLink() {
  const secs = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');
  let cur = '';
  secs.forEach(s => { if(scrollY >= s.offsetTop-110) cur=s.id; });
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href')==='#'+cur));
}

// ============================================================
// TYPING
// ============================================================
function initTyping() {
  const el = document.getElementById('typing-text');
  const roles = ['CSE Student','GIS Enthusiast','Web Developer','Future Software Engineer','Blockchain Explorer'];
  let ri=0,ci=0,del=false;
  (function tick() {
    const w = roles[ri];
    if(!del){ el.textContent=w.slice(0,++ci); if(ci===w.length){ del=true; setTimeout(tick,1900); return; } }
    else { el.textContent=w.slice(0,--ci); if(ci===0){ del=false; ri=(ri+1)%roles.length; } }
    setTimeout(tick,del?52:90);
  })();
}

// ============================================================
// RENDER — SKILLS
// ============================================================
function renderSkills() {
  const g = document.getElementById('skills-grid');
  if(!g) return;
  g.innerHTML = '';
  DATA.skills.forEach((sk,i) => {
    const c = document.createElement('div');
    c.className = 'skill-card';
    c.style.transitionDelay = `${i*50}ms`;
    c.innerHTML = `
      <div class="item-controls">
        <button class="ic-btn ic-edit" onclick="openEditModal('skill',${sk.id})"><i class="fas fa-pen"></i></button>
        <button class="ic-btn ic-delete" onclick="deleteItem('skill',${sk.id})"><i class="fas fa-trash"></i></button>
      </div>
      <div class="sk-icon">${sk.icon}</div>
      <div class="sk-name">${sk.name}</div>
      <div class="sk-bar-bg"><div class="sk-bar-fill" data-pct="${sk.pct}"></div></div>
      <div class="sk-pct">${sk.pct}%</div>`;
    g.appendChild(c);
  });
  reObserve();
}

// ============================================================
// RENDER — SOFT SKILLS
// ============================================================
function renderSoftSkills() {
  const g = document.getElementById('soft-grid');
  if(!g) return;
  g.innerHTML = '';
  DATA.softSkills.forEach((sk,i) => {
    const c = document.createElement('div');
    c.className = 'soft-card';
    c.style.transitionDelay = `${i*60}ms`;
    c.innerHTML = `
      <div class="item-controls">
        <button class="ic-btn ic-edit" onclick="openEditModal('soft',${sk.id})"><i class="fas fa-pen"></i></button>
        <button class="ic-btn ic-delete" onclick="deleteItem('soft',${sk.id})"><i class="fas fa-trash"></i></button>
      </div>
      <div class="sft-icon"><i class="${sk.icon}"></i></div>
      <div><div class="sft-name">${sk.name}</div><div class="sft-desc">${sk.desc}</div></div>`;
    g.appendChild(c);
  });
  reObserve();
}

// ============================================================
// RENDER — EDUCATION
// ============================================================
function renderEducation() {
  const tl = document.getElementById('edu-timeline');
  if(!tl) return;
  tl.innerHTML = '';
  DATA.education.forEach((ed,i) => {
    const div = document.createElement('div');
    div.className = 'tl-item';
    div.style.transitionDelay = `${i*100}ms`;
    div.innerHTML = `
      <div class="tl-dot"></div>
      <div class="tl-card" style="position:relative">
        <div class="item-controls">
          <button class="ic-btn ic-edit" onclick="openEditModal('education',${ed.id})"><i class="fas fa-pen"></i></button>
          <button class="ic-btn ic-delete" onclick="deleteItem('education',${ed.id})"><i class="fas fa-trash"></i></button>
        </div>
        <div class="tl-year">${ed.year}</div>
        <div class="tl-school">${ed.school}</div>
        <div class="tl-degree">${ed.degree}</div>
        <div class="tl-degree" style="font-size:.78rem;margin-top:3px;color:var(--dim)">${ed.location}</div>
        <span class="tl-badge">${ed.badge}</span>
      </div>`;
    tl.appendChild(div);
  });
  reObserve();
}

// ============================================================
// RENDER — PROJECTS
// ============================================================
function renderProjects() {
  const g = document.getElementById('proj-grid');
  if(!g) return;
  g.innerHTML = '';
  DATA.projects.forEach((p,i) => {
    const chips = p.tech.split(',').map(t=>`<span class="tc">${t.trim()}</span>`).join('');
    const c = document.createElement('div');
    c.className = 'proj-card';
    c.style.transitionDelay = `${i*60}ms`;
    c.innerHTML = `
      <div class="item-controls">
        <button class="ic-btn ic-edit" onclick="openEditModal('project',${p.id})"><i class="fas fa-pen"></i></button>
        <button class="ic-btn ic-delete" onclick="deleteItem('project',${p.id})"><i class="fas fa-trash"></i></button>
      </div>
      <div class="proj-thumb"><span style="position:relative;z-index:1">${p.icon}</span></div>
      <div class="proj-body">
        <div class="proj-chips">${chips}</div>
        <div class="proj-name">${p.name}</div>
        <div class="proj-desc">${p.desc}</div>
        <div class="proj-links">
          ${p.github ? `<a href="${p.github}" target="_blank" class="pl"><i class="fab fa-github"></i> Code</a>` : ''}
          ${p.demo   ? `<a href="${p.demo}"   target="_blank" class="pl"><i class="fas fa-external-link-alt"></i> Live</a>` : ''}
        </div>
      </div>`;
    g.appendChild(c);
  });
  reObserve();
}

// ============================================================
// RENDER — INTERNSHIPS
// ============================================================
function renderInternships() {
  const g = document.getElementById('exp-list');
  if(!g) return;
  g.innerHTML = '';
  DATA.internships.forEach((it,i) => {
    const chips = it.tech.split(',').map(t=>`<span class="tc">${t.trim()}</span>`).join('');
    const c = document.createElement('div');
    c.className = 'exp-card glass';
    c.style.transitionDelay = `${i*100}ms`;
    c.innerHTML = `
      <div class="item-controls">
        <button class="ic-btn ic-edit" onclick="openEditModal('internship',${it.id})"><i class="fas fa-pen"></i></button>
        <button class="ic-btn ic-delete" onclick="deleteItem('internship',${it.id})"><i class="fas fa-trash"></i></button>
      </div>
      <div class="exp-logo"><i class="${it.icon}"></i></div>
      <div>
        <div class="exp-company">${it.company}</div>
        <div class="exp-role">${it.role}</div>
        <div class="exp-dur"><i class="fas fa-calendar-alt" style="margin-right:5px"></i>${it.duration}</div>
        <div class="exp-desc">${it.desc}</div>
        <div class="exp-chips">${chips}</div>
        ${it.cert ? `<a href="${it.cert}" target="_blank" class="pl" style="margin-top:12px;display:inline-flex"><i class="fas fa-certificate"></i> Certificate</a>` : ''}
      </div>`;
    g.appendChild(c);
  });
  reObserve();
}

// ============================================================
// RENDER — CERTIFICATIONS
// ============================================================
function renderCerts() {
  const g = document.getElementById('cert-grid');
  if(!g) return;
  g.innerHTML = '';
  DATA.certifications.forEach((cert,i) => {
    const c = document.createElement('div');
    c.className = 'cert-card';
    c.style.transitionDelay = `${i*60}ms`;
    c.innerHTML = `
      <div class="item-controls">
        <button class="ic-btn ic-edit" onclick="openEditModal('cert',${cert.id})"><i class="fas fa-pen"></i></button>
        <button class="ic-btn ic-delete" onclick="deleteItem('cert',${cert.id})"><i class="fas fa-trash"></i></button>
      </div>
      <div class="cert-icon-wrap"><i class="${cert.icon}"></i></div>
      <div>
        <div class="cert-name">${cert.name}</div>
        <div class="cert-issuer">${cert.issuer}</div>
        <div class="cert-date">${cert.date}</div>
        ${cert.link ? `<a href="${cert.link}" target="_blank" class="cert-link"><i class="fas fa-external-link-alt"></i> View</a>` : ''}
      </div>`;
    g.appendChild(c);
  });
  reObserve();
}

// ============================================================
// RENDER — ACHIEVEMENTS
// ============================================================
function renderAchievements() {
  const row = document.getElementById('counters-row');
  if(row) {
    row.innerHTML = '';
    [
      { num:DATA.projects.length, suf:'+', lbl:'Projects' },
      { num:'8.61', suf:'', lbl:'CGPA' },
      { num:DATA.internships.length, suf:'+', lbl:'Internships' },
      { num:DATA.certifications.length, suf:'+', lbl:'Certificates' },
    ].forEach(c => {
      const el = document.createElement('div');
      el.className = 'ctr-item';
      el.innerHTML = `<span class="ctr-num" data-target="${c.num}" data-suffix="${c.suf}">${c.num}${c.suf}</span><span class="ctr-lbl">${c.lbl}</span>`;
      row.appendChild(el);
    });
  }
  const g = document.getElementById('ach-grid');
  if(!g) return;
  g.innerHTML = '';
  DATA.achievements.forEach((a,i) => {
    const c = document.createElement('div');
    c.className = 'ach-card';
    c.style.transitionDelay = `${i*60}ms`;
    c.innerHTML = `
      <div class="item-controls">
        <button class="ic-btn ic-edit" onclick="openEditModal('achievement',${a.id})"><i class="fas fa-pen"></i></button>
        <button class="ic-btn ic-delete" onclick="deleteItem('achievement',${a.id})"><i class="fas fa-trash"></i></button>
      </div>
      <div class="ach-icon"><i class="${a.icon}"></i></div>
      <div class="ach-title">${a.title}</div>
      <div class="ach-desc">${a.desc}</div>
      <span class="ach-year">${a.year}</span>`;
    g.appendChild(c);
  });
  reObserve();
}

// ============================================================
// RENDER — LEARNING
// ============================================================
function renderLearning() {
  const g = document.getElementById('learn-grid');
  if(!g) return;
  g.innerHTML = '';
  DATA.learning.forEach((it,i) => {
    const lbl = {planned:'Planned',inprogress:'In Progress',done:'Completed'}[it.status]||it.status;
    const c = document.createElement('div');
    c.className = 'learn-card fade-up';
    c.style.transitionDelay = `${i*60}ms`;
    c.innerHTML = `
      <div class="item-controls" style="position:absolute;top:14px;right:10px">
        <button class="ic-btn ic-edit" onclick="openEditModal('learning',${it.id})"><i class="fas fa-pen"></i></button>
        <button class="ic-btn ic-delete" onclick="deleteItem('learning',${it.id})"><i class="fas fa-trash"></i></button>
      </div>
      <div class="lc-icon">${it.icon}</div>
      <div class="lc-title">${it.title}</div>
      <div class="lc-desc">${it.desc}</div>
      <span class="lc-status s-${it.status}">${lbl}</span>`;
    g.appendChild(c);
  });
  reObserve();
}

// ============================================================
// INTERSECTION OBSERVER
// ============================================================
let observer;
function initObserver() {
  observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting) {
        e.target.classList.add('visible');
        e.target.querySelectorAll('.sk-bar-fill').forEach(b => b.style.width = b.dataset.pct+'%');
      }
    });
  }, { threshold: 0.1, rootMargin:'0px 0px -30px 0px' });
  reObserve();
}
function reObserve() {
  if(!observer) return;
  document.querySelectorAll('.skill-card,.soft-card,.tl-item,.proj-card,.exp-card,.cert-card,.ach-card,.fade-up').forEach(el => {
    el.classList.remove('visible');
    observer.observe(el);
  });
}

// ============================================================
// COUNTERS
// ============================================================
function initCounters() {
  const co = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(!e.isIntersecting) return;
      e.target.querySelectorAll('.ctr-num').forEach(el => {
        const t = parseFloat(el.dataset.target);
        const s = el.dataset.suffix||'';
        if(isNaN(t)) return;
        let cur=0; const inc=t/80;
        const tm = setInterval(()=>{ cur+=inc; if(cur>=t){ cur=t; clearInterval(tm); } el.textContent=Number.isInteger(t)?Math.floor(cur)+s:cur.toFixed(2)+s; },18);
      });
      co.unobserve(e.target);
    });
  },{ threshold:.5 });
  const sec = document.getElementById('achievements');
  if(sec) co.observe(sec);
}

// ============================================================
// SKILL TABS
// ============================================================
function initSkillTabs() {
  document.querySelectorAll('.stab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.stab').forEach(t=>t.classList.remove('active'));
      document.querySelectorAll('.spanel').forEach(p=>p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('spanel-'+tab.dataset.tab).classList.add('active');
    });
  });
}

// ============================================================
// EDIT MODE
// ============================================================
function initEditMode() {
  const fab     = document.getElementById('edit-fab');
  const banner  = document.getElementById('edit-banner');
  const saveBtn = document.getElementById('edit-save-btn');
  const exitBtn = document.getElementById('edit-exit-btn');

  fab.addEventListener('click', () => {
    editMode = !editMode;
    document.body.classList.toggle('edit-mode', editMode);
    banner.classList.toggle('visible', editMode);
    fab.classList.toggle('active', editMode);
    fab.innerHTML = editMode ? '<i class="fas fa-times"></i><span>Exit Edit</span>' : '<i class="fas fa-pen"></i><span>Edit</span>';
    showToast(editMode ? 'Edit mode ON — add, edit, delete anything!' : 'Edit mode OFF');
  });
  saveBtn.addEventListener('click', () => { saveData(); });
  exitBtn.addEventListener('click', () => {
    editMode = false;
    document.body.classList.remove('edit-mode');
    banner.classList.remove('visible');
    fab.classList.remove('active');
    fab.innerHTML = '<i class="fas fa-pen"></i><span>Edit</span>';
  });

  // Also save on Ctrl+S
  document.addEventListener('keydown', e => {
    if(e.ctrlKey && e.key==='s') { e.preventDefault(); if(editMode) saveData(); }
  });
}

// ============================================================
// DELETE ITEM
// ============================================================
function deleteItem(type, id) {
  if(!editMode) return;
  if(!confirm('Delete this item?')) return;
  const map = { skill:'skills', soft:'softSkills', education:'education', project:'projects', internship:'internships', cert:'certifications', achievement:'achievements', learning:'learning' };
  const key = map[type];
  DATA[key] = DATA[key].filter(x => x.id !== id);
  renderAll();
  showToast('Item deleted');
}

// ============================================================
// MODAL — OPEN (Add)
// ============================================================
function openAddModal(type) {
  modalType = type;
  modalEditId = null;
  document.getElementById('modal-title').textContent = 'Add ' + typeLabel(type);
  document.getElementById('modal-body').innerHTML = buildForm(type, null);
  document.getElementById('modal-overlay').classList.add('open');
}

// ============================================================
// MODAL — OPEN (Edit)
// ============================================================
function openEditModal(type, id) {
  if(!editMode) return;
  modalType = type;
  modalEditId = id;
  const map = { skill:'skills', soft:'softSkills', education:'education', project:'projects', internship:'internships', cert:'certifications', achievement:'achievements', learning:'learning' };
  const item = DATA[map[type]].find(x=>x.id===id);
  document.getElementById('modal-title').textContent = 'Edit ' + typeLabel(type);
  document.getElementById('modal-body').innerHTML = buildForm(type, item);
  document.getElementById('modal-overlay').classList.add('open');
}

function typeLabel(t) {
  return { skill:'Skill', soft:'Soft Skill', education:'Education', project:'Project', internship:'Experience', cert:'Certificate', achievement:'Achievement', learning:'Learning Goal' }[t] || t;
}

// ============================================================
// MODAL — BUILD FORM
// ============================================================
function buildForm(type, data) {
  const v = (key, def='') => data ? (data[key]||'') : def;
  const f = (id,label,val,ph='',type2='text') => `
    <div class="fg">
      <label for="mf-${id}">${label}</label>
      <input type="${type2}" id="mf-${id}" value="${escHtml(val)}" placeholder="${ph}"/>
    </div>`;
  const ta = (id,label,val,ph='') => `
    <div class="fg">
      <label for="mf-${id}">${label}</label>
      <textarea id="mf-${id}" rows="3" placeholder="${ph}">${escHtml(val)}</textarea>
    </div>`;
  const sel = (id,label,val,opts) => `
    <div class="fg">
      <label for="mf-${id}">${label}</label>
      <select id="mf-${id}" style="width:100%;background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--r);padding:11px 15px;color:var(--txt);font-family:inherit;font-size:.88rem;outline:none">
        ${opts.map(o=>`<option value="${o.v}" ${val===o.v?'selected':''}>${o.l}</option>`).join('')}
      </select>
    </div>`;

  if(type==='skill') return `
    <div class="mf-row">${f('icon','Icon (emoji)',v('icon','💻'),'💻')}${f('name','Skill Name',v('name'),'JavaScript')}</div>
    ${f('pct','Proficiency %',v('pct',70),'0-100','number')}`;

  if(type==='soft') return `
    <div class="mf-row">${f('icon','Font Awesome icon class',v('icon','fas fa-star'),'fas fa-star')}${f('name','Skill Name',v('name'),'Leadership')}</div>
    ${f('desc','Short Description',v('desc'),'Brief description of this skill')}`;

  if(type==='education') return `
    ${f('year','Year / Period',v('year'),'2024 – 2028')}
    ${f('school','Institution Name',v('school'),'National Engineering College')}
    ${f('degree','Degree / Class',v('degree'),'B.E. Computer Science & Engineering')}
    ${f('location','Location',v('location'),'Tamil Nadu')}
    ${f('badge','Badge Text',v('badge'),'CGPA: 8.61')}`;

  if(type==='project') return `
    <div class="mf-row">${f('icon','Icon (emoji)',v('icon','🚀'),'🚀')}${f('name','Project Name',v('name'),'My Project')}</div>
    ${ta('desc','Description',v('desc'),'What does this project do?')}
    ${f('tech','Technologies (comma separated)',v('tech'),'HTML, CSS, JavaScript')}
    ${f('github','GitHub Link',v('github'),'https://github.com/...')}
    ${f('demo','Live Demo Link',v('demo'),'https://...')}`;

  if(type==='internship') return `
    ${f('company','Company / Organization',v('company'),'Company Name')}
    ${f('role','Your Role',v('role'),'Intern / Participant')}
    ${f('duration','Duration',v('duration'),'Jan 2024 – Mar 2024')}
    ${ta('desc','Description',v('desc'),'Describe your responsibilities')}
    ${f('tech','Technologies (comma separated)',v('tech'),'HTML, CSS, JavaScript')}
    ${f('icon','Icon class',v('icon','fas fa-briefcase'),'fas fa-briefcase')}
    ${f('cert','Certificate Link',v('cert'),'https://...')}`;

  if(type==='cert') return `
    ${f('name','Certificate Name',v('name'),'My Certificate')}
    ${f('issuer','Issued By',v('issuer'),'Organization')}
    ${f('date','Date / Year',v('date'),'2024')}
    ${f('icon','Icon class',v('icon','fas fa-certificate'),'fas fa-certificate')}
    ${f('link','Certificate Link',v('link'),'https://...')}`;

  if(type==='achievement') return `
    ${f('icon','Icon class',v('icon','fas fa-trophy'),'fas fa-trophy')}
    ${f('title','Achievement Title',v('title'),'Award Name')}
    ${ta('desc','Description',v('desc'),'Describe this achievement')}
    ${f('year','Year',v('year'),'2024')}`;

  if(type==='learning') return `
    <div class="mf-row">${f('icon','Icon (emoji)',v('icon','📚'),'📚')}${f('title','Topic / Goal',v('title'),'Machine Learning')}</div>
    ${ta('desc','Description',v('desc'),'What are you learning?')}
    ${sel('status','Status',v('status','planned'),[
      {v:'planned',l:'📋 Planned'},{v:'inprogress',l:'⚡ In Progress'},{v:'done',l:'✅ Completed'}
    ])}`;
  return '';
}

function escHtml(s) { return String(s||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function gv(id) { const el=document.getElementById('mf-'+id); return el?el.value.trim():''; }

// ============================================================
// MODAL — SAVE
// ============================================================
function saveModal() {
  const map = { skill:'skills', soft:'softSkills', education:'education', project:'projects', internship:'internships', cert:'certifications', achievement:'achievements', learning:'learning' };
  const key = map[modalType];
  let item;

  if(modalType==='skill')       item = { name:gv('name'), icon:gv('icon'), pct:parseInt(gv('pct'))||70 };
  if(modalType==='soft')        item = { name:gv('name'), icon:gv('icon'), desc:gv('desc') };
  if(modalType==='education')   item = { year:gv('year'), school:gv('school'), degree:gv('degree'), location:gv('location'), badge:gv('badge') };
  if(modalType==='project')     item = { name:gv('name'), icon:gv('icon'), desc:gv('desc'), tech:gv('tech'), github:gv('github'), demo:gv('demo') };
  if(modalType==='internship')  item = { company:gv('company'), role:gv('role'), duration:gv('duration'), desc:gv('desc'), tech:gv('tech'), icon:gv('icon'), cert:gv('cert') };
  if(modalType==='cert')        item = { name:gv('name'), issuer:gv('issuer'), date:gv('date'), icon:gv('icon'), link:gv('link') };
  if(modalType==='achievement')  item = { icon:gv('icon'), title:gv('title'), desc:gv('desc'), year:gv('year') };
  if(modalType==='learning')    item = { icon:gv('icon'), title:gv('title'), desc:gv('desc'), status:gv('status') };

  if(modalEditId) {
    const idx = DATA[key].findIndex(x=>x.id===modalEditId);
    if(idx>-1) DATA[key][idx] = { ...DATA[key][idx], ...item };
  } else {
    DATA[key].push({ id:nextId(DATA[key]), ...item });
  }

  saveData();
  closeModal();
  renderAll();
  setTimeout(reObserve, 100);
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  modalType = null;
  modalEditId = null;
}

// Close modal on overlay click
document.getElementById('modal-overlay').addEventListener('click', function(e) {
  if(e.target === this) closeModal();
});

// ============================================================
// CONTACT FORM
// ============================================================
function initContactForm() {
  const form = document.getElementById('contact-form');
  if(!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name    = document.getElementById('cf-name').value;
    const email   = document.getElementById('cf-email').value;
    const subject = document.getElementById('cf-subject').value || 'Portfolio Contact';
    const message = document.getElementById('cf-message').value;
    window.location.href = `mailto:Karthiga32007@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Karthika,\n\nName: ${name}\nEmail: ${email}\n\n${message}`)}`;
  });
}

// ============================================================
// BACK TO TOP
// ============================================================
function initBackTop() {
  const btn = document.getElementById('back-top');
  if(!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', scrollY>400));
  btn.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));
}

// ============================================================
// TOAST
// ============================================================
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2500);
}
