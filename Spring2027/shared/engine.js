/* CVNP2646 Spring 2027 mission engine.
 * Each week's missions.js defines a global WEEK object; this file runs it.
 *
 * WEEK = {
 *   number, operation, opens, due, completeText,   // opens and due are display text
 *   missions: [{
 *     key, label, part,            // part: 'A', 'B' or 'A + B'
 *     briefing,                    // Commander Zhang's line when the mission opens
 *     render() -> html,            // optional teaching content
 *     init(),                      // optional, runs after render
 *     quizTotal,                   // number of answerQuiz() questions in render()
 *     challenges: [{ id, title, security: V, everyday: V }]
 *   }]
 * }
 * V = { scenario, task, starter, hint, solution, expected, tests }  (scenario, task, hint are HTML)
 * `tests` is Python appended to the student's code. The challenge passes when it raises nothing;
 * the text of a failed assert is shown to the student. STDOUT holds what the student's code printed.
 *
 * A mission completes when every quiz answer is right and every challenge has been passed on either
 * track. A mission with neither calls completeMission(id) itself.
 */
const STORAGE_KEY = 'cvnp2646_s27_w' + WEEK.number;
const TRACK_KEY = 'cvnp2646_s27_track';
const MISSIONS = WEEK.missions;
const PLAIN_KEY = 'cvnp2646_s27_plain';
const TRACK_NAMES = { security: 'Security Track', everyday: 'Everyday Track' };
const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/';

const state = { completedMissions: new Set(), currentMission: 0, passed: new Set(), track: 'security', editors: {}, pyodide: null };
const quizState = {};
const cardState = {};

