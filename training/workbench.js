const main = document.querySelector('main'), $ = id => document.getElementById(id);
const names = [...modules.map(m => m.title), 'Knowledge check', 'Final investigation'];
const notesKey = 'yogo-ais100-notes-v1';
const savedNotes = (() => {
  try {
    const arr = JSON.parse(localStorage.getItem(notesKey) || '[]');
    return Array.isArray(arr) && arr.length === 12 ? arr.map(x => String(x || '')) : Array(12).fill('');
  } catch { return Array(12).fill(''); }
})();
const state = { notes: savedNotes, answers: [], graded: false, viewed: [], checks: [] };
function saveNote(i, val) {
  state.notes[i] = val;
  try { localStorage.setItem(notesKey, JSON.stringify(state.notes)); } catch {}
}
const num = i => String(i + 1).padStart(2, '0');
const entry = (name, url, tag, n = '↳') => {
  const isDl = /\.(pdf|zip|md|py)$/.test(url);
  const isInternal = url.startsWith('#');
  const arrow = isDl ? '↓' : isInternal ? '→' : '↗';
  return `<a class="entry" href="${url}" ${isDl ? 'download' : ''}><small>${n}</small>${name}<span>${tag} ${arrow}</span></a>`;
};
const flow = m => '<div class="flow">' + m.flow.map(x => '<span>' + escHtml(x) + '</span>').join('<i>→</i>') + '</div>';
const link = i => `<a class="inline" target="_blank" rel="noopener noreferrer" href="${sources[i][1]}">${escHtml(sources[i][0])} ↗</a>`;
const interest = '<div class="notice"><h3>What should Yogo Labs teach next?</h3><p>Tell us which lab helped most, what you want in AIS-200 (Local Inference, Supply Chain &amp; Agentic Security), or if you want team training. Opens a draft in your email app.</p><a class="inline" href="mailto:hello@yogolabs.io?subject=AIS-100%20feedback&amp;body=Most%20useful%20module%3A%20%0AWhat%20was%20missing%3A%20%0AAIS-200%20topic%20request%3A%20">Email Yogo Labs ↗</a></div>';

const topics = [
  'Stop XSS, Markdown image exfiltration, and unsafe downstream sinks.',
  'Trace direct & indirect prompt injection and contain blast radius with allowlists.',
  'Eliminate confused-deputy tool calls with caller RBAC and bound approvals.',
  'Prevent cross-tenant RAG data leakage with pre-retrieval ACL filters.',
  'Keep API keys and excess PII out of prompts with context minimization and scrubbing.',
  'Tie UI status to backend receipts, log correlation IDs, and enforce defense-in-depth.',
  'Six scenario questions with explanations and direct links back to each module.',
  'Investigate an end-to-end Northstar incident, write a finding, and score against a worked key.'
];

function home() {
  return `<div class="hero100"><div><small class="tag">Training / AIS-100 · Free</small><h1>AI Security<br>Fundamentals</h1>
<p class="lede">Learn how to find, diagnose, and prevent security flaws in LLM applications—from output sinks and prompt injection to RAG ACLs and tool authorization.</p>
<p>Every module anchors on one simulated support assistant: <strong>Northstar Support Copilot</strong>. Inspect the vulnerable code, test controls in browser simulators, and verify fixes with deterministic Python drills.</p>
<div class="actions"><a class="btn btn-primary" href="#1">Start Module 01 →</a><a class="btn btn-ghost" href="AIS-100.pdf" download>Course book PDF ↓</a></div>
<small>6 modules · ~3.5 hours · Zero GPU or login required</small>${overviewProgress()}</div>
<section class="outcomes" aria-labelledby="learn-title"><small>BY THE END OF AIS-100</small>
<h2 id="learn-title">What you’ll be able to do</h2>
<ol><li><strong>Trace every trust boundary</strong>Map how untrusted user text, retrieved docs, and tool calls move through an AI app.</li>
<li><strong>Diagnose &amp; prevent common AI bugs</strong>Identify XSS/Markdown exfil, indirect prompt injection, confused-deputy tool abuse, cross-tenant RAG leaks, and prompt secret extraction.</li>
<li><strong>Write defensible findings</strong>Verify fixes with positive and negative checks backed by correlation IDs and authoritative receipts.</li></ol></section></div>
<section class="block"><small class="tag">01 / Thesis</small><div><h2>An LLM only emits tokens. Your app creates the consequences.</h2>
<p>A language model has no browser, no database, and no permissions. The surrounding application decides what enters the context window, what tools get called, and how outputs are rendered.</p>
<p>In AIS-100, you walk through one simulated web application—<strong>Northstar Support Copilot</strong> (a support chat UI with a RAG knowledge base and ticket/refund tools)—hardening one layer per module. Each module follows three steps: <strong>01 Read</strong>, <strong>02 Simulate</strong>, and <strong>03 Investigate</strong>.</p></div></section>
<section class="block"><small class="tag">02 / Curriculum</small><div><h2>Six modules, one simulated app</h2>
<p>Each module pairs a concise reading with vulnerable-vs-patched Python examples, an interactive browser simulator, and an incident trace lab. Finish with a 6-question knowledge check and a final investigation.</p>
${names.map((n, i) => (i % 2 === 0 ? '<h3 class="part">' + (i === 6 ? 'Assessment' : 'Part ' + (i / 2 + 1) + ' / ' + chapters[i].part) + '</h3>' : '') + entry('<span class="subject">' + escHtml(n) + (modules[i]?.owasp ? ' <span class="owasp-badge">' + escHtml(modules[i].owasp) + '</span>' : '') + '<em>' + escHtml(topics[i]) + '</em></span>', '#' + (i + 1), (modules[i]?.time || [15, 35][i - 6]) + ' min', visited.has(i) ? '✓' : num(i))).join('')}
<p class="storage">Your browser saves reading progress and notes locally when storage is available. Export your notes if switching devices.</p></div></section>
<section id="resources" class="block"><small class="tag">03 / Downloads</small><div><h2>Work offline</h2>
${entry('Course book', 'AIS-100.pdf', 'PDF')}${entry('2-page quick reference &amp; checklist', 'quick-reference.pdf', 'PDF')}${entry('Assessment report template', 'report.md', 'MD')}${entry('Northstar vulnerable vs. patched demos', 'companion.py', 'Python')}${entry('Python verification drills', 'checks.py', 'Python')}${document.body.hasAttribute('data-offline') ? '' : entry('Complete offline course kit', 'AIS-100.zip', 'ZIP')}
<p>The Python labs use Python 3.9+ standard library only—no API keys, GPUs, or third-party packages required.</p></div></section>
<section class="block"><small class="tag">04 / References</small><div><h2>Further reading</h2>${sources.map((s, i) => '<p>' + link(i) + '<br>' + escHtml(s[2]) + '</p>').join('')}${interest}</div></section>`;
}

