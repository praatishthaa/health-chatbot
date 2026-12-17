'use strict';
const $ = s => document.querySelector(s);
const log = $('#log'), input = $('#input'), chips = $('#chips');
const STORE = 'saheli.v2';

/* ---------- data ---------- */
const SOS = {
  India: { num: '112', amb: '108', mind: 'Tele-MANAS 14416', dv: 'Women Helpline 181 (or 1091)' },
  US:    { num: '911', amb: '911', mind: '988 (Suicide & Crisis Lifeline)', dv: 'National Domestic Violence Hotline 1‑800‑799‑7233' },
  UK:    { num: '999', amb: '999', mind: 'Samaritans 116 123', dv: 'National Domestic Abuse Helpline 0808 2000 247' },
  EU:    { num: '112', amb: '112', mind: 'your local crisis line', dv: 'your local women’s helpline' }
};
const RED = /chest (pain|pressure|tight)|can'?t breathe|trouble breathing|short(ness)? of breath|unconscious|passed out|seizure|stroke|face (is )?droop|slurred|severe bleeding|won'?t stop bleeding|overdose|poison|anaphyla|(tongue|throat|lips) (is )?swell|swollen (tongue|throat)|vomiting blood|blood in (my )?(stool|vomit)|soak\w* (through )?(a |one |1 )?(pad|tampon)|(pad|tampon).{0,25}(every|each) (hour|hr)|bleed\w*.{0,30}pregnan|pregnan\w*.{0,30}bleed|(baby|fetus).{0,20}(not moving|isn'?t moving|stopped moving|moving less)|reduced (fetal|baby) movement|waters? (has |have )?broke|severe (pelvic|lower belly|lower abdominal) pain/i;
const ABUSE = /hits me|beats? me|abus|domestic violence|scared of (my )?(husband|partner|boyfriend|in-?laws)|forced me|unsafe at home|harass|assault|\brape|molest|stalk/i;
const MIND = /suicid|kill myself|end my life|want to die|self[- ]?harm|hurt myself/i;

const KB = [
 { k: /heavy (period|bleed)|clots|unusual bleeding|spotting|bleeding between|periods? (are |is )?(too )?long/, t: 'Heavy or unusual bleeding',
   say: 'Heavy periods are common, and often treatable. Ongoing heavy bleeding can cause anaemia.',
   care: ['Note how many pads or tampons you use and for how many days', 'Eat iron-rich foods: lentils, leafy greens, chickpeas, jaggery', 'Ask a doctor about treatments that reduce bleeding'],
   see: ['Soaking a pad or tampon every hour for several hours: get emergency care', 'Periods over 7 days, or clots larger than a coin', 'Bleeding between periods, after sex, or after menopause', 'Tiredness, breathlessness, or dizziness'] },
 { k: /cramp|period pain|dysmenorr|painful period|pelvic pain|endometrio/, t: 'Period pain',
   say: 'Mild to moderate cramps are common and come from the uterus contracting.',
   care: ['A hot water bottle on the lower belly', 'Gentle movement: walking, yoga, stretching', 'Ibuprofen with food can help if it’s safe for you; follow the label'],
   see: ['Pain that stops you working or studying', 'Pain that is new, getting worse, or with pain during sex (possible endometriosis)', 'Sudden severe one-sided pelvic pain: get care today'] },
 { k: /irregular|missed period|late period|skipped period|no period|period is late/, t: 'Irregular or missed periods',
   say: 'Cycles of 21–35 days are typical. Stress, travel, weight change, thyroid issues, and PCOS can all shift them.',
   care: ['Take a pregnancy test if you could be pregnant', 'Track your start dates for three months', 'Keep sleep, meals, and activity steady'],
   see: ['No period for 3 months and not pregnant', 'Cycles regularly shorter than 21 or longer than 35 days', 'Also excess hair, acne, or milk discharge'] },
 { k: /pcos|pcod|polycystic|facial hair|hirsut/, t: 'PCOS / PCOD',
   say: 'PCOS is a common hormone condition. It can cause irregular periods, acne, extra hair growth, and weight changes. It is manageable.',
   care: ['Regular movement: about 30 minutes most days', 'Whole grains, pulses, vegetables; fewer sugary and refined foods', 'Steady sleep; even 5–10% weight loss helps if you are above a healthy weight'],
   see: ['For diagnosis: it needs a clinician, blood tests, and often an ultrasound', 'Trying to conceive without success', 'Missing periods for months'] },
 { k: /pms|pmdd|mood swing|premenstrual|before (my )?period/, t: 'PMS and mood before periods',
   say: 'Many women feel bloated, tired, or low in the week before a period.',
   care: ['Regular sleep and exercise', 'Less caffeine and salt; calcium-rich foods', 'Track symptoms to see your pattern'],
   see: ['Severe mood drops, rage, or hopelessness each cycle (could be PMDD)', 'Symptoms that disrupt work or relationships'] },
 { k: /pregnan|trimester|prenatal|antenatal|morning sickness|expecting|conceiv/, t: 'Pregnancy',
   say: 'Good early care makes a big difference. Book an antenatal visit as soon as you know.',
   care: ['Folic acid (usually 400 mcg daily) before and in early pregnancy', 'For nausea: small frequent meals, ginger, sips of fluid', 'No alcohol or smoking; check every medicine with a clinician'],
   see: ['Any bleeding, leaking fluid, or severe belly pain: get care today', 'Severe headache, vision changes, or sudden face or hand swelling', 'Baby moving much less than usual'] },
 { k: /\buti\b|burning (when|while) (peeing|urinat)|urinary|frequent urination|pee(ing)? a lot/, t: 'Urinary infection (UTI)',
   say: 'UTIs are very common in women and usually need antibiotics from a clinician.',
   care: ['Drink plenty of water', 'Pee after sex and don’t hold it in', 'Don’t wait it out: see a doctor within a day or two'],
   see: ['Fever, back or side pain, or blood in urine: same day', 'If you are pregnant: same day', 'Repeated infections'] },
 { k: /discharge|yeast|vaginal|thrush|bacterial vaginosis|\bbv\b|itch(y|ing) down/, t: 'Vaginal discharge or itching',
   say: 'Discharge changes with your cycle and is normal. Changes in smell, colour, or itch are worth a look.',
   care: ['Cotton underwear; wash with water or a mild unscented wash', 'Avoid douching and scented products', 'Thick white discharge with itch is often thrush; a pharmacist can help'],
   see: ['Fishy smell, grey, green, or yellow discharge', 'Pelvic pain, sores, or bleeding', 'If pregnant, or it keeps returning'] },
 { k: /breast|lump|nipple/, t: 'Breast changes',
   say: 'Most breast lumps are not cancer, but every new lump should be checked.',
   care: ['Get familiar with how your breasts normally look and feel', 'Note when a change started and where it is', 'Ask your doctor when to start screening'],
   see: ['Any new lump or thickening that doesn’t go after your period', 'Skin dimpling, nipple turning inward, or bloody discharge', 'One-sided persistent pain or redness'] },
 { k: /menopaus|hot flash|hot flush|perimenopaus|night sweats/, t: 'Perimenopause and menopause',
   say: 'This transition usually happens around 45–55 and is normal, though symptoms can be hard.',
   care: ['Dress in layers; keep your bedroom cool', 'Cut back on caffeine, alcohol, and spicy food if they trigger flushes', 'Strength exercise plus calcium and vitamin D for your bones'],
   see: ['Any bleeding after 12 months without a period', 'Symptoms affecting sleep, mood, or daily life (treatments exist, including HRT)'] },
 { k: /postpartum|after (delivery|birth|childbirth)|breastfeed|lactat|new mom|baby blues|newborn/, t: 'After having a baby',
   say: 'Recovery takes time. The “baby blues” in the first two weeks are common.',
   care: ['Sleep when you can and accept help', 'Eat regularly, drink water, take gentle walks', 'Talk to someone about how you feel'],
   see: ['Sadness or anxiety beyond two weeks, or thoughts of harming yourself or the baby: talk to someone today', 'Fever, foul discharge, or a hot red hard patch on a breast', 'Leg swelling or pain, or soaking pads quickly: get emergency care'] },
 { k: /anemi|anaemi|iron|hemoglobin|haemoglobin|low hb|pale/, t: 'Anaemia and iron',
   say: 'Anaemia is common in women, especially with heavy periods or pregnancy. It causes tiredness, breathlessness, and paleness.',
   care: ['Iron-rich foods: lentils, spinach, chickpeas, jaggery, meat, eggs', 'Add vitamin C (lemon, amla, citrus) to meals', 'Keep tea and coffee away from meals'],
   see: ['Get a blood test (haemoglobin, ferritin) before starting iron tablets', 'Heavy periods or pregnancy', 'Breathlessness, racing heart, or fainting'] },
 { k: /thyroid|\btsh\b|hair (fall|loss)|hair thinning/, t: 'Thyroid and hair loss',
   say: 'Thyroid problems are more common in women and can affect energy, weight, periods, mood, and hair.',
   care: ['Don’t self-treat; a simple blood test (TSH) can tell', 'Iron and protein matter for hair too', 'Be patient: hair recovery takes months'],
   see: ['Fatigue, weight change, feeling cold or hot, or neck swelling', 'Sudden or patchy hair loss'] },
 { k: /contracept|birth control|\biud\b|morning.?after|i-?pill|emergency pill/, t: 'Contraception',
   say: 'There are many safe options. The right one depends on your health and plans.',
   care: ['Talk to a doctor or family-planning clinic about options', 'Emergency contraception works best the sooner you take it; some types work up to 3 days, others up to 5', 'Condoms also protect against infections'],
   see: ['Soon after unprotected sex, for emergency options', 'For STI testing, or if a period doesn’t come after emergency contraception'] },
 { k: /calcium|bone|osteopor|vitamin d|joint pain/, t: 'Bone health',
   say: 'Women lose bone faster after menopause, so building strength earlier pays off.',
   care: ['Calcium: milk, curd, ragi, sesame, greens (about 1,000 mg a day; more after 50)', 'Morning sunlight and weight-bearing exercise', 'Avoid smoking and heavy alcohol'],
   see: ['Fractures from minor falls', 'Loss of height or a rounded back', 'Ask about a bone density scan after menopause'] },
 { k: /stress|anxi|panic|worried|overwhelm|low mood|sad|depress|low or stressed/, t: 'Stress and mood',
   say: 'What you’re feeling is common and treatable, and hormones, sleep, and life load all play a part.',
   care: ['Breathe in for 4, out for 6 for two minutes (try the sidebar exercise)', 'A 10-minute walk outside', 'Tell one person you trust'],
   see: ['Low mood or anxiety most days for two weeks', 'Panic attacks, or trouble working or sleeping', 'Any thought of self-harm: reach out today'] },
 { k: /sleep|insomnia|can.?t sleep|tired|fatigue/, t: 'Sleep and tiredness',
   say: 'Sleep dips around periods, pregnancy, and menopause. Routine helps.',
   care: ['Same wake time daily', 'No caffeine after noon; screens off an hour before bed', 'Check iron and thyroid if tiredness is constant'],
   see: ['Tiredness for weeks despite sleep', 'Loud snoring with daytime sleepiness'] },
 { k: /headache|migraine/, t: 'Headache',
   say: 'Many women notice headaches or migraines linked to their cycle, sleep, or dehydration.',
   care: ['Water, a snack, and a rest in a dim room', 'Cool compress on forehead or neck', 'Note if they cluster before your period'],
   see: ['Sudden worst-ever headache', 'In pregnancy with vision changes or swelling', 'With fever and stiff neck, or weakness'] },
 { k: /fever|temperature/, t: 'Fever',
   say: 'Most fevers are from infections and pass in 2–3 days.',
   care: ['Rest and fluids', 'Light clothing', 'Paracetamol per the label if uncomfortable; in pregnancy, check with a clinician'],
   see: ['Above 39.5°C (103°F) or over 3 days', 'Rash, stiff neck, confusion, breathlessness', 'Fever in pregnancy or after delivery'] },
 { k: /cough|cold|runny nose|congest|flu|sore throat/, t: 'Cold, cough, or sore throat',
   say: 'Usually viral and clears in 7–10 days.',
   care: ['Warm fluids and honey', 'Salt-water gargles; steam', 'Rest'],
   see: ['Breathlessness or wheezing', 'Cough over 3 weeks', 'In pregnancy, check medicines first'] },
 { k: /stomach|nausea|vomit|diarrh|loose motion|indigestion|acid|bloat/, t: 'Stomach upset',
   say: 'Often a mild bug or food. Fluids come first.',
   care: ['Sip ORS often', 'Bland food: rice, banana, curd', 'Avoid oily and spicy food'],
   see: ['Dehydration signs or blood in stool', 'Severe belly pain', 'Over 2–3 days, or in pregnancy'] },
 { k: /diet|nutrition|eat|weight|protein|vitamin|water|hydrat|exercise|workout|fitness/, t: 'Eating well and staying active',
   say: 'Aim for variety: half the plate vegetables and fruit, a quarter protein, a quarter whole grains. Move about 150 minutes a week.',
   care: ['Sahelis, eggs, dairy, nuts, or fish daily', 'Water through the day', 'Brisk walks plus two strength sessions a week'],
   see: ['Unexplained weight change', 'Before supplements if you take medicines or are pregnant'] }
];
const CHIPS = ['Period pain', 'Check my symptoms', 'Pregnancy care', 'Feeling low or stressed', 'Track my cycle'];

/* ---------- state ---------- */
let hist = [], flow = null, speak = false, region = 'India';
try { hist = JSON.parse(localStorage.getItem(STORE)) || []; } catch {}
try { region = localStorage.getItem('saheli.region') || (Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Kolkata' ? 'India' : 'US'); } catch {}
let priv = false; try { priv = localStorage.getItem('saheli.priv') === '1'; } catch {}
if (priv) hist = [];
const save = () => { if (priv) return; try { localStorage.setItem(STORE, JSON.stringify(hist.slice(-80))); } catch {} };

/* ---------- rendering ---------- */
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const list = a => '<ul>' + a.map(x => `<li>${fmt(x)}</li>`).join('') + '</ul>';

function add(who, html, cls = '') {
  const d = document.createElement('div');
  d.className = `msg ${who} ${cls}`; d.innerHTML = html;
  log.append(d); log.scrollTop = log.scrollHeight; return d;
}
function setChips(a) {
  chips.replaceChildren(...a.map(t => Object.assign(document.createElement('button'), { type: 'button', textContent: t, onclick: () => send(t) })));
}
async function bot(html, { cls = '', plain = '', keep = true } = {}) {
  document.body.classList.add('thinking');
  await new Promise(r => setTimeout(r, 450 + Math.random() * 350));
  document.body.classList.remove('thinking');
  add('bot', html, cls);
  if (keep) { hist.push({ who: 'bot', html, cls }); save(); }
  if (speak && 'speechSynthesis' in window) {
    const u = new SpeechSynthesisUtterance(plain || log.lastChild.textContent);
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }
}
const sosHtml = () => { const s = SOS[region]; return `<b class="big">Call ${s.num} now</b><p>Ambulance: ${s.amb}. If you can, stay with someone and don’t drive yourself.</p>`; };

/* ---------- brain ---------- */
async function reply(text) {
  const s = SOS[region];
  if (MIND.test(text)) {
    return bot(`<p><b>I’m really glad you said something.</b> You deserve support right now.</p><p>Please contact <b>${esc(s.mind)}</b> or call <b>${s.num}</b> if you might act on these thoughts. If you can, tell someone near you where you are.</p><p>I’m here to keep talking if you’d like.</p>`, { cls: 'sos' });
  }
  if (ABUSE.test(text)) {
    return bot(`<p><b>You deserve to be safe, and this is not your fault.</b></p><p>You can talk to <b>${esc(s.dv)}</b>. If you are in danger right now, call <b>${s.num}</b>.</p><p>Worried someone might see this screen? Tap <b>Quick exit</b> (or press Esc twice), and turn on <b>Private mode</b> in the menu so nothing is saved.</p><p>I’m here if you want to talk it through.</p>`, { cls: 'sos' });
  }
  if (RED.test(text)) {
    flow = null;
    return bot(`<p>What you describe can be serious.</p>${sosHtml()}<p>Don’t wait for a chat reply.</p>`, { cls: 'sos', plain: `Call ${s.num} now.` });
  }
  if (flow) return stepFlow(text);
  if (/^(hi|hello|hey|namaste)\b/i.test(text)) return bot('<p>Hi, I’m Saheli. Tell me what’s going on, or pick a suggestion below.</p>');
  if (/track|calculator|ovulat|fertile window|when.*next period/i.test(text)) { $('#cyc').showModal(); return bot('<p>Opened the period and ovulation tracker.</p>', { keep: false }); }
  if (/due date|\bedd\b/i.test(text)) { $('#due').showModal(); return bot('<p>Opened the due date calculator.</p>', { keep: false }); }
  if (/thank/i.test(text)) return bot('<p>You’re welcome. Look after yourself.</p>');
  if (/check.*symptom|symptom.*check/i.test(text)) return startFlow();
  if (/bmi/i.test(text)) { $('#bmi').showModal(); return bot('<p>Opened the BMI calculator.</p>', { keep: false }); }
  if (/breath|calm|relax/i.test(text)) { $('#breath').showModal(); return bot('<p>Opened a guided breathing exercise.</p>', { keep: false }); }

  const hit = KB.find(e => e.k.test(text.toLowerCase()));
  if (hit) {
    setChips(['Check my symptoms', 'Something else']);
    return bot(card(hit));
  }
  if (window.PULSE_ENDPOINT) {
    try {
      const r = await fetch(window.PULSE_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text, messages: hist.slice(-12) }) });
      const j = await r.json(); return bot(`<p>${fmt(j.reply || 'No reply.')}</p>`);
    } catch { /* fall through */ }
  }
  setChips(CHIPS);
  bot('<p>I’m not sure I caught that. Try naming a symptom, like “sore throat” or “back pain”, or start a guided check.</p>');
}
const card = e => `<h3>${esc(e.t)}</h3><p>${fmt(e.say)}</p><h3>What can help</h3>${list(e.care)}<div class="see"><h3>See a clinician if</h3>${list(e.see)}</div>`;

