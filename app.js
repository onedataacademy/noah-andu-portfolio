{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const WHATSAPP = '2349069263212', EMAIL = 'adeyeminoah@gmail.com';

const days = d => { const t = new Date(); t.setHours(0,0,0,0); return Math.round((d - t) / 864e5); };
const ic = n => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const naira = n => (n < 0 ? '−' : '') + '₦' + Math.abs(Math.round(n)).toLocaleString('en-NG');
const short = n => { const a = Math.abs(n); return (n < 0 ? '−' : '') + '₦' + (a >= 1e6 ? +(a/1e6).toFixed(a >= 1e7 ? 1 : 2) + 'm' : a >= 1000 ? Math.round(a/1000) + 'k' : Math.round(a)); };

/* Hero depth: layers move against the pointer and the scroll */
if (!calm) {
  const hero = $('top'), layers = [...hero.querySelectorAll('[data-d]')]; let x = 0, y = 0, tx = 0, ty = 0, on = false;
  const run = t => { x += (tx-x)*.07; y += (ty-y)*.07; const s = scrollY;
    layers.forEach((l,i) => { const d = +l.dataset.d, me = l.className === 'me', bob = me ? 0 : Math.sin(t/1700+i*1.7)*9; l.style.transform = `translate3d(${-x*d}px,${me ? 0 : -y*d + bob - s*d*.006}px,0)` + (me ? '' : ` rotate(${Math.sin(t/2600+i)*7}deg)`); });
    if (on) requestAnimationFrame(run); };
  hero.addEventListener('pointermove', e => { tx = e.clientX/innerWidth-.5; ty = e.clientY/innerHeight-.5; });
  new IntersectionObserver(e => { const v = e[0].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(run); } on = v; }).observe(hero);
}

/* Tax areas */
const TAX = [
  ['VAT','receipt','vat','The slice you were only holding','Customers pay it to you, but it was never your money. Spending it is how most VAT trouble starts.',['Monthly VAT returns, filed on time','VAT on sales checked against VAT on purchases','VAT accounts corrected until they agree with the books'],'Reconciled VAT in QuickBooks and remitted on TaxPro Max at SPG Construction. Manages VAT at Rotexchem.','A receipt rising from a till with its VAT line marked in red, beside stacks of gold coins'],
  ['PAYE','users-three','paye','A red coin on every salary','Each person on your payroll carries their own tax. Get one wrong and it repeats every month.',['Payroll worked out on the 2026 tax bands','Monthly PAYE sent to the right state','The employer’s annual return'],'Processed mid-month and month-end payrolls with their PAYE and pension deductions at SPG Construction.','Five figures standing behind stacks of coins, with the top coins in red'],
  ['Withholding tax','hand-coins','wht','Your money, behind glass','A client holds back part of your fee and pays it as your tax. The credit note is the only key.',['The right rate taken from vendors and subcontractors','Remittance and schedules every month','Chasing the credit notes your clients owe you'],'Followed up WHT with clients and suppliers across construction projects at SPG.','Coins sealed under a glass dome, with a credit note in front'],
  ['Company income tax','buildings','cit','Three floors in every ten','At 30%, a bigger company gives up three floors of every ten it builds in profit. Good records make sure it is only three.',['Year-end schedules, fixed assets and depreciation','Return preparation, with credits claimed','Working alongside your external auditors'],'Processed tax filings at Omni-Blu Aviation. Coordinates annual statutory audits at Rotexchem.','A ten-storey building with three gold floors sliding out'],
  ['Pension and certificates','certificate','pension','The papers that win the tender','Pension, NSITF and ITF look like small payments until a contract asks you to prove them.',['Pension deductions and remittance','Renewals for NSITF, ITF, insurance and permits','Tender files that are complete before the deadline'],'Tracked statutory renewals and prepared vendor registration and tender documents at SPG Construction.','A glass jar full of coins between two certificates'],
  ['The 2026 tax law','books','law','A shelf of laws became one book','The Nigeria Tax Act 2025 took effect on 1 January 2026. It changed who pays, how much, and what you can claim back.',['Whether you count as a small company','VAT you can now claim on services and assets','The 4% development levy and new PAYE bands'],'Has managed company tax compliance at Rotexchem since the month the law began.','A pile of old books beside one large gold book marked Nigeria Tax Act 2025'],
  ['Records check','magnifying-glass','check','Find the red line before they do','One wrong entry can sit quietly for years. I go through what you filed, what you paid and what the ledger says.',['Filed returns compared with your books','Payments traced to receipts','A plain list of gaps, and what to fix first'],'Works with external auditors and tax consultants on annual audits.','A gold magnifying glass over a ledger with one red entry']
];
$('tabs').innerHTML = TAX.map((t,i) => `<button type="button" id="tab-${i}" aria-pressed="${!i}">${ic(t[1])}${t[0]}</button>`).join('');
$('slides').innerHTML = TAX.map(t => `<article aria-label="${t[0]}"><img src="img/${t[2]}.webp" width="1000" height="1000" loading="lazy" alt="${t[7]}"><div class="tx"><h3>${t[3]}</h3><p class="hook">${t[4]}</p><ul>${t[5].map(x => `<li>${ic('check-circle')}<span>${x}</span></li>`).join('')}</ul><p class="proof">${t[6]}</p></div></article>`).join('');
{
  const sl = $('slides'), tabs = [...$('tabs').children], cards = [...sl.children]; let cur = 0;
  const mark = i => { if (i === cur) return; cur = i; tabs.forEach((b,j) => b.setAttribute('aria-pressed', j === i)); const b = tabs[i], box = $('tabs'); box.scrollTo({left:b.offsetLeft - box.clientWidth/2 + b.offsetWidth/2, behavior: calm ? 'auto' : 'smooth'}); };
  const go = i => sl.scrollTo({left:cards[i].offsetLeft - cards[0].offsetLeft, behavior: calm ? 'auto' : 'smooth'});
  tabs.forEach((b,i) => b.addEventListener('click', () => go(i)));
  sl.addEventListener('scroll', () => mark(Math.max(0, Math.min(cards.length-1, Math.round(sl.scrollLeft / (cards[1].offsetLeft - cards[0].offsetLeft))))), {passive:true});
  sl.addEventListener('keydown', e => { const d = {ArrowRight:1, ArrowLeft:-1}[e.key]; if (d) { e.preventDefault(); go(Math.max(0, Math.min(cards.length-1, cur+d))); } });
}