function store(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* private browsing: progress just isn't kept */ } }
function recall(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

function loadState() {
  try {
    const saved = JSON.parse(recall(STORAGE_KEY) || '{}');
    state.completedMissions = new Set(saved.completedMissions || []);
    state.passed = new Set(saved.passed || []);
    state.currentMission = Math.min(saved.currentMission || 0, MISSIONS.length - 1);
  } catch (e) { console.warn('Could not load saved progress:', e); }
  state.track = recall(TRACK_KEY) === 'everyday' ? 'everyday' : 'security';
}
function saveState() {
  store(STORAGE_KEY, JSON.stringify({
    completedMissions: [...state.completedMissions], passed: [...state.passed], currentMission: state.currentMission,
  }));
}
function resetProgress() {
  state.completedMissions.clear(); state.passed.clear();
  Object.keys(quizState).forEach(function (k) { delete quizState[k]; });
  navigateToMission(0);
}

// ===== HEADER, MAP, PROGRESS =====
function pad(n) { return String(n).padStart(2, '0'); }
function isLocked(id) { return id > 0 && !state.completedMissions.has(id) && !state.completedMissions.has(id - 1); }

function renderMissionMap() {
  const nav = document.getElementById('mission-map');
  nav.innerHTML = '';
  MISSIONS.forEach(function (mission, id) {
    if (id > 0) {
      const conn = document.createElement('div');
      conn.className = 'mission-node-connector' + (state.completedMissions.has(id - 1) ? ' completed' : '');
      nav.appendChild(conn);
    }
    const done = state.completedMissions.has(id);
    const active = id === state.currentMission;
    const node = document.createElement('button');
    node.className = 'mission-node ' + (active ? 'active' : done ? 'completed' : isLocked(id) ? 'locked' : 'active');
    node.disabled = isLocked(id);
    if (active) node.setAttribute('aria-current', 'step');
    node.setAttribute('aria-label', 'Mission ' + id + ': ' + mission.label + (done ? ', complete' : isLocked(id) ? ', locked' : ''));
    node.innerHTML = '<div class="mission-icon">' + (done ? '✓' : pad(id)) + '</div><div class="mission-label">' + pad(id) + '\n' + mission.label + '</div>';
    node.addEventListener('click', function () { navigateToMission(id); });
    nav.appendChild(node);
  });
}
function updateProgress() {
  const n = state.completedMissions.size;
  document.getElementById('progress-bar-fill').style.width = (n / MISSIONS.length) * 100 + '%';
  document.getElementById('progress-label').textContent = n + ' / ' + MISSIONS.length + ' MISSIONS COMPLETE';
}
function renderTrackSwitch() {
  const box = document.getElementById('track-switch');
  box.innerHTML = '<span>Challenge track:</span>';
  Object.keys(TRACK_NAMES).forEach(function (t) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'track-btn';
    b.dataset.track = t;
    b.textContent = TRACK_NAMES[t];
    b.setAttribute('aria-pressed', String(state.track === t));
    b.addEventListener('click', function () { setTrack(t); });
    box.appendChild(b);
  });
}
function setTrack(track) {
  if (track === state.track) return;
  state.track = track;
  store(TRACK_KEY, track);
  renderTrackSwitch();
  document.querySelector('.track-btn[data-track="' + track + '"]').focus();
  const host = document.getElementById('challenge-host');
  if (host) renderChallenges(state.currentMission);
}

// ===== NAVIGATION =====
function navigateToMission(id) {
  state.currentMission = id;
  saveState();
  renderMissionMap();
  updateProgress();
  renderMission(id);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  const main = document.getElementById('mission-content');
  main.tabIndex = -1;
  main.setAttribute('aria-label', 'Mission ' + id + ': ' + MISSIONS[id].label);
  main.focus({ preventScroll: true });
  showBriefing(MISSIONS[id].briefing);
}
function completeMission(id) {
  if (state.completedMissions.has(id) && id !== state.currentMission) return;
  state.completedMissions.add(id);
  saveState();
  const content = document.getElementById('mission-content');
  content.classList.add('unlock-flash');
  setTimeout(function () { content.classList.remove('unlock-flash'); }, 700);
  renderMissionMap();
  updateProgress();
  if (id + 1 < MISSIONS.length) {
    offerNext(id);
    announce('Mission complete. The Continue button is below.');
  } else {
    announce(WEEK.completeText);
    showBriefing(WEEK.completeText);
  }
}
// One hidden live region per page, so screen readers hear results that appear away from the focus.
function announce(text) {
  let live = document.getElementById('live-region');
  if (!live) {
    live = document.createElement('div');
    live.id = 'live-region';
    live.className = 'visually-hidden';
    live.setAttribute('role', 'status');
    document.body.appendChild(live);
  }
  live.textContent = '';
  setTimeout(function () { live.textContent = text; }, 100);
}
function offerNext(id) {
  if (document.getElementById('next-mission')) return;
  const panel = document.createElement('div');
  panel.className = 'panel';
  panel.id = 'next-mission';
  panel.innerHTML = '<div class="panel-accent"></div><div role="heading" aria-level="2" class="panel-title">Mission ' + pad(id) + ' complete</div>' +
    '<button class="btn-run" type="button">▶ CONTINUE TO MISSION ' + pad(id + 1) + '</button>';
  panel.querySelector('button').addEventListener('click', function () { navigateToMission(id + 1); });
  document.getElementById('mission-content').appendChild(panel);
}

let briefingInterval = null;
function showBriefing(text) {
  const panel = document.getElementById('briefing-panel');
  const el = document.getElementById('briefing-text');
  if (briefingInterval) clearInterval(briefingInterval);
  if (!text) { panel.classList.add('hidden'); return; }
  panel.classList.remove('hidden');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = text; return; }
  el.textContent = '';
  let i = 0;
  briefingInterval = setInterval(function () {
    i += 2;
    el.textContent = text.slice(0, i);
    if (i >= text.length) clearInterval(briefingInterval);
  }, 28);
  panel.onclick = function () { clearInterval(briefingInterval); el.textContent = text; };
}