/* ---------- guided symptom check ---------- */
const STEPS = [
  { q: 'What’s the main symptom?', o: ['Period pain', 'Unusual bleeding', 'Pelvic pain', 'Burning when peeing', 'Breast change'] },
  { q: 'How long has it been going on?', o: ['Today', '1–3 days', '4+ days', 'Weeks'] },
  { q: 'How strong is it?', o: ['Mild', 'Moderate', 'Severe'] },
  { q: 'Do any of these apply?', o: ['High fever', 'Hard to breathe', 'Severe pain', 'Heavy bleeding', 'Confused or faint', 'Might be pregnant', 'None of these'] }
];
async function startFlow() { flow = { i: 0, a: [] }; setChips(STEPS[0].o); return bot(`<p>Four quick questions. <b>${STEPS[0].q}</b></p>`); }
async function stepFlow(text) {
  flow.a.push(text); flow.i++;
  if (flow.i < STEPS.length) { setChips(STEPS[flow.i].o || []); return bot(`<p><b>${STEPS[flow.i].q}</b></p>`); }
  const [sym, dur, sev, flag] = flow.a; flow = null;
  const urgent = /severe/i.test(sev) || /high fever|hard|severe|heavy|confus/i.test(flag);
  const long = /4\+|weeks/i.test(dur);
  const level = urgent ? 'Get medical care today' : long ? 'Book a doctor’s appointment this week' : 'Home care is reasonable for now';
  const hit = KB.find(e => e.k.test(sym.toLowerCase()));
  setChips(['Check my symptoms', 'Something else']);
  bot(`<h3>${level}</h3><p>${esc(sym)}, ${esc(dur.toLowerCase())}, ${esc(sev.toLowerCase())}. ${esc(flag === 'None of these' ? 'No warning signs reported.' : 'You flagged: ' + flag.toLowerCase() + '.')}</p>${urgent ? '<p>Warning signs are worth a prompt in-person check. If it gets worse, call ' + SOS[region].num + '.</p>' : ''}${/pregnant/i.test(flag) ? '<p>If you may be pregnant, take a home pregnancy test and check any medicine with a clinician first.</p>' : ''}${hit ? card(hit) : '<p>I don’t have a guide for that symptom, so a clinician or pharmacist is a good next stop.</p>'}`);
}