/* Tool 1: salary and the tax tanks (Nigeria Tax Act 2025 bands) */
const BANDS = [[800000,0],[2200000,.15],[9000000,.18],[13000000,.21],[25000000,.23],[Infinity,.25]];
const fill = e => e.style.setProperty('--p', (e.value-e.min)/(e.max-e.min)*100 + '%');
$('tanks').innerHTML = BANDS.map(([,r],i) => `<div class="tank"><div><i id="tk-${i}"></i><b>${r*100|0}%</b></div><span id="tx-${i}"></span></div>`).join('');
$('split').innerHTML = '<div class="k" id="sp-k"></div><div class="n" id="sp-n"></div><div class="p" id="sp-p"></div>';
function pay(){
  const m = +$('gross').value, rent = +$('rent').value, gross = m*12, pension = $('pen').checked ? gross*.08 : 0, exempt = m <= 70000;
  let left = exempt ? 0 : Math.max(0, gross-pension-Math.min(rent*.2,500000)), tax = 0;
  BANDS.forEach(([w,r],i) => { const a = Math.min(left,w); left -= a; tax += a*r; $('tk-'+i).style.height = (w === Infinity ? Math.min(1,a/25e6) : a/w)*100 + '%'; $('tk-'+i).style.borderTopWidth = a ? '' : 0; $('tx-'+i).textContent = short(a); });
  const t = tax/12, n = pension/12, k = m-t-n;
  for (const [id,v,l] of [['k',k,'Take-home'],['n',n,'Pension'],['p',t,'PAYE']]) { const e = $('sp-'+id); e.style.flexGrow = Math.max(.001,v/m); e.style.display = v ? '' : 'none'; e.innerHTML = `${l}<b>${naira(v)}</b>`; }
  $('gross-o').textContent = naira(m); $('rent-o').textContent = naira(rent); fill($('gross')); fill($('rent'));
}
for (const id of ['gross','rent','pen']) $(id).addEventListener('input', pay); pay();

