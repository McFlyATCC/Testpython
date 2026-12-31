// Week 6 missions. Part A: configuration drift checker. Part B: refactor, logging, tests, CLI.
const WEEK = (function () {
  // ----- small markup helpers (the engine only sees the finished HTML) -----
  function py(text) {
    return '<div class="code-block"><span class="code-lang-tag">python</span>' +
      '<button class="copy-btn" type="button" onclick="copyCode(this)">COPY</button><pre>' + escapeHtml(text.trim()) + '</pre></div>';
  }
  function panel(color, title, body) {
    return '<div class="panel"><div class="panel-accent ' + color + '"></div><div class="panel-title ' + color + '">' + title + '</div>' + body + '</div>';
  }
  // q = [question, [options], index of the right one]
  function questions(mission, list) {
    return list.map(function (q, i) {
      return '<div class="quiz-question"><p><strong>Q' + (i + 1) + ':</strong> ' + q[0] + '</p><div class="quiz-options">' +
        q[1].map(function (opt, k) {
          return '<button class="quiz-option" type="button" onclick="answerQuiz(' + mission + ', ' + i + ', this, ' + (k === q[2]) + ')">' + opt + '</button>';
        }).join('') + '</div></div>';
    }).join('') + '<div id="m' + mission + '-status" class="gate-status"></div>';
  }
  function everyday(text) { return '<div class="success-box"><strong>Everyday Track:</strong> ' + text + '</div>'; }
  function tip(text) { return '<div class="hint-box">' + text + '</div>'; }

  const missions = [];

  // ===================================================
  // 00 ORIENT
  // ===================================================
  missions.push({
    key: 'orient', label: 'ORIENT', part: 'A + B',
    briefing: 'Agent, two jobs this week. First, build a tool that finds every place a live setup has drifted from its approved plan. Then take over a messy script that works and make it one the team can trust. Read the plan before you start.',
    quizTotal: 3,
    render: function () {
      return panel('', 'What You Build This Week', `
        <p><strong>Part A, Configuration Drift Checker (35 points).</strong> Baselines define the approved state of a system. Over time, people make small changes. Each change alone may seem harmless. Together, they are drift. Your tool compares two nested JSON files and reports every missing, extra, and changed value with its exact path.</p>
        <p style="margin-top:10px;"><strong>Part B, Mini Toolkit Refactor &amp; Testing (35 points).</strong> You inherit one long script full of globals, magic numbers, and <code>print()</code>. You turn it into small functions with logging, pytest tests, and an <code>argparse</code> command line.</p>
        <div style="overflow-x:auto;"><table>
          <thead><tr><th></th><th>Security Track</th><th>Everyday Track</th></tr></thead>
          <tbody>
            <tr><td>Part A</td><td>Firewall settings: <code>baseline.json</code>, <code>current.json</code></td><td>Community garden plan: <code>garden_baseline.json</code>, <code>garden_current.json</code></td></tr>
            <tr><td>Part B</td><td><code>network_monitor.py</code>: port scans and SYN floods</td><td><code>sales_monitor.py</code>: menu sweeps and mobile rushes at a coffee shop</td></tr>
          </tbody>
        </table></div>
        <p>Same Python, same points, same rubric. You can use one track for Part A and the other for Part B. The switch at the top of this page changes the challenges here too.</p>`) +
      panel('blue', 'Plan Your Week', `
        <div style="overflow-x:auto;"><table>
          <thead><tr><th>Days</th><th>Work</th><th>Missions</th></tr></thead>
          <tbody>
            <tr><td>Mon-Tue</td><td>Part A: JSON loading, the class, comparing flat dictionaries. Monday, February 15 is Presidents' Day and the college is closed.</td><td>01 to 03</td></tr>
            <tr><td>Wed</td><td>Part A: recursion, report, commit</td><td>04</td></tr>
            <tr><td>Thu</td><td>Part B: config class, pure functions, file reading</td><td>05 and 06</td></tr>
            <tr><td>Fri-Sat</td><td>Part B: logging, pytest, CLI</td><td>06 to 08</td></tr>
            <tr><td>Sun</td><td>README, video, PDF, Quiz 6, pick a capstone idea</td><td>09</td></tr>
          </tbody>
        </table></div>
        <p><strong>Due Sunday, February 21, 2027, 11:59 pm Central.</strong> One PDF and one 3-6 minute video cover both parts. These missions take about 90 minutes in total, and your progress is saved in this browser.</p>`) +
      panel('amber', 'Orientation Check', questions(0, [
        ['A setting is in the approved file but not in the live file. Which drift type is that?',
          ['extra', 'changed', 'missing', 'modified'], 2],
        ['What is the goal of Part B?',
          ['Take a script that already works and make it readable, testable, and safe to change', 'Write a new drift checker that runs faster than Part A', 'Find and delete the features nobody uses', 'Convert a Python script into JSON'], 0],
        ['When are both parts due?',
          ['Part A on Wednesday, Part B on Sunday', 'Together, Sunday, February 21 at 11:59 pm Central', 'Together, Monday, February 22 when the capstone starts', 'Part A this week, Part B next week'], 1],
      ]));
    },
  });

  // ===================================================
  // 01 RECURSE (Part A)
  // ===================================================
  missions.push({
    key: 'recurse', label: 'RECURSE', part: 'A',
    briefing: 'Nested JSON can go two levels deep or twenty. You will not know in advance. A function that calls itself handles both. Learn the base case first, or your code will never stop.',
    quizTotal: 2,
    render: function () {
      return panel('blue', 'Recursion Fundamentals', `
        <p>A recursive function solves a problem by solving a smaller version of the same problem. It calls itself with a reduced input until it reaches the base case: a condition so simple it can be answered directly.</p>` +
        py(String.raw`
def countdown(n):
    if n <= 0:           # BASE CASE: stops the recursion
        print("Done!")
        return

    print(n)
    countdown(n - 1)     # RECURSIVE CALL: smaller input each time

countdown(3)
# Prints 3, 2, 1, Done! (one per line)`) +
        tip('<strong>Two required parts:</strong> (1) a <strong>base case</strong> that returns without calling itself, and (2) a <strong>recursive call</strong> that moves toward the base case. Leave out either one and Python stops you with <code>RecursionError</code>.')) +
      panel('', 'Read All Four Cards', `
        <p style="color:var(--text-dim); font-size:0.85em;">Click each card. The questions unlock after the fourth.</p>
        <div class="concept-grid">
          <div class="concept-card" id="card-recurse-0" onclick="visitCard('recurse', 0, 4)"><h3>The Base Case</h3>
            <p>For nested JSON, a single value (string, number, True, None) is the base case. There is nothing inside it to walk into. Programmers call these values <strong>leaves</strong>.</p></div>
          <div class="concept-card" id="card-recurse-1" onclick="visitCard('recurse', 1, 4)"><h3>The Recursive Call</h3>
            <p>The call to the same function with a smaller input. For a dictionary, each call handles one nested value, one level deeper. Each call gets its own local variables.</p></div>
          <div class="concept-card" id="card-recurse-2" onclick="visitCard('recurse', 2, 4)"><h3>The Call Stack</h3>
            <p>Python keeps a record of every call that has not finished. Each recursive call adds a frame. The default limit is about 1000, far more than the nesting you will see in a normal JSON file.</p></div>
          <div class="concept-card" id="card-recurse-3" onclick="visitCard('recurse', 3, 4)"><h3>Unwinding</h3>
            <p>After the base case, each call returns its result to its caller. In your drift checker each call returns a list of findings, and the caller adds that list to its own before returning.</p></div>
        </div>
        <div id="card-recurse-status" style="color:var(--text-dim); font-size:0.8em; margin-top:8px;">0 / 4 cards reviewed</div>`) +
      panel('blue', 'The Three-Way Branch', `
        <p>JSON is a tree. Every node is a container (walk into it) or a leaf (stop). This walker prints each leaf with its path:</p>` +
        py(String.raw`
def walk(data, path="root"):
    if isinstance(data, dict):
        for key, value in data.items():
            walk(value, f"{path}.{key}")       # go deeper
    elif isinstance(data, list):
        for i, item in enumerate(data):
            walk(item, f"{path}[{i}]")         # go deeper
    else:
        print(f"{path} = {data}")              # base case

walk({"firewall": {"enabled": True, "ports": [80, 443]}})
# root.firewall.enabled = True
# root.firewall.ports[0] = 80
# root.firewall.ports[1] = 443`) +
        everyday('the same function prints <code>root.recipe.oven.temp_f = 350</code> from a nested recipe. It does not care what the data is about.')) +
      '<div id="recurse-question-panel" style="display:none">' + panel('amber', 'Comprehension Check', questions(1, [
        ['In <code>walk()</code>, what stops the recursion?',
          ['Reaching a dictionary that has no lists in it', 'Python\'s limit of about 1000 calls', 'The <code>path</code> string getting too long', 'Reaching a single value, so the <code>else</code> branch runs'], 3],
        ['Why use recursion here instead of two or three loops inside each other?',
          ['Recursion always runs faster than loops', 'A fixed number of nested loops only works if you know the depth in advance', 'Loops cannot read dictionaries', 'Recursion does not use any memory'], 1],
      ])) + '</div>';
    },
    challenges: [{
      id: 'w6a1', title: 'Count the leaves',
      security: {
        scenario: 'Before you compare two server configs, you want to know how many settings are in one. The file is nested, so <code>len()</code> only counts the top level.',
        task: 'Finish <code>count_leaves(config)</code>. Add up the leaves inside each value of a dictionary, do the same for each item in a list, and count any single value as 1. Count by hand first and check yourself.',
        hint: 'Use the same three branches as <code>walk()</code>, but <strong>return</strong> a number. For a dictionary: start <code>total = 0</code>, loop over <code>config.values()</code>, and add <code>count_leaves(value)</code> each time. The <code>else</code> branch is <code>return 1</code>. An error that mentions <code>NoneType</code> means one branch does not return a number yet.',
        starter: String.raw`def count_leaves(config):
    """Count every single value inside nested dicts and lists."""
    if isinstance(config, dict):
        pass    # TODO: add up count_leaves() for each value
    elif isinstance(config, list):
        pass    # TODO: add up count_leaves() for each item
    else:
        pass    # TODO: base case


server = {
    "host": "10.0.0.1",
    "auth": {"method": "ldap", "timeout": 30, "mfa": True},
    "allowed_ips": ["192.168.1.0", "10.0.0.0"],
    "max_connections": 500
}

print("Top-level keys:", len(server))
print("Leaf count:", count_leaves(server))
`,
        solution: String.raw`def count_leaves(config):
    """Count every single value inside nested dicts and lists."""
    if isinstance(config, dict):
        total = 0
        for value in config.values():
            total += count_leaves(value)
        return total
    elif isinstance(config, list):
        total = 0
        for item in config:
            total += count_leaves(item)
        return total
    else:
        return 1


server = {
    "host": "10.0.0.1",
    "auth": {"method": "ldap", "timeout": 30, "mfa": True},
    "allowed_ips": ["192.168.1.0", "10.0.0.0"],
    "max_connections": 500
}

print("Top-level keys:", len(server))
print("Leaf count:", count_leaves(server))
`,
        expected: 'Top-level keys: 4\nLeaf count: 7',
        tests: String.raw`
assert count_leaves(443) == 1, "Base case: a single value such as 443 should return 1."
assert count_leaves(None) == 1, "None is a single value too, so it should count as 1."
assert count_leaves({"a": 1, "b": 2}) is not None, "The dictionary branch returns None. Did you forget to return the total?"
assert count_leaves({"a": 1, "b": 2}) == 2, "A flat dictionary with 2 values should give 2."
assert count_leaves([80, 443, 22]) == 3, "A list of 3 values should give 3. Check the list branch."
assert count_leaves({}) == 0, "An empty dictionary has no leaves, so it should give 0."
assert count_leaves({"x": {"y": [{"z": 1, "q": 2}, 5]}, "w": "ok"}) == 4, "Deeper nesting gives the wrong count. Call count_leaves() on each value and each list item instead of adding 1."
`,
      },
      everyday: {
        scenario: 'A friend sent you a road trip plan as nested JSON. Before you compare it with the updated version, you want to know how many details are in it. <code>len()</code> only counts the top level.',
        task: 'Finish <code>count_leaves(plan)</code>. Add up the leaves inside each value of a dictionary, do the same for each item in a list, and count any single value as 1. Count by hand first and check yourself.',
        hint: 'Use the same three branches as <code>walk()</code>, but <strong>return</strong> a number. For a dictionary: start <code>total = 0</code>, loop over <code>plan.values()</code>, and add <code>count_leaves(value)</code> each time. The <code>else</code> branch is <code>return 1</code>. An error that mentions <code>NoneType</code> means one branch does not return a number yet.',
        starter: String.raw`def count_leaves(plan):
    """Count every single value inside nested dicts and lists."""
    if isinstance(plan, dict):
        pass    # TODO: add up count_leaves() for each value
    elif isinstance(plan, list):
        pass    # TODO: add up count_leaves() for each item
    else:
        pass    # TODO: base case


trip = {
    "destination": "Duluth",
    "car": {"driver": "Priya", "seats": 5, "roof_rack": True},
    "stops": ["Hinckley", "Moose Lake"],
    "miles": 155
}

print("Top-level keys:", len(trip))
print("Leaf count:", count_leaves(trip))
`,
        solution: String.raw`def count_leaves(plan):
    """Count every single value inside nested dicts and lists."""
    if isinstance(plan, dict):
        total = 0
        for value in plan.values():
            total += count_leaves(value)
        return total
    elif isinstance(plan, list):
        total = 0
        for item in plan:
            total += count_leaves(item)
        return total
    else:
        return 1


trip = {
    "destination": "Duluth",
    "car": {"driver": "Priya", "seats": 5, "roof_rack": True},
    "stops": ["Hinckley", "Moose Lake"],
    "miles": 155
}

print("Top-level keys:", len(trip))
print("Leaf count:", count_leaves(trip))
`,
        expected: 'Top-level keys: 4\nLeaf count: 7',
        tests: String.raw`
assert count_leaves(155) == 1, "Base case: a single value such as 155 should return 1."
assert count_leaves(None) == 1, "None is a single value too, so it should count as 1."
assert count_leaves({"a": 1, "b": 2}) is not None, "The dictionary branch returns None. Did you forget to return the total?"
assert count_leaves({"a": 1, "b": 2}) == 2, "A flat dictionary with 2 values should give 2."
assert count_leaves(["tent", "stove", "map"]) == 3, "A list of 3 values should give 3. Check the list branch."
assert count_leaves({}) == 0, "An empty dictionary has no leaves, so it should give 0."
assert count_leaves({"x": {"y": [{"z": 1, "q": 2}, 5]}, "w": "ok"}) == 4, "Deeper nesting gives the wrong count. Call count_leaves() on each value and each list item instead of adding 1."
`,
      },
    }],
  });

  // ===================================================
  // 02 KEY DIFF (Part A)
  // ===================================================
  missions.push({
    key: 'keydiff', label: 'KEY DIFF', part: 'A',
    briefing: 'Two files, one question: what is different? Sets answer it in three lines. Get this right on flat data before you go deep.',
    quizTotal: 2,
    render: function () {
      return panel('', 'Sets Find the Three Drift Types', `
        <p>Turn the keys of each file into a set and Python does the comparing for you:</p>` +
        py(String.raw`
baseline = {"port": 443, "logging": True, "firewall": True}
current  = {"port": 8080, "logging": True, "debug": True}

baseline_keys = set(baseline)
current_keys  = set(current)

print(baseline_keys - current_keys)          # {'firewall'}  missing
print(current_keys - baseline_keys)          # {'debug'}     extra
print(sorted(baseline_keys & current_keys))  # ['logging', 'port']  in both`) + `
        <div style="overflow-x:auto;"><table>
          <thead><tr><th>Drift type</th><th>Meaning</th><th>How to find it</th></tr></thead>
          <tbody>
            <tr><td><strong>missing</strong></td><td>In the baseline, not in current</td><td><code>baseline_keys - current_keys</code></td></tr>
            <tr><td><strong>extra</strong></td><td>In current, not in the baseline</td><td><code>current_keys - baseline_keys</code></td></tr>
            <tr><td><strong>changed</strong></td><td>In both, but the values differ</td><td>loop over <code>baseline_keys &amp; current_keys</code> and compare values</td></tr>
          </tbody>
        </table></div>` +
        tip('<strong>Sets have no fixed order.</strong> Loop over <code>sorted(...)</code> if you want your report to print the same way every run.') +
        everyday('the baseline is the garden plan and current is what is really in the beds. A caretaker who left is <em>missing</em>, a surprise squash bed is <em>extra</em>, and 18 tomato plants where the plan says 12 is <em>changed</em>.')) +
      panel('amber', 'Set Check', questions(2, [
        ['<code>current</code> has a key <code>temp_rule</code> that the baseline does not. Which expression finds it?',
          ['<code>baseline_keys - current_keys</code>', '<code>current_keys - baseline_keys</code>', '<code>baseline_keys &amp; current_keys</code>', '<code>baseline_keys == current_keys</code>'], 1],
        ['A key is in both files. What do you still have to check?',
          ['Nothing. Being in both means there is no drift', 'Whether the key is in the same position in both files', 'Whether the two values are equal'], 2],
      ]));
    },
    challenges: [{
      id: 'w6a2', title: 'Compare two flat dictionaries',
      security: {
        scenario: 'An SSH server was approved with one set of settings. Someone edited it last night. Both files are flat, so no recursion is needed yet.',
        task: 'Finish <code>compare_flat(baseline, current)</code>. Return a dictionary with three <strong>sorted lists of keys</strong>: <code>"missing"</code>, <code>"extra"</code>, and <code>"changed"</code>.',
        hint: '<code>sorted(set(baseline) - set(current))</code> gives the missing list, already sorted. For changed, start with an empty list, loop over <code>sorted(set(baseline) &amp; set(current))</code>, and append the key when <code>baseline[key] != current[key]</code>.',
        starter: String.raw`def compare_flat(baseline, current):
    """Return sorted lists of missing, extra, and changed keys."""
    missing = []    # TODO: in baseline only
    extra = []      # TODO: in current only
    changed = []    # TODO: in both, but different values
    return {"missing": missing, "extra": extra, "changed": changed}


baseline = {"port": 22, "root_login": False, "max_tries": 3, "banner": "Authorized use only"}
current = {"port": 2222, "root_login": True, "max_tries": 3, "debug": True}

for drift_type, keys in compare_flat(baseline, current).items():
    print(f"{drift_type}: {keys}")
`,
        solution: String.raw`def compare_flat(baseline, current):
    """Return sorted lists of missing, extra, and changed keys."""
    missing = sorted(set(baseline) - set(current))
    extra = sorted(set(current) - set(baseline))
    changed = []
    for key in sorted(set(baseline) & set(current)):
        if baseline[key] != current[key]:
            changed.append(key)
    return {"missing": missing, "extra": extra, "changed": changed}


baseline = {"port": 22, "root_login": False, "max_tries": 3, "banner": "Authorized use only"}
current = {"port": 2222, "root_login": True, "max_tries": 3, "debug": True}

for drift_type, keys in compare_flat(baseline, current).items():
    print(f"{drift_type}: {keys}")
`,
        expected: "missing: ['banner']\nextra: ['debug']\nchanged: ['port', 'root_login']",
        tests: String.raw`
_r = compare_flat({"a": 1, "b": 2, "z": 0, "c": 3}, {"b": 5, "c": 3, "d": 4, "e": 1})
assert isinstance(_r, dict) and set(_r) == {"missing", "extra", "changed"}, "Return a dictionary with the keys missing, extra, and changed."
assert not (sorted(_r["missing"]) == ["d", "e"] and sorted(_r["extra"]) == ["a", "z"]), "missing and extra are swapped. Missing means in the baseline but not in current."
assert sorted(_r["missing"]) == ["a", "z"], "missing should hold the keys that are only in the baseline."
assert sorted(_r["extra"]) == ["d", "e"], "extra should hold the keys that are only in current."
assert "c" not in _r["changed"], "A key with the same value in both files is not drift. Compare the values, not just the keys."
assert _r["changed"] == ["b"], "changed should hold keys found in both files whose values differ."
assert compare_flat({"a": 1}, {"a": 1}) == {"missing": [], "extra": [], "changed": []}, "Two identical dictionaries should give three empty lists."
_r = compare_flat({"k%d" % i: i for i in range(9)}, {})
assert _r["missing"] == sorted("k%d" % i for i in range(9)), "Return sorted lists: wrap the set in sorted()."
`,
      },
      everyday: {
        scenario: 'The library approved a setup for the Maple Room book club. Someone rearranged things last night. Both lists are flat, so no recursion is needed yet.',
        task: 'Finish <code>compare_flat(baseline, current)</code>. Return a dictionary with three <strong>sorted lists of keys</strong>: <code>"missing"</code>, <code>"extra"</code>, and <code>"changed"</code>.',
        hint: '<code>sorted(set(baseline) - set(current))</code> gives the missing list, already sorted. For changed, start with an empty list, loop over <code>sorted(set(baseline) &amp; set(current))</code>, and append the key when <code>baseline[key] != current[key]</code>.',
        starter: String.raw`def compare_flat(baseline, current):
    """Return sorted lists of missing, extra, and changed keys."""
    missing = []    # TODO: in baseline only
    extra = []      # TODO: in current only
    changed = []    # TODO: in both, but different values
    return {"missing": missing, "extra": extra, "changed": changed}


baseline = {"chairs": 12, "projector": False, "tables": 3, "snacks": "cookies"}
current = {"chairs": 20, "projector": True, "tables": 3, "piano": True}

for drift_type, keys in compare_flat(baseline, current).items():
    print(f"{drift_type}: {keys}")
`,
        solution: String.raw`def compare_flat(baseline, current):
    """Return sorted lists of missing, extra, and changed keys."""
    missing = sorted(set(baseline) - set(current))
    extra = sorted(set(current) - set(baseline))
    changed = []
    for key in sorted(set(baseline) & set(current)):
        if baseline[key] != current[key]:
            changed.append(key)
    return {"missing": missing, "extra": extra, "changed": changed}


baseline = {"chairs": 12, "projector": False, "tables": 3, "snacks": "cookies"}
current = {"chairs": 20, "projector": True, "tables": 3, "piano": True}

for drift_type, keys in compare_flat(baseline, current).items():
    print(f"{drift_type}: {keys}")
`,
        expected: "missing: ['snacks']\nextra: ['piano']\nchanged: ['chairs', 'projector']",
        tests: String.raw`
_r = compare_flat({"a": 1, "b": 2, "z": 0, "c": 3}, {"b": 5, "c": 3, "d": 4, "e": 1})
assert isinstance(_r, dict) and set(_r) == {"missing", "extra", "changed"}, "Return a dictionary with the keys missing, extra, and changed."
assert not (sorted(_r["missing"]) == ["d", "e"] and sorted(_r["extra"]) == ["a", "z"]), "missing and extra are swapped. Missing means in the baseline but not in current."
assert sorted(_r["missing"]) == ["a", "z"], "missing should hold the keys that are only in the baseline."
assert sorted(_r["extra"]) == ["d", "e"], "extra should hold the keys that are only in current."
assert "c" not in _r["changed"], "A key with the same value in both files is not drift. Compare the values, not just the keys."
assert _r["changed"] == ["b"], "changed should hold keys found in both files whose values differ."
assert compare_flat({"a": 1}, {"a": 1}) == {"missing": [], "extra": [], "changed": []}, "Two identical dictionaries should give three empty lists."
_r = compare_flat({"k%d" % i: i for i in range(9)}, {})
assert _r["missing"] == sorted("k%d" % i for i in range(9)), "Return sorted lists: wrap the set in sorted()."
`,
      },
    }],
  });

  // ===================================================
  // 03 FINDING (Part A)
  // ===================================================
  missions.push({
    key: 'finding', label: 'FINDING', part: 'A',
    briefing: 'A finding is more than a path. It needs a type, a severity, and a clean way to print itself. Build that into one class and every report line comes out the same.',
    quizTotal: 2,
    render: function () {
      return panel('', 'The DriftResult Class', `
        <p>You could store each finding in a dictionary, but then every part of your program has to remember the keys and repeat the severity rule. A class bundles the data with the behavior. This smaller class uses the same parts you need for <code>DriftResult</code>:</p>` +
        py(String.raw`
class Ticket:
    """One help desk ticket."""

    URGENT_WORDS = ["outage", "down"]            # shared by every Ticket

    def __init__(self, title, status):
        self.title = title                       # data for THIS ticket
        self.status = status
        self.priority = self._calculate_priority()   # worked out once, at creation

    def _calculate_priority(self):               # leading _ means "internal helper"
        for word in self.URGENT_WORDS:
            if word in self.title.lower():
                return "high"
        return "low"

    def __str__(self):                           # print() uses this
        return f"[{self.status}] {self.title} ({self.priority})"

    def to_dict(self):                           # json.dump() needs a plain dict
        return {"title": self.title, "status": self.status, "priority": self.priority}

print(Ticket("Printer Down", "open"))    # [open] Printer Down (high)`) +
        everyday('nothing here is about security. A <code>Ticket</code> could be a repair request at a bike shop.')) +
      panel('blue', 'The Severity Rule in Your Assignment', `
        <div style="overflow-x:auto;"><table>
          <thead><tr><th>Severity</th><th>When</th></tr></thead>
          <tbody>
            <tr><td><strong>high</strong></td><td>The path contains one of <code>CRITICAL_KEYWORDS</code></td></tr>
            <tr><td><strong>medium</strong></td><td>No keyword, but the drift type is <code>"missing"</code></td></tr>
            <tr><td><strong>low</strong></td><td>Everything else</td></tr>
          </tbody>
        </table></div>
        <p>Check in that order. The icons are <code>[-]</code> missing, <code>[+]</code> extra, and <code>[~]</code> changed, so a report line looks like <code>[~] logging.enabled (high)</code>.</p>`) +
      panel('amber', 'Class Check', questions(3, [
        ['What does <code>print(finding)</code> use to decide what to show?',
          ['The <code>__str__()</code> method', 'The <code>__init__()</code> method', 'The <code>to_dict()</code> method', 'Every attribute, in the order it was created'], 0],
        ['Why does the class need <code>to_dict()</code> before you save findings to a JSON file?',
          ['It makes the file smaller', 'It sorts the findings by severity', '<code>json.dump()</code> does not know how to write your own class, but it can write a plain dictionary'], 2],
      ]));
    },
    challenges: [{
      id: 'w6a3', title: 'A finding that rates itself',
      security: {
        scenario: 'Your drift checker found four differences. The team lead wants each one rated so the serious ones stand out.',
        task: 'Finish three methods of <code>DriftResult</code>: <code>_calculate_severity()</code>, <code>__str__()</code>, and <code>is_critical()</code>. Follow the severity table above. This version leaves out the old and new values. You add those in the assignment.',
        hint: 'In <code>_calculate_severity()</code>, loop over <code>self.CRITICAL_KEYWORDS</code> and return <code>"high"</code> if the keyword is in <code>self.path.lower()</code>. The check for <code>"missing"</code> goes <strong>after</strong> the loop. In <code>__str__()</code>, look up the icon with <code>self.ICONS[self.drift_type]</code> and return an f-string.',
        starter: String.raw`class DriftResult:
    """One difference between the baseline and the current config."""

    CRITICAL_KEYWORDS = ["password", "secret", "admin", "root", "enabled"]
    ICONS = {"missing": "[-]", "extra": "[+]", "changed": "[~]"}

    def __init__(self, path, drift_type):
        self.path = path
        self.drift_type = drift_type
        self.severity = self._calculate_severity()

    def _calculate_severity(self):
        return "low"    # TODO: high, then medium, then low

    def __str__(self):
        return "TODO"   # TODO: icon, path, (severity)

    def is_critical(self):
        return False    # TODO: True when severity is high


findings = [
    DriftResult("logging.enabled", "changed"),
    DriftResult("logging.destination", "missing"),
    DriftResult("rules[2]", "extra"),
    DriftResult("Admin_Password", "missing"),
]
for finding in findings:
    print(finding)
print("Critical:", len([f for f in findings if f.is_critical()]))
`,
        solution: String.raw`class DriftResult:
    """One difference between the baseline and the current config."""

    CRITICAL_KEYWORDS = ["password", "secret", "admin", "root", "enabled"]
    ICONS = {"missing": "[-]", "extra": "[+]", "changed": "[~]"}

    def __init__(self, path, drift_type):
        self.path = path
        self.drift_type = drift_type
        self.severity = self._calculate_severity()

    def _calculate_severity(self):
        for keyword in self.CRITICAL_KEYWORDS:
            if keyword in self.path.lower():
                return "high"
        if self.drift_type == "missing":
            return "medium"
        return "low"

    def __str__(self):
        return f"{self.ICONS[self.drift_type]} {self.path} ({self.severity})"

    def is_critical(self):
        return self.severity == "high"


findings = [
    DriftResult("logging.enabled", "changed"),
    DriftResult("logging.destination", "missing"),
    DriftResult("rules[2]", "extra"),
    DriftResult("Admin_Password", "missing"),
]
for finding in findings:
    print(finding)
print("Critical:", len([f for f in findings if f.is_critical()]))
`,
        expected: '[~] logging.enabled (high)\n[-] logging.destination (medium)\n[+] rules[2] (low)\n[-] Admin_Password (high)\nCritical: 2',
        tests: String.raw`
def _s(p, t): return DriftResult(p, t).severity
assert _s("db.secret_key", "changed") == "high", "A path that contains a critical keyword should be high."
assert _s("DB.SECRET", "changed") == "high", "Keywords should match in any letter case. Use self.path.lower()."
assert _s("users.admin", "missing") == "high", "A missing item with a critical keyword is high. Check the keywords before you check for missing."
assert _s("timeout", "missing") == "medium", "A missing item with no keyword should be medium."
assert _s("timeout", "changed") == "low", "A changed item with no keyword should be low."
assert _s("timeout", "extra") == "low", "An extra item with no keyword should be low."
_t = str(DriftResult("timeout", "extra"))
assert _t == "[+] timeout (low)", "str() gave " + repr(_t) + " but should give '[+] timeout (low)'."
assert str(DriftResult("timeout", "missing")) == "[-] timeout (medium)", "Check the icon for missing: [-]."
assert DriftResult("root", "changed").is_critical() is True, "is_critical() should return True when severity is high."
assert DriftResult("timeout", "missing").is_critical() is False, "is_critical() should return False for medium and low."
`,
      },
      everyday: {
        scenario: 'You compared the bake sale plan with what volunteers actually did and found four differences. The organizer wants each one rated so the serious ones stand out.',
        task: 'Finish three methods of <code>DriftResult</code>: <code>_calculate_severity()</code>, <code>__str__()</code>, and <code>is_critical()</code>. Follow the severity table above. This version leaves out the old and new values. You add those in the assignment.',
        hint: 'In <code>_calculate_severity()</code>, loop over <code>self.CRITICAL_KEYWORDS</code> and return <code>"high"</code> if the keyword is in <code>self.path.lower()</code>. The check for <code>"missing"</code> goes <strong>after</strong> the loop. In <code>__str__()</code>, look up the icon with <code>self.ICONS[self.drift_type]</code> and return an f-string.',
        starter: String.raw`class DriftResult:
    """One difference between the plan and what really happened."""

    CRITICAL_KEYWORDS = ["allergy", "budget", "deadline", "enabled"]
    ICONS = {"missing": "[-]", "extra": "[+]", "changed": "[~]"}

    def __init__(self, path, drift_type):
        self.path = path
        self.drift_type = drift_type
        self.severity = self._calculate_severity()

    def _calculate_severity(self):
        return "low"    # TODO: high, then medium, then low

    def __str__(self):
        return "TODO"   # TODO: icon, path, (severity)

    def is_critical(self):
        return False    # TODO: True when severity is high


findings = [
    DriftResult("supplies.budget", "changed"),
    DriftResult("supplies.napkins", "missing"),
    DriftResult("tables[2]", "extra"),
    DriftResult("Allergy_Labels", "missing"),
]
for finding in findings:
    print(finding)
print("Critical:", len([f for f in findings if f.is_critical()]))
`,
        solution: String.raw`class DriftResult:
    """One difference between the plan and what really happened."""

    CRITICAL_KEYWORDS = ["allergy", "budget", "deadline", "enabled"]
    ICONS = {"missing": "[-]", "extra": "[+]", "changed": "[~]"}

    def __init__(self, path, drift_type):
        self.path = path
        self.drift_type = drift_type
        self.severity = self._calculate_severity()

    def _calculate_severity(self):
        for keyword in self.CRITICAL_KEYWORDS:
            if keyword in self.path.lower():
                return "high"
        if self.drift_type == "missing":
            return "medium"
        return "low"

    def __str__(self):
        return f"{self.ICONS[self.drift_type]} {self.path} ({self.severity})"

    def is_critical(self):
        return self.severity == "high"


findings = [
    DriftResult("supplies.budget", "changed"),
    DriftResult("supplies.napkins", "missing"),
    DriftResult("tables[2]", "extra"),
    DriftResult("Allergy_Labels", "missing"),
]
for finding in findings:
    print(finding)
print("Critical:", len([f for f in findings if f.is_critical()]))
`,
        expected: '[~] supplies.budget (high)\n[-] supplies.napkins (medium)\n[+] tables[2] (low)\n[-] Allergy_Labels (high)\nCritical: 2',
        tests: String.raw`
def _s(p, t): return DriftResult(p, t).severity
assert _s("event.deadline", "changed") == "high", "A path that contains a critical keyword should be high."
assert _s("EVENT.DEADLINE", "changed") == "high", "Keywords should match in any letter case. Use self.path.lower()."
assert _s("menu.allergy_note", "missing") == "high", "A missing item with a critical keyword is high. Check the keywords before you check for missing."
assert _s("music", "missing") == "medium", "A missing item with no keyword should be medium."
assert _s("music", "changed") == "low", "A changed item with no keyword should be low."
assert _s("music", "extra") == "low", "An extra item with no keyword should be low."
_t = str(DriftResult("music", "extra"))
assert _t == "[+] music (low)", "str() gave " + repr(_t) + " but should give '[+] music (low)'."
assert str(DriftResult("music", "missing")) == "[-] music (medium)", "Check the icon for missing: [-]."
assert DriftResult("budget", "changed").is_critical() is True, "is_critical() should return True when severity is high."
assert DriftResult("music", "missing").is_critical() is False, "is_critical() should return False for medium and low."
`,
      },
    }],
  });

  // ===================================================
  // 04 FIX DIFF (Part A)
  // ===================================================
  const compareBroken = String.raw`def compare(baseline, current, path=""):
    """Return a list of (path, drift_type) tuples."""
    results = []

    if isinstance(baseline, dict) and isinstance(current, dict):
        for key in sorted(set(baseline) | set(current)):
            full_path = f"{path}.{key}"
            if key not in current:
                results.append((full_path, "missing"))
            elif key not in baseline:
                results.append((full_path, "extra"))
            else:
                results.append(compare(baseline[key], current[key], full_path))

    elif isinstance(baseline, list) and isinstance(current, list):
        for i in range(min(len(baseline), len(current))):
            full_path = f"{path}[{i}]"
            if i >= len(current):
                results.append((full_path, "missing"))
            elif i >= len(baseline):
                results.append((full_path, "extra"))
            else:
                results.extend(compare(baseline[i], current[i], full_path))

    elif baseline != current:
        results.append((path, "changed"))

    return results
`;
  const compareFixed = compareBroken
    .replace('full_path = f"{path}.{key}"\n', 'full_path = f"{path}.{key}" if path else key\n')
    .replace('results.append(compare(', 'results.extend(compare(')
    .replace('range(min(', 'range(max(');
  const compareTests = String.raw`
_flat = compare({"a": 1}, {"a": 2})
assert not any(isinstance(x, list) for x in _flat), "There is a list inside your results list. compare() returns a list, so add its items with extend(), not append()."
assert _flat and _flat[0][0] != ".a", "A top-level path starts with a dot ('.a'). Only add the dot when path is not empty."
assert _flat == [("a", "changed")], "compare({'a': 1}, {'a': 2}) should give [('a', 'changed')]."
assert compare({"a": {"b": 1}}, {"a": {"b": 2}}) == [("a.b", "changed")], "Nested paths should still have a dot between the keys: a.b"
assert compare([1], [1, 2, 3]) == [("[1]", "extra"), ("[2]", "extra")], "Extra items at the end of a list are not found. How many positions does the list loop visit?"
assert compare([1, 2], [1]) == [("[1]", "missing")], "A missing item at the end of a list is not found. How many positions does the list loop visit?"
assert compare({"x": 1, "y": 2}, {"y": 2, "z": 3}) == [("x", "missing"), ("z", "extra")], "Missing and extra keys should still be reported at the top level."
assert compare({"a": [1, {"b": 2}]}, {"a": [1, {"b": 2}]}) == [], "Two identical files should give an empty list."
`;
  missions.push({
    key: 'fixdiff', label: 'FIX DIFF', part: 'A',
    briefing: 'Another analyst started the recursive compare and left. It runs, but the report is wrong. Read the output, find the three bugs, fix them.',
    quizTotal: 1,
    render: function () {
      return panel('blue', 'From Walking One File to Comparing Two', `
        <p><code>compare_configs()</code> is the three-way branch from Mission 01 on two files at once. The only new ideas are what happens in each branch:</p>
        <ul style="margin:12px 0 12px 22px;">
          <li><strong>Both dictionaries:</strong> report missing and extra keys, then recurse into the shared ones.</li>
          <li><strong>Both lists:</strong> go position by position, up to the length of the <em>longer</em> list.</li>
          <li><strong>Anything else:</strong> base case. If the values differ, report <code>"changed"</code>.</li>
        </ul>`) +
      panel('', 'Two Details That Decide Whether It Works', `
        <p><strong>1. Building the path.</strong> The assignment starts with <code>path=""</code>, so the first key must not get a dot in front:</p>` +
        py(String.raw`
path, key = "", "logging"
print(f"{path}.{key}")                       # .logging   wrong
print(f"{path}.{key}" if path else key)      # logging    right

path, key = "logging", "enabled"
print(f"{path}.{key}" if path else key)      # logging.enabled`) + `
        <p><strong>2. Collecting results.</strong> Each recursive call returns a <em>list</em>. <code>append()</code> puts the whole list inside yours as one item. <code>extend()</code> adds its items:</p>` +
        py(String.raw`
results = ["a"]
results.append(["b", "c"])
print(results)               # ['a', ['b', 'c']]

results = ["a"]
results.extend(["b", "c"])
print(results)               # ['a', 'b', 'c']`) +
        everyday('garden paths follow the same rules: <code>watering.timer_enabled</code> and <code>beds[1].caretaker</code>.')) +
      panel('amber', 'Trace It', questions(4, [
        ['The baseline list has 2 items and the current list has 3. Which <code>range()</code> lets the loop find the extra item?',
          ['<code>range(len(baseline))</code>', '<code>range(max(len(baseline), len(current)))</code>', '<code>range(min(len(baseline), len(current)))</code>', '<code>range(len(baseline) - len(current))</code>'], 1],
      ]));
    },
    challenges: [{
      id: 'w6a4', title: 'Fix the bug: the recursive compare',
      security: {
        scenario: 'This checker should report four differences between the approved firewall file and the live one. Run it first and look at what is wrong: empty lists, paths that start with a dot, and an extra rule that never shows up.',
        task: 'Fix the three bugs in <code>compare()</code>. Each fix is one line. Do not change the data or the loop at the bottom. This version returns simple tuples. Your assignment returns <code>DriftResult</code> objects.',
        hint: 'Bug 1: the line that builds <code>full_path</code> for a dictionary key. Bug 2: one recursive call uses <code>append</code>. Bug 3: the list loop stops at the shorter list. Fix one, run, then fix the next.',
        starter: compareBroken + String.raw`

baseline = {
    "default_action": "deny",
    "rules": [{"name": "allow-https", "port": 443}],
    "logging": {"enabled": True, "destination": "siem"}
}
current = {
    "default_action": "deny",
    "rules": [{"name": "allow-https", "port": 8443}, {"name": "temp-debug", "port": 9999}],
    "logging": {"enabled": False}
}

for result in compare(baseline, current):
    print(result)
`,
        solution: compareFixed + String.raw`

baseline = {
    "default_action": "deny",
    "rules": [{"name": "allow-https", "port": 443}],
    "logging": {"enabled": True, "destination": "siem"}
}
current = {
    "default_action": "deny",
    "rules": [{"name": "allow-https", "port": 8443}, {"name": "temp-debug", "port": 9999}],
    "logging": {"enabled": False}
}

for result in compare(baseline, current):
    print(result)
`,
        expected: "('logging.destination', 'missing')\n('logging.enabled', 'changed')\n('rules[0].port', 'changed')\n('rules[1]', 'extra')",
        tests: compareTests,
      },
      everyday: {
        scenario: 'This checker should report four differences between the hockey team\'s planned lineup and the one that played. Run it first and look at what is wrong: empty lists, paths that start with a dot, and an extra player who never shows up.',
        task: 'Fix the three bugs in <code>compare()</code>. Each fix is one line. Do not change the data or the loop at the bottom. This version returns simple tuples. Your assignment returns <code>DriftResult</code> objects.',
        hint: 'Bug 1: the line that builds <code>full_path</code> for a dictionary key. Bug 2: one recursive call uses <code>append</code>. Bug 3: the list loop stops at the shorter list. Fix one, run, then fix the next.',
        starter: compareBroken + String.raw`

baseline = {
    "team": "Lakers",
    "players": [{"name": "Jo", "line": 1}],
    "game": {"home": True, "snack_parent": "Lee"}
}
current = {
    "team": "Lakers",
    "players": [{"name": "Jo", "line": 2}, {"name": "Max", "line": 3}],
    "game": {"home": False}
}

for result in compare(baseline, current):
    print(result)
`,
        solution: compareFixed + String.raw`

baseline = {
    "team": "Lakers",
    "players": [{"name": "Jo", "line": 1}],
    "game": {"home": True, "snack_parent": "Lee"}
}
current = {
    "team": "Lakers",
    "players": [{"name": "Jo", "line": 2}, {"name": "Max", "line": 3}],
    "game": {"home": False}
}

for result in compare(baseline, current):
    print(result)
`,
        expected: "('game.home', 'changed')\n('game.snack_parent', 'missing')\n('players[0].line', 'changed')\n('players[1]', 'extra')",
        tests: compareTests,
      },
    }],
  });

  // ===================================================
  // 05 PURE (Part B)
  // ===================================================
  missions.push({
    key: 'pure', label: 'PURE', part: 'B',
    briefing: 'Part B. You have inherited a script that works, until someone changes it. Pull out the magic numbers and the hidden state first. What is left can be tested.',
    quizTotal: 2,
    render: function () {
      return panel('blue', 'Pure Functions', `
        <p>A pure function has two properties: the same inputs always give the same output, and it has no side effects. It does not print, read files, or change anything outside itself. You can test it with one call and no setup.</p>` +
        py(String.raw`
# IMPURE: changes a global list
risk_scores = []

def log_risk(severity, host):
    score = severity * 10
    risk_scores.append((host, score))   # SIDE EFFECT
    return score

# PURE: returns a result, the caller decides what to do with it
def calculate_risk(severity, multiplier):
    return severity * multiplier

assert calculate_risk(5, 10) == 50      # one line, no setup`) +
        everyday('<code>calculate_tip(bill, percent)</code> is pure. A version that also adds the tip to a global <code>tips_today</code> list is not.')) +
      panel('', 'Named Constants and a Config Class', `
        <p>Six months after someone writes <code>if len(ports) &gt; 25:</code>, nobody knows whether 25 is a policy or a guess. Give the number a name. In the assignment, the thresholds go in one class with defaults that can be overridden:</p>` +
        py(String.raw`
class NetworkConfig:
    """Limits used by the traffic checks."""
    DEFAULT_PORT_SCAN_THRESHOLD = 25     # different ports from one source

    def __init__(self, port_scan_threshold=None):
        self.port_scan_threshold = port_scan_threshold or self.DEFAULT_PORT_SCAN_THRESHOLD

print(NetworkConfig().port_scan_threshold)      # 25
print(NetworkConfig(10).port_scan_threshold)    # 10`) +
        tip('<strong>Pass the limit in.</strong> <code>detect_port_scan(packets, src_ip, threshold)</code> takes the threshold as a parameter, so a test can use 3 instead of building 26 packets.') +
        everyday('<code>SalesConfig</code> works the same way with <code>DEFAULT_MENU_SWEEP_THRESHOLD = 25</code>.')) +
      panel('', 'Extract Function', `
        <p>Find a chunk that does one job, move it to its own named function, and run the program again before you touch the next chunk. The original function becomes an orchestrator that calls the helpers. Keep the old script until the new one gives the same counts.</p>`) +
      panel('amber', 'Comprehension Check', questions(5, [
        ['Which of these is a pure function?',
          ['<code>def score(sev): log.append(sev); return sev * 10</code>', '<code>def score(sev): return sev * random.random()</code>', '<code>def score(sev): print(sev); return sev</code>', '<code>def score(sev, multiplier): return sev * multiplier</code>'], 3],
        ['After you extract the helpers, what is left in the original long function?',
          ['Calls to the helpers, in order', 'Nothing, so you delete it', 'A copy of each helper, in case one breaks', 'All the global variables'], 0],
      ]));
    },
    challenges: [{
      id: 'w6b1', title: 'Take the globals out',
      security: {
        scenario: 'This script flags computers that send too much data. It works once. Call <code>check()</code> a second time and the total is wrong, because the global never resets.',
        task: 'Replace <code>check()</code> with a constant <code>HEAVY_SENDER_LIMIT = 5000</code> and two pure functions: <code>total_bytes(packets, src_ip)</code> returns the sum of bytes from that source, and <code>is_heavy_sender(packets, src_ip, limit)</code> returns <code>True</code> only when the total is <strong>over</strong> the limit. Print only outside the functions, matching the expected output.',
        hint: 'In <code>total_bytes()</code>, start with a <strong>local</strong> <code>total = 0</code>, loop, add <code>p["bytes"]</code> when <code>p["src_ip"] == src_ip</code>, then return it. <code>is_heavy_sender()</code> is one line: <code>return total_bytes(packets, src_ip) &gt; limit</code>.',
        starter: String.raw`packets = [
    {"src_ip": "10.0.0.5", "bytes": 4000},
    {"src_ip": "10.0.0.9", "bytes": 5000},
    {"src_ip": "10.0.0.5", "bytes": 2200},
]

total = 0

def check(ip):
    global total
    for p in packets:
        if p["src_ip"] == ip:
            total = total + p["bytes"]
    if total > 5000:            # what does 5000 mean?
        print(ip, "is a heavy sender", total)

check("10.0.0.5")
check("10.0.0.5")   # same question, different answer

# TODO: add HEAVY_SENDER_LIMIT, total_bytes(), and is_heavy_sender().
# TODO: then delete the old code above and print the results:
# print("10.0.0.5 total:", total_bytes(packets, "10.0.0.5"))
# print("10.0.0.5 heavy:", is_heavy_sender(packets, "10.0.0.5", HEAVY_SENDER_LIMIT))
# print("10.0.0.9 heavy:", is_heavy_sender(packets, "10.0.0.9", HEAVY_SENDER_LIMIT))
`,
        solution: String.raw`HEAVY_SENDER_LIMIT = 5000    # bytes from one source before we flag it

packets = [
    {"src_ip": "10.0.0.5", "bytes": 4000},
    {"src_ip": "10.0.0.9", "bytes": 5000},
    {"src_ip": "10.0.0.5", "bytes": 2200},
]


def total_bytes(packets, src_ip):
    """Add up the bytes sent by one source."""
    total = 0
    for p in packets:
        if p["src_ip"] == src_ip:
            total += p["bytes"]
    return total


def is_heavy_sender(packets, src_ip, limit):
    """True when one source sent more than the limit."""
    return total_bytes(packets, src_ip) > limit


print("10.0.0.5 total:", total_bytes(packets, "10.0.0.5"))
print("10.0.0.5 heavy:", is_heavy_sender(packets, "10.0.0.5", HEAVY_SENDER_LIMIT))
print("10.0.0.9 heavy:", is_heavy_sender(packets, "10.0.0.9", HEAVY_SENDER_LIMIT))
`,
        expected: '10.0.0.5 total: 6200\n10.0.0.5 heavy: True\n10.0.0.9 heavy: False',
        tests: String.raw`
import io as _io, contextlib as _ctx
assert "HEAVY_SENDER_LIMIT" in globals(), "Create the constant HEAVY_SENDER_LIMIT = 5000 at the top."
assert HEAVY_SENDER_LIMIT == 5000, "HEAVY_SENDER_LIMIT should be 5000, the same limit the old code used."
assert "total_bytes" in globals(), "Create a function named total_bytes(packets, src_ip)."
assert "is_heavy_sender" in globals(), "Create a function named is_heavy_sender(packets, src_ip, limit)."
assert "check" not in globals(), "The new functions replace check(). Delete the old function and its two calls."
_p = [{"src_ip": "a", "bytes": 10}, {"src_ip": "b", "bytes": 99}, {"src_ip": "a", "bytes": 5}]
_buf = _io.StringIO()
with _ctx.redirect_stdout(_buf):
    _one, _two = total_bytes(_p, "a"), total_bytes(_p, "a")
    _at, _over, _under = is_heavy_sender(_p, "a", 15), is_heavy_sender(_p, "a", 14), is_heavy_sender(_p, "a", 16)
    _none = total_bytes([], "a")
assert _one is not None, "total_bytes() returns None. Return the total instead of printing it."
assert _one == 15, "total_bytes() should add only the packets from src_ip, using the packets that are passed in. Expected 15, got " + str(_one) + "."
assert _two == _one, "Calling total_bytes() twice gives two answers. Use a local total that starts at 0 inside the function."
assert _none == 0, "With no packets, the total should be 0."
assert _over is True, "A total over the limit should return True."
assert _under is False, "A total under the limit should return False. Use the limit parameter, not the constant."
assert _at is False, "A total exactly at the limit is not over it. Use > instead of >=."
assert _buf.getvalue() == "", "A pure function does not print. Return the value and print it outside the function."
`,
      },
      everyday: {
        scenario: 'This script flags bus routes that need an extra bus. It works once. Call <code>check()</code> a second time and the total is wrong, because the global never resets.',
        task: 'Replace <code>check()</code> with a constant <code>BUSY_ROUTE_LIMIT = 100</code> and two pure functions: <code>total_riders(trips, route)</code> returns the sum of riders on that route, and <code>is_busy_route(trips, route, limit)</code> returns <code>True</code> only when the total is <strong>over</strong> the limit. Print only outside the functions, matching the expected output.',
        hint: 'In <code>total_riders()</code>, start with a <strong>local</strong> <code>total = 0</code>, loop, add <code>t["riders"]</code> when <code>t["route"] == route</code>, then return it. <code>is_busy_route()</code> is one line: <code>return total_riders(trips, route) &gt; limit</code>.',
        starter: String.raw`trips = [
    {"route": "Blue", "riders": 80},
    {"route": "Green", "riders": 100},
    {"route": "Blue", "riders": 44},
]

total = 0

def check(route):
    global total
    for t in trips:
        if t["route"] == route:
            total = total + t["riders"]
    if total > 100:             # what does 100 mean?
        print(route, "is a busy route", total)

check("Blue")
check("Blue")   # same question, different answer

# TODO: add BUSY_ROUTE_LIMIT, total_riders(), and is_busy_route().
# TODO: then delete the old code above and print the results:
# print("Blue total:", total_riders(trips, "Blue"))
# print("Blue busy:", is_busy_route(trips, "Blue", BUSY_ROUTE_LIMIT))
# print("Green busy:", is_busy_route(trips, "Green", BUSY_ROUTE_LIMIT))
`,
        solution: String.raw`BUSY_ROUTE_LIMIT = 100    # riders on one route before we add a bus

trips = [
    {"route": "Blue", "riders": 80},
    {"route": "Green", "riders": 100},
    {"route": "Blue", "riders": 44},
]


def total_riders(trips, route):
    """Add up the riders on one route."""
    total = 0
    for t in trips:
        if t["route"] == route:
            total += t["riders"]
    return total


def is_busy_route(trips, route, limit):
    """True when one route carried more than the limit."""
    return total_riders(trips, route) > limit


print("Blue total:", total_riders(trips, "Blue"))
print("Blue busy:", is_busy_route(trips, "Blue", BUSY_ROUTE_LIMIT))
print("Green busy:", is_busy_route(trips, "Green", BUSY_ROUTE_LIMIT))
`,
        expected: 'Blue total: 124\nBlue busy: True\nGreen busy: False',
        tests: String.raw`
import io as _io, contextlib as _ctx
assert "BUSY_ROUTE_LIMIT" in globals(), "Create the constant BUSY_ROUTE_LIMIT = 100 at the top."
assert BUSY_ROUTE_LIMIT == 100, "BUSY_ROUTE_LIMIT should be 100, the same limit the old code used."
assert "total_riders" in globals(), "Create a function named total_riders(trips, route)."
assert "is_busy_route" in globals(), "Create a function named is_busy_route(trips, route, limit)."
assert "check" not in globals(), "The new functions replace check(). Delete the old function and its two calls."
_p = [{"route": "a", "riders": 10}, {"route": "b", "riders": 99}, {"route": "a", "riders": 5}]
_buf = _io.StringIO()
with _ctx.redirect_stdout(_buf):
    _one, _two = total_riders(_p, "a"), total_riders(_p, "a")
    _at, _over, _under = is_busy_route(_p, "a", 15), is_busy_route(_p, "a", 14), is_busy_route(_p, "a", 16)
    _none = total_riders([], "a")
assert _one is not None, "total_riders() returns None. Return the total instead of printing it."
assert _one == 15, "total_riders() should add only the trips on that route, using the trips that are passed in. Expected 15, got " + str(_one) + "."
assert _two == _one, "Calling total_riders() twice gives two answers. Use a local total that starts at 0 inside the function."
assert _none == 0, "With no trips, the total should be 0."
assert _over is True, "A total over the limit should return True."
assert _under is False, "A total under the limit should return False. Use the limit parameter, not the constant."
assert _at is False, "A total exactly at the limit is not over it. Use > instead of >=."
assert _buf.getvalue() == "", "A pure function does not print. Return the value and print it outside the function."
`,
      },
    }],
  });

  // ===================================================
  // 06 LOGGING (Part B)
  // ===================================================
  missions.push({
    key: 'logging', label: 'LOGGING', part: 'B',
    briefing: 'Real files have bad lines in them. Your tool should note the problem and keep working. Raise the error in the parser, catch it in the loader, and write it to a log.',
    quizTotal: 2,
    render: function () {
      return panel('blue', 'One Parses, One Loads', `
        <p>The starter script reads the file, parses each line, and hides every problem behind a bare <code>except:</code>. Split that into two jobs:</p>
        <ul style="margin:12px 0 12px 22px;">
          <li><strong>The parser</strong> gets one line and returns a dictionary. If the line is bad, it raises <code>ValueError</code>. It never sees the file.</li>
          <li><strong>The loader</strong> opens the file, skips blank lines and <code>#</code> comments, calls the parser, and logs an error for a bad line. Then it keeps going.</li>
        </ul>` +
        tip('<strong>Raise in the parser, catch in the loader.</strong> A test can then check that a bad line raises <code>ValueError</code> without needing a file at all.')) +
      panel('', 'Logging Replaces print()', `
        <p>A logger sends each message to one or more <strong>handlers</strong>. In your project the console shows the short version and the log file keeps everything with a timestamp.</p>` +
        py(String.raw`
import logging

logger = logging.getLogger("network_monitor")
logger.setLevel(logging.DEBUG)           # let everything through to the handlers
logger.handlers = []                     # avoid duplicate lines if this runs twice

to_file = logging.FileHandler("network_monitor.log")
to_file.setLevel(logging.DEBUG)          # the file gets every message
to_file.setFormatter(logging.Formatter("%(asctime)s - %(levelname)s - %(message)s"))
logger.addHandler(to_file)

to_screen = logging.StreamHandler()
to_screen.setLevel(logging.INFO)         # the screen skips DEBUG
to_screen.setFormatter(logging.Formatter("%(levelname)s: %(message)s"))
logger.addHandler(to_screen)

logger.info("Loaded %s packets", 147)    # INFO: Loaded 147 packets`) + `
        <div style="overflow-x:auto;"><table>
          <thead><tr><th>Level</th><th>Use it for</th><th>Security example</th><th>Everyday example</th></tr></thead>
          <tbody>
            <tr><td>DEBUG</td><td>Details you need when something is wrong</td><td>Each packet parsed</td><td>Each sale parsed</td></tr>
            <tr><td>INFO</td><td>Normal progress</td><td>Loaded 147 packets</td><td>Loaded 147 sales</td></tr>
            <tr><td>WARNING</td><td>The tool found what it looks for</td><td>Port scan detected</td><td>Menu sweep detected</td></tr>
            <tr><td>ERROR</td><td>Something failed</td><td>Parse error at line 148</td><td>Parse error at line 148</td></tr>
          </tbody>
        </table></div>
        <p>Pass values as arguments, <code>logger.debug("Value: %s", value)</code>, so Python only builds the message if it will be shown. Never log passwords or personal data.</p>`) +
      panel('amber', 'Logging Check', questions(6, [
        ['One line in a 150-line file has the wrong number of fields. What should your tool do?',
          ['Stop with a traceback so nobody misses it', 'Skip it silently so the output stays clean', 'Log an ERROR with the line number and keep reading', 'Fill in the empty fields with zeros'], 2],
        ['Your tool works correctly and finds a port scan (or a menu sweep). Which level fits?',
          ['DEBUG', 'WARNING', 'ERROR', 'INFO'], 1],
      ]));
    },
    challenges: [{
      id: 'w6b2', title: 'Parse, log, keep going',
      security: {
        scenario: 'A service check writes one line per server: <code>host,port,status</code>. Some lines are damaged. The logger is set up for you and prints to the screen here.',
        task: 'Finish <code>parse_check_line(line)</code>: raise <code>ValueError</code> if there are not exactly 3 fields, strip spaces from each field, and turn <code>port</code> into an <code>int</code>. Then change <code>load_checks()</code> so a bad line is logged with <code>logger.error()</code> and the loop continues.',
        hint: 'Parser: <code>fields = [f.strip() for f in line.split(",")]</code>, then <code>raise ValueError(f"Expected 3 fields, got {len(fields)}")</code> if the length is wrong. <code>int()</code> already raises <code>ValueError</code> for text. Loader: put the <code>append</code> line inside <code>try:</code>, then <code>except ValueError as e:</code> and <code>logger.error("line %s: %s", number, e)</code>.',
        starter: String.raw`import logging
import sys

logger = logging.getLogger("service_checks")
logger.setLevel(logging.INFO)
logger.handlers = []
handler = logging.StreamHandler(sys.stdout)
handler.setFormatter(logging.Formatter("%(levelname)s: %(message)s"))
logger.addHandler(handler)


def parse_check_line(line):
    """Turn 'host,port,status' into a dict. Raise ValueError if it is bad."""
    pass    # TODO


def load_checks(lines, logger):
    """Parse each line. Log the bad ones and keep the good ones."""
    checks = []
    for number, line in enumerate(lines, start=1):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        checks.append(parse_check_line(line))    # TODO: handle a bad line
    logger.info("Loaded %s checks", len(checks))
    return checks


lines = [
    "# host,port,status",
    "web01, 443, up",
    "db01,5432",
    "",
    "mail01,smtp,up",
    "vpn01,1194,down",
]

for check in load_checks(lines, logger):
    print(check)
`,
        solution: String.raw`import logging
import sys

logger = logging.getLogger("service_checks")
logger.setLevel(logging.INFO)
logger.handlers = []
handler = logging.StreamHandler(sys.stdout)
handler.setFormatter(logging.Formatter("%(levelname)s: %(message)s"))
logger.addHandler(handler)


def parse_check_line(line):
    """Turn 'host,port,status' into a dict. Raise ValueError if it is bad."""
    fields = [f.strip() for f in line.split(",")]
    if len(fields) != 3:
        raise ValueError(f"Expected 3 fields, got {len(fields)}")
    return {"host": fields[0], "port": int(fields[1]), "status": fields[2]}


def load_checks(lines, logger):
    """Parse each line. Log the bad ones and keep the good ones."""
    checks = []
    for number, line in enumerate(lines, start=1):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        try:
            checks.append(parse_check_line(line))
        except ValueError as e:
            logger.error("line %s: %s", number, e)
    logger.info("Loaded %s checks", len(checks))
    return checks


lines = [
    "# host,port,status",
    "web01, 443, up",
    "db01,5432",
    "",
    "mail01,smtp,up",
    "vpn01,1194,down",
]

for check in load_checks(lines, logger):
    print(check)
`,
        expected: "ERROR: line 3: Expected 3 fields, got 2\nERROR: line 5: invalid literal for int() with base 10: 'smtp'\nINFO: Loaded 2 checks\n{'host': 'web01', 'port': 443, 'status': 'up'}\n{'host': 'vpn01', 'port': 1194, 'status': 'down'}",
        tests: String.raw`
_r = parse_check_line("a, 22 , up ")
assert isinstance(_r, dict), "parse_check_line() should return a dictionary with host, port, and status."
assert _r.get("port") == 22, "port should be the whole number 22, not text. Use int()."
assert _r == {"host": "a", "port": 22, "status": "up"}, "Strip the spaces from each field. Got " + str(_r) + "."
for _bad in ("a,22", "a,22,up,extra", "", "a,ssh,up"):
    try:
        parse_check_line(_bad)
    except ValueError:
        pass
    else:
        raise AssertionError("parse_check_line(" + repr(_bad) + ") should raise ValueError.")
class _Log:
    def __init__(self): self.seen = []
    def __getattr__(self, level):
        return lambda msg, *a, **k: self.seen.append((level, str(msg) % a if a else str(msg)))
_log = _Log()
try:
    _out = load_checks(["bad", "a,1,up", "", "# note", "b,x,up", "c,3,down"], _log)
except ValueError:
    raise AssertionError("load_checks() stopped at a bad line. Catch ValueError inside the loop so it keeps going.")
assert [c["host"] for c in (_out or []) if c] == ["a", "c"] and len(_out) == 2, "load_checks() should return only the good lines, and all of them."
_err = [m for lvl, m in _log.seen if lvl in ("error", "exception")]
assert len(_err) == 2, "Log one error for each bad line with logger.error(). Expected 2, got " + str(len(_err)) + "."
assert "1" in _err[0] and "5" in _err[1], "Include the line number in the error message so someone can find the line."
`,
      },
      everyday: {
        scenario: 'A bakery writes one line per order: <code>item,quantity,status</code>. Some lines are damaged. The logger is set up for you and prints to the screen here.',
        task: 'Finish <code>parse_order_line(line)</code>: raise <code>ValueError</code> if there are not exactly 3 fields, strip spaces from each field, and turn <code>quantity</code> into an <code>int</code>. Then change <code>load_orders()</code> so a bad line is logged with <code>logger.error()</code> and the loop continues.',
        hint: 'Parser: <code>fields = [f.strip() for f in line.split(",")]</code>, then <code>raise ValueError(f"Expected 3 fields, got {len(fields)}")</code> if the length is wrong. <code>int()</code> already raises <code>ValueError</code> for text. Loader: put the <code>append</code> line inside <code>try:</code>, then <code>except ValueError as e:</code> and <code>logger.error("line %s: %s", number, e)</code>.',
        starter: String.raw`import logging
import sys

logger = logging.getLogger("bakery_orders")
logger.setLevel(logging.INFO)
logger.handlers = []
handler = logging.StreamHandler(sys.stdout)
handler.setFormatter(logging.Formatter("%(levelname)s: %(message)s"))
logger.addHandler(handler)


def parse_order_line(line):
    """Turn 'item,quantity,status' into a dict. Raise ValueError if it is bad."""
    pass    # TODO


def load_orders(lines, logger):
    """Parse each line. Log the bad ones and keep the good ones."""
    orders = []
    for number, line in enumerate(lines, start=1):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        orders.append(parse_order_line(line))    # TODO: handle a bad line
    logger.info("Loaded %s orders", len(orders))
    return orders


lines = [
    "# item,quantity,status",
    "rye loaf, 4, ready",
    "bagels,24",
    "",
    "cookies,dozen,ready",
    "scones,12,baking",
]

for order in load_orders(lines, logger):
    print(order)
`,
        solution: String.raw`import logging
import sys

logger = logging.getLogger("bakery_orders")
logger.setLevel(logging.INFO)
logger.handlers = []
handler = logging.StreamHandler(sys.stdout)
handler.setFormatter(logging.Formatter("%(levelname)s: %(message)s"))
logger.addHandler(handler)


def parse_order_line(line):
    """Turn 'item,quantity,status' into a dict. Raise ValueError if it is bad."""
    fields = [f.strip() for f in line.split(",")]
    if len(fields) != 3:
        raise ValueError(f"Expected 3 fields, got {len(fields)}")
    return {"item": fields[0], "quantity": int(fields[1]), "status": fields[2]}


def load_orders(lines, logger):
    """Parse each line. Log the bad ones and keep the good ones."""
    orders = []
    for number, line in enumerate(lines, start=1):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        try:
            orders.append(parse_order_line(line))
        except ValueError as e:
            logger.error("line %s: %s", number, e)
    logger.info("Loaded %s orders", len(orders))
    return orders


lines = [
    "# item,quantity,status",
    "rye loaf, 4, ready",
    "bagels,24",
    "",
    "cookies,dozen,ready",
    "scones,12,baking",
]

for order in load_orders(lines, logger):
    print(order)
`,
        expected: "ERROR: line 3: Expected 3 fields, got 2\nERROR: line 5: invalid literal for int() with base 10: 'dozen'\nINFO: Loaded 2 orders\n{'item': 'rye loaf', 'quantity': 4, 'status': 'ready'}\n{'item': 'scones', 'quantity': 12, 'status': 'baking'}",
        tests: String.raw`
_r = parse_order_line("pie, 2 , ready ")
assert isinstance(_r, dict), "parse_order_line() should return a dictionary with item, quantity, and status."
assert _r.get("quantity") == 2, "quantity should be the whole number 2, not text. Use int()."
assert _r == {"item": "pie", "quantity": 2, "status": "ready"}, "Strip the spaces from each field. Got " + str(_r) + "."
for _bad in ("pie,2", "pie,2,ready,extra", "", "pie,two,ready"):
    try:
        parse_order_line(_bad)
    except ValueError:
        pass
    else:
        raise AssertionError("parse_order_line(" + repr(_bad) + ") should raise ValueError.")
class _Log:
    def __init__(self): self.seen = []
    def __getattr__(self, level):
        return lambda msg, *a, **k: self.seen.append((level, str(msg) % a if a else str(msg)))
_log = _Log()
try:
    _out = load_orders(["bad", "a,1,ready", "", "# note", "b,x,ready", "c,3,baking"], _log)
except ValueError:
    raise AssertionError("load_orders() stopped at a bad line. Catch ValueError inside the loop so it keeps going.")
assert [c["item"] for c in (_out or []) if c] == ["a", "c"] and len(_out) == 2, "load_orders() should return only the good lines, and all of them."
_err = [m for lvl, m in _log.seen if lvl in ("error", "exception")]
assert len(_err) == 2, "Log one error for each bad line with logger.error(). Expected 2, got " + str(len(_err)) + "."
assert "1" in _err[0] and "5" in _err[1], "Include the line number in the error message so someone can find the line."
`,
      },
    }],
  });

  // ===================================================
  // 07 TESTS (Part B)
  // ===================================================
  missions.push({
    key: 'tests', label: 'TESTS', part: 'B',
    briefing: 'A test that never fails tells you nothing. Yours has to catch a broken detector. I have three broken ones waiting for you.',
    quizTotal: 2,
    render: function () {
      return panel('blue', 'From assert to pytest', `
        <p>A test calls your function with data you control and uses <code>assert</code> to say what the answer must be. If the statement is false, Python raises <code>AssertionError</code>. <strong>pytest</strong> finds every function whose name starts with <code>test_</code>, runs it, and shows you what failed. This is the form you hand in:</p>` +
        py(String.raw`
# test_network_monitor.py          run with: pytest -v
import pytest
from network_monitor import parse_packet_line, detect_port_scan

@pytest.fixture
def valid_packet_line():           # a fixture supplies test data
    return "192.168.1.5,10.0.0.1,54321,443,TCP,SYN"

def test_parse_valid_packet(valid_packet_line):
    packet = parse_packet_line(valid_packet_line)
    assert packet["dst_port"] == 443

def test_parse_too_few_fields():
    with pytest.raises(ValueError):       # passes only if ValueError is raised
        parse_packet_line("192.168.1.5,10.0.0.1,443")`) +
        tip('<strong>pytest does not run on this page.</strong> Install it on your computer with <code>python -m pip install pytest</code>. Here you practice with plain <code>assert</code>, which is the part that does the checking in both places.') +
        everyday('your file is <code>test_sales_monitor.py</code> and the first line of data is <code>"downtown,ben,61000,104,MOBILE,NEW"</code>.')) +
      panel('', 'Test the Boundary', `
        <p>The rule is "flag it when the count is <strong>more than</strong> the threshold." Bugs collect right at the edge, so test three points. With a threshold of 3:</p>
        <div style="overflow-x:auto;"><table>
          <thead><tr><th>Unique ports or items</th><th>Position</th><th>Expected</th></tr></thead>
          <tbody>
            <tr><td>2</td><td>below</td><td><code>False</code></td></tr>
            <tr><td>3</td><td>exactly at</td><td><code>False</code></td></tr>
            <tr><td>4</td><td>above</td><td><code>True</code></td></tr>
          </tbody>
        </table></div>
        <p>If someone types <code>&gt;=</code> by mistake, only the middle row catches it. Also test repeated values, more than one source, and an empty list.</p>`) +
      panel('amber', 'Testing Check', questions(7, [
        ['A detector uses <code>&gt;=</code> where the rule says "more than 25". Which test fails and exposes it?',
          ['24 unique ports, expect <code>False</code>', '30 unique ports, expect <code>True</code>', '25 unique ports, expect <code>False</code>', 'An empty list, expect <code>False</code>'], 2],
        ['What does <code>with pytest.raises(ValueError):</code> check?',
          ['That the code inside raises <code>ValueError</code>. If it does not, the test fails', 'That any error inside is ignored', 'That the code inside never raises <code>ValueError</code>'], 0],
      ]));
    },
    challenges: [{
      id: 'w6b3', title: 'Write tests that catch the bug',
      security: {
        scenario: 'The port scan rule: flag a source that hits <strong>more than</strong> <code>threshold</code> <strong>different</strong> ports. The version below is correct. Your job is to write checks good enough to catch versions that are not.',
        task: 'Add asserts to <code>check_detector(detect)</code>. When you press RUN, the page passes your checks one correct detector and three broken ones: one uses <code>&gt;=</code>, one counts repeated ports twice, and one ignores <code>src_ip</code>. Your checks must accept the correct one and fail on each broken one.',
        hint: 'You need three more asserts. (1) Exactly at the threshold: 3 ports, threshold 3, expect <code>False</code>. (2) Repeats: <code>make_packets("a", [80, 80, 80, 80])</code> with threshold 3, expect <code>False</code>. (3) Two sources: <code>make_packets("a", [1, 2]) + make_packets("b", [3, 4])</code> with threshold 3, ask about <code>"a"</code>, expect <code>False</code>.',
        starter: String.raw`def detect_port_scan(packets, src_ip, threshold):
    ports = {p["dst_port"] for p in packets if p["src_ip"] == src_ip}
    return len(ports) > threshold


def make_packets(src_ip, ports):
    """Build test packets: one per port number."""
    return [{"src_ip": src_ip, "dst_port": port} for port in ports]


def check_detector(detect):
    # above the threshold: 4 ports, threshold 3
    assert detect(make_packets("a", [1, 2, 3, 4]), "a", 3) is True

    # TODO: exactly at the threshold

    # TODO: the same port over and over

    # TODO: two sources in one list


check_detector(detect_port_scan)
print("All checks passed")
`,
        solution: String.raw`def detect_port_scan(packets, src_ip, threshold):
    ports = {p["dst_port"] for p in packets if p["src_ip"] == src_ip}
    return len(ports) > threshold


def make_packets(src_ip, ports):
    """Build test packets: one per port number."""
    return [{"src_ip": src_ip, "dst_port": port} for port in ports]


def check_detector(detect):
    # above the threshold: 4 ports, threshold 3
    assert detect(make_packets("a", [1, 2, 3, 4]), "a", 3) is True

    # exactly at the threshold
    assert detect(make_packets("a", [1, 2, 3]), "a", 3) is False

    # the same port over and over
    assert detect(make_packets("a", [80, 80, 80, 80]), "a", 3) is False

    # two sources in one list
    mixed = make_packets("a", [1, 2]) + make_packets("b", [3, 4])
    assert detect(mixed, "a", 3) is False


check_detector(detect_port_scan)
print("All checks passed")
`,
        expected: 'All checks passed',
        tests: String.raw`
def _good(packets, src_ip, threshold):
    return len({p["dst_port"] for p in packets if p["src_ip"] == src_ip}) > threshold
def _ge(packets, src_ip, threshold):
    return len({p["dst_port"] for p in packets if p["src_ip"] == src_ip}) >= threshold
def _dupes(packets, src_ip, threshold):
    return len([p["dst_port"] for p in packets if p["src_ip"] == src_ip]) > threshold
def _any(packets, src_ip, threshold):
    return len({p["dst_port"] for p in packets}) > threshold
def _caught(f):
    try:
        check_detector(f)
    except Exception:
        return True
    return False
assert not _caught(_good), "Your checks fail a correct detector. Call detect (the parameter) and re-read the rule: more than threshold different ports from one source."
assert _caught(_ge), "The version that uses >= got past you. Test exactly at the threshold: 3 ports with threshold 3."
assert _caught(_dupes), "The version that counts repeated ports got past you. Send the same port more times than the threshold and expect False."
assert _caught(_any), "The version that ignores src_ip got past you. Mix two sources that are only over the threshold together."
`,
      },
      everyday: {
        scenario: 'The menu sweep rule: flag a coffee shop that sells <strong>more than</strong> <code>threshold</code> <strong>different</strong> menu items. The version below is correct. Your job is to write checks good enough to catch versions that are not.',
        task: 'Add asserts to <code>check_detector(detect)</code>. When you press RUN, the page passes your checks one correct detector and three broken ones: one uses <code>&gt;=</code>, one counts repeated items twice, and one ignores <code>location</code>. Your checks must accept the correct one and fail on each broken one.',
        hint: 'You need three more asserts. (1) Exactly at the threshold: 3 items, threshold 3, expect <code>False</code>. (2) Repeats: <code>make_sales("campus", [101, 101, 101, 101])</code> with threshold 3, expect <code>False</code>. (3) Two shops: <code>make_sales("campus", [1, 2]) + make_sales("airport", [3, 4])</code> with threshold 3, ask about <code>"campus"</code>, expect <code>False</code>.',
        starter: String.raw`def detect_menu_sweep(sales, location, threshold):
    items = {s["item_number"] for s in sales if s["location"] == location}
    return len(items) > threshold


def make_sales(location, items):
    """Build test sales: one per item number."""
    return [{"location": location, "item_number": item} for item in items]


def check_detector(detect):
    # above the threshold: 4 items, threshold 3
    assert detect(make_sales("campus", [1, 2, 3, 4]), "campus", 3) is True

    # TODO: exactly at the threshold

    # TODO: the same item over and over

    # TODO: two shops in one list


check_detector(detect_menu_sweep)
print("All checks passed")
`,
        solution: String.raw`def detect_menu_sweep(sales, location, threshold):
    items = {s["item_number"] for s in sales if s["location"] == location}
    return len(items) > threshold


def make_sales(location, items):
    """Build test sales: one per item number."""
    return [{"location": location, "item_number": item} for item in items]


def check_detector(detect):
    # above the threshold: 4 items, threshold 3
    assert detect(make_sales("campus", [1, 2, 3, 4]), "campus", 3) is True

    # exactly at the threshold
    assert detect(make_sales("campus", [1, 2, 3]), "campus", 3) is False

    # the same item over and over
    assert detect(make_sales("campus", [101, 101, 101, 101]), "campus", 3) is False

    # two shops in one list
    mixed = make_sales("campus", [1, 2]) + make_sales("airport", [3, 4])
    assert detect(mixed, "campus", 3) is False


check_detector(detect_menu_sweep)
print("All checks passed")
`,
        expected: 'All checks passed',
        tests: String.raw`
def _good(sales, location, threshold):
    return len({s["item_number"] for s in sales if s["location"] == location}) > threshold
def _ge(sales, location, threshold):
    return len({s["item_number"] for s in sales if s["location"] == location}) >= threshold
def _dupes(sales, location, threshold):
    return len([s["item_number"] for s in sales if s["location"] == location]) > threshold
def _any(sales, location, threshold):
    return len({s["item_number"] for s in sales}) > threshold
def _caught(f):
    try:
        check_detector(f)
    except Exception:
        return True
    return False
assert not _caught(_good), "Your checks fail a correct detector. Call detect (the parameter) and re-read the rule: more than threshold different items at one shop."
assert _caught(_ge), "The version that uses >= got past you. Test exactly at the threshold: 3 items with threshold 3."
assert _caught(_dupes), "The version that counts repeated items got past you. Sell the same item more times than the threshold and expect False."
assert _caught(_any), "The version that ignores location got past you. Mix two shops that are only over the threshold together."
`,
      },
    }],
  });

  // ===================================================
  // 08 CLI (Part B)
  // ===================================================
  missions.push({
    key: 'cli', label: 'CLI', part: 'B',
    briefing: 'Last piece. Someone who has never seen your code should be able to run it, get help, and get a clear message when they make a mistake. This one has three bugs. Find them.',
    quizTotal: 2,
    render: function () {
      return panel('blue', 'argparse Does the Boring Work', `
        <p>The starter script reads <code>sys.argv[1]</code> and hopes. <code>argparse</code> gives you <code>--help</code>, defaults, type checks, and error messages:</p>` +
        py(String.raw`
import argparse

parser = argparse.ArgumentParser(description="Count denied connections")
parser.add_argument("input_file", help="Path to the log")          # required
parser.add_argument("--threshold", "-t", type=int, default=25,     # optional
                    metavar="N", help="Alert above N (default: 25)")
parser.add_argument("--verbose", "-v", action="store_true")        # on or off

args = parser.parse_args(["traffic.log", "-t", "10"])
print(args.input_file, args.threshold, args.verbose)   # traffic.log 10 False`) +
        tip('Everything typed on a command line arrives as <strong>text</strong>. <code>type=int</code> turns <code>"10"</code> into <code>10</code> and gives the user a clear message if they type <code>ten</code>.') +
        everyday('your options are <code>--menu-sweep-threshold</code> and <code>--mobile-rush-threshold</code> instead of <code>--port-scan-threshold</code> and <code>--syn-flood-threshold</code>.')) +
      panel('', 'Exit Codes', `
        <p>When a program ends, it hands a number back to whatever started it. A scheduled job reads that number, not your message.</p>
        <div style="overflow-x:auto;"><table>
          <thead><tr><th>Code</th><th>Meaning in your project</th></tr></thead>
          <tbody>
            <tr><td><code>0</code></td><td>Success</td></tr>
            <tr><td><code>1</code></td><td>User error: file not found, bad threshold</td></tr>
            <tr><td><code>2</code></td><td>Program error: an exception you did not expect. <code>argparse</code> also exits with 2 when it rejects an option.</td></tr>
          </tbody>
        </table></div>
        <p>So <code>main()</code> <strong>returns</strong> the number, and the last lines of the file pass it on:</p>` +
        py(String.raw`
if __name__ == "__main__":
    sys.exit(main())`)) +
      panel('amber', 'CLI Check', questions(8, [
        ['Your tool prints "ERROR: file not found" and then returns 0. What goes wrong?',
          ['Nothing. The user saw the message', 'A script that runs your tool thinks it succeeded', 'Python raises <code>FileNotFoundError</code> again on exit', 'The error message is deleted'], 1],
        ['What does <code>if __name__ == "__main__":</code> let your tests do?',
          ['Run without any test data', 'Skip the slow functions', 'Run faster on the command line', 'Import your functions without starting the whole program'], 3],
      ]));
    },
    challenges: [{
      id: 'w6b4', title: 'Fix the bug: a command line that lies',
      security: {
        scenario: 'This small tool counts <code>DENY</code> lines in a log and alerts when there are more than the threshold. It takes a list of arguments, so you can try it here without a terminal. Run it first and read the traceback.',
        task: 'Fix three problems. (1) <code>--threshold 5</code> crashes. (2) A file that does not exist prints an error but returns 0 instead of 1. (3) A threshold below 1 should print <code>ERROR: threshold must be at least 1</code> and return 1, before the file is read.',
        hint: 'Read the last line of the traceback: it compares an <code>int</code> with a <code>str</code>. Which <code>add_argument</code> option from the panel fixes that? Then check what <code>main()</code> returns inside <code>except FileNotFoundError</code>. For (3), add an <code>if args.threshold &lt; 1:</code> right after <code>parse_args</code>.',
        starter: String.raw`import argparse

# a small log to test with
with open("w6_firewall.log", "w") as f:
    f.write("ALLOW 10.0.0.5\nDENY 10.0.0.9\nDENY 10.0.0.9\nDENY 10.0.0.7\n")


def main(argv):
    parser = argparse.ArgumentParser(prog="deny_counter")
    parser.add_argument("input_file", help="Path to the firewall log")
    parser.add_argument("--threshold", "-t", default=2, help="Alert above this many")
    args = parser.parse_args(argv)

    try:
        with open(args.input_file) as f:
            count = len([line for line in f if line.startswith("DENY")])
    except FileNotFoundError:
        print(f"ERROR: file not found: {args.input_file}")
        return 0

    print(f"Denied: {count}")
    if count > args.threshold:
        print("ALERT: over the threshold")
    return 0


print("exit code:", main(["w6_firewall.log"]))
print("exit code:", main(["w6_firewall.log", "--threshold", "5"]))
print("exit code:", main(["nope.log"]))
print("exit code:", main(["w6_firewall.log", "--threshold", "0"]))
`,
        solution: String.raw`import argparse

# a small log to test with
with open("w6_firewall.log", "w") as f:
    f.write("ALLOW 10.0.0.5\nDENY 10.0.0.9\nDENY 10.0.0.9\nDENY 10.0.0.7\n")


def main(argv):
    parser = argparse.ArgumentParser(prog="deny_counter")
    parser.add_argument("input_file", help="Path to the firewall log")
    parser.add_argument("--threshold", "-t", type=int, default=2, help="Alert above this many")
    args = parser.parse_args(argv)

    if args.threshold < 1:
        print("ERROR: threshold must be at least 1")
        return 1

    try:
        with open(args.input_file) as f:
            count = len([line for line in f if line.startswith("DENY")])
    except FileNotFoundError:
        print(f"ERROR: file not found: {args.input_file}")
        return 1

    print(f"Denied: {count}")
    if count > args.threshold:
        print("ALERT: over the threshold")
    return 0


print("exit code:", main(["w6_firewall.log"]))
print("exit code:", main(["w6_firewall.log", "--threshold", "5"]))
print("exit code:", main(["nope.log"]))
print("exit code:", main(["w6_firewall.log", "--threshold", "0"]))
`,
        expected: 'Denied: 3\nALERT: over the threshold\nexit code: 0\nDenied: 3\nexit code: 0\nERROR: file not found: nope.log\nexit code: 1\nERROR: threshold must be at least 1\nexit code: 1',
        tests: String.raw`
import io as _io, contextlib as _ctx
def _call(*args):
    buf = _io.StringIO()
    with _ctx.redirect_stdout(buf), _ctx.redirect_stderr(buf):
        try:
            code = main(list(args))
        except SystemExit as e:
            code = e.code
        except TypeError:
            raise AssertionError("--threshold is still text. Add type=int to its add_argument line.")
    return code, buf.getvalue()
with open("w6_check.log", "w") as _f:
    _f.write("DENY a\nALLOW b\nDENY c\nDENY d\nDENY e\n")
_c, _t = _call("w6_check.log", "-t", "3")
assert "Denied: 4" in _t and "ALERT" in _t, "4 denied lines with threshold 3 should print Denied: 4 and an ALERT."
assert _c == 0, "A normal run should return 0, even when it prints an alert."
_c, _t = _call("w6_check.log", "-t", "4")
assert "ALERT" not in _t, "4 denied lines with threshold 4 is not over the threshold, so there should be no ALERT."
_c, _t = _call("missing_file.log")
assert _c == 1, "A missing file should return 1. Your main() returned " + str(_c) + "."
assert "ERROR" in _t, "A missing file should still print an ERROR message."
for _n in ("0", "-3"):
    _c, _t = _call("w6_check.log", "--threshold=" + _n)
    assert _c == 1, "A threshold of " + _n + " should return 1. Check it right after parse_args()."
    assert "ERROR" in _t and "Denied" not in _t, "For a bad threshold, print the ERROR message and return before you read the file."
`,
      },
      everyday: {
        scenario: 'This small tool counts <code>LATE</code> lines in a library return log and alerts when there are more than the threshold. It takes a list of arguments, so you can try it here without a terminal. Run it first and read the traceback.',
        task: 'Fix three problems. (1) <code>--threshold 5</code> crashes. (2) A file that does not exist prints an error but returns 0 instead of 1. (3) A threshold below 1 should print <code>ERROR: threshold must be at least 1</code> and return 1, before the file is read.',
        hint: 'Read the last line of the traceback: it compares an <code>int</code> with a <code>str</code>. Which <code>add_argument</code> option from the panel fixes that? Then check what <code>main()</code> returns inside <code>except FileNotFoundError</code>. For (3), add an <code>if args.threshold &lt; 1:</code> right after <code>parse_args</code>.',
        starter: String.raw`import argparse

# a small log to test with
with open("w6_returns.log", "w") as f:
    f.write("ONTIME Dune\nLATE Holes\nLATE Matilda\nLATE Hatchet\n")


def main(argv):
    parser = argparse.ArgumentParser(prog="late_counter")
    parser.add_argument("input_file", help="Path to the return log")
    parser.add_argument("--threshold", "-t", default=2, help="Alert above this many")
    args = parser.parse_args(argv)

    try:
        with open(args.input_file) as f:
            count = len([line for line in f if line.startswith("LATE")])
    except FileNotFoundError:
        print(f"ERROR: file not found: {args.input_file}")
        return 0

    print(f"Late: {count}")
    if count > args.threshold:
        print("ALERT: over the threshold")
    return 0


print("exit code:", main(["w6_returns.log"]))
print("exit code:", main(["w6_returns.log", "--threshold", "5"]))
print("exit code:", main(["nope.log"]))
print("exit code:", main(["w6_returns.log", "--threshold", "0"]))
`,
        solution: String.raw`import argparse

# a small log to test with
with open("w6_returns.log", "w") as f:
    f.write("ONTIME Dune\nLATE Holes\nLATE Matilda\nLATE Hatchet\n")


def main(argv):
    parser = argparse.ArgumentParser(prog="late_counter")
    parser.add_argument("input_file", help="Path to the return log")
    parser.add_argument("--threshold", "-t", type=int, default=2, help="Alert above this many")
    args = parser.parse_args(argv)

    if args.threshold < 1:
        print("ERROR: threshold must be at least 1")
        return 1

    try:
        with open(args.input_file) as f:
            count = len([line for line in f if line.startswith("LATE")])
    except FileNotFoundError:
        print(f"ERROR: file not found: {args.input_file}")
        return 1

    print(f"Late: {count}")
    if count > args.threshold:
        print("ALERT: over the threshold")
    return 0


print("exit code:", main(["w6_returns.log"]))
print("exit code:", main(["w6_returns.log", "--threshold", "5"]))
print("exit code:", main(["nope.log"]))
print("exit code:", main(["w6_returns.log", "--threshold", "0"]))
`,
        expected: 'Late: 3\nALERT: over the threshold\nexit code: 0\nLate: 3\nexit code: 0\nERROR: file not found: nope.log\nexit code: 1\nERROR: threshold must be at least 1\nexit code: 1',
        tests: String.raw`
import io as _io, contextlib as _ctx
def _call(*args):
    buf = _io.StringIO()
    with _ctx.redirect_stdout(buf), _ctx.redirect_stderr(buf):
        try:
            code = main(list(args))
        except SystemExit as e:
            code = e.code
        except TypeError:
            raise AssertionError("--threshold is still text. Add type=int to its add_argument line.")
    return code, buf.getvalue()
with open("w6_check.log", "w") as _f:
    _f.write("LATE a\nONTIME b\nLATE c\nLATE d\nLATE e\n")
_c, _t = _call("w6_check.log", "-t", "3")
assert "Late: 4" in _t and "ALERT" in _t, "4 late lines with threshold 3 should print Late: 4 and an ALERT."
assert _c == 0, "A normal run should return 0, even when it prints an alert."
_c, _t = _call("w6_check.log", "-t", "4")
assert "ALERT" not in _t, "4 late lines with threshold 4 is not over the threshold, so there should be no ALERT."
_c, _t = _call("missing_file.log")
assert _c == 1, "A missing file should return 1. Your main() returned " + str(_c) + "."
assert "ERROR" in _t, "A missing file should still print an ERROR message."
for _n in ("0", "-3"):
    _c, _t = _call("w6_check.log", "--threshold=" + _n)
    assert _c == 1, "A threshold of " + _n + " should return 1. Check it right after parse_args()."
    assert "ERROR" in _t and "Late" not in _t, "For a bad threshold, print the ERROR message and return before you read the file."
`,
      },
    }],
  });

  // ===================================================
  // 09 FINAL CHECK
  // ===================================================
  missions.push({
    key: 'final', label: 'FINAL', part: 'A + B',
    briefing: 'You have every piece both tools need. Four questions, then go build. Use the checklist before you submit.',
    quizTotal: 4,
    render: function () {
      return panel('amber', 'Final Check', questions(9, [
        ['Your drift report prints <code>.logging.enabled</code>. What is the fix?',
          ['Use <code>key if path else f"{path}.{key}"</code>', 'Use <code>f"{path}.{key}" if path else key</code>', 'Sort the keys before the loop', 'Change <code>extend()</code> to <code>append()</code>'], 1],
        ['<code>watering.timer_enabled</code> is <strong>missing</strong> from the current file, and <code>enabled</code> is a critical keyword. What severity should <code>DriftResult</code> give it?',
          ['medium, because it is missing', 'low, because nothing changed', 'high, because the keyword check comes first'], 2],
        ['Which function should be pure, with no printing and no file access?',
          ['<code>analyze_traffic()</code> or <code>analyze_sales()</code>', '<code>load_traffic_log()</code> or <code>load_sales_log()</code>', '<code>setup_logging()</code>', '<code>main()</code>'], 0],
        ['You finish refactoring. What is the best evidence that you did not break anything?',
          ['The new code is shorter', 'It runs without a traceback', 'An AI tool says it looks right', 'It gives the same counts as the old script on the sample log, and your tests pass'], 3],
      ])) +
      panel('', 'What to Submit', `
        <p><strong>Due Sunday, February 21, 2027, 11:59 pm Central. 70 points.</strong></p>
        <p style="margin-top:10px;"><strong>In your GitHub <code>week6</code> folder:</strong></p>
        <ul style="margin:8px 0 12px 22px;">
          <li><code>part_a/</code>: <code>drift_checker.py</code> and your two JSON files. It should report 6 findings: 1 missing, 1 extra, 4 changed.</li>
          <li><code>part_b/</code>: <code>network_monitor.py</code> or <code>sales_monitor.py</code>, its <code>test_</code> file, the sample log, the log your tool wrote, and <code>results.json</code>. It should load 147 records and find one result of each kind.</li>
          <li><code>README.md</code>: one file for both parts, with your track for each part at the top and your AI use for both.</li>
        </ul>
        <p><strong>In one PDF named <code>CVNP2646_W6_LASTNAME_FIRSTNAME.pdf</code>:</strong></p>
        <ul style="margin:8px 0 12px 22px;">
          <li>Link to your <code>week6</code> folder and link to your video</li>
          <li>One screenshot of the Part A report</li>
          <li>One screenshot of <code>pytest -v</code> passing and one run of your Part B tool</li>
        </ul>
        <p><strong>In one 3-6 minute video</strong> (voice only is fine; you do not need to be on camera):</p>
        <ul style="margin:8px 0 12px 22px;">
          <li>Part A: run the checker, then walk through one recursive call and how the path is built</li>
          <li>Part B: old code next to new code, <code>pytest</code> running, and one run with a bad file name</li>
        </ul>
        <p><strong>Also by Sunday:</strong> take Quiz 6 (20 questions, 10 from each part, with a 30-minute limit once you start). It closes at the due time. You may retake it until then, and your highest score counts. Your lowest weekly quiz is dropped. It uses the Security Track names, so Everyday Track students should review the track table in the Assignment Guide first. Then pick a capstone idea, security or everyday. The capstone starts Monday, February 22.</p>`);
    },
  });

  return {
    number: 6,
    operation: 'OPERATION: STEADY STATE',
    opens: 'MON FEB 15, 2027',
    due: 'SUN FEB 21, 2027, 11:59 PM CENTRAL',
    completeText: 'Operation complete. You can find drift at any depth and hand over a tool other people can test and run. Now build both for real. Due Sunday, February 21 at 11:59 pm Central. Bring a capstone idea with you on Monday.',
    missions: missions,
  };
})();