/* ---------- input ---------- */
async function send(text) {
  text = (text || '').trim(); if (!text) return;
  add('me', esc(text)); hist.push({ who: 'me', html: esc(text) }); save();
  input.value = ''; setChips([]); await reply(text);
}
$('#form').onsubmit = e => { e.preventDefault(); send(input.value); };

/* ---------- tools ---------- */
const sosLine = () => { const s = SOS[region]; $('#sosnums').textContent = `Emergency ${s.num}\nAmbulance ${s.amb}`; $('#helpl').textContent = 'Safety and abuse: ' + s.dv; };
$('#region').innerHTML = Object.keys(SOS).map(r => `<option${r === region ? ' selected' : ''}>${r}</option>`).join('');
$('#region').onchange = e => { region = e.target.value; try { localStorage.setItem('saheli.region', region); } catch {} sosLine(); };
sosLine();

const actions = {
  check: startFlow,
  cycle: () => $('#cyc').showModal(),
  due: () => $('#due').showModal(),
  bmi: () => $('#bmi').showModal(),
  breathe: () => $('#breath').showModal(),
  clear() { hist = []; save(); log.replaceChildren(); flow = null; greet(); },
  export() {
    const t = [...log.children].map(m => (m.classList.contains('me') ? 'You: ' : 'Saheli: ') + m.innerText.replace(/\n+/g, ' ')).join('\n\n');
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([t], { type: 'text/plain' })), download: 'pulse-chat.txt' });
    a.click(); URL.revokeObjectURL(a.href);
  }
};
document.querySelectorAll('[data-act]').forEach(b => b.onclick = () => { document.body.classList.remove('open'); actions[b.dataset.act](); });
log.addEventListener('click', () => document.body.classList.remove('open'));
$('#menu').onclick = () => document.body.classList.toggle('open');
$('#speak').onclick = e => { speak = !speak; e.target.setAttribute('aria-pressed', speak); if (!speak) speechSynthesis.cancel(); };