/* Tool 2: reconciliation */
const LINES = [['Client payment',1250000,1250000],['Cement supplier',-640000,-640000],['Diesel',-48000,-84000,'Two digits were swapped in the ledger, so diesel is short by ₦36,000.'],['Salaries',-1784900,-1784900],['Bank charges',null,-12500,'The bank took ₦12,500 in charges that nobody recorded.'],['VAT remitted',-375000,-375000]];
$('books').innerHTML = '<div class="h"><span>Your ledger</span><span></span><span>Bank statement</span></div>' + LINES.map(([n,a,b,w]) => { const c = v => v === null ? '<p class="no">Nothing here</p>' : `<p><span>${n}</span><b>${naira(v)}</b></p>`; return `<div class="ln">${c(a)}<span class="mid">${ic(w ? 'warning-circle' : 'check-circle')}</span>${c(b)}</div>`; }).join('');
{
  const rows = [...document.querySelectorAll('.ln')], btn = $('rec-go'), note = $('rec-note'), gap = $('gap'); let done = false;
  const wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
  btn.addEventListener('click', async () => {
    if (done) { done = false; rows.forEach(r => r.className = 'ln'); gap.textContent = '₦48,500'; gap.parentElement.classList.remove('ok'); note.textContent = 'Six lines each. Can you spot the two problems first?'; btn.textContent = 'Reconcile it'; return; }
    btn.disabled = true; let left = 48500;
    for (const [i,r] of rows.entries()) { await wait(420); const why = LINES[i][3]; r.classList.add(why ? 'x' : 'ok');
      if (why) { note.textContent = why; await wait(1900); left -= i === 2 ? 36000 : 12500; gap.textContent = naira(left); } }
    gap.parentElement.classList.add('ok'); note.textContent = 'Found: ₦36,000 from two swapped digits, and ₦12,500 of bank charges nobody recorded. Now the books can be trusted for the tax return.';
    btn.textContent = 'Start again'; btn.disabled = false; done = true;
  });
}

/* Tool 3: cash flow */
function flow(){
  const late = +$('late').value, svg = $('flow'), W = svg.clientWidth || 600, H = 380, D = 84, pts = [], base = [];
  const run = l => { let b = 1.5e6, o = []; for (let d = 0; d <= D; d++) { if ([10,38,66].some(x => x+l === d)) b += 2e6; if (d && d % 7 === 0) b -= 15e4; if (d && d % 28 === 0) b -= 13e5; o.push(b); } return o; };
  const now = run(late), ok = run(0), L = 58, R = 10, T = 14, B = 34, hi = 3.5e6, lo = -2.5e6, X = d => L+(W-L-R)*d/D, Y = v => T+(H-T-B)*(hi-v)/(hi-lo);
  const path = a => a.map((v,d) => (d ? `H${X(d).toFixed(1)}V` : `M${X(0)} `) + Y(v).toFixed(1)).join('');
  const line = path(now), area = line + `V${Y(0)}H${X(0)}Z`, min = Math.min(...now), at = now.indexOf(min), first = now.findIndex(v => v < 0);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = `<defs><clipPath id="up"><rect x="0" y="0" width="${W}" height="${Y(0)}"/></clipPath><clipPath id="dn"><rect x="0" y="${Y(0)}" width="${W}" height="${H}"/></clipPath></defs>`
    + [3e6,15e5,0,-15e5].map(v => `<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v ? '#c4d9cf' : '#0a2b22'}" stroke-width="${v ? 1 : 2}"/><text x="${L-8}" y="${Y(v)+5}" text-anchor="end">${short(v)}</text>`).join('')
    + [0,4,8,12].map(w => `<text x="${X(w*7)}" y="${H-8}" text-anchor="${w === 12 ? 'end' : w ? 'middle' : 'start'}">${w ? 'Week ' + w : 'Today'}</text>`).join('')
    + `<path d="${area}" fill="#0c6b4e" opacity=".9" clip-path="url(#up)"/><path d="${area}" fill="#d93a25" clip-path="url(#dn)"/>`
    + (late ? `<path d="${path(ok)}" fill="none" stroke="#0a2b22" stroke-width="2" stroke-dasharray="3 5"/><text x="${X(12)}" y="${T+4}" style="fill:#0a2b22">Dotted line: paid on time</text>` : '')
    + `<circle cx="${X(at)}" cy="${Y(min)}" r="8" fill="#ffc247" stroke="#06281f" stroke-width="3"/>`;
  $('late-o').textContent = late ? `${late} day${late > 1 ? 's' : ''}` : 'on time'; fill($('late'));
  const v = $('verdict'), bad = first >= 0; v.classList.toggle('bad', bad);
  v.textContent = bad ? `The account goes below zero in week ${Math.ceil(first/7)}, and falls as low as ${short(min)}. The business still makes the same profit.` : `Lowest point is ${short(min)}, in week ${Math.max(1,Math.ceil(at/7))}. Everyone gets paid.`;
}
$('late').addEventListener('input', flow); { const flowRo = new ResizeObserver(flow); flowRo.observe($('flow').parentElement); } flow();

