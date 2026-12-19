const trials = lessons.map(l => ({ settings: l.inputs.map(() => 0), answer: null, history: [] }));

function experiment(i, reset = false) {
  const l = lessons[i], t = trials[i];
  if (reset) { t.history = []; l.inputs.forEach((_, j) => $('control' + j).selectedIndex = 0); }
  t.settings = l.inputs.map((_, j) => $('control' + j).selectedIndex);
  const summary = t.settings.map((v, j) => l.inputs[j][v + 1]).join(' · ');
  const result = l.calc(t.settings).join('\n');
  if (t.history[0]?.summary !== summary) t.history.unshift({ summary, result });
  t.history.length = Math.min(2, t.history.length);
  $('trial').innerHTML = t.history.map((v, j) =>
    '<small>' + (j ? 'PREVIOUS' : 'CURRENT') + ' / ' + escHtml(v.summary) + '</small><pre>' + escHtml(v.result) + '</pre>'
  ).join('');
}

function teachCheck(i, j) {
  const l = lessons[i];
  trials[i].answer = j;
  $('feedback').innerHTML = '<strong>' + (j === l.answer ? 'Correct.' : 'Not quite.') + '</strong> ' + fmtProse(l.explain);
}

function teach(i) {
  const l = lessons[i], t = trials[i];
  return `<p class="lede">${fmtProse(modules[i].goal)}</p>
  <section><small class="tag">Interactive Simulator / Simulated Northstar Copilot</small><h2>${escHtml(l.worked)}</h2><p>${fmtProse(l.rule)}</p>
  <ol>${l.steps.map(x => '<li>' + fmtProse(x) + '</li>').join('')}</ol>
  <div class="demo"><strong>Try it yourself</strong><p>Change one setting at a time and compare CURRENT vs. PREVIOUS. Everything runs locally in your browser with deterministic rules.</p>
  ${l.inputs.map(([label, ...items], j) => `<label>${escHtml(label)}<select id="control${j}" onchange="experiment(${i})">${items.map((s, k) => '<option ' + (t.settings[j] === k ? 'selected' : '') + '>' + escHtml(s) + '</option>').join('')}</select></label>`).join('')}
  <div aria-live="polite" id="trial"></div><button onclick="experiment(${i},true)">Reset simulator</button></div>
  <h3>What this proves</h3><p>${fmtProse(l.lesson)}</p></section>
  <fieldset><legend>${fmtProse(l.ask)}</legend>${l.opts.map((o, j) => `<label><input type="radio" name="practice" onchange="teachCheck(${i},${j})" ${t.answer === j ? 'checked' : ''}> <span>${fmtProse(o)}</span></label>`).join('')}<p aria-live="polite" id="feedback"></p></fieldset>
  <h3>Next: investigate the trace</h3><p>${fmtProse(l.transfer)}</p>
  <nav class="step-nav" aria-label="Step navigation">
    <a class="btn btn-ghost" href="#${i + 1}">← Back to 01 Read</a>
    <a class="btn btn-primary" href="#case-${i + 1}">Next: 03 Investigate →</a>
  </nav>`;
}