/* BMI */
const bmi = () => {
  const h = +$('#h').value / 100, w = +$('#w').value, o = $('#bmiout');
  if (!h || !w) return o.textContent = 'Enter both values.';
  const v = w / (h * h);
  o.textContent = `BMI ${v.toFixed(1)}: ${v < 18.5 ? 'below the typical range' : v < 25 ? 'in the typical range' : v < 30 ? 'above the typical range' : 'well above the typical range'}. BMI is a rough screen; it ignores muscle, age, and body shape.`;
};
$('#h').oninput = $('#w').oninput = bmi;

/* Breathing */
let timer;
const orb = $('#orb'), cue = $('#cue');
$('#bstart').onclick = () => {
  clearTimeout(timer); let n = 0;
  const phases = [['Breathe in', 4, 1], ['Hold', 7, 1], ['Breathe out', 8, .6]];
  (function next() {
    if (n >= 12) { cue.textContent = 'Done'; orb.style.transform = 'scale(.6)'; return; }
    const [label, sec, scale] = phases[n % 3]; n++;
    cue.textContent = label; orb.style.transition = `transform ${sec}s ease-in-out`; orb.style.transform = `scale(${scale})`;
    timer = setTimeout(next, sec * 1000);
  })();
};
$('#breath').onclose = () => { clearTimeout(timer); cue.textContent = 'Ready'; orb.style.transform = 'scale(.6)'; };

