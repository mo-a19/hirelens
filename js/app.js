const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const STAGES=['Applied','Screening','Shortlisted','Interview','Offer','Hired'];
function seed(){return{
 user:null,view:'landing',page:'dashboard',plan:'Growth',blind:false,
 jobs:[
  {id:'j1',title:'Senior React Developer',dept:'Engineering',loc:'Austin, TX · Hybrid',salary:'$120k–$150k',status:'Open',skills:'React, TypeScript, Next.js, Node.js',desc:'Build customer-facing SaaS features with React and TypeScript.'},
  {id:'j2',title:'AI Product Engineer',dept:'Engineering',loc:'Remote · US',salary:'$140k–$180k',status:'Open',skills:'Python, OpenAI, RAG, APIs',desc:'Ship AI features with OpenAI, RAG and evaluation.'},
  {id:'j3',title:'Customer Success Manager',dept:'Operations',loc:'Katy, TX · On-site',salary:'$70k–$90k',status:'Open',skills:'Onboarding, Support, CRM, Communication',desc:'Own onboarding and retention for SMB customers.'},
  {id:'j4',title:'Product Designer',dept:'Design',loc:'Remote',salary:'$95k–$125k',status:'Paused',skills:'Figma, UX, Design Systems',desc:'Design clean product experiences end to end.'}],
 candidates:[
  mk('Aisha Khan','j1',94,'Shortlisted','LinkedIn','React, TypeScript, Next.js, Node.js, GraphQL',7),
  mk('Marcus Lee','j1',91,'Interview','Referral','React, TypeScript, Testing, CSS',6),
  mk('Sofia Ramirez','j2',93,'Shortlisted','Job Board','Python, OpenAI, RAG, FastAPI',5),
  mk('James Carter','j1',82,'Screening','Website','React, JavaScript, Node.js',4),
  mk('Priya Nair','j2',88,'Interview','LinkedIn','Python, LLM, APIs, PostgreSQL',6),
  mk('Tom Becker','j3',86,'Shortlisted','Referral','Onboarding, CRM, Support',5),
  mk('Elena Petrova','j4',90,'Screening','Portfolio','Figma, UX, Design Systems',6),
  mk('David Kim','j1',76,'Applied','Job Board','React, CSS, HTML',3),
  mk('Fatima Ali','j3',79,'Applied','Website','Support, Communication, Excel',3),
  mk('Lucas Meyer','j2',84,'Screening','LinkedIn','Python, APIs, Docker',4),
  mk('Grace Osei','j1',97,'Offer','Referral','React, TypeScript, Next.js, Node.js, AWS',9),
  mk('Noah Williams','j3',71,'Applied','Job Board','Sales, Communication',2)],
 interviews:[
  {id:uid(),cand:'Marcus Lee',job:'Senior React Developer',when:'Tomorrow · 10:00 AM',with:'Hiring Manager',status:'Scheduled',feedback:''},
  {id:uid(),cand:'Priya Nair',job:'AI Product Engineer',when:'Tomorrow · 2:30 PM',with:'Engineering Lead',status:'Scheduled',feedback:''},
  {id:uid(),cand:'Grace Osei',job:'Senior React Developer',when:'Yesterday · 11:00 AM',with:'CTO',status:'Completed',feedback:'Strong system design, clear communication. 5/5'}],
 activity:['Grace Osei moved to Offer','Sofia Ramirez scored 93 by AI screening','Interview scheduled with Marcus Lee','New application: David Kim'],
 team:[{name:'Mo Ali',role:'Owner / HR',email:'mo@demo.hirelens.app'},{name:'Sarah Chen',role:'Hiring Manager',email:'sarah@demo.hirelens.app'},{name:'Omar Farouk',role:'Interviewer',email:'omar@demo.hirelens.app'}],
 integrations:{'Google Calendar':true,'Slack':true,'LinkedIn':false,'Greenhouse':false,'Zoom':true},
 notifications:['3 candidates above 90 score waiting for review','Interview tomorrow with Marcus Lee','Weekly hiring report is ready'],
 criteria:'Must-have skills weighted highest, then years of relevant experience, then communication signals. Blind screening hides names when enabled.'
}}
function mk(name,job,score,stage,source,skills,years){return{id:uid(),name,job,score,stage,source,skills,years,notes:'',tags:score>=90?'Top match':'',resume:`${name}. ${years} years experience. Skills: ${skills}. Built production products, collaborated with cross-functional teams, measurable impact.`}}
let S; try{S=JSON.parse(localStorage.getItem('hirelens_v1'))||seed()}catch(e){S=seed()}
const save=()=>localStorage.setItem('hirelens_v1',JSON.stringify(S));
const job=id=>S.jobs.find(j=>j.id===id)||{title:'—'};
const initials=n=>n.split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase();
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
function scoreResume(text,j){const skills=(j.skills||'').split(',').map(s=>s.trim()).filter(Boolean);const low=text.toLowerCase();const matched=skills.filter(s=>low.includes(s.toLowerCase()));const gaps=skills.filter(s=>!low.includes(s.toLowerCase()));const years=(text.match(/(\d+)\s*(years|yrs)/i)||[])[1]||0;let score=Math.round(35+ (skills.length?matched.length/skills.length*45:20)+Math.min(15,years*2)+(text.length>350?5:0));score=Math.max(35,Math.min(98,score));return{score,matched,gaps,years:+years}}
function reasons(c){const j=job(c.job),r=scoreResume(c.resume||c.skills,j);return{...r,score:c.score}}
/* ---------- Landing ---------- */
function landing(){const top=[...S.candidates].sort((a,b)=>b.score-a.score);const top3=top.slice(0,3);const panel=(title,items,visual,rev)=>`<div class="featAlt ${rev?'rev':''}"><div class="featCopy"><span class="eyebrow">HireLens AI</span><h3>${title}</h3><ul class="checkList">${items.map(x=>`<li>${x}</li>`).join('')}</ul><button class="btn ghost small" onclick="demoLogin('Owner / HR')">Open live demo</button></div><div class="featVisual">${visual}</div></div>`;
const rankRows=list=>list.map((c,i)=>`<div class="rankRow"><div class="avatar">${initials(c.name)}</div><div style="flex:1"><b>#${i+1} ${esc(c.name)}</b><div class="small mut">${esc(c.skills.split(',').slice(0,3).join(', '))}</div><div class="bar mt" style="margin-top:7px"><i style="width:${c.score}%"></i></div></div><div class="score">${c.score}</div></div>`).join('');
$('#app').innerHTML=`
<nav class="nav"><div class="navin"><img src="assets/hirelens-logo.png" alt="HireLens"><div class="links"><a href="#features">Features</a><a href="#how">How it works</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a></div>
<button class="btn ghost small" onclick="go('login')">Log in</button><button class="btn small" onclick="demoLogin('Owner / HR')">Try live demo</button></div></nav>
<header class="hero"><div class="wrap heroGrid"><div><span class="eyebrow">AI resume screening for startups and SMBs</span>
<h1>From 200 resumes to <em>3 finalists</em> in minutes</h1>
<p class="lead">Stop reviewing resumes one by one. Post the job, candidates apply, and HireLens ranks every applicant by skills and experience, then recommends who to shortlist first.</p>
<ul class="checkList heroChecks"><li>No credit card for the demo</li><li>Final decision always human</li><li>Scores with clear reasons</li><li>Public apply page included</li></ul>
<div class="cta"><button class="btn" onclick="demoLogin('Owner / HR')">Screen resumes in the demo</button><button class="btn ghost" onclick="go('apply')">See public apply page</button></div>
<div class="ratingRow"><span class="stars">★★★★★</span><b>Demo preview</b><span class="mut">Built for growing startups, hiring managers and recruiters. Demo data is fictional and labelled.</span></div><figure class="stockHero"><img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1200&auto=format&fit=crop" alt="Hiring team interviewing a candidate in a modern office" loading="eager"><figcaption>Interview the shortlist, not the whole pile.</figcaption></figure></div>
<div class="rankCard heroPanel"><div class="row"><div><b>Senior React Developer</b><div class="small mut">Candidate ranking · Top 3 shortlist</div></div><span class="tag green" style="margin-left:auto">AI ranked</span></div>
${rankRows(top.slice(0,4))}
<div class="heroPanelFoot"><span>✓ Reasons</span><span>✓ Skill gaps</span><span>✓ Interview questions</span></div></div></div></header>
<section class="section" id="features"><div class="wrap">
${panel('Top 3 recommendation',['Automatic shortlist of the three strongest candidates','Relative scores you can compare at a glance','Direct access to each candidate report','Move finalists into interviews in one click'],`<div class="miniPanel"><img class="stockImg" src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop" alt="Team reviewing a candidate shortlist together" loading="lazy"><div class="row"><b>Top 3 shortlist</b><span class="tag" style="margin-left:auto">Recommended</span></div>${rankRows(top3)}</div>`,false)}
${panel('Full ranking with detail',['Every candidate sorted by weighted score','Matched skills and missing skills per person','Plain-English summary based on the resume','Export the ranking to CSV'],`<div class="miniPanel"><img class="stockImg" src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop" alt="Colleagues comparing candidates around a table" loading="lazy"><div class="row"><b>Full ranking</b><span class="small mut" style="margin-left:auto">${S.candidates.length} candidates</span></div>${rankRows(top.slice(0,5))}</div>`,true)}
${panel('Top 3 comparative analysis',['Clear reasons why each finalist ranks high','Strengths and gaps side by side','Tailored interview questions for each person','Feedback scorecards after the interview'],`<div class="compareWrap"><img class="stockImg" src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1200&auto=format&fit=crop" alt="Hiring team discussing finalists with laptops" loading="lazy"><div class="compareMini">${top3.map((c,i)=>`<div><span class="tag">#${i+1}</span><b>${esc(c.name)}</b><div class="score">${c.score}</div><p class="small mut">${esc(c.skills.split(',').slice(0,2).join(', '))}</p></div>`).join('')}</div></div>`,false)}
</div></section>
<section class="section talent"><div class="wrap"><h2>Visualize talent at a glance</h2><p class="sub">One view to compare strengths and decide with confidence.</p>
<div class="talentGrid">${top3.map((c,i)=>`<div class="card"><span class="tag">#${i+1}</span><h3>${esc(c.name)}</h3><div class="price" style="font-size:34px">${(c.score/20).toFixed(1)} <span class="small mut">overall</span></div><div class="bar"><i style="width:${c.score}%"></i></div><p class="mut">${esc(c.skills.split(',').slice(0,3).join(', '))}</p></div>`).join('')}</div>
<div class="statsBand">${[['15–30 hrs','Reviewing 200 resumes manually takes hours'],['50–200','Resumes per opening in small businesses'],['3×','Faster shortlist with AI ranking*'],['100%','Human final decision, always']].map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>
<p class="small mut">*Illustrative demo figures. Demo data fictional, AI scoring rule-based and labelled in this demo.</p></div></section>
<section class="section" id="how"><div class="wrap"><h2>How it works</h2><p class="sub">Five steps from job post to shortlist.</p>
<div class="steps5">${[['Post the job','Requirements, salary, location and skills.'],['Set criteria','Choose what matters and blind screening.'],['Candidates apply','Public page, resume paste or upload.'],['AI ranks','Scores, reasons, gaps and questions.'],['Review Top 3','Compare, interview and hire.']].map((x,i)=>`<div class="stepCard"><span>${i+1}</span><h3>${x[0]}</h3><p class="mut">${x[1]}</p></div>`).join('')}</div>
<div class="grid3">${[['Save critical time','Reduce hours of resume review to minutes.'],['Consistency and objectivity','The same criteria for every candidate.'],['Clear traceability','Scores and explanations, no black box.']].map(x=>`<div class="card"><h3>${x[0]}</h3><p class="mut">${x[1]}</p></div>`).join('')}</div>
<h2 style="margin-top:56px">Who it is for</h2><div class="grid3">${[['Growing startups','Founders hiring fast without an HR team.','https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=900&auto=format&fit=crop','Startup team working together'],['Hiring managers','Team leads who want a clear ranking.','https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=900&auto=format&fit=crop','Professional hiring manager portrait'],['Recruiters','More roles handled with transparent reports.','https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=900&auto=format&fit=crop','Professional recruiter portrait']].map(x=>`<div class="card audience"><img class="stockCard" src="${x[2]}" alt="${x[3]}" loading="lazy"><h3>${x[0]}</h3><p class="mut">${x[1]}</p></div>`).join('')}</div></div></section>
<section class="section" id="pricing"><div class="wrap"><h2>Simple pricing</h2><p class="sub">Simulated checkout in this demo. No card required to explore.</p>
<div class="grid3">${[['Starter',79,'3 active jobs · AI ranking · pipeline'],['Growth',149,'Unlimited jobs · compare · reports · blind screening'],['Scale',299,'Multi-team · integrations · priority support']].map((p,i)=>`<div class="card priceCard ${i==1?'pop':''}">${i==1?'<span class="tag">Best value</span>':''}<h3>${p[0]}</h3><div class="price">$${p[1]}<span class="small mut">/mo</span></div><p class="mut">${p[2]}</p><button class="btn ${i==1?'':'ghost'}" onclick="demoLogin('Owner / HR')">Start with ${p[0]}</button></div>`).join('')}</div></div></section>
<section class="section faq" id="faq"><div class="wrap"><h2>FAQ</h2>
${[['Does HireLens replace interviews?','No. It speeds up screening; the final decision is always human.'],['Can candidates apply without an account?','Yes, each job has a public apply page with resume paste or upload.'],['Can I adjust criteria?','Yes, skills and blind screening are controlled in Settings.'],['Is demo data real?','No, all companies and candidates are fictional and labelled demo. Email and payments are simulated.']].map(f=>`<details><summary>${f[0]}</summary><p class="mut">${f[1]}</p></details>`).join('')}
<div class="finalCta"><h2>Turn a pile of resumes into a clear ranking</h2><p>Try the full workspace in the live demo. No signup needed.</p><button class="btn" onclick="demoLogin('Owner / HR')">Try live demo</button></div></div></section>
<footer class="footer"><div class="wrap"><img src="assets/hirelens-logo.png" alt="HireLens"><p>Hire faster. Miss no great candidate. · Demo data fictional · Email & payments simulated and labelled.</p></div></footer>`}

/* ---------- Auth / Apply ---------- */
function go(v){S.view=v;save();render()}
function auth(signup){$('#app').innerHTML=`<div class="auth"><div class="authSide"><img src="assets/hirelens-logo.png"><h1 style="color:#fff">Hire faster.<br>Miss no great candidate.</h1><p>AI ranking with reasons, pipeline, interviews and reports in one workspace.</p></div>
<div class="authForm"><div class="authBox"><h2>${signup?'Create your workspace':'Welcome back'}</h2><p class="mut">Demo data is fictional. Never use a real password here.</p>
${signup?'<div class="field"><label>Company</label><input class="input" id="company" placeholder="Acme Inc"></div>':''}
<div class="field"><label>Email</label><input class="input" id="email" placeholder="you@company.com"></div>
<div class="field"><label>Password</label><input class="input" id="pass" type="password" placeholder="••••••••"></div>
<button class="btn" style="width:100%" onclick="${signup?'doSignup()':'doLogin()'}">${signup?'Create workspace':'Log in'}</button>
<p class="small mut" style="text-align:center">${signup?'Already have an account? <a href="#" onclick="go(\'login\');return false"><b>Log in</b></a>':'New here? <a href="#" onclick="go(\'signup\');return false"><b>Sign up</b></a>'} · <a href="#" onclick="go(\'landing\');return false">Back to site</a></p>
<h3>One-click demo accounts</h3><div class="demoBtns">${['Owner / HR','Hiring Manager','Interviewer'].map(r=>`<button class="btn ghost" onclick="demoLogin('${r}')">Demo ${r}</button>`).join('')}</div></div></div></div>`}
function demoLogin(role){S.user={name:role==='Owner / HR'?'Mo Ali':role==='Hiring Manager'?'Sarah Chen':'Omar Farouk',role};S.view='app';S.page='dashboard';save();render();toast('Welcome, '+S.user.name)}
function doLogin(){if(!$('#email').value.includes('@')||$('#pass').value.length<4)return toast('Enter a valid email and password');demoLogin('Owner / HR')}
function doSignup(){if(!$('#email').value.includes('@'))return toast('Enter a valid email');S.user={name:($('#company')?.value||'My Company')+' Admin',role:'Owner / HR'};S.view='app';save();render();toast('Workspace created (demo)')}
function logout(){S.user=null;S.view='landing';save();render()}
function applyPage(){const open=S.jobs.filter(j=>j.status==='Open');$('#app').innerHTML=`<nav class="nav"><div class="navin"><img src="assets/hirelens-logo.png"><button class="btn ghost small" style="margin-left:auto" onclick="go('landing')">Back</button></div></nav>
<div class="wrap section"><h2>Open roles</h2><p class="sub">Apply in under a minute. No account needed. Demo company — fictional.</p>
<div class="grid3">${open.map(j=>`<div class="card"><span class="tag">${esc(j.dept)}</span><h3>${esc(j.title)}</h3><p class="mut">${esc(j.loc)} · ${esc(j.salary)}</p><p>${esc(j.desc)}</p><p class="small"><b>Skills:</b> ${esc(j.skills)}</p><button class="btn small" onclick="applyForm('${j.id}')">Apply now</button></div>`).join('')}</div></div>`}
function applyForm(id){const j=job(id);modal(`<h3>Apply — ${esc(j.title)}</h3>
<div class="field"><label>Full name</label><input class="input" id="aName"></div>
<div class="field"><label>Email</label><input class="input" id="aEmail"></div>
<div class="field"><label>Resume (paste text, or choose a .txt file)</label><textarea class="input" id="aResume" rows="7" placeholder="Paste your resume text here…"></textarea>
<input type="file" accept=".txt,.md" class="mt" onchange="readResume(this)"></div>
<button class="btn" onclick="submitApply('${id}')">Submit application</button> <button class="btn ghost" onclick="closeModal()">Cancel</button>`)}
function readResume(inp){const f=inp.files[0];if(!f)return;f.text().then(t=>{$('#aResume').value=t;toast('Resume loaded')})}
function submitApply(id){const name=$('#aName').value.trim(),text=$('#aResume').value.trim();if(!name||text.length<40)return toast('Add your name and resume text');const r=scoreResume(text,job(id));
S.candidates.unshift({id:uid(),name,job:id,score:r.score,stage:'Applied',source:'Website',skills:r.matched.join(', ')||'—',years:r.years,notes:'',tags:'',resume:text});
S.activity.unshift(`New application: ${name} scored ${r.score}`);save();closeModal();toast(`Application received. AI match score: ${r.score} (demo, rule-based)`)}
/* ---------- App shell ---------- */
const PAGES=[['dashboard','📊 Dashboard'],['jobs','💼 Jobs'],['candidates','👥 Candidates'],['pipeline','🗂️ Pipeline'],['interviews','📅 Interviews'],['reports','📈 Reports'],['team','🧑‍🤝‍🧑 Team & Billing'],['integrations','🔌 Integrations'],['settings','⚙️ Settings']];
function shell(content){$('#app').innerHTML=`<div class="shell"><aside class="side"><img src="assets/hirelens-logo.png">
${PAGES.map(p=>`<a class="${S.page===p[0]?'on':''}" onclick="page('${p[0]}')">${p[1]}</a>`).join('')}
<a onclick="go('apply')">🌐 Public apply page</a><a onclick="logout()">↩ Log out</a>
<p class="small" style="padding:12px">Demo data fictional.<br>Email & payments simulated.</p></aside>
<main class="main"><div class="top"><h2>${PAGES.find(p=>p[0]===S.page)[1].split(' ').slice(1).join(' ')}</h2><span class="tag">Demo data</span>
<div class="spacer row"><button class="btn ghost small" onclick="showNotifs()">🔔 ${S.notifications.length}</button><div class="avatar">${initials(S.user.name)}</div><div><b class="small">${esc(S.user.name)}</b><div class="small mut">${esc(S.user.role)}</div></div></div></div>${content}</main></div>
<nav class="bottomNav">${PAGES.slice(0,5).map(p=>`<a class="${S.page===p[0]?'on':''}" onclick="page('${p[0]}')">${p[1].split(' ')[1]}</a>`).join('')}</nav>`}
function page(p){S.page=p;save();render()}
function showNotifs(){modal(`<h3>Notifications</h3>${S.notifications.map(n=>`<p>• ${esc(n)}</p>`).join('')}<button class="btn" onclick="S.notifications=[];save();closeModal();render()">Mark all read</button>`)}
function modal(html){$('#modal').innerHTML=`<div class="overlay" onclick="closeModal()"></div><div class="modalBox">${html}</div>`}
function closeModal(){$('#modal').innerHTML=''}
/* ---------- Pages ---------- */
function pDashboard(){const short=S.candidates.filter(c=>['Shortlisted','Interview','Offer'].includes(c.stage)).length;
shell(`<div class="kpis">
<div class="card kpi"><span>Open jobs</span><b>${S.jobs.filter(j=>j.status==='Open').length}</b><span class="mut">across ${new Set(S.jobs.map(j=>j.dept)).size} teams</span></div>
<div class="card kpi"><span>Candidates</span><b>${S.candidates.length}</b><span class="mut">this pipeline</span></div>
<div class="card kpi"><span>Shortlisted+</span><b>${short}</b><span class="mut">ready to interview</span></div>
<div class="card kpi"><span>Avg. time-to-hire</span><b>18 days</b><span class="mut">▼ 6 days vs last quarter</span></div></div>
<div class="cols"><div class="card"><h3>Top AI-ranked candidates</h3>${[...S.candidates].sort((a,b)=>b.score-a.score).slice(0,5).map(c=>candRow(c)).join('')}</div>
<div class="card"><h3>Activity</h3>${S.activity.slice(0,6).map(a=>`<p class="small">• ${esc(a)}</p>`).join('')}<h3 class="mt">Upcoming interviews</h3>${S.interviews.filter(i=>i.status==='Scheduled').map(i=>`<p class="small"><b>${esc(i.cand)}</b> · ${esc(i.when)}</p>`).join('')||'<p class="mut small">None scheduled</p>'}</div></div>`)}
function candRow(c){return`<div class="rankRow" style="cursor:pointer" onclick="openCand('${c.id}')"><div class="avatar">${S.blind?'?':initials(c.name)}</div><div style="flex:1"><b>${S.blind?'Candidate '+c.id.slice(0,4):esc(c.name)}</b><div class="small mut">${esc(job(c.job).title)} · ${esc(c.stage)}</div><div class="bar" style="margin-top:6px"><i style="width:${c.score}%"></i></div></div><div class="score">${c.score}</div></div>`}
function pJobs(){shell(`<div class="toolbar"><button class="btn" onclick="jobForm()">+ Post a job</button><button class="btn ghost" onclick="go('apply')">View public apply page</button></div>
<div class="card"><table><tr><th>Job</th><th>Location</th><th>Salary</th><th>Candidates</th><th>Status</th><th></th></tr>
${S.jobs.map(j=>`<tr><td><b>${esc(j.title)}</b><div class="small mut">${esc(j.dept)} · ${esc(j.skills)}</div></td><td>${esc(j.loc)}</td><td>${esc(j.salary)}</td><td>${S.candidates.filter(c=>c.job===j.id).length}</td>
<td><span class="tag ${j.status==='Open'?'green':'amber'}">${j.status}</span></td>
<td><button class="btn ghost small" onclick="jobForm('${j.id}')">Edit</button> <button class="btn ghost small" onclick="toggleJob('${j.id}')">${j.status==='Open'?'Pause':'Reopen'}</button> <button class="btn danger small" onclick="delJob('${j.id}')">Delete</button></td></tr>`).join('')}</table></div>`)}
function jobForm(id){const j=id?job(id):{title:'',dept:'',loc:'',salary:'',skills:'',desc:'',status:'Open'};modal(`<h3>${id?'Edit':'Post'} job</h3>
${[['title','Job title'],['dept','Department'],['loc','Location'],['salary','Salary range'],['skills','Required skills (comma separated)']].map(f=>`<div class="field"><label>${f[1]}</label><input class="input" id="jf_${f[0]}" value="${esc(j[f[0]])}"></div>`).join('')}
<div class="field"><label>Description</label><textarea class="input" id="jf_desc" rows="3">${esc(j.desc)}</textarea></div>
<button class="btn" onclick="saveJob('${id||''}')">Save job</button> <button class="btn ghost" onclick="closeModal()">Cancel</button>`)}
function saveJob(id){const v=k=>$('#jf_'+k).value.trim();if(!v('title'))return toast('Job title required');
if(id){Object.assign(job(id),{title:v('title'),dept:v('dept'),loc:v('loc'),salary:v('salary'),skills:v('skills'),desc:v('desc')})}else S.jobs.unshift({id:uid(),title:v('title'),dept:v('dept'),loc:v('loc'),salary:v('salary'),skills:v('skills'),desc:v('desc'),status:'Open'});
S.activity.unshift(`Job saved: ${v('title')}`);save();closeModal();render();toast('Job saved')}
function toggleJob(id){const j=job(id);j.status=j.status==='Open'?'Paused':'Open';save();render()}
function delJob(id){S.jobs=S.jobs.filter(j=>j.id!==id);save();render();toast('Job deleted')}
let candFilter={q:'',job:'',stage:''},compareSet=new Set();
function pCandidates(){let list=S.candidates.filter(c=>(!candFilter.q||c.name.toLowerCase().includes(candFilter.q))&&(!candFilter.job||c.job===candFilter.job)&&(!candFilter.stage||c.stage===candFilter.stage)).sort((a,b)=>b.score-a.score);
shell(`<div class="toolbar"><input class="input" placeholder="Search candidates…" value="${esc(candFilter.q)}" oninput="candFilter.q=this.value.toLowerCase();pCandidates()">
<select class="input" onchange="candFilter.job=this.value;pCandidates()"><option value="">All jobs</option>${S.jobs.map(j=>`<option value="${j.id}" ${candFilter.job===j.id?'selected':''}>${esc(j.title)}</option>`).join('')}</select>
<select class="input" onchange="candFilter.stage=this.value;pCandidates()"><option value="">All stages</option>${[...STAGES,'Rejected'].map(s=>`<option ${candFilter.stage===s?'selected':''}>${s}</option>`).join('')}</select>
<button class="btn ghost" onclick="exportCSV()">Export CSV</button><button class="btn" onclick="compareView()" ${compareSet.size<2?'disabled style=opacity:.5':''}>Compare (${compareSet.size})</button></div>
<div class="card"><table><tr><th></th><th>Candidate</th><th>Job</th><th>AI score</th><th>Stage</th><th>Source</th><th></th></tr>
${list.map(c=>`<tr><td><input type="checkbox" ${compareSet.has(c.id)?'checked':''} onchange="toggleCompare('${c.id}',this.checked)"></td>
<td><b>${S.blind?'Candidate '+c.id.slice(0,4):esc(c.name)}</b><div class="small mut">${esc(c.skills)}</div></td><td>${esc(job(c.job).title)}</td>
<td><b style="color:var(--ind)">${c.score}</b></td><td><span class="tag">${esc(c.stage)}</span></td><td>${esc(c.source)}</td>
<td><button class="btn ghost small" onclick="openCand('${c.id}')">AI report</button></td></tr>`).join('')||'<tr><td colspan=7 class=mut>No candidates match.</td></tr>'}</table></div>`)}
function toggleCompare(id,on){on?compareSet.add(id):compareSet.delete(id);pCandidates()}
function compareView(){const list=S.candidates.filter(c=>compareSet.has(c.id));modal(`<h3>Compare finalists</h3><table><tr><th></th>${list.map(c=>`<th>${esc(c.name)}</th>`).join('')}</tr>
${[['AI score',c=>c.score],['Job',c=>job(c.job).title],['Stage',c=>c.stage],['Experience',c=>c.years+' years'],['Skills',c=>c.skills],['Source',c=>c.source]].map(r=>`<tr><td><b>${r[0]}</b></td>${list.map(c=>`<td>${esc(r[1](c))}</td>`).join('')}</tr>`).join('')}</table>
<button class="btn mt" onclick="closeModal()">Close</button>`)}
function exportCSV(){const rows=[['Name','Job','Score','Stage','Source','Skills'],...S.candidates.map(c=>[c.name,job(c.job).title,c.score,c.stage,c.source,c.skills])];
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.map(r=>r.map(x=>`"${String(x).replace(/"/g,'""')}"`).join(',')).join('\n')],{type:'text/csv'}));a.download='hirelens-candidates.csv';a.click();toast('CSV exported')}
function openCand(id){const c=S.candidates.find(x=>x.id===id),r=reasons(c),j=job(c.job);
$('#modal').innerHTML=`<div class="overlay" onclick="closeModal()"></div><div class="drawer">
<div class="row"><div class="avatar" style="width:56px;height:56px;font-size:20px">${S.blind?'?':initials(c.name)}</div>
<div><h3 style="margin:0">${S.blind?'Candidate '+c.id.slice(0,4):esc(c.name)}</h3><div class="mut small">${esc(j.title)} · ${esc(c.source)} · ${c.years} yrs experience</div></div>
<div class="score" style="font-size:34px">${c.score}</div></div>
<div class="bar mt"><i style="width:${c.score}%"></i></div>
<p class="small mut">AI score (demo, rule-based): matched skills and experience vs job requirements.</p>
<h4>✅ Matched skills</h4><p>${r.matched.map(s=>`<span class="tag green">${esc(s)}</span>`).join(' ')||'None detected'}</p>
<h4>⚠️ Gaps to probe</h4><p>${r.gaps.map(s=>`<span class="tag amber">${esc(s)}</span>`).join(' ')||'No major gaps'}</p>
<h4>Summary</h4><p class="mut">${esc(c.name)} brings ${c.years} years of experience with ${esc(c.skills)}. ${c.score>=90?'Exceptional match — move fast.':c.score>=80?'Strong match for this role.':'Partial match — probe the gaps above.'}</p>
<h4>Suggested interview questions</h4><ul class="mut">${(r.gaps.length?r.gaps.slice(0,2).map(g=>`<li>How have you used ${esc(g)} in production?</li>`):['<li>Tell us about your hardest production problem.</li>']).join('')}<li>Walk us through a project using ${esc((r.matched[0]||'your core skills'))}.</li><li>What would you improve in our product first?</li></ul>
<div class="field"><label>Stage</label><select class="input" onchange="setStage('${c.id}',this.value)">${[...STAGES,'Rejected'].map(s=>`<option ${c.stage===s?'selected':''}>${s}</option>`).join('')}</select></div>
<div class="field"><label>Tags</label><input class="input" value="${esc(c.tags)}" onchange="setField('${c.id}','tags',this.value)"></div>
<div class="field"><label>Notes</label><textarea class="input" rows="3" onchange="setField('${c.id}','notes',this.value)">${esc(c.notes)}</textarea></div>
<div class="cta"><button class="btn small" onclick="scheduleFor('${c.id}')">Schedule interview</button>
<button class="btn ghost small" onclick="toast('Email sent (simulated)')">Email candidate</button>
<button class="btn ghost small" onclick="closeModal()">Close</button></div></div>`}
function setStage(id,s){const c=S.candidates.find(x=>x.id===id);c.stage=s;S.activity.unshift(`${c.name} moved to ${s}`);save();toast(c.name+' → '+s);render()}
function setField(id,k,v){S.candidates.find(x=>x.id===id)[k]=v;save();toast('Saved')}
function pPipeline(){shell(`<p class="mut">Click a candidate for the AI report. Use stage menu inside to move them.</p><div class="board">
${STAGES.map(st=>`<div class="col"><h4>${st} <span class="tag">${S.candidates.filter(c=>c.stage===st).length}</span></h4>
${S.candidates.filter(c=>c.stage===st).sort((a,b)=>b.score-a.score).map(c=>`<div class="cand" onclick="openCand('${c.id}')"><div class="row"><div class="avatar">${S.blind?'?':initials(c.name)}</div><div><b class="small">${S.blind?'Candidate':esc(c.name)}</b><div class="small mut">${esc(job(c.job).title)}</div></div><b style="margin-left:auto;color:var(--ind)">${c.score}</b></div><div class="bar" style="margin-top:9px"><i style="width:${c.score}%"></i></div></div>`).join('')||'<p class="small mut">Empty</p>'}</div>`).join('')}</div>
<p class="small mut">Rejected: ${S.candidates.filter(c=>c.stage==='Rejected').length}</p>`)}
function scheduleFor(id){const c=S.candidates.find(x=>x.id===id);modal(`<h3>Schedule interview — ${esc(c.name)}</h3>
<div class="field"><label>When</label><input class="input" id="ivWhen" placeholder="Friday · 11:00 AM"></div>
<div class="field"><label>Interviewer</label><input class="input" id="ivWith" placeholder="Hiring Manager"></div>
<button class="btn" onclick="saveInterview('${id}')">Schedule + send reminder (simulated)</button> <button class="btn ghost" onclick="closeModal()">Cancel</button>`)}
function saveInterview(id){const c=S.candidates.find(x=>x.id===id);S.interviews.unshift({id:uid(),cand:c.name,job:job(c.job).title,when:$('#ivWhen').value||'To confirm',with:$('#ivWith').value||'Hiring Manager',status:'Scheduled',feedback:''});
if(c.stage!=='Offer'&&c.stage!=='Hired')c.stage='Interview';S.activity.unshift(`Interview scheduled with ${c.name}`);save();closeModal();page('interviews');toast('Interview scheduled (reminder simulated)')}
function pInterviews(){shell(`<div class="card"><table><tr><th>Candidate</th><th>Job</th><th>When</th><th>With</th><th>Status</th><th>Feedback scorecard</th></tr>
${S.interviews.map((i,x)=>`<tr><td><b>${esc(i.cand)}</b></td><td>${esc(i.job)}</td><td>${esc(i.when)}</td><td>${esc(i.with)}</td><td><span class="tag ${i.status==='Completed'?'green':'amber'}">${i.status}</span></td>
<td>${i.status==='Completed'?esc(i.feedback):`<button class="btn ghost small" onclick="feedback(${x})">Add feedback</button>`}</td></tr>`).join('')}</table></div>`)}
function feedback(x){modal(`<h3>Feedback — ${esc(S.interviews[x].cand)}</h3><div class="field"><label>Scorecard notes</label><textarea class="input" id="fb" rows="4" placeholder="Strengths, concerns, rating /5"></textarea></div>
<button class="btn" onclick="saveFeedback(${x})">Save feedback</button> <button class="btn ghost" onclick="closeModal()">Cancel</button>`)}
function saveFeedback(x){S.interviews[x].feedback=$('#fb').value||'Completed';S.interviews[x].status='Completed';save();closeModal();render();toast('Feedback saved')}
function pReports(){const stages=[...STAGES,'Rejected'];const max=Math.max(1,...stages.map(s=>S.candidates.filter(c=>c.stage===s).length));
const sources=[...new Set(S.candidates.map(c=>c.source))];
shell(`<div class="cols"><div class="card"><h3>Hiring funnel</h3><div class="chart">${stages.map(s=>{const n=S.candidates.filter(c=>c.stage===s).length;return`<div style="height:${Math.max(6,n/max*100)}%"><span>${s} (${n})</span></div>`}).join('')}</div><div style="height:28px"></div></div>
<div class="card"><h3>Source quality</h3><table><tr><th>Source</th><th>Candidates</th><th>Avg score</th></tr>
${sources.map(s=>{const l=S.candidates.filter(c=>c.source===s);return`<tr><td>${esc(s)}</td><td>${l.length}</td><td><b>${Math.round(l.reduce((a,c)=>a+c.score,0)/l.length)}</b></td></tr>`}).join('')}</table></div></div>
<div class="grid3"><div class="card kpi"><span>Avg time-to-hire</span><b>18 days</b><span class="mut">demo metric</span></div>
<div class="card kpi"><span>Shortlist rate</span><b>${Math.round(S.candidates.filter(c=>['Shortlisted','Interview','Offer','Hired'].includes(c.stage)).length/Math.max(1,S.candidates.length)*100)}%</b><span class="mut">of all candidates</span></div>
<div class="card"><h3>Fairness note</h3><p class="mut small">Scores use skills and experience only. Enable blind screening in Settings to hide names during review.</p><button class="btn ghost small" onclick="exportCSV()">Export candidates CSV</button></div></div>`)}
function pTeam(){shell(`<div class="cols"><div class="card"><h3>Team</h3><table><tr><th>Name</th><th>Role</th><th>Email</th></tr>
${S.team.map(t=>`<tr><td><b>${esc(t.name)}</b></td><td>${esc(t.role)}</td><td>${esc(t.email)}</td></tr>`).join('')}</table>
<div class="toolbar mt"><input class="input" id="invEmail" placeholder="teammate@company.com"><button class="btn small" onclick="invite()">Invite (simulated)</button></div></div>
<div class="card"><h3>Billing — ${esc(S.plan)} plan</h3><p class="mut">Payments simulated and labelled in this demo.</p>
${[['Starter',79],['Growth',149],['Scale',299]].map(p=>`<div class="rankRow"><div><b>${p[0]}</b><div class="small mut">$${p[1]}/month</div></div><button class="btn ${S.plan===p[0]?'ghost':'small'}" style="margin-left:auto" onclick="setPlan('${p[0]}')">${S.plan===p[0]?'Current':'Switch'}</button></div>`).join('')}
<p class="small mut mt">Invoices: Jun 2026 · $149 · Paid (simulated) · May 2026 · $149 · Paid (simulated)</p></div></div>`)}
function invite(){const e=$('#invEmail').value.trim();if(!e.includes('@'))return toast('Enter a valid email');S.team.push({name:e.split('@')[0],role:'Interviewer',email:e});save();render();toast('Invite sent (simulated)')}
function setPlan(p){S.plan=p;save();render();toast(p+' plan active (simulated checkout)')}
function pIntegrations(){shell(`<div class="grid3">${Object.entries(S.integrations).map(([k,v])=>`<div class="card"><h3>${esc(k)}</h3><p class="mut small">${v?'Connected (simulated)':'Not connected'}</p><button class="toggle ${v?'on':''}" onclick="toggleInt('${k}')"></button></div>`).join('')}</div>
<p class="mut small">Integrations are simulated toggles in this demo. Production connects real accounts server-side.</p>`)}
function toggleInt(k){S.integrations[k]=!S.integrations[k];save();render();toast(k+(S.integrations[k]?' connected (simulated)':' disconnected'))}
function pSettings(){shell(`<div class="cols"><div class="card"><h3>AI screening criteria</h3>
<div class="field"><label>Criteria guidance</label><textarea class="input" id="crit" rows="5">${esc(S.criteria)}</textarea></div>
<button class="btn" onclick="S.criteria=document.querySelector('#crit').value;save();toast('Criteria saved')">Save criteria</button>
<div class="row mt"><div style="flex:1"><b>Blind screening</b><div class="small mut">Hide candidate names in lists and reports</div></div><button class="toggle ${S.blind?'on':''}" onclick="S.blind=!S.blind;save();render()"></button></div></div>
<div class="card"><h3>Workspace</h3><p class="mut small">Static demo: data lives in this browser (localStorage), fictional seed data, simulated email/payments. Production: Next.js + Supabase + OpenAI/Claude server-side, Stripe billing, keys in env only.</p>
<button class="btn danger" onclick="if(confirm('Reset demo data?')){localStorage.removeItem('hirelens_v1');location.reload()}">Reset demo data</button></div></div>`)}
/* ---------- Render ---------- */
function render(){if(S.view==='landing')landing();else if(S.view==='login')auth(false);else if(S.view==='signup')auth(true);else if(S.view==='apply')applyPage();
else if(!S.user){S.view='landing';landing()}else({dashboard:pDashboard,jobs:pJobs,candidates:pCandidates,pipeline:pPipeline,interviews:pInterviews,reports:pReports,team:pTeam,integrations:pIntegrations,settings:pSettings}[S.page]||pDashboard)()}
render();