/* Finance work, experience, education */
$('fin').innerHTML = [['chart-bar','Management accounts','Monthly reports a managing director can act on.'],['wallet','Cash flow and treasury','Rolling forecasts, payment plans and cash reports.'],['arrows-left-right','Reconciliation and clean-up','Bank, supplier and sister-company balances brought into agreement.'],['shield-check','Policies and controls','Procedures and approval limits written for the team that uses them.'],['house-line','Service charge accounts','Budgets, collections and reconciliations for residential properties.'],['crane-tower','Project accounts','Subcontractor files, site payments and purchase order checks.'],['calculator','Accounting systems','Sage 50, QuickBooks, Peachtree and Excel, used properly.'],['handshake','Due diligence support','The figures behind negotiations and investment decisions.']].map(([i,h,p]) => `<li>${ic(i)}<h3>${h}</h3><p>${p}</p></li>`).join('');
$('jobs').innerHTML = [['estate','2026 to now','Finance and Administration Manager','Rotexchem Nigeria Ltd, real estate','Leads the finance function: monthly accounts and forecasts for the Managing Director, service charge budgets, tax and pension compliance, and the annual audit.','A model housing estate with red and green roofs'],['site','2025','Accountant','SPG Construction Nig. Ltd','Ran payroll and statutory deductions, reconciled VAT and WHT, forecast project cash flow, and controlled subcontractor and supplier payments.','A model construction site with a gold tower crane'],['plane','2022 to 2025','Finance Executive','Omni-Blu Aviation Ltd','Posted daily transactions in Sage 50, processed tax filings and client billing, and worked with the CFO on monthly reports and year-end audits.','A model aircraft taking off from a runway'],['uni','2020 to 2021','Treasury Unit intern, Bursary Department','University of Ibadan','Worked with the reconciliation team on multi-year financial reports, filed tax returns and prepared payment vouchers.','A model university building with white columns']].map(([f,y,h,o,p,a]) => `<li><img src="img/${f}.webp" width="1200" height="900" loading="lazy" alt="${a}"><p class="yr">${y}</p><h3>${h}</h3><p class="org">${o}</p><p>${p}</p></li>`).join('');
$('edu').innerHTML = [['graduation-cap','BSc Accounting, First Class Honours','Ahmadu Bello University, Zaria, 2026'],['graduation-cap','HND Accounting','The Polytechnic, Ibadan, 2019'],['graduation-cap','ND Accounting','The Polytechnic, Ibadan, 2014'],['certificate','Sage 50 and Advanced Excel','Certificate of participation, 2019'],['certificate','NYSC','Certificate of National Service, 2022'],['certificate','Jobberman Soft Skills','2021']].map(([i,h,p]) => `<div>${ic(i)}<span><b>${h}</b>${p}</span></div>`).join('');

