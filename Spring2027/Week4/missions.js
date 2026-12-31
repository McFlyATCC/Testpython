/* CVNP2646 Spring 2027, Week 4 missions. The WEEK format is documented at the top of ../shared/engine.js. */
const WEEK = (function () {

// One multiple-choice question. options = [[html, isCorrect], ...]; mission = index in the missions list below.
function quiz(mission, idx, question, options) {
  return '<div class="quiz-question"><p><strong>Q' + (idx + 1) + ':</strong> ' + question + '</p><div class="quiz-options">' +
    options.map(function (o) {
      return '<button class="quiz-option" onclick="answerQuiz(' + mission + ', ' + idx + ', this, ' + o[1] + ')">' + o[0] + '</button>';
    }).join('') + '</div></div>';
}
function everyday(html) { return '<div class="success-box"><strong>Everyday Track:</strong> ' + html + '</div>'; }

// ===================================================
// MISSION 00: ORIENT
// ===================================================
function renderOrient() {
  return `
  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">Two Tools, One Week</div>
    <p>Both tools this week read JSON, check it carefully, and report what they found. The validation habits you build in Part A are exactly what Part B needs.</p>
    <div style="overflow-x:auto;"><table>
      <thead><tr><th></th><th>Part A: Config-Driven Planner</th><th>Part B: Multi-Feed Aggregator</th></tr></thead>
      <tbody>
        <tr><td><strong>Job</strong></td><td>Read a plan from a JSON file, validate it on four levels, and print a dry run of what would happen</td><td>Load three JSON feeds with three layouts, merge them into one clean list, and write three output files</td></tr>
        <tr><td><strong>Security Track</strong></td><td>Backup planner for security logs</td><td>Threat intelligence aggregator</td></tr>
        <tr><td><strong>Everyday Track</strong></td><td>Bookmobile load planner for a library van</td><td>Community events aggregator for three town calendars</td></tr>
        <tr><td><strong>Points</strong></td><td>35</td><td>35</td></tr>
      </tbody>
    </table></div>
    <p>Pick one track per part. You can mix them. Use the track buttons at the top of this page to switch the challenges here at any time.</p>
  </div>

  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Your Week</div>
    <div style="overflow-x:auto;"><table>
      <thead><tr><th>When</th><th>Goal</th></tr></thead>
      <tbody>
        <tr><td>Mon-Tue, Feb 1-2</td><td>Part A lab and Missions 01-02. Design your schema, get <code>load_config()</code> and <code>validate_config()</code> working.</td></tr>
        <tr><td>Wed, Feb 3</td><td>Mission 03. Simulation and report done, Part A pushed.</td></tr>
        <tr><td>Thu, Feb 4</td><td>Part B lab and Missions 04-05. Feeds ready, all three loading and normalizing.</td></tr>
        <tr><td>Fri-Sat, Feb 5-6</td><td>Missions 06-07. Validation, deduplication, filtering, and the three outputs.</td></tr>
        <tr><td>Sun, Feb 7</td><td>README, one video, PDF, and Quiz 4. Everything is due at 11:59 pm Central.</td></tr>
      </tbody>
    </table></div>
  </div>

  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">Quick JSON Refresher</div>
    <div class="code-block">
      <span class="code-lang-tag">json</span>
      <pre>{
  "plan_name": "Daily Backup",
  "active": true,
  "retention_days": 90,
  "sources": ["/var/log", "/var/db"]
}</pre>
    </div>
    <p>Every value has a <strong>type</strong>. After <code>json.load()</code>, <code>"Daily Backup"</code> is a <code>str</code>, <code>true</code> becomes <code>True</code> (a <code>bool</code>), <code>90</code> is an <code>int</code>, <code>[...]</code> is a <code>list</code>, and the whole <code>{...}</code> is a <code>dict</code>.</p>
  </div>

  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Orientation Check</div>` +
    quiz(0, 0, 'What does the Part A planner do with real files or books?', [
      ['Copies them, then prints a report of what it moved', false],
      ['Reads the real folders, but does not copy anything', false],
      ['Nothing. It makes up sample data to show what WOULD happen', true],
      ['Deletes the old ones to free up space', false]]) +
    quiz(0, 1, 'Which type does Python give you for the JSON value <code>"true"</code>, with the quotes?', [
      ['<code>str</code>', true],
      ['<code>bool</code>', false],
      ['<code>int</code>', false],
      ['It is a syntax error', false]]) +
    quiz(0, 2, 'How many videos do you record this week?', [
      ['Two, one per part', false],
      ['One, 3-6 minutes, covering both parts', true],
      ['One, 10 minutes, Part B only', false],
      ['None, the PDF is enough', false]]) + `
    <div id="m0-status" class="gate-status"></div>
  </div>`;
}

// ===================================================
// MISSION 01: CONFIG
// ===================================================
function renderConfig() {
  return `
  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">Why Config-Driven Programming?</div>
    <p>Hard-coding paths in scripts is a maintainability trap. When the backup destination changes, you open the code, hunt for the string, change it, hope you did not break anything, and push again.</p>
    <p>Config-driven programming solves this: keep behavior in JSON files, keep logic in Python files. Swap the config, get different behavior. Zero code changes.</p>
    <div class="danger-box">
      <strong>THE SCENARIO:</strong> The previous analyst hard-coded <code>"/var/log/firewall"</code> directly into the Python script. When the log path changed during a server migration, nobody updated the script. For 11 days, no logs were backed up.
    </div>
    ${everyday('same trap, different van. If the bookmobile stops are typed into the code, every schedule change needs a programmer. In a JSON file, anyone on the outreach team can edit them.')}
  </div>

  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">Open All Four Schema Cards</div>
    <p style="color:var(--text-dim);">A config schema has four sections. Click each card. The questions unlock when you have opened all four.</p>
    <div class="concept-grid">
      <div class="concept-card" id="card-CONFIG-0" onclick="visitCard('CONFIG', 0, 4)">
        <h3>1. Metadata</h3>
        <p>Strings that say what this plan is: <code>plan_name</code>, <code>version</code>, <code>created_by</code>, <code>description</code>. The same four fields on both tracks.</p>
      </div>
      <div class="concept-card" id="card-CONFIG-1" onclick="visitCard('CONFIG', 1, 4)">
        <h3>2. A list section</h3>
        <p>A <strong>list of objects</strong>, because there can be many and you will loop over them. Security: <code>sources</code>, each with a <code>path</code>. Everyday: <code>stops</code>, each with a <code>location</code>.</p>
      </div>
      <div class="concept-card" id="card-CONFIG-2" onclick="visitCard('CONFIG', 2, 4)">
        <h3>3. An object section</h3>
        <p>One <strong>object</strong> that groups related settings. Security: <code>destination</code> with a <code>base_path</code>. Everyday: <code>return_to</code> with a <code>base_location</code>.</p>
      </div>
      <div class="concept-card" id="card-CONFIG-3" onclick="visitCard('CONFIG', 3, 4)">
        <h3>4. Options</h3>
        <p>Extra settings that may be missing. Read them with <code>config.get('options', {})</code> so an absent section gives you an empty dict instead of a <code>KeyError</code>.</p>
      </div>
    </div>
    <div id="card-CONFIG-status" style="color:var(--text-dim); font-size:0.8em; margin-top:8px; letter-spacing:1px;">0 / 4 cards reviewed</div>
  </div>

  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">Type Design Decisions</div>
    <p>Every field type is a choice. Here is why:</p>
    <div style="overflow-x:auto;"><table>
      <thead><tr><th>Security / Everyday field</th><th>Type</th><th>Why this type</th></tr></thead>
      <tbody>
        <tr><td><code>plan_name</code></td><td>string</td><td>Human-readable label, no computation needed</td></tr>
        <tr><td><code>sources</code> / <code>stops</code></td><td>list</td><td>There can be several; easy to loop over</td></tr>
        <tr><td><code>recursive</code> / <code>evening_stop</code></td><td>boolean</td><td>A yes-or-no setting. The string <code>"false"</code> counts as true in an <code>if</code></td></tr>
        <tr><td><code>destination</code> / <code>return_to</code></td><td>object</td><td>Groups related settings; accessed by key</td></tr>
        <tr><td><code>retention_days</code> / <code>loan_days</code></td><td>number</td><td>Used in arithmetic, so it must not be the string <code>"90"</code></td></tr>
      </tbody>
    </table></div>
  </div>

  <div class="panel" id="CONFIG-question-panel" style="display:none">
    <div class="panel-accent red"></div>
    <div class="panel-title red">Find the Problems</div>
    <p>This config is broken on purpose. The plan needs <code>plan_name</code>, <code>sources</code>, and <code>destination</code>.</p>
    <div class="code-block">
      <span class="code-lang-tag">json</span>
      <pre>{
  "version": "1.0",
  "created_by": "security_team",
  "sources": "not_a_list_this_is_wrong"
}</pre>
    </div>` +
    quiz(1, 0, 'What should a good validator report for this file?', [
      ['One problem: <code>plan_name</code> is missing', false],
      ['Two problems: <code>plan_name</code> and <code>destination</code> are missing', false],
      ['Nothing. It is valid JSON, so it is a valid config', false],
      ['Three problems: two missing fields, and <code>sources</code> is a string instead of a list', true]]) +
    quiz(1, 1, 'What is the main advantage of keeping settings in a JSON file instead of inside the script?', [
      ['The script runs faster', false],
      ['You can change what the tool does without editing the Python code', true],
      ['JSON files are encrypted, so the settings are safer', false],
      ['Python can only read file paths from JSON', false]]) + `
    <div id="m1-status" class="gate-status"></div>
  </div>

  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">Level 1: Can We Even Load It?</div>
    <p>Before you check any field, two things can go wrong: the file is not there, or it is not valid JSON. Python raises a different exception for each.</p>
    <div style="overflow-x:auto;"><table>
      <thead><tr><th>Exception</th><th>What happened</th></tr></thead>
      <tbody>
        <tr><td><code>FileNotFoundError</code></td><td>Wrong name, or the wrong folder</td></tr>
        <tr><td><code>json.JSONDecodeError</code></td><td>A missing quote, an extra comma, a comment. The exception knows the line: <code>e.lineno</code></td></tr>
      </tbody>
    </table></div>
    <p>The planner's <code>load_config()</code> catches both, prints a helpful message, and returns <code>None</code>. The challenge below is that function.</p>
  </div>`;
}

const loadConfigTests = function (name, value) {
  return `
import json as _j
with open("_other.json", "w") as _f:
    _j.dump({"plan_name": "Other", "n": 7}, _f)
with open("_bad.json", "w") as _f:
    _f.write('{\\n  "a": 1,\\n  "b": \\n}')
assert load_config("_other.json") == {"plan_name": "Other", "n": 7}, "load_config() should return the whole dict from the file it was given."
try:
    _r = load_config("_nope.json")
except FileNotFoundError:
    raise AssertionError("A missing file still crashes. Catch FileNotFoundError inside load_config().")
assert _r is None, "Return None when the file is missing."
try:
    _r = load_config("_bad.json")
except _j.JSONDecodeError:
    raise AssertionError("Broken JSON still crashes. Catch json.JSONDecodeError inside load_config().")
assert _r is None, "Return None when the JSON is broken."
assert "Error: missing.json not found" in STDOUT, "Print 'Error: missing.json not found' for the missing file. Use the filepath variable in your f-string."
assert "Error: broken.json is not valid JSON (line 3)" in STDOUT, "Print 'Error: broken.json is not valid JSON (line 3)'. The line number is e.lineno."
assert "${name}: loaded '${value}'" in STDOUT, "The good file should still load. Check that you return json.load(f)."
`;
};

const ch_a1 = {
  id: 'w4a1', title: 'Load It Without Crashing',
  security: {
    scenario: 'Your backup planner is pointed at three config files. One is fine, one has a typo in the JSON, and one does not exist. Right now the planner crashes with a traceback.',
    task: 'Finish <code>load_config()</code>. Return the dict when the file loads. When the file is missing or is not valid JSON, print the message shown in the expected output and return <code>None</code>.',
    hint: 'Put the <code>with open(...)</code> block inside <code>try:</code>. Add <code>except FileNotFoundError:</code> and <code>except json.JSONDecodeError as e:</code>. Each one prints a message, then returns <code>None</code>. The line number is <code>e.lineno</code>.',
    starter: `import json

# Practice files (done for you)
with open("backup_config.json", "w") as f:
    json.dump({"plan_name": "Security Logs Daily Backup"}, f)
with open("broken.json", "w") as f:
    f.write('{\\n  "plan_name": "Auth Logs"\\n  "version": "1.0"\\n}')


def load_config(filepath):
    """Return the config as a dict, or None if it cannot be loaded."""
    # TODO: handle a missing file and broken JSON
    with open(filepath) as f:
        return json.load(f)


for name in ("backup_config.json", "broken.json", "missing.json"):
    config = load_config(name)
    if config is not None:
        print(f"{name}: loaded '{config['plan_name']}'")
`,
    solution: `import json

# Practice files (done for you)
with open("backup_config.json", "w") as f:
    json.dump({"plan_name": "Security Logs Daily Backup"}, f)
with open("broken.json", "w") as f:
    f.write('{\\n  "plan_name": "Auth Logs"\\n  "version": "1.0"\\n}')


def load_config(filepath):
    """Return the config as a dict, or None if it cannot be loaded."""
    try:
        with open(filepath) as f:
            return json.load(f)
    except FileNotFoundError:
        print(f"Error: {filepath} not found")
        return None
    except json.JSONDecodeError as e:
        print(f"Error: {filepath} is not valid JSON (line {e.lineno})")
        return None


for name in ("backup_config.json", "broken.json", "missing.json"):
    config = load_config(name)
    if config is not None:
        print(f"{name}: loaded '{config['plan_name']}'")
`,
    expected: `backup_config.json: loaded 'Security Logs Daily Backup'
Error: broken.json is not valid JSON (line 3)
Error: missing.json not found
`,
    tests: loadConfigTests('backup_config.json', 'Security Logs Daily Backup'),
  },
  everyday: {
    scenario: 'Your bookmobile planner is pointed at three route files. One is fine, one has a typo in the JSON, and one does not exist. Right now the planner crashes with a traceback.',
    task: 'Finish <code>load_config()</code>. Return the dict when the file loads. When the file is missing or is not valid JSON, print the message shown in the expected output and return <code>None</code>.',
    hint: 'Put the <code>with open(...)</code> block inside <code>try:</code>. Add <code>except FileNotFoundError:</code> and <code>except json.JSONDecodeError as e:</code>. Each one prints a message, then returns <code>None</code>. The line number is <code>e.lineno</code>.',
    starter: `import json

# Practice files (done for you)
with open("bookmobile_config.json", "w") as f:
    json.dump({"plan_name": "Tuesday Bookmobile Run"}, f)
with open("broken.json", "w") as f:
    f.write('{\\n  "plan_name": "Summer Route"\\n  "version": "1.0"\\n}')


def load_config(filepath):
    """Return the route as a dict, or None if it cannot be loaded."""
    # TODO: handle a missing file and broken JSON
    with open(filepath) as f:
        return json.load(f)


for name in ("bookmobile_config.json", "broken.json", "missing.json"):
    config = load_config(name)
    if config is not None:
        print(f"{name}: loaded '{config['plan_name']}'")
`,
    solution: `import json

# Practice files (done for you)
with open("bookmobile_config.json", "w") as f:
    json.dump({"plan_name": "Tuesday Bookmobile Run"}, f)
with open("broken.json", "w") as f:
    f.write('{\\n  "plan_name": "Summer Route"\\n  "version": "1.0"\\n}')


def load_config(filepath):
    """Return the route as a dict, or None if it cannot be loaded."""
    try:
        with open(filepath) as f:
            return json.load(f)
    except FileNotFoundError:
        print(f"Error: {filepath} not found")
        return None
    except json.JSONDecodeError as e:
        print(f"Error: {filepath} is not valid JSON (line {e.lineno})")
        return None


for name in ("bookmobile_config.json", "broken.json", "missing.json"):
    config = load_config(name)
    if config is not None:
        print(f"{name}: loaded '{config['plan_name']}'")
`,
    expected: `bookmobile_config.json: loaded 'Tuesday Bookmobile Run'
Error: broken.json is not valid JSON (line 3)
Error: missing.json not found
`,
    tests: loadConfigTests('bookmobile_config.json', 'Tuesday Bookmobile Run'),
  },
};

// ===================================================
// MISSION 02: VALIDATE
// ===================================================
function renderValidate() {
  return `
  <div class="panel">
    <div class="panel-accent red"></div>
    <div class="panel-title red">Collect ALL Errors, Never Return Early</div>
    <p>Never return after the first error. Whoever fixes the config needs the full list of what is wrong, not just the first problem. An incomplete error report sends them back with another ticket five minutes later.</p>
    <p>The pattern: build an <code>errors = []</code> list, <code>errors.append()</code> every problem you find, and return the complete list at the end.</p>
  </div>

  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">The 4-Level Validation Hierarchy</div>
    <div style="overflow-x:auto;"><table>
      <thead><tr><th>Level</th><th>Question</th><th>Example message</th></tr></thead>
      <tbody>
        <tr><td><strong>1. Structure</strong></td><td>Does the file exist and parse? Handled in <code>load_config()</code></td><td>Mission 01</td></tr>
        <tr><td><strong>2. Required fields</strong></td><td>Are the must-have keys there?</td><td><code>Missing required field: 'plan_name'</code></td></tr>
        <tr><td><strong>3. Types</strong></td><td>Is each value the right kind of thing? Use <code>isinstance()</code></td><td><code>'sources' must be a list, got str</code></td></tr>
        <tr><td><strong>4. Values</strong></td><td>Do the values make sense? Lists not empty, paths not blank</td><td><code>Source 0: missing 'path' field</code></td></tr>
      </tbody>
    </table></div>
    <div class="code-block">
      <span class="code-lang-tag">python</span>
      <button class="copy-btn" onclick="copyCode(this)">COPY</button>
      <pre><span class="cm"># Level 2: Required fields</span>
required_fields = [<span class="str">'plan_name'</span>, <span class="str">'sources'</span>, <span class="str">'destination'</span>]
<span class="kw">for</span> field <span class="kw">in</span> required_fields:
    <span class="kw">if</span> field <span class="kw">not in</span> config:
        errors.<span class="fn">append</span>(f<span class="str">"Missing required field: '{field}'"</span>)

<span class="cm"># Level 3: Type validation</span>
<span class="kw">if</span> <span class="str">'sources'</span> <span class="kw">in</span> config <span class="kw">and not</span> <span class="fn">isinstance</span>(config[<span class="str">'sources'</span>], <span class="tp">list</span>):
    errors.<span class="fn">append</span>(
        f<span class="str">"'sources' must be a list, got {type(config['sources']).__name__}"</span>
    )</pre>
    </div>
    <p>Notice <code>'sources' in config and ...</code>. Check that a key exists before you look inside it, or your validator crashes on the very file it is supposed to report on.</p>
    ${everyday("change the names, not the logic. <code>sources</code> becomes <code>stops</code>, <code>path</code> becomes <code>location</code>, and messages read <code>Stop 0: missing 'location' field</code>.")}
  </div>

  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Validation Check</div>` +
    quiz(2, 0, 'Which message helps the most?', [
      ['<code>Invalid config</code>', false],
      ["<code>Source 2: 'path' cannot be empty</code>", true],
      ['<code>Type error</code>', false],
      ['<code>Something is wrong with a source</code>', false]]) +
    quiz(2, 1, 'A setting called <code>recursive</code> must be a boolean. Which check accepts both <code>true</code> and <code>false</code> and rejects <code>"yes"</code>?', [
      ['<code>if source["recursive"]:</code>', false],
      ['<code>if source["recursive"] == "true":</code>', false],
      ['<code>if isinstance(source["recursive"], bool):</code>', true],
      ['<code>if bool(source["recursive"]):</code>', false]]) + `
    <div id="m2-status" class="gate-status"></div>
  </div>`;
}

function checkItemsTests(o) {
  return `
def _go(items):
    try:
        r = ${o.fn}(items)
    except KeyError as e:
        raise AssertionError(f"Your function crashed looking up {e} in an item that does not have it. Check 'in' first, and use elif for the blank check.")
    assert isinstance(r, tuple) and len(r) == 2, "Return two things: is_valid and the errors list."
    return r
_ok, _e = _go([{"name": "A", "${o.place}": "x", "${o.flag}": False}])
assert _ok is True and _e == [], "'${o.flag}': False is a valid boolean, so it should not be an error. Use isinstance(value, bool)."
_ok, _e = _go([{"name": "A", "${o.place}": "x"}])
assert _ok is True and _e == [], "'${o.flag}' is optional here. Only check its type when it is present."
_ok, _e = _go([{"name": "A"}, {"name": "B"}, {"name": "C"}])
assert len(_e) == 3, f"Three items are all missing '${o.place}', but you reported {len(_e)} error(s). Append to a list and return after the loop ends."
assert _ok is False, "is_valid should be False when there are errors."
assert _e[2] == "${o.label} 2: missing '${o.place}' field", "Use the exact message: ${o.label} 2: missing '${o.place}' field"
_ok, _e = _go([{"${o.place}": "   "}, {"${o.place}": ""}])
assert _e == ["${o.label} 0: '${o.place}' cannot be empty", "${o.label} 1: '${o.place}' cannot be empty"], "A '${o.place}' of only spaces is still empty. Use .strip() before you test it."
_ok, _e = _go([{"${o.flag}": 5}])
assert len(_e) == 2, "One item can have two problems. Check '${o.flag}' even when '${o.place}' is missing."
assert "${o.label} 0: '${o.flag}' must be a boolean, got int" in _e, "Put the real type in the message with type(value).__name__."
assert "Valid: False" in STDOUT and "3 error(s)" in STDOUT, "Keep the test code at the bottom so it prints the report."
`;
}

const ch_a2 = {
  id: 'w4a2', title: 'Fix the Item Checker',
  security: {
    scenario: 'A teammate wrote the part of the validator that looks inside each backup source. It reports one problem at a time, misses a path made of spaces, and complains about a perfectly good <code>"recursive": false</code>.',
    task: 'Repair <code>check_sources()</code>. It should collect every problem in every source, treat a blank path as empty, and accept both <code>True</code> and <code>False</code> for <code>recursive</code>. <code>recursive</code> is optional in this challenge, so only check it when it is there.',
    hint: 'Start with <code>errors = []</code> and turn each early <code>return</code> into <code>errors.append(...)</code>. Once you stop returning early, a source with no path reaches the next line, so make the blank check an <code>elif</code>. For the flag: <code>if "recursive" in source and not isinstance(source["recursive"], bool):</code>',
    starter: `def check_sources(sources):
    """Return (is_valid, errors) for a list of backup sources."""
    # BROKEN: three bugs to find
    for i, source in enumerate(sources):
        if "path" not in source:
            return False, [f"Source {i}: missing 'path' field"]
        if source["path"] == "":
            return False, [f"Source {i}: 'path' cannot be empty"]
        if not source["recursive"]:
            return False, [f"Source {i}: 'recursive' must be a boolean"]
    return True, []


sources = [
    {"name": "Firewall Logs", "path": "/var/log/firewall", "recursive": False},
    {"name": "IDS Alerts", "recursive": "yes"},
    {"name": "Auth Logs", "path": "   "},
]
is_valid, errors = check_sources(sources)
print(f"Valid: {is_valid}, {len(errors)} error(s)")
for error in errors:
    print(f"  - {error}")
`,
    solution: `def check_sources(sources):
    """Return (is_valid, errors) for a list of backup sources."""
    errors = []
    for i, source in enumerate(sources):
        if "path" not in source:
            errors.append(f"Source {i}: missing 'path' field")
        elif not source["path"].strip():
            errors.append(f"Source {i}: 'path' cannot be empty")
        if "recursive" in source and not isinstance(source["recursive"], bool):
            kind = type(source["recursive"]).__name__
            errors.append(f"Source {i}: 'recursive' must be a boolean, got {kind}")
    return len(errors) == 0, errors


sources = [
    {"name": "Firewall Logs", "path": "/var/log/firewall", "recursive": False},
    {"name": "IDS Alerts", "recursive": "yes"},
    {"name": "Auth Logs", "path": "   "},
]
is_valid, errors = check_sources(sources)
print(f"Valid: {is_valid}, {len(errors)} error(s)")
for error in errors:
    print(f"  - {error}")
`,
    expected: `Valid: False, 3 error(s)
  - Source 1: missing 'path' field
  - Source 1: 'recursive' must be a boolean, got str
  - Source 2: 'path' cannot be empty
`,
    tests: checkItemsTests({ fn: 'check_sources', place: 'path', flag: 'recursive', label: 'Source' }),
  },
  everyday: {
    scenario: 'A volunteer wrote the part of the validator that looks inside each bookmobile stop. It reports one problem at a time, misses a location made of spaces, and complains about a perfectly good <code>"evening_stop": false</code>.',
    task: 'Repair <code>check_stops()</code>. It should collect every problem at every stop, treat a blank location as empty, and accept both <code>True</code> and <code>False</code> for <code>evening_stop</code>. <code>evening_stop</code> is optional in this challenge, so only check it when it is there.',
    hint: 'Start with <code>errors = []</code> and turn each early <code>return</code> into <code>errors.append(...)</code>. Once you stop returning early, a stop with no location reaches the next line, so make the blank check an <code>elif</code>. For the flag: <code>if "evening_stop" in stop and not isinstance(stop["evening_stop"], bool):</code>',
    starter: `def check_stops(stops):
    """Return (is_valid, errors) for a list of bookmobile stops."""
    # BROKEN: three bugs to find
    for i, stop in enumerate(stops):
        if "location" not in stop:
            return False, [f"Stop {i}: missing 'location' field"]
        if stop["location"] == "":
            return False, [f"Stop {i}: 'location' cannot be empty"]
        if not stop["evening_stop"]:
            return False, [f"Stop {i}: 'evening_stop' must be a boolean"]
    return True, []


stops = [
    {"name": "Maple Grove", "location": "410 Maple Street", "evening_stop": False},
    {"name": "Riverside Elementary", "evening_stop": "yes"},
    {"name": "Town Square", "location": "   "},
]
is_valid, errors = check_stops(stops)
print(f"Valid: {is_valid}, {len(errors)} error(s)")
for error in errors:
    print(f"  - {error}")
`,
    solution: `def check_stops(stops):
    """Return (is_valid, errors) for a list of bookmobile stops."""
    errors = []
    for i, stop in enumerate(stops):
        if "location" not in stop:
            errors.append(f"Stop {i}: missing 'location' field")
        elif not stop["location"].strip():
            errors.append(f"Stop {i}: 'location' cannot be empty")
        if "evening_stop" in stop and not isinstance(stop["evening_stop"], bool):
            kind = type(stop["evening_stop"]).__name__
            errors.append(f"Stop {i}: 'evening_stop' must be a boolean, got {kind}")
    return len(errors) == 0, errors


stops = [
    {"name": "Maple Grove", "location": "410 Maple Street", "evening_stop": False},
    {"name": "Riverside Elementary", "evening_stop": "yes"},
    {"name": "Town Square", "location": "   "},
]
is_valid, errors = check_stops(stops)
print(f"Valid: {is_valid}, {len(errors)} error(s)")
for error in errors:
    print(f"  - {error}")
`,
    expected: `Valid: False, 3 error(s)
  - Stop 1: missing 'location' field
  - Stop 1: 'evening_stop' must be a boolean, got str
  - Stop 2: 'location' cannot be empty
`,
    tests: checkItemsTests({ fn: 'check_stops', place: 'location', flag: 'evening_stop', label: 'Stop' }),
  },
};

// ===================================================
// MISSION 03: DRY RUN
// ===================================================
function renderDryRun() {
  function node(name, returns) {
    return '<div class="pipe-node" style="cursor:default"><div class="fn-name">' + name + '</div><div class="fn-returns">' + returns + '</div></div>';
  }
  const arrow = '<div class="pipe-arrow">&#8594;</div>';
  return `
  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">The 5-Function Pipeline</div>
    <p>Each function has exactly one responsibility. <code>main()</code> calls the other four in this order and stops early if loading or validation fails.</p>
    <div class="pipeline-diagram"><div class="pipeline-nodes">` +
      [node('load_config()', 'dict or None'), node('validate_config()', '(bool, list)'), node('simulate_backup()', 'report dict'), node('generate_report()', 'readable text')].join(arrow) +
    `</div></div>
    <p>If you find yourself writing a function that both validates AND prints the report, split it. Small functions are easier to test, debug, and reuse.</p>
    ${everyday('four of the five names stay the same. Only <code>simulate_backup()</code> becomes <code>simulate_route()</code>.')}
  </div>

  <div class="panel">
    <div class="panel-accent red"></div>
    <div class="panel-title red">Critical: Dry-Run Only</div>
    <p>The simulation uses the <code>random</code> module for all its data. Never read real directories. Never copy actual files. The entire point is to show what <em>would</em> happen without doing it.</p>
    <div class="code-block">
      <span class="code-lang-tag">python</span>
      <button class="copy-btn" onclick="copyCode(this)">COPY</button>
      <pre>import random

random.randint(5, 15)               # whole number, 5 and 15 both possible
round(random.uniform(1, 100), 1)    # decimal, such as 23.4
random.choice(["*.log", "*.txt"])   # one item from a list
"*.log".replace("*", "")            # ".log"
f"{7:03d}"                          # "007"</pre>
    </div>
    <p>Your numbers will differ on every run. What must always hold is the arithmetic: the totals in the summary equal the sum of the items listed below it.</p>
  </div>

  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Pipeline Check</div>` +
    quiz(3, 0, '<code>validate_config()</code> returns <code>(False, errors)</code>. What should <code>main()</code> do next?', [
      ['Print every error and stop, without simulating', true],
      ['Run the simulation anyway, since it only makes up data', false],
      ['Fix the config file and save it', false],
      ['Call <code>load_config()</code> again', false]]) +
    quiz(3, 1, 'Which line does NOT belong in a dry-run simulation?', [
      ['<code>count = random.randint(5, 15)</code>', false],
      ['<code>total = sum(f["size_mb"] for f in files)</code>', false],
      ['<code>report["mode"] = "DRY-RUN"</code>', false],
      ['<code>files = os.listdir(source["path"])</code>', true]]) + `
    <div id="m3-status" class="gate-status"></div>
  </div>`;
}

function simTests(o) {
  return `
_a = {"name": "Mail Server", "${o.list}": ${o.testList}}
_counts, _picks = set(), set()
for _ in range(120):
    _items = ${o.fn}(_a)
    assert isinstance(_items, list) and _items, "${o.fn}() should return a list of dicts. Append each one, then return the list after the loop."
    assert 5 <= len(_items) <= 15, f"Each call should make 5 to 15 items, but one call made {len(_items)}. Use random.randint(5, 15)."
    _counts.add(len(_items))
    for _n, _x in enumerate(_items, 1):
        assert set(_x) == {"name", "${o.size}"}, "Each item needs exactly two keys: 'name' and '${o.size}'."
        assert ${o.lo} <= _x["${o.size}"] <= ${o.hi}, f"{_x['${o.size}']} is outside ${o.lo} to ${o.hi}. Use random.uniform(${o.lo}, ${o.hi})."
        assert round(_x["${o.size}"], 1) == _x["${o.size}"], "Round each number to 1 decimal place."
        _good = [${o.goodName} for _p in _a["${o.list}"]]
        assert _x["name"] in _good, f"The name '{_x['name']}' does not match. Item {_n} should look like '{_good[0]}'."
        _picks.add(_good.index(_x["name"]))
assert len(_counts) > 1, "The number of items should change from run to run. Use random.randint()."
assert len(_picks) == 2, "Only one entry from ${o.list} is ever used. Pick one with random.choice() for each item."
assert summarize([{"name": "a", "${o.size}": 1.1}, {"name": "b", "${o.size}": 2.2}, {"name": "c", "${o.size}": 4.0}]) == {"${o.count}": 3, "${o.total}": 7.3}, "summarize() should return '${o.count}' and '${o.total}' for whatever list it gets, with the total rounded to 1 decimal place."
assert summarize([]) == {"${o.count}": 0, "${o.total}": 0}, "summarize([]) should give zeros."
`;
}

const ch_a3 = {
  id: 'w4a3', title: 'Make Up the Data',
  security: {
    scenario: 'Before anyone trusts the backup plan, the team wants a preview with believable file names and sizes. Nothing on disk gets touched.',
    task: 'Write two functions. <code>fake_files(source)</code> returns 5 to 15 dicts with a <code>name</code> and a <code>size_mb</code> from 1 to 100, rounded to 1 decimal. Build names like <code>firewall_logs_001.log</code>: the source name in lowercase with underscores, a 3-digit number, and the ending of a randomly chosen include pattern. <code>summarize(files)</code> returns the count and total size.',
    hint: 'Base name: <code>source["name"].lower().replace(" ", "_")</code>. Inside the loop: <code>ending = random.choice(source["include_patterns"]).replace("*", "")</code>, then <code>f"{base}_{n:03d}{ending}"</code>. Use <code>range(1, count + 1)</code> so numbering starts at 1.',
    starter: `import random


def fake_files(source):
    """Return 5-15 made-up files for one source. No real folders."""
    files = []
    # TODO: pick a count, then loop and append {"name": ..., "size_mb": ...}
    return files


def summarize(files):
    """Return the number of files and their total size."""
    # TODO: calculate these from the list
    return {"total_files": 0, "total_size_mb": 0}


source = {"name": "Firewall Logs", "include_patterns": ["*.log", "*.txt"]}
files = fake_files(source)
print("5 to 15 files:", 5 <= len(files) <= 15)
print("Names match:", bool(files) and all(f["name"].startswith("firewall_logs_") for f in files))
print("Known total:", summarize([{"name": "a.log", "size_mb": 15.3}, {"name": "b.txt", "size_mb": 8.7}]))
`,
    solution: `import random


def fake_files(source):
    """Return 5-15 made-up files for one source. No real folders."""
    files = []
    base = source["name"].lower().replace(" ", "_")
    count = random.randint(5, 15)
    for n in range(1, count + 1):
        ending = random.choice(source["include_patterns"]).replace("*", "")
        size = round(random.uniform(1, 100), 1)
        files.append({"name": f"{base}_{n:03d}{ending}", "size_mb": size})
    return files


def summarize(files):
    """Return the number of files and their total size."""
    total = round(sum(f["size_mb"] for f in files), 1)
    return {"total_files": len(files), "total_size_mb": total}


source = {"name": "Firewall Logs", "include_patterns": ["*.log", "*.txt"]}
files = fake_files(source)
print("5 to 15 files:", 5 <= len(files) <= 15)
print("Names match:", bool(files) and all(f["name"].startswith("firewall_logs_") for f in files))
print("Known total:", summarize([{"name": "a.log", "size_mb": 15.3}, {"name": "b.txt", "size_mb": 8.7}]))
`,
    expected: `5 to 15 files: True
Names match: True
Known total: {'total_files': 2, 'total_size_mb': 24.0}
`,
    tests: simTests({ fn: 'fake_files', list: 'include_patterns', testList: '["*.log", "*.json"]', size: 'size_mb', lo: 1, hi: 100, count: 'total_files', total: 'total_size_mb',
      goodName: `f"mail_server_{_n:03d}" + _p.replace("*", "")` }),
  },
  everyday: {
    scenario: 'Before anyone loads the van, the outreach team wants a preview with believable books and weights. No real books get moved.',
    task: 'Write two functions. <code>fake_books(stop)</code> returns 5 to 15 dicts with a <code>name</code> and a <code>weight_lb</code> from 0.5 to 5, rounded to 1 decimal. Build names like <code>maple_grove_mystery_001</code>: the stop name in lowercase with underscores, a randomly chosen genre from <code>include_genres</code>, and a 3-digit number. <code>summarize(books)</code> returns the count and total weight.',
    hint: 'Base name: <code>stop["name"].lower().replace(" ", "_")</code>. Inside the loop: <code>genre = random.choice(stop["include_genres"])</code>, then <code>f"{base}_{genre}_{n:03d}"</code>. Use <code>range(1, count + 1)</code> so numbering starts at 1.',
    starter: `import random


def fake_books(stop):
    """Return 5-15 made-up books for one stop. No real shelves."""
    books = []
    # TODO: pick a count, then loop and append {"name": ..., "weight_lb": ...}
    return books


def summarize(books):
    """Return the number of books and their total weight."""
    # TODO: calculate these from the list
    return {"total_books": 0, "total_weight_lb": 0}


stop = {"name": "Maple Grove", "include_genres": ["mystery", "large_print"]}
books = fake_books(stop)
print("5 to 15 books:", 5 <= len(books) <= 15)
print("Names match:", bool(books) and all(b["name"].startswith("maple_grove_") for b in books))
print("Known total:", summarize([{"name": "a", "weight_lb": 2.5}, {"name": "b", "weight_lb": 1.3}]))
`,
    solution: `import random


def fake_books(stop):
    """Return 5-15 made-up books for one stop. No real shelves."""
    books = []
    base = stop["name"].lower().replace(" ", "_")
    count = random.randint(5, 15)
    for n in range(1, count + 1):
        genre = random.choice(stop["include_genres"])
        weight = round(random.uniform(0.5, 5), 1)
        books.append({"name": f"{base}_{genre}_{n:03d}", "weight_lb": weight})
    return books


def summarize(books):
    """Return the number of books and their total weight."""
    total = round(sum(b["weight_lb"] for b in books), 1)
    return {"total_books": len(books), "total_weight_lb": total}


stop = {"name": "Maple Grove", "include_genres": ["mystery", "large_print"]}
books = fake_books(stop)
print("5 to 15 books:", 5 <= len(books) <= 15)
print("Names match:", bool(books) and all(b["name"].startswith("maple_grove_") for b in books))
print("Known total:", summarize([{"name": "a", "weight_lb": 2.5}, {"name": "b", "weight_lb": 1.3}]))
`,
    expected: `5 to 15 books: True
Names match: True
Known total: {'total_books': 2, 'total_weight_lb': 3.8}
`,
    tests: simTests({ fn: 'fake_books', list: 'include_genres', testList: '["comics", "travel"]', size: 'weight_lb', lo: 0.5, hi: 5, count: 'total_books', total: 'total_weight_lb',
      goodName: `f"mail_server_{_p}_{_n:03d}"` }),
  },
};

// ===================================================
// MISSION 04: API BASICS
// ===================================================
function renderApi() {
  return `
  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">What Is an API?</div>
    <p>An <strong>API</strong> (Application Programming Interface) lets your code talk to remote servers over the internet. Instead of downloading files manually, you send a request and receive structured data, usually JSON, in response.</p>
    <p>Security teams use APIs to pull threat intelligence from services like AbuseIPDB and VirusTotal. A weather app, a bus tracker, and a town events page work the same way.</p>
    <div class="hint-box"><strong>For your project:</strong> Part B uses local JSON files that stand in for API replies. You do not need an account, a key, or a live request for full credit. This mission shows where those files would come from.</div>
    <div class="code-block">
      <span class="code-lang-tag">python</span>
      <button class="copy-btn" onclick="copyCode(this)">COPY</button>
      <pre>import requests          # third-party: pip install requests

response = requests.get(
    "https://api.example.com/feed",
    headers={"Key": api_key},        # who you are
    params={"limit": 50},            # what you want
    timeout=30,                      # give up after 30 seconds of silence
)
if response.status_code == 200:
    data = response.json()</pre>
    </div>
    <div style="overflow-x:auto;"><table>
      <thead><tr><th>Code</th><th>Meaning</th></tr></thead>
      <tbody>
        <tr><td><code>200</code></td><td>Success. The data is in the response body</td></tr>
        <tr><td><code>401</code></td><td>Unauthorized. Bad or missing API key</td></tr>
        <tr><td><code>404</code></td><td>Not found. Wrong address, or the page moved</td></tr>
        <tr><td><code>429</code></td><td>Rate limited. You made too many requests</td></tr>
        <tr><td><code>500</code></td><td>Server error. The problem is on their side</td></tr>
      </tbody>
    </table></div>
  </div>

  <div class="panel">
    <div class="panel-accent red"></div>
    <div class="panel-title red">NEVER Hardcode Credentials</div>
    <p>If you commit an API key to a public GitHub repo, automated bots look for it and use it. Deleting the line later does not help, because the key is still in your Git history.</p>
    <div class="code-block">
      <span class="code-lang-tag">python</span>
      <pre># WRONG: the key is visible to everyone who sees the file
API_KEY = "a1b2c3d4e5f6g7h8i9j0"

# RIGHT: read it from the environment
import os
from dotenv import load_dotenv      # pip install python-dotenv

load_dotenv()                       # reads the .env file
API_KEY = os.getenv("FEED_API_KEY") # None if it is not set</pre>
    </div>
    <p>Three files work together: <code>.env</code> holds the real key and is never committed, <code>.gitignore</code> lists <code>.env</code> so Git skips it, and <code>.env.example</code> shows the variable name with a placeholder and is safe to commit.</p>
  </div>

  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">Feeds Fail. Your Code Must Not.</div>
    <p>Networks go down. Files go missing. If your aggregator crashes whenever one feed is unavailable, you lose the other two as well. Return <code>None</code> on failure, check for <code>None</code> before using the result, and keep going. This is called <strong>graceful degradation</strong>.</p>
    <div class="code-block">
      <span class="code-lang-tag">python</span>
      <button class="copy-btn" onclick="copyCode(this)">COPY</button>
      <pre>import logging
logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")

for filename in feed_files:
    feed = load_feed(filename)       # returns None on failure
    if feed is None:
        logging.warning("Skipping %s", filename)
        continue
    logging.info("Loaded %s", filename)</pre>
    </div>
    <p>In Part B, send progress and error messages through <code>logging</code> like this. Printing the finished report is still fine. The challenge below uses <code>print()</code> only so you can see the messages on this page.</p>
    ${everyday('if the parks calendar is down, visitors should still see the library and community center events.')}
  </div>

  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">API Check</div>` +
    quiz(4, 0, 'Which <code>requests.get()</code> argument keeps your script from waiting forever on a silent server?', [
      ['<code>headers</code>', false],
      ['<code>params</code>', false],
      ['<code>timeout</code>', true],
      ['<code>limit</code>', false]]) +
    quiz(4, 1, 'You already pushed a real API key to GitHub. What fixes it?', [
      ['Cancel (revoke) that key and create a new one, stored in <code>.env</code>', true],
      ['Delete the line and push again', false],
      ['Rename the variable so bots do not recognize it', false],
      ['Add the Python file to <code>.gitignore</code>', false]]) +
    quiz(4, 2, 'One of your three feed files is missing. What should the aggregator do?', [
      ['Crash, so you notice right away', false],
      ['Log a clear message, skip that feed, and process the other two', true],
      ['Stay silent and report results as if all three loaded', false],
      ['Invent records for the missing feed', false]]) + `
    <div id="m4-status" class="gate-status"></div>
  </div>`;
}

function replyTests(o) {
  return `
import io as _io, contextlib as _c
def _go(status, body):
    out = _io.StringIO()
    try:
        with _c.redirect_stdout(out):
            r = read_reply({"status": status, "body": body})
    except json.JSONDecodeError:
        raise AssertionError(f"A reply with status {status} crashed on its body. Check the status first, and catch json.JSONDecodeError around json.loads().")
    return r, out.getvalue().strip()
_r, _p = _go(200, '{"data": [{"id": "Z-9"}]}')
assert _r == [{"id": "Z-9"}], "For status 200, return the list stored under 'data' in the parsed body."
_r, _p = _go(200, '{"data": []}')
assert _r == [], "A reply with an empty list is still a success. Return [], not None."
for _s, _m in ((${o.code1}, "${o.msg1}"), (429, "${o.msg2}"), (500, "HTTP error: 500"), (503, "HTTP error: 503")):
    _r, _p = _go(_s, '{"data": [{"id": "X"}]}')
    assert _r is None, f"Status {_s} is a failure, so return None even if there is a body."
    assert _p == _m, f"For status {_s}, print exactly: {_m}"
_r, _p = _go(200, "<html>Down for maintenance</html>")
assert _r is None and _p == "Reply was not valid JSON", "When a 200 reply is not JSON, print 'Reply was not valid JSON' and return None."
assert STDOUT.strip().endswith("${o.last}"), "The loop at the bottom should finish and print: ${o.last}"
`;
}

const ch_b1 = {
  id: 'w4b1', title: 'Survive a Bad Reply',
  security: {
    scenario: 'Five threat feeds were just polled. Two answered with data. The others sent a rejected key, a rate limit, and a maintenance page. Your aggregator has to collect what it can and keep going.',
    task: 'Finish <code>read_reply()</code>. For status 200, return the list under <code>"data"</code>. For anything else, print the right message and return <code>None</code>: 401 is <code>Invalid API key</code>, 429 is <code>Rate limit exceeded</code>, and any other code is <code>HTTP error: </code> plus the code. If a 200 reply is not JSON, print <code>Reply was not valid JSON</code> and return <code>None</code>.',
    hint: 'Deal with the bad statuses first, using <code>if</code> / <code>elif</code>, and return <code>None</code> from each. Only when the status is 200 do you <code>try</code> to run <code>json.loads(reply["body"])["data"]</code>, with <code>except json.JSONDecodeError:</code> after it.',
    starter: `import json


def read_reply(reply):
    """Return the list of indicators, or None if the reply is unusable."""
    # TODO: check reply["status"] first, then parse safely
    return json.loads(reply["body"])["data"]


replies = {
    "VendorA": {"status": 200, "body": '{"data": [{"id": "VA-001"}, {"id": "VA-002"}]}'},
    "VendorB": {"status": 401, "body": "Unauthorized"},
    "VendorC": {"status": 429, "body": "Slow down"},
    "VendorD": {"status": 200, "body": "<html>Down for maintenance</html>"},
    "VendorE": {"status": 200, "body": '{"data": [{"id": "VE-001"}]}'},
}

collected = []
for name, reply in replies.items():
    print(f"[{name}]")
    data = read_reply(reply)
    if data is not None:
        collected.extend(data)
        print(f"Added {len(data)}")
print("Total collected:", len(collected))
`,
    solution: `import json


def read_reply(reply):
    """Return the list of indicators, or None if the reply is unusable."""
    status = reply["status"]
    if status == 401:
        print("Invalid API key")
        return None
    elif status == 429:
        print("Rate limit exceeded")
        return None
    elif status != 200:
        print(f"HTTP error: {status}")
        return None
    try:
        return json.loads(reply["body"])["data"]
    except json.JSONDecodeError:
        print("Reply was not valid JSON")
        return None


replies = {
    "VendorA": {"status": 200, "body": '{"data": [{"id": "VA-001"}, {"id": "VA-002"}]}'},
    "VendorB": {"status": 401, "body": "Unauthorized"},
    "VendorC": {"status": 429, "body": "Slow down"},
    "VendorD": {"status": 200, "body": "<html>Down for maintenance</html>"},
    "VendorE": {"status": 200, "body": '{"data": [{"id": "VE-001"}]}'},
}

collected = []
for name, reply in replies.items():
    print(f"[{name}]")
    data = read_reply(reply)
    if data is not None:
        collected.extend(data)
        print(f"Added {len(data)}")
print("Total collected:", len(collected))
`,
    expected: `[VendorA]
Added 2
[VendorB]
Invalid API key
[VendorC]
Rate limit exceeded
[VendorD]
Reply was not valid JSON
[VendorE]
Added 1
Total collected: 3
`,
    tests: replyTests({ code1: 401, msg1: 'Invalid API key', msg2: 'Rate limit exceeded', last: 'Total collected: 3' }),
  },
  everyday: {
    scenario: 'Your weekend page just asked five town calendars for events. Two answered with data. The others sent a page that moved, a "too busy" reply, and a maintenance page. Collect what you can and keep going.',
    task: 'Finish <code>read_reply()</code>. For status 200, return the list under <code>"data"</code>. For anything else, print the right message and return <code>None</code>: 404 is <code>Calendar not found</code>, 429 is <code>Too many requests</code>, and any other code is <code>HTTP error: </code> plus the code. If a 200 reply is not JSON, print <code>Reply was not valid JSON</code> and return <code>None</code>.',
    hint: 'Deal with the bad statuses first, using <code>if</code> / <code>elif</code>, and return <code>None</code> from each. Only when the status is 200 do you <code>try</code> to run <code>json.loads(reply["body"])["data"]</code>, with <code>except json.JSONDecodeError:</code> after it.',
    starter: `import json


def read_reply(reply):
    """Return the list of events, or None if the reply is unusable."""
    # TODO: check reply["status"] first, then parse safely
    return json.loads(reply["body"])["data"]


replies = {
    "Library": {"status": 200, "body": '{"data": [{"id": "LIB-001"}, {"id": "LIB-002"}]}'},
    "Museum": {"status": 404, "body": "Page not found"},
    "Theater": {"status": 429, "body": "Too busy"},
    "Ice Rink": {"status": 200, "body": "<html>Down for maintenance</html>"},
    "Center": {"status": 200, "body": '{"data": [{"id": "CTR-001"}]}'},
}

collected = []
for name, reply in replies.items():
    print(f"[{name}]")
    data = read_reply(reply)
    if data is not None:
        collected.extend(data)
        print(f"Added {len(data)}")
print("Total collected:", len(collected))
`,
    solution: `import json


def read_reply(reply):
    """Return the list of events, or None if the reply is unusable."""
    status = reply["status"]
    if status == 404:
        print("Calendar not found")
        return None
    elif status == 429:
        print("Too many requests")
        return None
    elif status != 200:
        print(f"HTTP error: {status}")
        return None
    try:
        return json.loads(reply["body"])["data"]
    except json.JSONDecodeError:
        print("Reply was not valid JSON")
        return None


replies = {
    "Library": {"status": 200, "body": '{"data": [{"id": "LIB-001"}, {"id": "LIB-002"}]}'},
    "Museum": {"status": 404, "body": "Page not found"},
    "Theater": {"status": 429, "body": "Too busy"},
    "Ice Rink": {"status": 200, "body": "<html>Down for maintenance</html>"},
    "Center": {"status": 200, "body": '{"data": [{"id": "CTR-001"}]}'},
}

collected = []
for name, reply in replies.items():
    print(f"[{name}]")
    data = read_reply(reply)
    if data is not None:
        collected.extend(data)
        print(f"Added {len(data)}")
print("Total collected:", len(collected))
`,
    expected: `[Library]
Added 2
[Museum]
Calendar not found
[Theater]
Too many requests
[Ice Rink]
Reply was not valid JSON
[Center]
Added 1
Total collected: 3
`,
    tests: replyTests({ code1: 404, msg1: 'Calendar not found', msg2: 'Too many requests', last: 'Total collected: 3' }),
  },
};

// ===================================================
// MISSION 05: NORMALIZE
// ===================================================
function renderNormalize() {
  return `
  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">Same Fact, Three Spellings</div>
    <p>Every feed describes the same things with different field names. You cannot compare them until they share one format. Converting them is called <strong>normalizing</strong>.</p>
    <div style="overflow-x:auto;"><table>
      <thead><tr><th>Standard field</th><th>VendorA</th><th>VendorB</th><th>VendorC</th></tr></thead>
      <tbody>
        <tr><td><code>id</code></td><td><code>id</code></td><td><code>ioc_id</code></td><td><code>threat_id</code></td></tr>
        <tr><td><code>type</code></td><td><code>type</code></td><td><code>indicator_type</code></td><td><code>category</code></td></tr>
        <tr><td><code>value</code></td><td><code>value</code></td><td><code>indicator_value</code></td><td><code>ioc</code></td></tr>
        <tr><td><code>confidence</code></td><td><code>confidence</code></td><td><code>score</code></td><td><code>reliability</code></td></tr>
        <tr><td><code>threat_level</code></td><td><code>threat</code></td><td><code>severity</code></td><td><code>risk</code></td></tr>
        <tr><td><code>first_seen</code></td><td><code>first_seen</code></td><td><code>discovered</code></td><td><code>seen_at</code></td></tr>
      </tbody>
    </table></div>
    ${everyday('the three calendars do the same thing. A title is <code>title</code> at the library, <code>event_title</code> at parks, and <code>name</code> at the center. Confidence is <code>confidence</code>, <code>certainty</code>, and <code>likelihood</code>.')}
    <p>Add one field that no feed gives you: <code>"sources": ["VendorA"]</code>. Make it a <strong>list</strong> from the start, because merging duplicates later will add more names to it.</p>
  </div>

  <div class="panel">
    <div class="panel-accent red"></div>
    <div class="panel-title red">The Zero Trap</div>
    <p>A popular shortcut tries several field names with <code>or</code>:</p>
    <div class="code-block">
      <span class="code-lang-tag">python</span>
      <pre>confidence = raw.get("confidence") or raw.get("score")</pre>
    </div>
    <p>It works until a real value is <code>0</code>. Python treats <code>0</code>, <code>""</code>, and <code>[]</code> as false, so <code>or</code> throws the zero away and moves on. The record then looks like it has no confidence at all. Asking <code>if "score" in raw</code> checks whether the field <em>exists</em>, which is what you meant.</p>
  </div>

  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">Then Validate Each Record</div>
    <p>Once records share one format, one set of checks covers all three feeds: required fields are present, confidence is 0 to 100, the type is on the allowed list, and the value is not blank. A bad record is counted, reported, and skipped. It never stops the program.</p>
    <p>Same idea as Part A, with one difference. In Part A any error rejects the whole config. In Part B one bad record is dropped and the good ones continue.</p>
  </div>

  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Normalizing Check</div>` +
    quiz(5, 0, 'What is <code>{"score": 0}.get("score") or "missing"</code>?', [
      ['<code>0</code>', false],
      ['<code>None</code>', false],
      ['A <code>KeyError</code>', false],
      ['<code>"missing"</code>', true]]) +
    quiz(5, 1, 'Fifteen records load and one has a confidence of 120. What should happen?', [
      ['Change 120 to 100 and keep it without saying so', false],
      ['Report the bad record, count one error, and continue with 14', true],
      ['Stop the program, as Part A does with a bad config', false],
      ['Keep it, because 120 is above the 85 threshold', false]]) + `
    <div id="m5-status" class="gate-status"></div>
  </div>`;
}

function normTests(o) {
  return `
def _n(raw, src="Test"):
    r = ${o.fn}(raw, src)
    assert isinstance(r, dict), "${o.fn}() should return a dict."
    return r
_a = _n({"id": "1", "type": "${o.t}", "${o.aVal}": "Q", "confidence": 40}, "One")
assert _a.get("id") == "1" and _a.get("type") == "${o.t}" and _a.get("${o.val}") == "Q" and _a.get("confidence") == 40, "A ${o.nameA} record should keep its id, type, ${o.val}, and confidence."
assert _a.get("sources") == ["One"], "sources must be a list holding the source name, like ['One'], so you can add to it later."
_b = _n({"${o.bId}": "2", "${o.bType}": "${o.t}", "${o.bVal}": "R", "${o.bConf}": 61}, "Two")
assert _b.get("type") == "${o.t}", "The type is lost for ${o.nameB} records. Compare the field name in the code with the one in the data."
assert _b.get("id") == "2" and _b.get("${o.val}") == "R" and _b.get("confidence") == 61, "A ${o.nameB} record should come out with the standard field names."
_z = _n({"${o.bId}": "3", "${o.bType}": "${o.t}", "${o.bVal}": "S", "${o.bConf}": 0})
assert _z.get("confidence") == 0 and _z.get("confidence") is not None, "A confidence of 0 is a real value, but it came out as something else. Check whether the field exists instead of using 'or'."
_z = _n({"id": "4", "type": "${o.t}", "${o.aVal}": "S", "confidence": 0})
assert _z.get("confidence") == 0 and _z.get("confidence") is not None, "A ${o.nameA} confidence of 0 should stay 0."
_m = _n({"id": "5", "type": "${o.t}", "${o.aVal}": "S"})
assert "confidence" in _m and _m["confidence"] is None, "When a record has no confidence field at all, set confidence to None so the validator can report it."
assert "${o.line}" in STDOUT, "The second printed line should be: ${o.line}"
`;
}

const ch_b2 = {
  id: 'w4b2', title: 'Fix the Normalizer',
  security: {
    scenario: 'VendorB scored a parked domain 0, meaning "we are sure this is harmless". Your aggregator says the score is missing. It also loses the type of every VendorB record.',
    task: 'Find and fix the three bugs in <code>normalize_indicator()</code>: the lost type, the lost zero, and <code>sources</code>, which must be a list. A record with no confidence field at all should still get <code>None</code>. (Your project also handles VendorC, <code>threat_level</code>, and <code>first_seen</code>.)',
    hint: 'Write a small helper: <code>def first_of(raw, *names):</code> that loops over the names and returns <code>raw[name]</code> for the first name that is <code>in raw</code>, or <code>None</code> at the end. Then call <code>first_of(raw, "confidence", "score")</code>. For the type, compare the names in the code with the data.',
    starter: `def normalize_indicator(raw, source_name):
    """Convert a VendorA or VendorB record to the standard format."""
    # BROKEN: three bugs to find
    return {
        "id": raw.get("id") or raw.get("ioc_id"),
        "type": raw.get("type") or raw.get("ioc_type"),
        "value": raw.get("value") or raw.get("indicator_value"),
        "confidence": raw.get("confidence") or raw.get("score"),
        "sources": source_name,
    }


vendor_a = {"id": "VA-001", "type": "ip", "value": "203.0.113.10", "confidence": 95}
vendor_b = {"ioc_id": "VB-004", "indicator_type": "domain",
            "indicator_value": "parked.example", "score": 0}

for raw, source in ((vendor_a, "VendorA"), (vendor_b, "VendorB")):
    r = normalize_indicator(raw, source)
    print(r["id"], r["type"], r["value"], r["confidence"], r["sources"])
`,
    solution: `def first_of(raw, *names):
    """Return the value of the first field name that exists, or None."""
    for name in names:
        if name in raw:
            return raw[name]
    return None


def normalize_indicator(raw, source_name):
    """Convert a VendorA or VendorB record to the standard format."""
    return {
        "id": first_of(raw, "id", "ioc_id"),
        "type": first_of(raw, "type", "indicator_type"),
        "value": first_of(raw, "value", "indicator_value"),
        "confidence": first_of(raw, "confidence", "score"),
        "sources": [source_name],
    }


vendor_a = {"id": "VA-001", "type": "ip", "value": "203.0.113.10", "confidence": 95}
vendor_b = {"ioc_id": "VB-004", "indicator_type": "domain",
            "indicator_value": "parked.example", "score": 0}

for raw, source in ((vendor_a, "VendorA"), (vendor_b, "VendorB")):
    r = normalize_indicator(raw, source)
    print(r["id"], r["type"], r["value"], r["confidence"], r["sources"])
`,
    expected: `VA-001 ip 203.0.113.10 95 ['VendorA']
VB-004 domain parked.example 0 ['VendorB']
`,
    tests: normTests({ fn: 'normalize_indicator', t: 'ip', val: 'value', aVal: 'value', nameA: 'VendorA', nameB: 'VendorB', bId: 'ioc_id', bType: 'indicator_type', bVal: 'indicator_value', bConf: 'score', line: "VB-004 domain parked.example 0 ['VendorB']" }),
  },
  everyday: {
    scenario: 'The parks department set the certainty of an outdoor skate night to 0, meaning "this is definitely not happening". Your aggregator says the certainty is missing. It also loses the type of every parks event.',
    task: 'Find and fix the three bugs in <code>normalize_event()</code>: the lost type, the lost zero, and <code>sources</code>, which must be a list. A record with no confidence field at all should still get <code>None</code>. (Your project also handles the Center calendar, <code>interest</code>, and <code>event_date</code>.)',
    hint: 'Write a small helper: <code>def first_of(raw, *names):</code> that loops over the names and returns <code>raw[name]</code> for the first name that is <code>in raw</code>, or <code>None</code> at the end. Then call <code>first_of(raw, "confidence", "certainty")</code>. For the type, compare the names in the code with the data.',
    starter: `def normalize_event(raw, source_name):
    """Convert a Library or Parks record to the standard format."""
    # BROKEN: three bugs to find
    return {
        "id": raw.get("id") or raw.get("event_id"),
        "type": raw.get("type") or raw.get("event_type"),
        "title": raw.get("title") or raw.get("event_title"),
        "confidence": raw.get("confidence") or raw.get("certainty"),
        "sources": source_name,
    }


library = {"id": "LIB-001", "type": "music", "title": "Winter Jazz Night", "confidence": 95}
parks = {"event_id": "PRK-009", "event_kind": "sport",
         "event_title": "Outdoor Skate Night", "certainty": 0}

for raw, source in ((library, "Library"), (parks, "Parks")):
    r = normalize_event(raw, source)
    print(r["id"], r["type"], r["title"], r["confidence"], r["sources"])
`,
    solution: `def first_of(raw, *names):
    """Return the value of the first field name that exists, or None."""
    for name in names:
        if name in raw:
            return raw[name]
    return None


def normalize_event(raw, source_name):
    """Convert a Library or Parks record to the standard format."""
    return {
        "id": first_of(raw, "id", "event_id"),
        "type": first_of(raw, "type", "event_kind"),
        "title": first_of(raw, "title", "event_title"),
        "confidence": first_of(raw, "confidence", "certainty"),
        "sources": [source_name],
    }


library = {"id": "LIB-001", "type": "music", "title": "Winter Jazz Night", "confidence": 95}
parks = {"event_id": "PRK-009", "event_kind": "sport",
         "event_title": "Outdoor Skate Night", "certainty": 0}

for raw, source in ((library, "Library"), (parks, "Parks")):
    r = normalize_event(raw, source)
    print(r["id"], r["type"], r["title"], r["confidence"], r["sources"])
`,
    expected: `LIB-001 music Winter Jazz Night 95 ['Library']
PRK-009 sport Outdoor Skate Night 0 ['Parks']
`,
    tests: normTests({ fn: 'normalize_event', t: 'music', val: 'title', aVal: 'title', nameA: 'Library', nameB: 'Parks', bId: 'event_id', bType: 'event_kind', bVal: 'event_title', bConf: 'certainty', line: "PRK-009 sport Outdoor Skate Night 0 ['Parks']" }),
  },
};

// ===================================================
// MISSION 06: DEDUPE
// ===================================================
function renderDedupe() {
  return `
  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">When Are Two Records the Same?</div>
    <p>Two records are duplicates when they have the same <strong>type AND value</strong>. A tuple holds both, and a tuple can be a dictionary key:</p>
    <div class="code-block">
      <span class="code-lang-tag">python</span>
      <button class="copy-btn" onclick="copyCode(this)">COPY</button>
      <pre>key = (ind["type"], ind["value"])     # ("ip", "203.0.113.10")
if key not in unique:
    unique[key] = ind                 # first time we see it</pre>
    </div>
    ${everyday('the key is <code>(type, title)</code>. "Winter Carnival" appears twice in the parks calendar, once as music and once as a market. Those are two events, and both must survive.')}
  </div>

  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">Merging Without Losing Anything</div>
    <p>When a duplicate shows up, do two things. Keep the record with the <strong>highest confidence</strong>, and <strong>combine the sources lists</strong> so you still know who reported it.</p>
    <div style="overflow-x:auto;"><table>
      <thead><tr><th>Record</th><th>Confidence</th><th>Sources</th></tr></thead>
      <tbody>
        <tr><td>VendorA: 203.0.113.10</td><td>95</td><td><code>["VendorA"]</code></td></tr>
        <tr><td>VendorB: 203.0.113.10</td><td>92</td><td><code>["VendorB"]</code></td></tr>
        <tr><td><strong>Merged</strong></td><td><strong>95</strong></td><td><code>["VendorA", "VendorB"]</code></td></tr>
      </tbody>
    </table></div>
    <div class="hint-box"><strong>extend or append?</strong> <code>["A"].extend(["B"])</code> gives <code>["A", "B"]</code>. <code>["A"].append(["B"])</code> gives <code>["A", ["B"]]</code>, a list inside a list. You are merging lists, so use <code>extend</code> or <code>+</code>.</div>
  </div>

  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Deduplication Check</div>` +
    quiz(6, 0, 'When in the pipeline should you remove duplicates?', [
      ['Before normalizing, so there is less to convert', false],
      ['After writing the output files', false],
      ['After validation and before filtering', true],
      ['After filtering, so there is less to compare', false]]) +
    quiz(6, 1, 'You load 15 records. 14 are valid, and 12 are unique. How many duplicates were removed?', [
      ['2', true],
      ['3', false],
      ['1', false],
      ['12', false]]) + `
    <div id="m6-status" class="gate-status"></div>
  </div>`;
}

function dedupeTests(o) {
  return `
def _m(t, v, c, s):
    return {"type": t, "${o.val}": v, "confidence": c, "sources": [s]}
def _go(*items):
    r = ${o.fn}(list(items))
    assert isinstance(r, tuple) and len(r) == 2, "Return two things: the list of unique records and the duplicate count."
    return r
_u, _d = _go(_m("${o.t1}", "Same", 90, "A"), _m("${o.t2}", "Same", 80, "B"))
assert len(_u) == 2 and _d == 0, "Two records with the same ${o.val} but different types are not duplicates. Use the tuple (type, ${o.val}) as the key."
_u, _d = _go(_m("${o.t1}", "X", 90, "A"), _m("${o.t1}", "X", 80, "B"))
assert len(_u) == 1 and _d == 1, "Same type and same ${o.val} should merge into one record and count as 1 duplicate."
assert _u[0]["confidence"] == 90, "Keep the record with the highest confidence."
assert all(isinstance(s, str) for s in _u[0]["sources"]), "There is a list inside your sources list. Use extend() or +, not append()."
assert sorted(_u[0]["sources"]) == ["A", "B"], "The merged record should list both sources, even when the first record wins."
_u, _d = _go(_m("${o.t1}", "X", 70, "A"), _m("${o.t1}", "X", 88, "B"), _m("${o.t1}", "X", 80, "C"))
assert _u[0]["confidence"] == 88, "Keep the highest confidence, even when it is not the first one."
assert sorted(_u[0]["sources"]) == ["A", "B", "C"], "With three matching records, all three sources should be kept, including when a later record wins."
assert _d == 2, "Three matching records means 2 duplicates were removed."
assert "Unique: 3, duplicates removed: 1" in STDOUT, "The sample data should report 3 unique and 1 duplicate."
`;
}

const ch_b3 = {
  id: 'w4b3', title: 'Repair the Merge',
  security: {
    scenario: 'The merged feed has two problems. An entry reported by two vendors only lists one of them, and a URL disappeared because a domain has the same text.',
    task: 'Fix <code>deduplicate_indicators()</code>. Match on type AND value, keep the highest confidence, and combine the sources of every record that was merged.',
    hint: 'The key should be <code>(ind["type"], ind["value"])</code>. In the <code>else</code> branch, build the combined list first: <code>merged = unique[key]["sources"] + ind["sources"]</code>. Then decide which record wins, and set <code>unique[key]["sources"] = merged</code> after that.',
    starter: `def deduplicate_indicators(indicators):
    """Return (unique records, number of duplicates removed)."""
    unique = {}
    duplicates = 0
    for ind in indicators:
        key = ind["value"]          # BUG 1 is on this line
        if key not in unique:
            unique[key] = ind
        else:
            duplicates += 1
            # BUG 2: something gets lost here
            if ind["confidence"] > unique[key]["confidence"]:
                unique[key] = ind
    return list(unique.values()), duplicates


indicators = [
    {"type": "ip", "value": "203.0.113.10", "confidence": 92, "sources": ["VendorB"]},
    {"type": "ip", "value": "203.0.113.10", "confidence": 95, "sources": ["VendorA"]},
    {"type": "domain", "value": "files.example", "confidence": 88, "sources": ["VendorC"]},
    {"type": "url", "value": "files.example", "confidence": 86, "sources": ["VendorA"]},
]
unique, duplicates = deduplicate_indicators(indicators)
print(f"Unique: {len(unique)}, duplicates removed: {duplicates}")
for ind in unique:
    print(ind["type"], ind["value"], ind["confidence"], sorted(ind["sources"]))
`,
    solution: `def deduplicate_indicators(indicators):
    """Return (unique records, number of duplicates removed)."""
    unique = {}
    duplicates = 0
    for ind in indicators:
        key = (ind["type"], ind["value"])
        if key not in unique:
            unique[key] = ind
        else:
            duplicates += 1
            merged = unique[key]["sources"] + ind["sources"]
            if ind["confidence"] > unique[key]["confidence"]:
                unique[key] = ind
            unique[key]["sources"] = merged
    return list(unique.values()), duplicates


indicators = [
    {"type": "ip", "value": "203.0.113.10", "confidence": 92, "sources": ["VendorB"]},
    {"type": "ip", "value": "203.0.113.10", "confidence": 95, "sources": ["VendorA"]},
    {"type": "domain", "value": "files.example", "confidence": 88, "sources": ["VendorC"]},
    {"type": "url", "value": "files.example", "confidence": 86, "sources": ["VendorA"]},
]
unique, duplicates = deduplicate_indicators(indicators)
print(f"Unique: {len(unique)}, duplicates removed: {duplicates}")
for ind in unique:
    print(ind["type"], ind["value"], ind["confidence"], sorted(ind["sources"]))
`,
    expected: `Unique: 3, duplicates removed: 1
ip 203.0.113.10 95 ['VendorA', 'VendorB']
domain files.example 88 ['VendorC']
url files.example 86 ['VendorA']
`,
    tests: dedupeTests({ fn: 'deduplicate_indicators', val: 'value', t1: 'ip', t2: 'domain' }),
  },
  everyday: {
    scenario: 'The merged calendar has two problems. An event listed by two calendars only credits one of them, and the Winter Carnival concert disappeared because the Winter Carnival market has the same title.',
    task: 'Fix <code>deduplicate_events()</code>. Match on type AND title, keep the highest confidence, and combine the sources of every record that was merged.',
    hint: 'The key should be <code>(event["type"], event["title"])</code>. In the <code>else</code> branch, build the combined list first: <code>merged = unique[key]["sources"] + event["sources"]</code>. Then decide which record wins, and set <code>unique[key]["sources"] = merged</code> after that.',
    starter: `def deduplicate_events(events):
    """Return (unique records, number of duplicates removed)."""
    unique = {}
    duplicates = 0
    for event in events:
        key = event["title"]        # BUG 1 is on this line
        if key not in unique:
            unique[key] = event
        else:
            duplicates += 1
            # BUG 2: something gets lost here
            if event["confidence"] > unique[key]["confidence"]:
                unique[key] = event
    return list(unique.values()), duplicates


events = [
    {"type": "market", "title": "Maker Market", "confidence": 86, "sources": ["Library"]},
    {"type": "market", "title": "Maker Market", "confidence": 93, "sources": ["Center"]},
    {"type": "market", "title": "Winter Carnival", "confidence": 92, "sources": ["Parks"]},
    {"type": "music", "title": "Winter Carnival", "confidence": 87, "sources": ["Parks"]},
]
unique, duplicates = deduplicate_events(events)
print(f"Unique: {len(unique)}, duplicates removed: {duplicates}")
for event in unique:
    print(event["type"], "|", event["title"], event["confidence"], sorted(event["sources"]))
`,
    solution: `def deduplicate_events(events):
    """Return (unique records, number of duplicates removed)."""
    unique = {}
    duplicates = 0
    for event in events:
        key = (event["type"], event["title"])
        if key not in unique:
            unique[key] = event
        else:
            duplicates += 1
            merged = unique[key]["sources"] + event["sources"]
            if event["confidence"] > unique[key]["confidence"]:
                unique[key] = event
            unique[key]["sources"] = merged
    return list(unique.values()), duplicates


events = [
    {"type": "market", "title": "Maker Market", "confidence": 86, "sources": ["Library"]},
    {"type": "market", "title": "Maker Market", "confidence": 93, "sources": ["Center"]},
    {"type": "market", "title": "Winter Carnival", "confidence": 92, "sources": ["Parks"]},
    {"type": "music", "title": "Winter Carnival", "confidence": 87, "sources": ["Parks"]},
]
unique, duplicates = deduplicate_events(events)
print(f"Unique: {len(unique)}, duplicates removed: {duplicates}")
for event in unique:
    print(event["type"], "|", event["title"], event["confidence"], sorted(event["sources"]))
`,
    expected: `Unique: 3, duplicates removed: 1
market | Maker Market 93 ['Center', 'Library']
market | Winter Carnival 92 ['Parks']
music | Winter Carnival 87 ['Parks']
`,
    tests: dedupeTests({ fn: 'deduplicate_events', val: 'title', t1: 'music', t2: 'market' }),
  },
};

// ===================================================
// MISSION 07: OUTPUTS
// ===================================================
function renderOutputs() {
  return `
  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">Load, Transform, Output</div>
    <p>One clean list, three readers. Each output file has its own shape because each reader wants something different.</p>
    <div style="overflow-x:auto;"><table>
      <thead><tr><th>Output</th><th>Security Track</th><th>Everyday Track</th><th>Who reads it</th></tr></thead>
      <tbody>
        <tr><td>1</td><td><code>firewall_blocklist.json</code></td><td><code>weekend_planner.json</code></td><td>Something that acts on it</td></tr>
        <tr><td>2</td><td><code>siem_feed.json</code></td><td><code>newsletter_feed.json</code></td><td>Something that displays or searches it</td></tr>
        <tr><td>3</td><td><code>summary_report.txt</code></td><td><code>summary_report.txt</code></td><td>A person</td></tr>
      </tbody>
    </table></div>
  </div>

  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">Filter, Count, Write</div>
    <div class="code-block">
      <span class="code-lang-tag">python</span>
      <button class="copy-btn" onclick="copyCode(this)">COPY</button>
      <pre>import json
from collections import Counter

MIN_CONFIDENCE = 85                      # settings at the top, easy to change

keep = [r for r in records if r["confidence"] &gt;= MIN_CONFIDENCE]
by_type = Counter(r["type"] for r in keep)   # Counter({'ip': 2, 'domain': 1})

with open("output.json", "w") as f:
    json.dump({"total": len(keep), "by_type": by_type}, f, indent=2)</pre>
    </div>
    <p>Let <code>json.dump()</code> write the braces, quotes, and commas. Gluing JSON together from strings breaks the first time a value contains a quote mark.</p>
    ${everyday('swap the settings, not the logic. The project keeps confidence 85 and up, interest <code>high</code> or <code>top</code>, and types <code>music</code> and <code>market</code>.')}
  </div>

  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Output Check</div>` +
    quiz(7, 0, 'The threshold is "85 or higher". Which record is dropped?', [
      ['Confidence 85', false],
      ['Confidence 84', true],
      ['Confidence 86', false],
      ['Confidence 100', false]]) +
    quiz(7, 1, 'Your report says 12 unique records and 10 passing. What should "Filtered out" say?', [
      ['12', false],
      ['22', false],
      ['10', false],
      ['2', true]]) + `
    <div id="m7-status" class="gate-status"></div>
  </div>`;
}

function outputTests(o) {
  return `
def _m(t, v, c, l):
    return {"type": t, "${o.val}": v, "confidence": c, "${o.level}": l}
_k = pick([_m("${o.t1}", "a", 85, "high"), _m("${o.t1}", "b", 84, "high"), _m("${o.t2}", "c", 99, "low"), _m("${o.t2}", "d", 90, "${o.best}")])
assert isinstance(_k, list), "pick() should return a list."
_v = [r["${o.val}"] for r in _k]
assert "a" in _v, "A confidence of exactly 85 should pass. Use >=, not >."
assert "b" not in _v, "A confidence of 84 is under the default threshold and should be dropped."
assert "c" not in _v, "A record with level 'low' should be dropped, even with confidence 99. Both tests must pass."
assert _v == ["a", "d"], "pick() should keep the matching records in their original order."
_k = pick([_m("${o.t1}", "a", 50, "low"), _m("${o.t1}", "b", 90, "high")], min_conf=40, levels=("low",))
assert [r["${o.val}"] for r in _k] == ["a"], "pick() should use its min_conf and levels parameters instead of fixed numbers."
_f = make_feed([_m("${o.t1}", "a", 90, "high"), _m("${o.t1}", "b", 91, "high"), _m("${o.t2}", "c", 92, "high")])
assert _f.get("total_entries") == 3, "total_entries should be the number of records passed in."
assert dict(_f.get("by_type", {})) == {"${o.t1}": 2, "${o.t2}": 1}, "by_type should count each type. Try Counter(r['type'] for r in records)."
assert _f.get("entries") == [{"${o.out}": "a", "reason": "Confidence: 90%"}, {"${o.out}": "b", "reason": "Confidence: 91%"}, {"${o.out}": "c", "reason": "Confidence: 92%"}], "Each entry needs '${o.out}' and a 'reason' such as 'Confidence: 90%'."
import json as _j
try:
    _out = _j.loads(STDOUT)
except ValueError:
    raise AssertionError("The printed output should be only the JSON. Remove any extra print() lines, then run again.")
assert _out["total_entries"] == 3, "The sample data should leave 3 entries."
`;
}

const ch_b4 = {
  id: 'w4b4', title: 'Filter, Count, Ship',
  security: {
    scenario: 'The firewall team wants a short JSON list: only entries you are confident about, only high and critical ones, with a count by type at the top.',
    task: 'Write two functions. <code>pick()</code> keeps records with confidence at or above <code>min_conf</code> AND a <code>threat_level</code> in <code>levels</code>. <code>make_feed()</code> returns a dict with <code>total_entries</code>, <code>by_type</code> (use <code>Counter</code>), and <code>entries</code>, where each entry has an <code>address</code> and a <code>reason</code>. Your project adds more fields and a type filter.',
    hint: 'A list comprehension can hold both tests: <code>[r for r in records if r["confidence"] &gt;= min_conf and r["threat_level"] in levels]</code>. For the counts: <code>Counter(r["type"] for r in records)</code>. <code>json.dumps()</code> handles a Counter like a dict.',
    starter: `import json
from collections import Counter


def pick(records, min_conf=85, levels=("high", "critical")):
    """Keep confident records at the levels we care about."""
    # TODO
    return records


def make_feed(records):
    """Return the output dict for the firewall team."""
    # TODO: fill in all three values
    return {"total_entries": 0, "by_type": {}, "entries": []}


indicators = [
    {"type": "ip", "value": "203.0.113.10", "confidence": 95, "threat_level": "critical"},
    {"type": "domain", "value": "malicious.example", "confidence": 88, "threat_level": "high"},
    {"type": "ip", "value": "198.51.100.7", "confidence": 85, "threat_level": "high"},
    {"type": "ip", "value": "192.0.2.44", "confidence": 72, "threat_level": "high"},
    {"type": "domain", "value": "ads.example", "confidence": 97, "threat_level": "low"},
]
print(json.dumps(make_feed(pick(indicators)), indent=2))
`,
    solution: `import json
from collections import Counter


def pick(records, min_conf=85, levels=("high", "critical")):
    """Keep confident records at the levels we care about."""
    return [r for r in records
            if r["confidence"] >= min_conf and r["threat_level"] in levels]


def make_feed(records):
    """Return the output dict for the firewall team."""
    entries = []
    for r in records:
        entries.append({"address": r["value"], "reason": f"Confidence: {r['confidence']}%"})
    return {
        "total_entries": len(entries),
        "by_type": Counter(r["type"] for r in records),
        "entries": entries,
    }


indicators = [
    {"type": "ip", "value": "203.0.113.10", "confidence": 95, "threat_level": "critical"},
    {"type": "domain", "value": "malicious.example", "confidence": 88, "threat_level": "high"},
    {"type": "ip", "value": "198.51.100.7", "confidence": 85, "threat_level": "high"},
    {"type": "ip", "value": "192.0.2.44", "confidence": 72, "threat_level": "high"},
    {"type": "domain", "value": "ads.example", "confidence": 97, "threat_level": "low"},
]
print(json.dumps(make_feed(pick(indicators)), indent=2))
`,
    expected: `{
  "total_entries": 3,
  "by_type": {
    "ip": 2,
    "domain": 1
  },
  "entries": [
    {
      "address": "203.0.113.10",
      "reason": "Confidence: 95%"
    },
    {
      "address": "malicious.example",
      "reason": "Confidence: 88%"
    },
    {
      "address": "198.51.100.7",
      "reason": "Confidence: 85%"
    }
  ]
}
`,
    tests: outputTests({ val: 'value', level: 'threat_level', best: 'critical', out: 'address', t1: 'ip', t2: 'domain' }),
  },
  everyday: {
    scenario: 'The weekend page wants a short JSON list: only events that are likely to happen, only high and top interest ones, with a count by type at the top.',
    task: 'Write two functions. <code>pick()</code> keeps records with confidence at or above <code>min_conf</code> AND an <code>interest</code> in <code>levels</code>. <code>make_feed()</code> returns a dict with <code>total_entries</code>, <code>by_type</code> (use <code>Counter</code>), and <code>entries</code>, where each entry has an <code>event</code> and a <code>reason</code>. Your project adds more fields and a type filter.',
    hint: 'A list comprehension can hold both tests: <code>[r for r in records if r["confidence"] &gt;= min_conf and r["interest"] in levels]</code>. For the counts: <code>Counter(r["type"] for r in records)</code>. <code>json.dumps()</code> handles a Counter like a dict.',
    starter: `import json
from collections import Counter


def pick(records, min_conf=85, levels=("high", "top")):
    """Keep likely events at the interest levels we care about."""
    # TODO
    return records


def make_feed(records):
    """Return the output dict for the weekend page."""
    # TODO: fill in all three values
    return {"total_entries": 0, "by_type": {}, "entries": []}


events = [
    {"type": "music", "title": "Winter Jazz Night", "confidence": 95, "interest": "top"},
    {"type": "market", "title": "Winter Carnival", "confidence": 92, "interest": "top"},
    {"type": "music", "title": "Open Mic", "confidence": 85, "interest": "high"},
    {"type": "music", "title": "Porch Concert", "confidence": 72, "interest": "high"},
    {"type": "market", "title": "Seed Swap", "confidence": 97, "interest": "low"},
]
print(json.dumps(make_feed(pick(events)), indent=2))
`,
    solution: `import json
from collections import Counter


def pick(records, min_conf=85, levels=("high", "top")):
    """Keep likely events at the interest levels we care about."""
    return [r for r in records
            if r["confidence"] >= min_conf and r["interest"] in levels]


def make_feed(records):
    """Return the output dict for the weekend page."""
    entries = []
    for r in records:
        entries.append({"event": r["title"], "reason": f"Confidence: {r['confidence']}%"})
    return {
        "total_entries": len(entries),
        "by_type": Counter(r["type"] for r in records),
        "entries": entries,
    }


events = [
    {"type": "music", "title": "Winter Jazz Night", "confidence": 95, "interest": "top"},
    {"type": "market", "title": "Winter Carnival", "confidence": 92, "interest": "top"},
    {"type": "music", "title": "Open Mic", "confidence": 85, "interest": "high"},
    {"type": "music", "title": "Porch Concert", "confidence": 72, "interest": "high"},
    {"type": "market", "title": "Seed Swap", "confidence": 97, "interest": "low"},
]
print(json.dumps(make_feed(pick(events)), indent=2))
`,
    expected: `{
  "total_entries": 3,
  "by_type": {
    "music": 2,
    "market": 1
  },
  "entries": [
    {
      "event": "Winter Jazz Night",
      "reason": "Confidence: 95%"
    },
    {
      "event": "Winter Carnival",
      "reason": "Confidence: 92%"
    },
    {
      "event": "Open Mic",
      "reason": "Confidence: 85%"
    }
  ]
}
`,
    tests: outputTests({ val: 'title', level: 'interest', best: 'top', out: 'event', t1: 'music', t2: 'market' }),
  },
};

// ===================================================
// MISSION 08: FINAL CHECK
// ===================================================
function renderFinal() {
  return `
  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Final Check</div>` +
    quiz(8, 0, 'A config has three problems. What does your <code>validate_config()</code> return?', [
      ['<code>False</code>', false],
      ['<code>(False, [first error])</code>', false],
      ['<code>(False, [all three errors])</code>', true],
      ['<code>None</code>, after printing the errors', false]]) +
    quiz(8, 1, 'What is the right order for the Part B pipeline?', [
      ['Load, normalize, validate, deduplicate, filter, transform, write', true],
      ['Load, deduplicate, normalize, filter, validate, transform, write', false],
      ['Load, validate, filter, normalize, transform, deduplicate, write', false],
      ['Normalize, load, validate, transform, filter, deduplicate, write', false]]) +
    quiz(8, 2, 'Feed A reports an item with confidence 80. Feed B reports the same item with 91. What ends up in your unique list?', [
      ['Both records', false],
      ['One record, confidence 91, source B only', false],
      ['One record, confidence 85.5, sources A and B', false],
      ['One record, confidence 91, sources A and B', true]]) +
    quiz(8, 3, 'Your teammate wants the planner to handle a different set of folders or stops. What do they change?', [
      ['The loop inside the simulation function', false],
      ['The JSON config file', true],
      ['The required fields list in the validator', false],
      ['Nothing. They need a new program', false]]) + `
    <div id="m8-status" class="gate-status"></div>
  </div>

  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">What to Turn In by Sunday, February 7, 11:59 pm Central</div>
    <div class="code-block">
      <pre>week4/
  README.md                    one README for both parts
  part_a/
    backup_planner.py          or bookmobile_planner.py
    backup_config.json         or bookmobile_config.json
    invalid_config.json        broken on purpose
    sample_report.txt          saved dry-run output
  part_b/
    threat_aggregator.py       or event_aggregator.py
    vendor_a.json              or library_calendar.json
    vendor_b.json              or parks_calendar.json
    vendor_c.json              or center_calendar.json
    firewall_blocklist.json    or weekend_planner.json
    siem_feed.json             or newsletter_feed.json
    summary_report.txt</pre>
    </div>
    <ul>
      <li><strong>Part A:</strong> a valid config with at least 2 sources or stops, four validation levels that report every error at once, five separate functions, and 5-15 made-up items per source with correct totals.</li>
      <li><strong>Part B, Security Track:</strong> start from the three feeds in the Week 4 module and match the sample report first. Then add at least 2 indicators to each, including one more duplicate (repeated from a different file) and one more invalid record.</li>
      <li><strong>Part B, Everyday Track:</strong> start from the three calendars in the Week 4 module and match the sample report first. Then add at least 2 events to each, including one more duplicate (repeated from a different file) and one more invalid record.</li>
      <li><strong>Part B, both tracks:</strong> ten separate functions, error handling when a file will not load, and all three output files.</li>
      <li><strong>README.md:</strong> overview and usage, design of each part, testing, AI usage, and challenges.</li>
      <li><strong>One video, 3-6 minutes,</strong> with clear audio, showing both parts running. Push your code before you record.</li>
      <li><strong>One PDF</strong> named <code>CVNP2646_W4_LASTNAME_FIRSTNAME.pdf</code> with your name, repository URL, video URL, and a 3-4 sentence reflection.</li>
      <li><strong>Quiz 4:</strong> 20 questions, 30-minute limit once you start. It closes at the due time. You may retake it until then, and your highest score counts. Your lowest weekly quiz is dropped. Questions use the Security Track names.</li>
    </ul>
    <p>The Mid-Course Survey is open until Friday, February 12. It takes about 5 minutes.</p>
  </div>`;
}

return {
  number: 4,
  operation: 'OPERATION: CONFIG CONTROL',
  opens: 'MON FEB 1, 2027',
  due: 'SUN FEB 7, 2027, 11:59 PM CENTRAL',
  completeText: 'OPERATION COMPLETE. Your config drives the code, and three feeds now speak one language. Turn in both parts by Sunday night. Well done.',
  missions: [
    { key: 'ORIENT', label: 'ORIENT', part: 'A + B', quizTotal: 3, render: renderOrient,
      briefing: 'Two tools this week. The first takes its orders from a JSON file. The second merges three feeds that disagree. Get your bearings first.' },
    { key: 'CONFIG', label: 'CONFIG', part: 'A', quizTotal: 2, render: renderConfig, challenges: [ch_a1],
      briefing: 'Settings were hard-coded into an old script, and nobody noticed when they went stale. Learn to keep them in a config file, then load it without crashing.' },
    { key: 'VALIDATE', label: 'VALIDATE', part: 'A', quizTotal: 2, render: renderValidate, challenges: [ch_a2],
      briefing: 'A file that loads can still be wrong. Build the validator. Remember: collect ALL errors, never return early.' },
    { key: 'DRYRUN', label: 'DRY RUN', part: 'A', quizTotal: 2, render: renderDryRun, challenges: [ch_a3],
      briefing: 'Validator online. Now show what the plan would do. Nothing real gets touched. Use random data to prove the logic works.' },
    { key: 'API', label: 'APIS', part: 'B', quizTotal: 3, render: renderApi, challenges: [ch_b1],
      briefing: 'Part A is done. Now data arrives from outside, and outside is unreliable. Your tool must survive every bad reply.' },
    { key: 'NORMAL', label: 'NORMALIZE', part: 'B', quizTotal: 2, render: renderNormalize, challenges: [ch_b2],
      briefing: 'Three feeds, three vocabularies. Translate them into one format, and watch out for the zero.' },
    { key: 'DEDUPE', label: 'DEDUPE', part: 'B', quizTotal: 2, render: renderDedupe, challenges: [ch_b3],
      briefing: 'The same item reported twice is still one item. Merge the repeats and keep the credit.' },
    { key: 'OUTPUT', label: 'OUTPUTS', part: 'B', quizTotal: 2, render: renderOutputs, challenges: [ch_b4],
      briefing: 'Clean data in one place. Cut the noise, count what is left, and write it in the shape each reader needs.' },
    { key: 'FINAL', label: 'FINAL', part: 'A + B', quizTotal: 4, render: renderFinal,
      briefing: 'Four questions stand between you and mission complete. Then check your package before you submit.' },
  ],
};
})();