/* Voice input */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SR) {
  const rec = new SR(); rec.lang = navigator.language || 'en-IN';
  rec.onresult = e => { input.value = e.results[0][0].transcript; send(input.value); };
  rec.onend = () => $('#mic').classList.remove('on');
  $('#mic').onclick = () => { try { rec.start(); $('#mic').classList.add('on'); } catch {} };
} else $('#mic').hidden = true;

/* Theme */
const root = document.documentElement;
const dark = matchMedia('(prefers-color-scheme: dark)').matches;
try { root.dataset.theme = localStorage.getItem('saheli.theme') || (dark ? 'dark' : 'light'); } catch { root.dataset.theme = 'light'; }
$('#theme').onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('saheli.theme', root.dataset.theme); } catch {} };

/* Cycle and due date */
const D = v => { const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d); };
const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const F = d => d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
const today = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
function cyc() {
  const v = $('#lmp').value, L = +$('#cl').value || 28, o = $('#cyout');
  if (!v || L < 20 || L > 45) return o.textContent = 'Pick the first day of your last period and a cycle length of 20–45 days.';
  let n = plus(D(v), L); const t = today();
  for (let i = 0; i < 24 && n < t; i++) n = plus(n, L);
  const ov = plus(n, -14);
  o.innerHTML = `Next period: <b>${F(n)}</b><br>Likely ovulation: <b>${F(ov)}</b><br>Fertile window: <b>${F(plus(ov, -5))} to ${F(plus(ov, 1))}</b><br><small>Estimates only. Don’t rely on this for contraception.</small>`;
}
function due() {
  const v = $('#lmp2').value, o = $('#dueout');
  if (!v) return o.textContent = 'Pick the first day of your last period.';
  const s0 = D(v), days = Math.round((today() - s0) / 864e5), w = Math.floor(days / 7);
  if (days < 0 || w > 42) return o.textContent = 'That date doesn’t look right. Check it.';
  o.innerHTML = `Estimated due date: <b>${F(plus(s0, 280))}</b><br>Now: <b>${w} weeks ${days % 7} days</b> (${w < 14 ? 'first' : w < 28 ? 'second' : 'third'} trimester)<br><small>A scan gives a more accurate date. Book antenatal care early.</small>`;
}
$('#lmp').oninput = $('#cl').oninput = cyc;
$('#lmp2').oninput = due;