/* Guided enquiry */
const STATUS = {id:'situation', q:'Where do things stand?', opts:['Regular monthly or yearly filing','Late or missed filings','I have a letter or notice','Not sure']};
const STAFF = {id:'staff', q:'How many people are on payroll?', opts:['1 to 5','6 to 20','21 to 50','More than 50']};
const BEHIND = {id:'behind', q:'How far behind are the records?', opts:['Up to date','1 to 3 months','4 to 12 months','More than a year']};
const TURN = {id:'turnover', q:'Yearly turnover (optional)', opts:['Up to ₦50m','₦50m to ₦100m','Above ₦100m','Prefer not to say'], optional:1};
const SYS = {id:'system', q:'What do you keep records in?', opts:['Excel','QuickBooks','Sage or Peachtree','Paper or nothing yet','Something else']};
const ROLE = {id:'engagement', q:'What kind of arrangement?', opts:['One-off project','Monthly retainer','Part-time role','Full-time role']};
const NEEDS = {
  'VAT':[STATUS,TURN], 'PAYE and payroll':[STATUS,STAFF], 'Withholding tax':[STATUS,TURN], 'Company income tax':[STATUS,TURN],
  'Pension and certificates':[STAFF], 'The 2026 tax law':[TURN], 'Tax records check':[BEHIND,TURN],
  'Books and reconciliation':[BEHIND,SYS], 'Reports and cash flow':[SYS,TURN], 'Finance policies and controls':[STAFF,SYS], 'Hire Noah for a role':[ROLE]
};
const ICON = {'VAT':'receipt','PAYE and payroll':'users-three','Withholding tax':'hand-coins','Company income tax':'buildings','Pension and certificates':'certificate','The 2026 tax law':'books','Tax records check':'magnifying-glass','Books and reconciliation':'arrows-left-right','Reports and cash flow':'chart-bar','Finance policies and controls':'shield-check','Hire Noah for a role':'briefcase'};
const radios = (name, opts) => opts.map((o,i) => `<label><input type="radio" name="${name}" id="${name}-${i}" value="${esc(o)}"><span>${ICON[o] ? ic(ICON[o]) : ''}${esc(o)}</span></label>`).join('');
$('needs').innerHTML = radios('need', Object.keys(NEEDS));
const picked = n => document.querySelector(`input[name="${n}"]:checked`)?.value || '';
const form = $('form');
function extras(){
  const need = picked('need'), keep = {};
  document.querySelectorAll('#extra input:checked').forEach(e => keep[e.name] = e.value);
  $('extra').innerHTML = (NEEDS[need]||[]).map(q => `<fieldset><legend>${esc(q.q)}</legend><div class="opts">${radios(q.id,q.opts)}</div><p class="err" id="e-${q.id}"></p></fieldset>`).join('') + '<div id="follow"></div>';
  document.querySelectorAll('#extra input').forEach(e => { if (keep[e.name] === e.value) e.checked = true; });
  follow();
}
function follow(){
  const box = $('follow'); if (!box) return;
  const s = picked('situation'), old = $('replyBy')?.value || '';
  box.innerHTML = s === 'I have a letter or notice'
      ? '<label for="replyBy">Reply date on the letter (if it has one)<input type="date" id="replyBy" name="replyBy"></label><p id="urgent"></p>'
    : s === 'Late or missed filings' ? '<p class="alert">Late filings can attract penalties for each month they stay open, so this goes in marked as urgent.</p>' : '';
  if ($('replyBy')) { $('replyBy').value = old; urgent(); }
}
function daysLeft(){ const v = $('replyBy')?.value; return v ? days(new Date(v + 'T00:00')) : null; }
function urgent(){
  const n = daysLeft(), p = $('urgent'); if (!p) return;
  const hot = n !== null && n <= 7;
  p.className = hot ? 'alert' : ''; p.style.marginTop = hot ? '14px' : '';
  p.textContent = hot ? (n < 0 ? 'That date has passed.' : n === 0 ? 'That is today.' : n === 1 ? 'That is tomorrow.' : `That is ${n} days away.`) + ' Please also call 0906 926 3212.' : '';
}
form.addEventListener('change', e => {
  if (e.target.name === 'need') extras(); else if (e.target.name === 'situation') follow(); else if (e.target.id === 'replyBy') urgent();
});
// Clear on input, not on blur, so the layout never shifts under a click.
form.addEventListener('input', e => { const er = $('e-' + e.target.name); if (er) { er.textContent = ''; e.target.removeAttribute('aria-invalid'); } });
function priority(){
  const s = picked('situation'), n = daysLeft();
  return s === 'Late or missed filings' || (n !== null && n <= 7) ? 'Urgent' : s === 'I have a letter or notice' ? 'High' : 'Normal';
}
function check(){
  const bad = []; const set = (id,msg,el) => { $('e-'+id).textContent = msg; if (el) el.setAttribute('aria-invalid', !!msg); if (msg) bad.push(el || document.querySelector(`input[name="${id}"]`)); };
  const need = picked('need');
  set('need', need ? '' : 'Choose what you need help with.');
  for (const q of NEEDS[need]||[]) if (!q.optional) set(q.id, picked(q.id) ? '' : 'Choose one option.');
  set('name', $('name').value.trim() ? '' : 'Enter your name.', $('name'));
  set('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('email').value.trim()) ? '' : 'Enter an email address like name@example.com.', $('email'));
  set('phone', $('phone').value.replace(/\D/g,'').length >= 7 ? '' : 'Enter a phone number with at least 7 digits.', $('phone'));
  set('consent', $('consent').checked ? '' : 'Tick this so Noah can reply.', $('consent'));
  bad[0]?.focus(); return !bad.length;
}
function payload(){
  const need = picked('need'), d = {need, priority: priority()};
  for (const q of NEEDS[need]) if (picked(q.id)) d[q.id] = picked(q.id);
  if ($('replyBy')?.value) d.replyBy = $('replyBy').value;
  for (const [k,id] of [['name','name'],['organisation','org'],['email','email'],['phone','phone'],['message','message'],['website','website']]) if ($(id).value.trim()) d[k] = $(id).value.trim();
  return d;
}
const LABEL = {need:'Needs help with',priority:'Priority',situation:'Situation',replyBy:'Reply date on letter',staff:'Staff on payroll',behind:'Records behind',turnover:'Turnover',system:'Records kept in',engagement:'Arrangement',name:'Name',organisation:'Organisation',email:'Email',phone:'Phone',message:'Message'};
const summary = d => Object.keys(LABEL).filter(k => d[k]).map(k => `${LABEL[k]}: ${d[k]}`).join('\n');
form.addEventListener('submit', async e => {
  e.preventDefault(); if (!check()) return;
  const d = payload(), btn = form.querySelector('[type=submit]'); btn.disabled = true; btn.textContent = 'Sending…';
  let ref = '';
  try {
    const r = await fetch('/api/enquiry', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(d)});
    const j = await r.json(); if (r.ok && j.ok) ref = j.reference || 'received';
  } catch {}
  btn.disabled = false; btn.textContent = 'Send enquiry';
  const text = summary(d), q = encodeURIComponent('Hello Noah, I need your help.\n\n' + text), hot = d.priority === 'Urgent';
  const wa = `<a class="btn" href="https://wa.me/${WHATSAPP}?text=${q}" target="_blank" rel="noopener">Send on WhatsApp</a>`;
  $('done').innerHTML = (ref
    ? `<h3>Enquiry sent</h3><p>Your reference is <b>${esc(ref)}</b>. Noah will reply by email or phone.</p>${hot ? '<p class="alert">This is marked urgent. Please also message or call 0906 926 3212.</p>' : ''}`
    : `<h3>One more step to send this</h3><p>The form could not deliver your enquiry by itself. Your answers are ready below, so send them on WhatsApp or by email.</p>`)
    + `<pre>${esc(text)}</pre><div class="acts">${!ref || hot ? wa : ''}${ref ? '' : `<a class="btn line" href="mailto:${EMAIL}?subject=${encodeURIComponent('Enquiry: ' + d.need)}&body=${q}">Send by email</a>`}<button class="btn line" type="button" id="again">${ref ? 'Send another enquiry' : 'Edit my answers'}</button></div>`;
  form.hidden = true; $('done').hidden = false; $('done').focus(); $('done').scrollIntoView({block:'center'});
  $('again').onclick = () => { if (ref) { form.reset(); extras(); } $('done').hidden = true; form.hidden = false; };
});
}