// ===== RENDER =====
function renderMission(id) {
  const m = MISSIONS[id];
  document.title = 'Mission ' + pad(id) + ' | ' + WEEK.operation + ' | CVNP2646 Week ' + WEEK.number;
  state.editors = {};
  delete quizState[id];
  delete cardState[m.key];
  const content = document.getElementById('mission-content');
  content.innerHTML = '<div class="part-chip">WEEK ' + WEEK.number + ' // PART ' + m.part + ' // MISSION ' + pad(id) + '</div>' +
    (m.render ? asHeadings(m.render()) : '') + (m.challenges ? '<div id="challenge-host"></div>' : '');
  if (m.challenges) renderChallenges(id);
  if (m.init) m.init();
  if (state.completedMissions.has(id) && id + 1 < MISSIONS.length) offerNext(id);
  if (id === MISSIONS.length - 1) {
    const div = document.createElement('div');
    div.className = 'replay';
    div.innerHTML = '<button class="btn-reset" type="button">↺ Replay this week from the start</button>';
    div.querySelector('button').addEventListener('click', resetProgress);
    content.appendChild(div);
  }
}
// Panel titles are divs in missions.js; mark them so screen readers can jump between them.
function asHeadings(html) {
  return html.replace(/<div class="panel-title/g, '<div role="heading" aria-level="2" class="panel-title');
}

function missionSatisfied(id) {
  const m = MISSIONS[id];
  const answers = Object.values(quizState[id] || {});
  const quizOk = !m.quizTotal || state.completedMissions.has(id) || (answers.length >= m.quizTotal && answers.every(Boolean));
  const challengesOk = !m.challenges || m.challenges.every(function (c) { return state.passed.has(c.id); });
  return quizOk && challengesOk;
}

// ===== QUIZ =====
function answerQuiz(missionId, questionIdx, btn, isCorrect) {
  const q = btn.closest('.quiz-question');
  q.dataset.idx = questionIdx;
  q.querySelectorAll('.quiz-option').forEach(function (b) { b.disabled = true; });
  btn.classList.add(isCorrect ? 'correct' : 'wrong');
  const note = document.createElement('p');
  note.className = 'quiz-result ' + (isCorrect ? 'status-pass' : 'status-fail');
  note.tabIndex = -1;
  note.textContent = (isCorrect ? '✓ Correct: ' : '✗ Not correct: ') + btn.textContent;
  q.appendChild(note);
  note.focus();
  (quizState[missionId] = quizState[missionId] || {})[questionIdx] = isCorrect;
  const answers = Object.values(quizState[missionId]);
  const m = MISSIONS[missionId];
  if (answers.length < m.quizTotal) return;
  const status = document.getElementById('m' + missionId + '-status');
  if (answers.every(Boolean)) {
    if (status) status.innerHTML = '<span class="status-pass">✓ ALL CORRECT' + (missionSatisfied(missionId) ? '' : '. Now finish the challenge below.') + '</span>';
    if (missionSatisfied(missionId)) completeMission(missionId);
    else announce('All correct. Now finish the challenge below.');
  } else if (status) {
    status.innerHTML = '<span class="status-fail">✗ Not all correct yet. Re-read the panels above.</span> <button class="btn-reset" type="button">↺ RETRY MISSED QUESTIONS</button>';
    status.querySelector('button').addEventListener('click', function () { retryQuiz(missionId); });
    announce('Not all correct yet. Use the Retry missed questions button below the questions.');
  }
}
function retryQuiz(missionId) {
  document.querySelectorAll('#mission-content .quiz-question').forEach(function (q) {
    if (quizState[missionId][q.dataset.idx] !== false) return;
    delete quizState[missionId][q.dataset.idx];
    const note = q.querySelector('.quiz-result'); if (note) note.remove();
    q.querySelectorAll('.quiz-option').forEach(function (b) { b.disabled = false; b.classList.remove('wrong', 'correct'); });
  });
  document.getElementById('m' + missionId + '-status').innerHTML = '';
  const first = document.querySelector('#mission-content .quiz-option:not(:disabled)');
  if (first) first.focus();
}

// ===== CONCEPT CARDS =====
// Reveals #<missionKey>-question-panel once every card has been opened.
function visitCard(missionKey, cardIdx, total) {
  const card = document.getElementById('card-' + missionKey + '-' + cardIdx);
  if (card) { card.classList.add('visited'); card.setAttribute('aria-pressed', 'true'); }
  const seen = cardState[missionKey] = cardState[missionKey] || new Set();
  const before = seen.size;
  seen.add(cardIdx);
  const status = document.getElementById('card-' + missionKey + '-status');
  if (status) status.textContent = seen.size + ' / ' + total + ' cards reviewed';
  announce(seen.size + ' of ' + total + ' cards reviewed' + (seen.size >= total ? '. The questions are below.' : ''));
  if (seen.size >= total && before < total) {
    const panel = document.getElementById(missionKey + '-question-panel');
    if (panel) { panel.style.display = 'block'; panel.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }
}
// Concept cards are divs with onclick; make them work from the keyboard too.
document.addEventListener('keydown', function (e) {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('concept-card')) { e.preventDefault(); e.target.click(); }
});
new MutationObserver(function () {
  document.querySelectorAll('.concept-card[onclick]:not([tabindex])').forEach(function (c) { c.tabIndex = 0; c.setAttribute('role', 'button'); });
}).observe(document.documentElement, { childList: true, subtree: true });

// ===== HELPERS =====
function escapeHtml(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
function toggleHint(id, btn) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('hidden');
  if (btn) btn.setAttribute('aria-expanded', String(!el.classList.contains('hidden')));
}
function copyCode(btn) {
  const pre = btn.closest('.code-block') && btn.closest('.code-block').querySelector('pre');
  navigator.clipboard.writeText(pre ? pre.textContent : '').then(function () {
    btn.textContent = 'COPIED';
    setTimeout(function () { btn.textContent = 'COPY'; }, 2000);
  });
}

// ===== PYTHON =====
let pyodideLoading = null;
function loadPython() {
  if (pyodideLoading) return pyodideLoading;
  const note = document.getElementById('pyodide-loader');
  note.textContent = 'Loading the Python engine (first time takes a few seconds)...';
  note.classList.remove('hidden');
  pyodideLoading = new Promise(function (resolve, reject) {
    const s = document.createElement('script');
    s.src = PYODIDE_URL + 'pyodide.js';
    s.onload = resolve;
    s.onerror = function () { reject(new Error('could not download the Python engine')); };
    document.head.appendChild(s);
  }).then(function () { return loadPyodide({ indexURL: PYODIDE_URL }); }).then(function (py) {
    state.pyodide = py;
    note.textContent = '✓ Python engine ready';
    setTimeout(function () { note.classList.add('hidden'); }, 2000);
    return py;
  }).catch(function (e) {
    pyodideLoading = null;
    note.textContent = '⚠ Python engine failed to load. Check your connection, then press RUN to try again.';
    throw e;
  });
  return pyodideLoading;
}
const RUNNER = [
  'import sys, io, traceback',
  'def _run(code, tests):',
  '    out = io.StringIO()',
  '    old, sys.stdout = sys.stdout, out',
  '    ns = {"__name__": "__main__"}',
  '    try:',
  '        try:',
  '            exec(compile(code, "your_code.py", "exec"), ns)',
  '        except (Exception, SystemExit) as e:',
  '            tb = traceback.format_exception(type(e), e, e.__traceback__)',
  '            keep = [tb[0]] + [l for l in tb[1:] if "<exec>" not in l]',
  '            return out.getvalue(), "error", "".join(keep)',
  '        shown = out.getvalue()',
  '        ns["STDOUT"] = shown',
  '        try:',
  '            exec(compile(tests, "checks.py", "exec"), ns)',
  '        except AssertionError as e:',
  '            return shown, "fail", str(e) or "The output is not right yet."',
  '        except (Exception, SystemExit) as e:',
  '            return shown, "fail", type(e).__name__ + ": " + str(e)',
  '        return shown, "pass", ""',
  '    finally:',
  '        sys.stdout = old',
].join('\n');
async function runPython(code, tests) {
  const py = await loadPython();
  const ns = py.globals.get('dict')();
  py.runPython(RUNNER, { globals: ns });
  const result = ns.get('_run')(code, tests || '');
  const r = result.toJs();
  result.destroy();
  return { stdout: r[0], status: r[1], message: r[2] };
}
function createEditor(textareaId, code) {
  const ta = document.getElementById(textareaId);
  ta.value = code;
  const plain = typeof CodeMirror === 'undefined' || recall(PLAIN_KEY) === '1';
  document.getElementById('help-' + textareaId).textContent = plain ? 'Plain text box: Tab moves to the next control. Type 4 spaces to indent.' : 'Keyboard: Tab indents your code. To leave the editor, press Escape, then Tab.';
  if (plain) { // chosen by the student, or CDN blocked
    state.editors[textareaId] = { getValue: function () { return ta.value; }, setValue: function (v) { ta.value = v; } };
    ta.rows = 16; ta.style.width = '100%';
    return;
  }
  state.editors[textareaId] = CodeMirror.fromTextArea(ta, {
    mode: 'python', theme: 'dracula', lineNumbers: true, indentUnit: 4, tabSize: 4, viewportMargin: Infinity,
    extraKeys: { Tab: function (cm) { cm.execCommand('indentMore'); }, 'Shift-Tab': 'indentLess', Esc: function (cm) { cm.getInputField().blur(); } },
  });
  state.editors[textareaId].getInputField().setAttribute('aria-label', 'Python code editor. Tab indents. To leave, press Escape, then Tab.');
}

// ===== CHALLENGES =====
function renderChallenges(id) {
  const m = MISSIONS[id];
  const host = document.getElementById('challenge-host');
  host.innerHTML = m.challenges.map(function (c, i) {
    const v = c[state.track];
    return '<div class="panel challenge" id="ch-' + c.id + '"><div class="panel-accent amber"></div>' +
      '<div role="heading" aria-level="2" class="panel-title amber">Challenge ' + (i + 1) + ': ' + c.title + '<span class="track-chip">' + TRACK_NAMES[state.track] + '</span></div>' +
      '<p><strong>Scenario:</strong> ' + v.scenario + '</p><p style="margin-top:10px;"><strong>Your task:</strong> ' + v.task + '</p>' +
      '<p style="margin-top:10px;"><strong>Expected output:</strong></p><pre class="expected">' + escapeHtml(v.expected) + '</pre>' +
      '<p class="editor-help" id="help-ed-' + c.id + '"></p><button class="btn-hint" type="button" data-act="plain" aria-pressed="' + (recall(PLAIN_KEY) === '1') + '">Plain text box (for screen readers)</button><textarea id="ed-' + c.id + '" spellcheck="false" aria-label="Python code" aria-describedby="help-ed-' + c.id + '"></textarea>' +
      '<div class="btn-row"><button class="btn-run" type="button" data-act="run">▶ RUN</button>' +
      '<button class="btn-reset" type="button" data-act="reset">↺ RESET</button>' +
      '<button class="btn-hint" type="button" data-act="hint" aria-expanded="false">? HINT</button>' +
      '<button class="btn-hint" type="button" data-act="solution" aria-expanded="false">SHOW SOLUTION</button></div>' +
      '<div class="hint-box hidden" id="hint-' + c.id + '">' + v.hint + '</div>' +
      '<div class="hint-box hidden" id="sol-' + c.id + '"><strong>One working solution</strong> (type it yourself, then explain each line):<pre class="expected">' + escapeHtml(v.solution) + '</pre></div>' +
      '<div class="gate-output" id="out-' + c.id + '" aria-live="polite"></div>' +
      '<div class="gate-status" id="st-' + c.id + '" aria-live="polite">' + (state.passed.has(c.id) ? '<span class="status-pass">✓ Passed earlier</span>' : '') + '</div></div>';
  }).join('');
  m.challenges.forEach(function (c) {
    const v = c[state.track];
    createEditor('ed-' + c.id, v.starter);
    document.getElementById('ch-' + c.id).addEventListener('click', function (e) {
      const act = e.target.dataset && e.target.dataset.act;
      if (act === 'run') runChallenge(id, c, v, e.target);
      if (act === 'reset') state.editors['ed-' + c.id].setValue(v.starter);
      if (act === 'plain') {
        const code = state.editors['ed-' + c.id].getValue();
        store(PLAIN_KEY, recall(PLAIN_KEY) === '1' ? '0' : '1');
        renderChallenges(id);
        state.editors['ed-' + c.id].setValue(code);
        document.querySelector('#ch-' + c.id + ' [data-act=plain]').focus();
      }
      if (act === 'hint') toggleHint('hint-' + c.id, e.target);
      if (act === 'solution') toggleHint('sol-' + c.id, e.target);
    });
  });
}
async function runChallenge(id, c, v, btn) {
  const out = document.getElementById('out-' + c.id);
  const st = document.getElementById('st-' + c.id);
  if (btn.getAttribute('aria-disabled') === 'true') return;
  btn.setAttribute('aria-disabled', 'true');
  out.className = 'gate-output';
  out.textContent = 'Running...';
  st.innerHTML = '';
  try {
    const r = await runPython(state.editors['ed-' + c.id].getValue(), v.tests);
    out.textContent = (r.stdout || (r.status === 'error' ? '' : '(no output)')) + (r.status === 'error' ? '\n⚠ ERROR\n' + r.message : '');
    out.className = 'gate-output ' + (r.status === 'pass' ? 'pass' : 'fail');
    if (r.status === 'pass') {
      st.innerHTML = '<span class="status-pass">✓ Challenge passed</span>';
      state.passed.add(c.id);
      saveState();
      if (missionSatisfied(id)) completeMission(id);
      else if (MISSIONS[id].challenges.every(function (x) { return state.passed.has(x.id); })) st.innerHTML += ' <span>Answer the questions above to finish the mission.</span>';
    } else if (r.status === 'fail') {
      st.innerHTML = '<span class="status-fail">✗ ' + escapeHtml(r.message) + '</span>';
    }
  } catch (e) {
    out.textContent = '⚠ ' + e.message;
    out.className = 'gate-output fail';
  }
  btn.removeAttribute('aria-disabled');
}

// ===== BOOT =====
document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('due-line').textContent = 'OPENS ' + WEEK.opens + '  //  DUE ' + WEEK.due;
  loadState();
  if (isLocked(state.currentMission)) state.currentMission = 0;
  renderTrackSwitch();
  renderMissionMap();
  updateProgress();
  renderMission(state.currentMission);
  showBriefing(MISSIONS[state.currentMission].briefing);
});