/* Privacy and quick exit */
const pb = $('#priv'); pb.setAttribute('aria-pressed', priv);
pb.onclick = () => {
  priv = !priv; pb.setAttribute('aria-pressed', priv);
  try { localStorage.setItem('saheli.priv', priv ? '1' : '0'); priv ? localStorage.removeItem(STORE) : save(); } catch {}
};
const leave = () => { log.replaceChildren(); input.value = ''; location.replace('https://www.google.com'); };
$('#exit').onclick = leave;
let lastEsc = 0;
addEventListener('keydown', e => { if (e.key === 'Escape') { if (Date.now() - lastEsc < 600) leave(); lastEsc = Date.now(); } });

/* ---------- start ---------- */
function greet() {
  add('bot', '<p>Hi, I’m <b>Saheli</b>, your health companion. Ask about periods, PCOS, pregnancy, UTIs, breast health, menopause, anaemia, or everyday symptoms. I’ll flag emergencies straight away.</p><p>Chats stay on your device. <b>Quick exit</b> (or Esc twice) hides this page instantly, and <b>Private mode</b> stops anything being saved. I share general information and can’t diagnose.</p>');
  setChips(CHIPS);
}
if (hist.length) { hist.forEach(m => add(m.who, m.html, m.cls || '')); setChips(CHIPS); } else greet();