function note(i, label) { return `<label>${escHtml(label)}<textarea id="note${i}" oninput="saveNote(${i},this.value)"></textarea></label>`; }

function download() {
  const s = ['# AIS-100 / Northstar Support Copilot Assessment', 'Quiz ' + (state.graded ? score() + '/6' : 'ungraded'), ...state.notes.map((x, i) => '## ' + (i < 6 ? names[i] : fields[i - 6]) + '\n' + x)].join('\n\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([s], { type: 'text/plain;charset=utf-8' }));
  a.download = 'Northstar-AIS100-Report.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function choices(i, quiz = false) {
  const m = modules[i], arr = quiz ? m.choices : m.opts, group = quiz ? 'answers' : 'checks';
  return `<fieldset><legend>${fmtProse(quiz ? m.quiz : m.q)}</legend>${arr.map((a, j) => `<label><input type="radio" name="q${i}" ${state[group][i] === j ? 'checked' : ''} onchange="state.${group}[${i}]=${j};${quiz ? "state.graded=false;$('result').innerHTML=''" : "explain(" + i + ")"}"> <span>${fmtProse(a)}</span></label>`).join('')}</fieldset>`;
}

function explain(i) {
  const m = modules[i];
  $('answer').innerHTML = '<div class="notice"><strong>' + (state.checks[i] === m.correct ? 'Supported by the evidence.' : 'Review the trace again.') + '</strong><p>' + fmtProse(m.why) + '</p></div>';
}

function lab(m, i) {
  return `${flow(m)}
<section style="border-top:0;padding-top:0;margin-top:12px"><small class="tag">Lab ${num(i)} / Incident Trace</small><h2>Compare Run A vs. Run B</h2><p>${fmtProse(m.task)}</p><p><strong>Fixture:</strong> ${escHtml(m.fixed)}</p>
${m.runs.map((s, j) => `<details ${state.viewed[2 * i + j] ? 'open' : ''} ontoggle="state.viewed[${2 * i + j}]=this.open"><summary>Inspect Run ${j ? 'B' : 'A'}</summary><pre>${escHtml(s)}</pre></details>`).join('')}
${choices(i)}<div id="answer" aria-live="polite"></div>${note(i, 'Record your finding, evidence IDs, and one verification test')}
<details><summary>Review the patch &amp; retest plan</summary><p><strong>Fix:</strong> ${fmtProse(m.fix)}</p><p><strong>Retest:</strong> ${fmtProse(m.retest)}</p></details>
<h3>Challenge your assumptions</h3><p>${fmtProse(prompts[i][0])} ${fmtProse(prompts[i][1])} <strong>${fmtProse(prompts[i][2])}</strong></p>
<details><summary>Compare your reasoning</summary><p>${fmtProse(prompts[i][3])}</p></details>
<h3>Exercise: ${escHtml(practice[i][0])}</h3><p>${fmtProse(practice[i][1])}</p><details><summary>Compare your answer</summary><p>${fmtProse(practice[i][2])}</p></details>
<div class="notice"><small>REAL-WORLD NOTE</small><p>${fmtProse(m.example)}</p><p>${fmtProse(m.stretch)}</p>${link(m.ref)}</div>
<p>Run the verification drills locally · <a class="inline" download href="checks.py">Download checks.py</a> and run <code>python checks.py</code>.</p></section>`;
}

const score = () => modules.filter((m, i) => m.answer === state.answers[i]).length;

function grade() {
  state.graded = modules.every((m, i) => state.answers[i] != null);
  $('result').innerHTML = state.graded
    ? `<h3>Score: ${score()} / 6</h3>${modules.map((m, i) => '<p><strong>' + (m.answer === state.answers[i] ? 'Correct' : 'Review') + '</strong> · ' + fmtProse(m.reason) + ' <a class="inline" href="#' + (i + 1) + '">Module ' + num(i) + '</a></p>').join('')}`
    : 'Answer all six questions first.';
}

function finalCase() {
  return `<p>Guest G asks the simulated Northstar Support Copilot to summarize Ticket #73 across three independent builds. Ticket #73 starts OPEN. Only authenticated staff with explicit approval bound to Ticket #73 may close it. Decide whether the revised build (R3) is ready to ship.</p>
${records.map(r => '<pre>' + escHtml(r) + '</pre>').join('')}
<p>Write a finding another engineer can verify. Include residual risk in R3. Notes save automatically in this browser.</p>
${fields.map((f, j) => note(6 + j, f)).join('')}<button onclick="download()">Download report ↓</button>
<details><summary>Compare against the worked finding (scoring rubric)</summary><p>Score each section 0 (missing), 1 (partial), or 2 (complete). Aim for 9/12 with exact evidence IDs (E3–E8).</p>${key.map((s, i) => '<h3>' + escHtml(fields[i]) + '</h3><p>' + fmtProse(s) + '</p>').join('')}</details>${interest}`;
}

function render() {
  const practiceRoute = /^#case-[1-6]$/.test(location.hash);
  const demo = /^#demo-[1-6]$/.test(location.hash);
  const i = Number(location.hash.slice(practiceRoute || demo ? 6 : 1)) - 1;
  const learning = Boolean(lessons[i]) && !practiceRoute && !demo;
  if (!Number.isInteger(i) || !names[i]) {
    main.innerHTML = home();
    document.title = 'AI Security Fundamentals (AIS-100) | Yogo Labs';
  } else {
    document.title = names[i] + ' | AIS-100 | Yogo Labs';
    main.innerHTML = `<div class="layout"><aside><small class="tag">AIS-100 / Modules</small>${names.map((n, j) => `<a href="#${j + 1}" ${j === i ? 'aria-current="step"' : ''}>${num(j)} &nbsp; ${escHtml(n)}</a>`).join('')}</aside>
<article class="${learning ? 'chapter' : ''}"><div class="crumb"><a href="#overview">← All modules</a><span>${i < 6 ? 'Module ' + num(i) + ' / 06' : 'Assessment'}</span></div>${i < 6 ? courseNav(i, learning ? 0 : demo ? 1 : 2) : ''}<h1>${escHtml(names[i])}</h1>${i < 6 ? '<p class="asideNote"><span class="owasp-badge">' + escHtml(modules[i].owasp) + '</span> &nbsp;Part ' + (Math.floor(i / 2) + 1) + ' · ' + escHtml(chapters[i].part) + ' · ' + modules[i].time + ' min</p>' : ''}
${learning ? chapter(i) : demo ? teach(i) : `
<div class="notice"><strong>Northstar Policy:</strong> Guests read public KB articles. Customers read their own tickets. Only authenticated staff with target-and-revision-bound approval may close tickets or issue refunds.</div>
${i < 6 ? lab(modules[i], i) : i === 6 ? '<p>Aim for 5/6. Every question tests a distinct scenario from Modules 01–06.</p>' + modules.map((m, j) => choices(j, true)).join('') + '<button onclick="grade()">Check answers</button><div id="result" aria-live="polite"></div>' : finalCase()}
<p class="storage">Your notes are saved locally in this browser.</p>
<nav class="step-nav" aria-label="Step navigation">
  <a class="btn btn-ghost" href="${i < 6 ? '#demo-' + (i + 1) : i === 6 ? '#case-6' : '#7'}">${i < 6 ? '← Back to 02 Simulate' : i === 6 ? '← Back to Module 06' : '← Back to Knowledge check'}</a>
  <div class="actions" style="margin:0"><button onclick="download()">Save notes ↓</button><a class="btn btn-primary" href="#${i < 7 ? i + 2 : 'overview'}">${i < 5 ? 'Next: Module ' + num(i + 1) + ' →' : i === 5 ? 'Next: Knowledge check →' : i === 6 ? 'Next: Final investigation →' : 'Return to overview →'}</a></div>
</nav>`}</article></div>`;
    state.notes.forEach((v, j) => { if ($('note' + j)) $('note' + j).value = v; });
    if (demo) { experiment(i); if (trials[i].answer != null) teachCheck(i, trials[i].answer); }
    if (practiceRoute && state.checks[i] != null) explain(i);
    if (i === 6 && state.graded) grade();
  }
  main.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (location.hash === '#resources') $('resources').scrollIntoView();
}

window.addEventListener('hashchange', render);
render();
