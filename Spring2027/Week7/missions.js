/* Week 7 missions: capstone proposal (Part A) and MVP (Part B). Format: see ../shared/engine.js
 * Sample tool used in the challenges: Patch Reminder (security) and Watering Reminder (everyday).
 * It is deliberately not one of the two sample proposals in the assignment.
 */
const WEEK = (function () {

  // ----- small HTML helpers -----
  const KEYWORDS = 'import|from|def|class|return|if|elif|else|for|in|not|and|or|try|except|with|as|pass|True|False|None|self';
  function code(lang, src) {
    let s = src.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    if (lang === 'python' || lang === 'json') {
      const re = new RegExp('(#.*)|("[^"\\n]*"|\'[^\'\\n]*\')|\\b(' + KEYWORDS + ')\\b|\\b(\\d+)\\b', 'g');
      s = s.replace(re, function (m, cm, str, kw, num) {
        const cls = cm ? 'cm' : str ? 'str' : kw ? 'kw' : num ? 'num' : '';
        return '<span class="' + cls + '">' + m + '</span>';
      });
    }
    return '<div class="code-block"><span class="code-lang-tag">' + lang + '</span>' +
      '<button class="copy-btn" type="button" onclick="copyCode(this)">COPY</button><pre><code style="border:0;padding:0;">' + s + '</code></pre></div>';
  }
  function panel(color, title, body, attrs) {
    return '<div class="panel" ' + (attrs || '') + '><div class="panel-accent ' + color + '"></div>' +
      '<div class="panel-title ' + color + '">' + title + '</div>' + body + '</div>';
  }
  function cards(list) {
    return '<div class="concept-grid">' + list.map(function (c) {
      return '<div class="concept-card"><h3>' + c[0] + '</h3><p>' + c[1] + '</p></div>';
    }).join('') + '</div>';
  }
  // questions: [text, correctIndex, [options]]
  function quiz(mission, title, questions, attrs) {
    return panel('amber', title, questions.map(function (q, i) {
      return '<div class="quiz-question" id="q' + mission + '-' + i + '"><p><strong>Q' + (i + 1) + ':</strong> ' + q[0] + '</p><div class="quiz-options">' +
        q[2].map(function (o, k) {
          return '<button class="quiz-option" type="button" onclick="answerQuiz(' + mission + ', ' + i + ', this, ' + (k === q[1]) + ')">' + o + '</button>';
        }).join('') + '</div></div>';
    }).join('') + '<div id="m' + mission + '-status" class="gate-status"></div>', attrs);
  }
  const p = function (t) { return '<p style="margin-top:12px;">' + t + '</p>'; };
  const everyday = function (t) { return '<div class="success-box"><strong>Everyday Track:</strong> ' + t + '</div>'; };
  const tip = function (t) { return '<div class="hint-box">' + t + '</div>'; };

  const missions = [

  // ===================================================
  // 0 ORIENT
  // ===================================================
  {
    key: 'orient', label: 'ORIENT', part: 'A + B', quizTotal: 3,
    briefing: 'Your capstone starts now. Plan until Wednesday, build until Sunday. One small tool, finished. That is the mission.',
    render: function () {
      return panel('', 'One Project, Two Weeks',
        '<p>The capstone runs through Weeks 7 and 8 and is worth <strong>135 points</strong>. It is your portfolio piece: a real tool built by you. The code you submit on Sunday is the code you test and polish next week.</p>' +
        cards([
          ['Week 7, Part A: Plan (20 pts)', 'Write a 1-2 page proposal. Design a sample input JSON, a sample output JSON and a class sketch. <strong>Finish by Wed, Feb 24.</strong>'],
          ['Week 7, Part B: Build the MVP (25 pts)', 'Minimum Viable Product: JSON in, your class does something useful, JSON out. Not polished, just working. <strong>Due Sun, Feb 28.</strong>'],
          ['Week 8, Part A: Test and Document (25 pts)', 'At least 3 unit tests, input validation, logging, a complete README, and a check that a fresh copy runs.'],
          ['Week 8, Part B: Final Package (65 pts)', 'Final repository, 3-5 minute demo video, AI usage log and reflection. Due Fri, Mar 5, the last day of class.'],
        ]) +
        tip('<strong>Your track is open.</strong> The capstone may be about security, or it may have nothing to do with security. Requirements, points and rubric are the same. The switch at the top changes the coding challenges on this page. It does not lock in your project.')) +
      panel('blue', 'Your Week, Day by Day',
        '<table><thead><tr><th>Day</th><th>What to do</th></tr></thead><tbody>' +
        '<tr><td style="white-space:nowrap;">Mon, Feb 22</td><td>Pick a track and an idea. Write the problem statement.</td></tr>' +
        '<tr><td style="white-space:nowrap;">Tue, Feb 23</td><td>Write the sample input and output JSON. Unsure about scope? Message your instructor today.</td></tr>' +
        '<tr><td style="white-space:nowrap;">Wed, Feb 24</td><td>Class sketch, command line, features. Create the repo. <strong>Proposal finished.</strong></td></tr>' +
        '<tr><td style="white-space:nowrap;">Thu, Feb 25</td><td>Write your class and load the input JSON.</td></tr>' +
        '<tr><td style="white-space:nowrap;">Fri, Feb 26</td><td>Core logic. Write the output JSON.</td></tr>' +
        '<tr><td style="white-space:nowrap;">Sat, Feb 27</td><td>argparse, basic error handling, logging, text summary file.</td></tr>' +
        '<tr><td style="white-space:nowrap;">Sun, Feb 28</td><td>README, checkpoint write-up, submit by <strong>11:59 pm Central</strong>.</td></tr>' +
        '</tbody></table>' +
        p('Missions 01-04 go with Part A. Missions 05-08 go with Part B. Do each half before you start that part of the project.')) +
      quiz(0, 'Orientation Check', [
        ['What should be finished by Wednesday, February 24?', 2, ['The MVP, with its README', 'A set of unit tests', 'The proposal, both sample JSON files and the class sketch', 'The demo video']],
        ['Which description fits the MVP due on Sunday?', 0, ['It reads JSON, your class does useful work, and it writes JSON', 'It has every feature in the proposal, fully polished', 'It has a complete pytest suite', 'It is a slide deck that explains the plan']],
        ['You want to build a tool for a youth hockey league. Is that allowed?', 3, ['No, the capstone must be about security', 'Yes, but it is worth fewer points', 'Only if you used the Everyday Track in every earlier week', 'Yes, with the same requirements, points and rubric']],
      ]);
    },
  },

  // ===================================================
  // 1 SCOPE
  // ===================================================
  {
    key: 'scope', label: 'SCOPE', part: 'A', quizTotal: 4,
    briefing: 'Most capstones fail on day one, by being too big. Learn to spot the right size before you choose an idea.',
    render: function () {
      return panel('blue', 'The Right Size',
        '<p>You have about 7 hours for the project this week, and four days to build. A project the right size has:</p>' +
        cards([
          ['One kind of input', 'One JSON format with 10-20 records you typed yourself. Three to five fields in each record is plenty.'],
          ['One meaningful class', 'One noun from your problem: an event, a host, a book, a team, a recipe.'],
          ['Three must-haves', 'Plus no more than two nice-to-haves. Do not start those until all three must-haves work.'],
          ['One report', 'One JSON report and one short text or log file. About 100-200 lines of Python in total.'],
        ]) +
        '<div class="danger-box"><strong>Leave out:</strong> live APIs, web scraping, databases, graphical interfaces, machine learning, and anything that needs admin rights.</div>') +
      panel('', 'Three Sizes of the Same Idea',
        '<table><thead><tr><th>Size</th><th>Security</th><th>Everyday</th></tr></thead><tbody>' +
        '<tr><td>Too small</td><td>Parse a JSON file and print it</td><td>Print a list of books</td></tr>' +
        '<tr><td>Too big</td><td>A full SIEM like Splunk with machine learning anomaly detection</td><td>An app that runs the whole library, with logins and a website</td></tr>' +
        '<tr><td>Just right</td><td>Read a list of security events, label each by risk, report the critical ones first</td><td>Read a list of borrowed books, label each by days out, report the overdue ones first</td></tr>' +
        '</tbody></table>' +
        p('The two on the bottom row have the same shape: <strong>read records, label each one, report the important ones first</strong>. That shape works for almost any subject.') +
        tip('<strong>One-sentence test:</strong> "My tool reads ___, works out ___, and writes ___." If you need three sentences, cut something. If the middle blank is empty, add a rule or a calculation.')) +
      panel('', 'Must-Have or Nice-to-Have?',
        '<p>A must-have is something the tool is <em>useless</em> without. For the event triage tool: load the events, label each one, write a sorted report. A filter for one IP address is helpful, but the tool is useful without it, so it is a nice-to-have.</p>' +
        everyday('for the library tool, load the loans, label each one and write a sorted report are must-haves. An option to show one borrower is a nice-to-have.')) +
      quiz(1, 'Scope Check: You Decide', [
        ['"Reads one password and prints strong or weak." What is the verdict?', 0, ['Too small: no JSON files, no real use for a class', 'Too big for four days', 'The right size', 'The right size, once it has a colorful menu']],
        ['"Collects live scores from three league websites, stores them in a database and shows them in a phone app." What is the best advice?', 1, ['Start with the phone app, because it is the visible part', 'Read game scores from one JSON file, work out the standings, and write a JSON report', 'Keep it all, and ask AI to write the difficult parts', 'Drop the scores and only print the team names']],
        ['"Reads hosts from JSON, labels each by days since its last patch, and writes a report with the overdue ones first." What is the verdict?', 2, ['Too small, because it has one input file', 'Too big, because it has a report', 'The right size: read, label, report', 'Not allowed, because it does not use a live API']],
        ['It is Saturday and one of your three must-haves will not be ready. What do you do?', 3, ['Skip the JSON output so there is time for the feature', 'Submit nothing until all three work', 'Remove the error handling, since nobody sees it', 'Submit what runs from start to finish, and list the missing feature in the checkpoint write-up']],
      ]);
    },
  },

  // ===================================================
  // 2 DATA (input JSON)
  // ===================================================
  {
    key: 'data', label: 'DATA IN', part: 'A', quizTotal: 2,
    briefing: 'Design the data before the code. If your input file is wrong, everything built on top of it is wrong too.',
    render: function () {
      return panel('blue', 'Design Data First',
        '<p>The most important planning decision is your JSON. It defines what your tool reads, what it writes, and what your class needs to do. Write real files, not descriptions of files.</p>' +
        code('json', String.raw`{
  "source": "branch-firewall-01",
  "events": [
    {"source_ip": "203.0.113.42", "event_type": "brute_force", "risk_score": 85},
    {"source_ip": "10.0.0.5", "event_type": "port_scan", "risk_score": 25}
  ]
}`) +
        everyday('the same shape for a library is <code>{"library": "Maple Street", "checkouts": [{"title": "Hatchet", "borrower": "Ben T.", "days_out": 6}]}</code>.')) +
      panel('', 'Four Rules for Input JSON', cards([
        ['snake_case names', 'Use <code>source_ip</code>, not <code>sourceIP</code> or <code>Source IP</code>. Use the same name in every record. One different spelling becomes a <code>KeyError</code> on Friday.'],
        ['Numbers are numbers', 'Write <code>"days_out": 6</code>, not <code>"days_out": "6"</code>. You cannot compare text with a number.'],
        ['Realistic values', 'Not "test1" and "test2". Make up values that could be real, and never use real people\'s private data. The proposal needs 5 or more records. Grow it to 10-20 by Sunday.'],
        ['Include the edges', 'If your limit is 22 days, include a record with 21 and one with 22. Those records become your first tests in Week 8.'],
      ]) +
      tip('Check a file before you trust it: <code>python -m json.tool data/input.json</code> prints the file if it is valid, or tells you which line is wrong. Dates are harder than they look, so a plain number of days is fine for the MVP.')) +
      quiz(2, 'Data Check', [
        ['Your tool will report loans of 22 days or more. Which record is most useful to add to the sample input?', 1, ['A second copy of a record you already have', 'A loan with exactly 22 days', 'A loan with a very long book title', 'A loan with 500 days, to be safe']],
        ['Which record is ready to use?', 2, ['<code>{"plant": "Fern", "Days Dry": 4}</code>', '<code>{"plant": "Fern", "days_dry": "four"}</code>', '<code>{"plant": "Fern", "days_dry": 4}</code>', '<code>{plant: "Fern", days_dry: 4}</code>']],
      ]);
    },
    challenges: [{
      id: 'w7a1', title: 'Check the sample input',
      security: {
        scenario: 'You are planning a <strong>Patch Reminder</strong>, a tool that lists the computers whose updates are late. Before you build it, you want to know if every record in your sample file is complete.',
        task: 'Complete <code>missing_fields(record, required)</code>. Return a <strong>list</strong> of the required field names that are not in the record, or whose value is <code>None</code> or an empty string. Keep the order of <code>required</code>. Zero is a real value: <code>0</code> means "patched today".',
        hint: 'Loop over <code>required</code> and look up each name with <code>record.get(name)</code>, which gives <code>None</code> when the field is absent. Do not write <code>if not value</code>, because <code>0</code> counts as "not" too. Compare with <code>None</code> and <code>""</code>.',
        starter: String.raw`REQUIRED = ["name", "owner", "days_since_patch", "patch_every"]

hosts = [
    {"name": "web-01", "owner": "Ops", "days_since_patch": 45, "patch_every": 30},
    {"name": "db-01", "owner": "Data", "patch_every": 30},
    {"name": "mail-01", "owner": "", "days_since_patch": 0, "patch_every": 14},
    {"name": "lab-07", "owner": "Training", "days_since_patch": 0, "patch_every": 60},
]

def missing_fields(record, required):
    """Return a list of required fields that are absent, None or empty."""
    pass  # TODO

for number, host in enumerate(hosts, start=1):
    problems = missing_fields(host, REQUIRED)
    if problems:
        print(f"Record {number}: missing {', '.join(problems)}")
    else:
        print(f"Record {number}: ready")
`,
        solution: String.raw`REQUIRED = ["name", "owner", "days_since_patch", "patch_every"]

hosts = [
    {"name": "web-01", "owner": "Ops", "days_since_patch": 45, "patch_every": 30},
    {"name": "db-01", "owner": "Data", "patch_every": 30},
    {"name": "mail-01", "owner": "", "days_since_patch": 0, "patch_every": 14},
    {"name": "lab-07", "owner": "Training", "days_since_patch": 0, "patch_every": 60},
]

def missing_fields(record, required):
    """Return a list of required fields that are absent, None or empty."""
    missing = []
    for field in required:
        value = record.get(field)
        if value is None or value == "":
            missing.append(field)
    return missing

for number, host in enumerate(hosts, start=1):
    problems = missing_fields(host, REQUIRED)
    if problems:
        print(f"Record {number}: missing {', '.join(problems)}")
    else:
        print(f"Record {number}: ready")
`,
        expected: `Record 1: ready
Record 2: missing days_since_patch
Record 3: missing owner
Record 4: ready`,
        tests: String.raw`
_r = missing_fields({"a": 1}, ["a", "b"])
assert _r is not None, "missing_fields() returns nothing yet. Build a list and return it."
assert isinstance(_r, list), "missing_fields() should return a list, not " + type(_r).__name__ + "."
assert _r == ["b"], "With {'a': 1} and required ['a', 'b'], the answer should be ['b']. You returned " + repr(_r) + "."
assert missing_fields({"a": 0}, ["a"]) == [], "0 is a real value (patched today). Do not count it as missing."
assert missing_fields({"a": ""}, ["a"]) == ["a"], "An empty string should count as missing."
assert missing_fields({"a": None}, ["a"]) == ["a"], "None should count as missing."
assert missing_fields({}, ["z", "y", "x"]) == ["z", "y", "x"], "List every missing field, in the order of 'required'."
assert "Record 3: missing owner" in STDOUT and "Record 4: ready" in STDOUT, "The function works. Now keep the loop that prints one line for each record."
`,
      },
      everyday: {
        scenario: 'You are planning a <strong>Watering Reminder</strong>, a tool that lists the house plants that are late for water. Before you build it, you want to know if every record in your sample file is complete.',
        task: 'Complete <code>missing_fields(record, required)</code>. Return a <strong>list</strong> of the required field names that are not in the record, or whose value is <code>None</code> or an empty string. Keep the order of <code>required</code>. Zero is a real value: <code>0</code> means "watered today".',
        hint: 'Loop over <code>required</code> and look up each name with <code>record.get(name)</code>, which gives <code>None</code> when the field is absent. Do not write <code>if not value</code>, because <code>0</code> counts as "not" too. Compare with <code>None</code> and <code>""</code>.',
        starter: String.raw`REQUIRED = ["name", "room", "days_since_water", "water_every"]

plants = [
    {"name": "Fern", "room": "Kitchen", "days_since_water": 5, "water_every": 3},
    {"name": "Cactus", "room": "Office", "water_every": 21},
    {"name": "Basil", "room": "", "days_since_water": 0, "water_every": 2},
    {"name": "Ivy", "room": "Hallway", "days_since_water": 0, "water_every": 7},
]

def missing_fields(record, required):
    """Return a list of required fields that are absent, None or empty."""
    pass  # TODO

for number, plant in enumerate(plants, start=1):
    problems = missing_fields(plant, REQUIRED)
    if problems:
        print(f"Record {number}: missing {', '.join(problems)}")
    else:
        print(f"Record {number}: ready")
`,
        solution: String.raw`REQUIRED = ["name", "room", "days_since_water", "water_every"]

plants = [
    {"name": "Fern", "room": "Kitchen", "days_since_water": 5, "water_every": 3},
    {"name": "Cactus", "room": "Office", "water_every": 21},
    {"name": "Basil", "room": "", "days_since_water": 0, "water_every": 2},
    {"name": "Ivy", "room": "Hallway", "days_since_water": 0, "water_every": 7},
]

def missing_fields(record, required):
    """Return a list of required fields that are absent, None or empty."""
    missing = []
    for field in required:
        value = record.get(field)
        if value is None or value == "":
            missing.append(field)
    return missing

for number, plant in enumerate(plants, start=1):
    problems = missing_fields(plant, REQUIRED)
    if problems:
        print(f"Record {number}: missing {', '.join(problems)}")
    else:
        print(f"Record {number}: ready")
`,
        expected: `Record 1: ready
Record 2: missing days_since_water
Record 3: missing room
Record 4: ready`,
        tests: String.raw`
_r = missing_fields({"a": 1}, ["a", "b"])
assert _r is not None, "missing_fields() returns nothing yet. Build a list and return it."
assert isinstance(_r, list), "missing_fields() should return a list, not " + type(_r).__name__ + "."
assert _r == ["b"], "With {'a': 1} and required ['a', 'b'], the answer should be ['b']. You returned " + repr(_r) + "."
assert missing_fields({"a": 0}, ["a"]) == [], "0 is a real value (watered today). Do not count it as missing."
assert missing_fields({"a": ""}, ["a"]) == ["a"], "An empty string should count as missing."
assert missing_fields({"a": None}, ["a"]) == ["a"], "None should count as missing."
assert missing_fields({}, ["z", "y", "x"]) == ["z", "y", "x"], "List every missing field, in the order of 'required'."
assert "Record 3: missing room" in STDOUT and "Record 4: ready" in STDOUT, "The function works. Now keep the loop that prints one line for each record."
`,
      },
    }],
  },

  // ===================================================
  // 3 REPORT (output JSON)
  // ===================================================
  {
    key: 'report', label: 'DATA OUT', part: 'A', quizTotal: 2,
    briefing: 'Work out the answer by hand first. Then you will know when the program is lying to you.',
    render: function () {
      return panel('blue', 'Design the Output',
        '<p>The output JSON is what your tool delivers. The person who reads it should be able to act on it without opening your code. Put the important numbers in a <code>summary</code>, then a sorted list with the detail.</p>' +
        code('json', String.raw`{
  "summary": {"total": 5, "critical": 2},
  "events": [
    {"source_ip": "203.0.113.42", "event_type": "malware_beacon",
     "risk_score": 95, "category": "high", "critical": true},
    {"source_ip": "203.0.113.42", "event_type": "brute_force",
     "risk_score": 85, "category": "high", "critical": true}
  ]
}`) +
        '<p style="color:var(--text-dim); font-size:0.85em;">Shortened: the full report lists all five events.</p>' +
        everyday('a library report starts with <code>"summary": {"total": 5, "overdue": 2}</code>, followed by the loans sorted by days out, longest first.')) +
      panel('', 'Do It by Hand First',
        '<p>Take your sample input and write the report yourself, without code. It takes ten minutes, and it does two things:</p>' +
        cards([
          ['It finds holes in the input', 'If you cannot work out a value by hand, your input is missing a field. That is easy to fix on Tuesday and painful on Saturday.'],
          ['It is your answer key', 'On Friday you compare the program\'s report with yours. If they differ, one of them is wrong, and you know exactly where to look.'],
        ])) +
      quiz(3, 'Report Check', [
        ['Your planned report shows <code>"owner"</code> for each host, but the input has no owner field. What does that tell you?', 0, ['The input needs an owner field, or the report should drop it', 'Python will look up the owner automatically', 'The report should show the word "owner" instead', 'Nothing, output and input are separate files']],
        ['Why does the summary come before the list?', 2, ['<code>json.dump()</code> requires it', 'Lists are not allowed at the top of a JSON file', 'The reader gets the main result first, then the detail', 'It makes the file smaller']],
      ]);
    },
    challenges: [{
      id: 'w7a2', title: 'Fix the report that does not match the plan',
      security: {
        scenario: 'You worked out the Patch Reminder report by hand. The code below was written quickly, and its report does not match your plan. <code>days_over</code> is how many days a host is past its patch date. Exactly <code>0</code> means "due today", which is <strong>not</strong> overdue yet.',
        task: 'Run it first and compare. Then find and fix <strong>three</strong> bugs in <code>build_report()</code>. The plan says: the summary has the keys <code>"total"</code> and <code>"overdue"</code>, overdue means more than 0 days over, and the most overdue host comes first.',
        hint: 'Compare your output with the expected output line by line. 1) What is the second key in the summary called? 2) Should <code>0</code> count as overdue? 3) What does <code>sorted()</code> put first unless you add <code>reverse=True</code>?',
        starter: String.raw`import json

hosts = [
    {"name": "mail-01", "days_over": 0},
    {"name": "web-01", "days_over": 15},
    {"name": "lab-07", "days_over": -12},
    {"name": "db-01", "days_over": 32},
]

def build_report(records):
    late = [r for r in records if r["days_over"] >= 0]
    ordered = sorted(records, key=lambda r: r["days_over"])
    return {
        "summary": {"total": len(records), "late": len(late)},
        "hosts": ordered,
    }

report = build_report(hosts)
print(json.dumps(report["summary"]))
for r in report["hosts"]:
    print(r["name"], r["days_over"])
`,
        solution: String.raw`import json

hosts = [
    {"name": "mail-01", "days_over": 0},
    {"name": "web-01", "days_over": 15},
    {"name": "lab-07", "days_over": -12},
    {"name": "db-01", "days_over": 32},
]

def build_report(records):
    late = [r for r in records if r["days_over"] > 0]
    ordered = sorted(records, key=lambda r: r["days_over"], reverse=True)
    return {
        "summary": {"total": len(records), "overdue": len(late)},
        "hosts": ordered,
    }

report = build_report(hosts)
print(json.dumps(report["summary"]))
for r in report["hosts"]:
    print(r["name"], r["days_over"])
`,
        expected: `{"total": 4, "overdue": 2}
db-01 32
web-01 15
mail-01 0
lab-07 -12`,
        tests: String.raw`
_t = [{"name": "a", "days_over": 1}, {"name": "b", "days_over": 0}, {"name": "c", "days_over": 9}]
_r = build_report(_t)
assert isinstance(_r, dict) and "summary" in _r and "hosts" in _r, "build_report() should return a dictionary with 'summary' and 'hosts'."
assert "overdue" in _r["summary"], "The plan calls the key 'overdue'. Your summary has the keys " + str(list(_r["summary"])) + "."
assert _r["summary"].get("total") == 3, "'total' should count every record."
assert _r["summary"]["overdue"] != 3, "A host with days_over 0 is due today, not overdue. Check the comparison."
assert _r["summary"]["overdue"] == 2, "For days_over 1, 0 and 9, two hosts are overdue. You counted " + str(_r["summary"]["overdue"]) + "."
assert [x["name"] for x in _r["hosts"]] == ["c", "a", "b"], "Put the most overdue host first. Check the sort direction."
assert '"overdue": 2' in STDOUT and STDOUT.find("db-01") < STDOUT.find("web-01"), "The function works. Now keep the lines that print the report for the four hosts."
`,
      },
      everyday: {
        scenario: 'You worked out the Watering Reminder report by hand. The code below was written quickly, and its report does not match your plan. <code>days_over</code> is how many days a plant is past its watering day. Exactly <code>0</code> means "water it today", which is <strong>not</strong> overdue yet.',
        task: 'Run it first and compare. Then find and fix <strong>three</strong> bugs in <code>build_report()</code>. The plan says: the summary has the keys <code>"total"</code> and <code>"overdue"</code>, overdue means more than 0 days over, and the most overdue plant comes first.',
        hint: 'Compare your output with the expected output line by line. 1) What is the second key in the summary called? 2) Should <code>0</code> count as overdue? 3) What does <code>sorted()</code> put first unless you add <code>reverse=True</code>?',
        starter: String.raw`import json

plants = [
    {"name": "Ivy", "days_over": 0},
    {"name": "Fern", "days_over": 2},
    {"name": "Cactus", "days_over": -12},
    {"name": "Basil", "days_over": 4},
]

def build_report(records):
    late = [r for r in records if r["days_over"] >= 0]
    ordered = sorted(records, key=lambda r: r["days_over"])
    return {
        "summary": {"total": len(records), "late": len(late)},
        "plants": ordered,
    }

report = build_report(plants)
print(json.dumps(report["summary"]))
for r in report["plants"]:
    print(r["name"], r["days_over"])
`,
        solution: String.raw`import json

plants = [
    {"name": "Ivy", "days_over": 0},
    {"name": "Fern", "days_over": 2},
    {"name": "Cactus", "days_over": -12},
    {"name": "Basil", "days_over": 4},
]

def build_report(records):
    late = [r for r in records if r["days_over"] > 0]
    ordered = sorted(records, key=lambda r: r["days_over"], reverse=True)
    return {
        "summary": {"total": len(records), "overdue": len(late)},
        "plants": ordered,
    }

report = build_report(plants)
print(json.dumps(report["summary"]))
for r in report["plants"]:
    print(r["name"], r["days_over"])
`,
        expected: `{"total": 4, "overdue": 2}
Basil 4
Fern 2
Ivy 0
Cactus -12`,
        tests: String.raw`
_t = [{"name": "a", "days_over": 1}, {"name": "b", "days_over": 0}, {"name": "c", "days_over": 9}]
_r = build_report(_t)
assert isinstance(_r, dict) and "summary" in _r and "plants" in _r, "build_report() should return a dictionary with 'summary' and 'plants'."
assert "overdue" in _r["summary"], "The plan calls the key 'overdue'. Your summary has the keys " + str(list(_r["summary"])) + "."
assert _r["summary"].get("total") == 3, "'total' should count every record."
assert _r["summary"]["overdue"] != 3, "A plant with days_over 0 needs water today, but it is not overdue. Check the comparison."
assert _r["summary"]["overdue"] == 2, "For days_over 1, 0 and 9, two plants are overdue. You counted " + str(_r["summary"]["overdue"]) + "."
assert [x["name"] for x in _r["plants"]] == ["c", "a", "b"], "Put the most overdue plant first. Check the sort direction."
assert '"overdue": 2' in STDOUT and STDOUT.find("Basil") < STDOUT.find("Fern"), "The function works. Now keep the lines that print the report for the four plants."
`,
      },
    }],
  },

  // ===================================================
  // 4 CLASS
  // ===================================================
  {
    key: 'class', label: 'CLASS', part: 'A', quizTotal: 3,
    briefing: 'Find the noun in your problem. That is your class. Now give it something to do.',
    render: function () {
      return panel('blue', 'A Class That Earns Its Place',
        '<p>Classes bundle data with behavior. A class that only wraps a dictionary does not meet the requirement. The fields in your JSON become <strong>attributes</strong>. The questions you ask about a record become <strong>methods</strong>.</p>' +
        code('python', String.raw`# NOT ENOUGH: just a dictionary wrapper
class ThreatEvent:
    def __init__(self, data):
        self.data = data

# GOOD: data plus behavior
class ThreatEvent:
    def __init__(self, source_ip, event_type, risk_score):
        self.source_ip = source_ip
        self.event_type = event_type
        self.risk_score = risk_score

    def category(self): ...      # "low", "medium" or "high"
    def is_critical(self): ...   # True for high
    def to_dict(self): ...       # ready for the JSON report`) +
        everyday('<code>Checkout(title, borrower, days_out)</code> with <code>category()</code>, <code>is_overdue()</code> and <code>to_dict()</code>.')) +
      panel('', 'Three Methods Almost Every Capstone Needs', cards([
        ['One that sorts into a label', '<code>category()</code> or <code>status()</code>. This is where your rule and its limits live. Keep them in this one place.'],
        ['One that answers yes or no', 'Names that start with <code>is_</code> return a <code>bool</code>. Call the label method and do not repeat the limit: <code>return self.category() == "high"</code>.'],
        ['One that prepares the output', '<code>json.dump()</code> cannot save your objects. <code>to_dict()</code> turns one object into a plain dictionary that it can save.'],
      ])) +
      panel('', 'Sketch the Command Too',
        '<p>The proposal needs an example command. Two required arguments and one or two optional ones is enough. Your tool should print usage help for <code>--help</code>, which argparse gives you for free.</p>' +
        code('terminal', 'python src/main.py --input data/events.json --output data/report.json --summary data/summary.txt')) +
      quiz(4, 'Design Check', [
        ['What makes a class meaningful and not just a wrapper?', 1, ['It is in its own file', 'It has methods that work something out from its data', 'It has more than five attributes', 'It inherits from another class']],
        ['Why should <code>is_critical()</code> call <code>category()</code> and not compare with 80 again?', 3, ['Python does not allow the same number twice', 'It runs much faster', 'So that it can return text', 'The limit stays in one place, so a change is made once']],
        ['What happens if you pass a list of <code>Checkout</code> objects straight to <code>json.dump()</code>?', 0, ['A <code>TypeError</code>: the objects cannot be turned into JSON', 'It saves them and calls <code>to_dict()</code> for you', 'It saves an empty list', 'It saves only the first object']],
      ]);
    },
    challenges: [{
      id: 'w7a3', title: 'Turn a sketch into a class',
      security: {
        scenario: 'The Patch Reminder needs a <code>Host</code> class. Each host has its own schedule: a web server may need patches every 30 days and a lab computer every 60.',
        task: 'Complete three methods. <code>status()</code> returns <code>"overdue"</code> when <code>days_since_patch</code> is <strong>more than</strong> <code>patch_every</code>, <code>"due soon"</code> when it is within <code>SOON</code> days of the limit (including the limit itself), and <code>"ok"</code> otherwise. <code>is_overdue()</code> returns True or False. <code>to_dict()</code> returns all four attributes plus <code>"status"</code> and <code>"overdue"</code>.',
        hint: 'Test for overdue first: <code>self.days_since_patch &gt; self.patch_every</code>. Then due soon: <code>self.days_since_patch &gt;= self.patch_every - SOON</code>. Everything left is ok. Use <code>self.status()</code> inside the other two methods.',
        starter: String.raw`SOON = 7  # days

class Host:
    """One computer that needs regular patches."""

    def __init__(self, name, owner, days_since_patch, patch_every):
        self.name = name
        self.owner = owner
        self.days_since_patch = days_since_patch
        self.patch_every = patch_every

    def status(self):
        pass  # return "overdue", "due soon" or "ok"

    def is_overdue(self):
        pass  # True when status() is "overdue"

    def to_dict(self):
        pass  # four attributes plus "status" and "overdue"


hosts = [
    Host("web-01", "Ops", 45, 30),
    Host("mail-01", "Ops", 14, 14),
    Host("lab-07", "Training", 20, 60),
]
for h in hosts:
    print(h.name, "|", h.status(), "|", h.is_overdue())
print(hosts[0].to_dict())
`,
        solution: String.raw`SOON = 7  # days

class Host:
    """One computer that needs regular patches."""

    def __init__(self, name, owner, days_since_patch, patch_every):
        self.name = name
        self.owner = owner
        self.days_since_patch = days_since_patch
        self.patch_every = patch_every

    def status(self):
        if self.days_since_patch > self.patch_every:
            return "overdue"
        elif self.days_since_patch >= self.patch_every - SOON:
            return "due soon"
        return "ok"

    def is_overdue(self):
        return self.status() == "overdue"

    def to_dict(self):
        return {
            "name": self.name,
            "owner": self.owner,
            "days_since_patch": self.days_since_patch,
            "patch_every": self.patch_every,
            "status": self.status(),
            "overdue": self.is_overdue(),
        }


hosts = [
    Host("web-01", "Ops", 45, 30),
    Host("mail-01", "Ops", 14, 14),
    Host("lab-07", "Training", 20, 60),
]
for h in hosts:
    print(h.name, "|", h.status(), "|", h.is_overdue())
print(hosts[0].to_dict())
`,
        expected: `web-01 | overdue | True
mail-01 | due soon | False
lab-07 | ok | False
{'name': 'web-01', 'owner': 'Ops', 'days_since_patch': 45, 'patch_every': 30, 'status': 'overdue', 'overdue': True}`,
        tests: String.raw`
_s = lambda d, e: Host("x", "y", d, e).status()
assert _s(31, 30) is not None, "status() returns nothing yet. Return one of the three labels."
assert _s(31, 30) == "overdue", "31 days on a 30-day schedule should be 'overdue'. You returned " + repr(_s(31, 30)) + "."
assert _s(30, 30) == "due soon", "Exactly 30 days on a 30-day schedule is 'due soon', not overdue yet. You returned " + repr(_s(30, 30)) + "."
assert _s(23, 30) == "due soon", "23 days is within 7 days of the 30-day limit, so it is 'due soon'."
assert _s(22, 30) == "ok", "22 days on a 30-day schedule should be 'ok'. You returned " + repr(_s(22, 30)) + "."
assert _s(31, 60) == "ok", "Use this host's own patch_every, not a fixed number."
assert Host("x", "y", 31, 30).is_overdue() is True, "is_overdue() should return True for an overdue host."
assert Host("x", "y", 30, 30).is_overdue() is False, "is_overdue() should return False when the status is not 'overdue'."
_d = Host("x", "y", 5, 60).to_dict()
assert isinstance(_d, dict), "to_dict() should return a dictionary."
_want = {"name": "x", "owner": "y", "days_since_patch": 5, "patch_every": 60, "status": "ok", "overdue": False}
_miss = [k for k in _want if k not in _d]
assert not _miss, "to_dict() is missing: " + ", ".join(_miss) + "."
assert _d == _want, "to_dict() should be " + str(_want) + " here. You returned " + str(_d) + "."
assert "lab-07 | ok | False" in STDOUT, "The class works. Now keep the loop that prints the three hosts."
`,
      },
      everyday: {
        scenario: 'The Watering Reminder needs a <code>Plant</code> class. Each plant has its own schedule: a fern may need water every 3 days and a cactus every 21.',
        task: 'Complete three methods. <code>status()</code> returns <code>"overdue"</code> when <code>days_since_water</code> is <strong>more than</strong> <code>water_every</code>, <code>"due soon"</code> when it is within <code>SOON</code> days of the limit (including the limit itself), and <code>"ok"</code> otherwise. <code>is_overdue()</code> returns True or False. <code>to_dict()</code> returns all four attributes plus <code>"status"</code> and <code>"overdue"</code>.',
        hint: 'Test for overdue first: <code>self.days_since_water &gt; self.water_every</code>. Then due soon: <code>self.days_since_water &gt;= self.water_every - SOON</code>. Everything left is ok. Use <code>self.status()</code> inside the other two methods.',
        starter: String.raw`SOON = 2  # days

class Plant:
    """One house plant that needs regular water."""

    def __init__(self, name, room, days_since_water, water_every):
        self.name = name
        self.room = room
        self.days_since_water = days_since_water
        self.water_every = water_every

    def status(self):
        pass  # return "overdue", "due soon" or "ok"

    def is_overdue(self):
        pass  # True when status() is "overdue"

    def to_dict(self):
        pass  # four attributes plus "status" and "overdue"


plants = [
    Plant("Fern", "Kitchen", 5, 3),
    Plant("Ivy", "Hallway", 7, 7),
    Plant("Cactus", "Office", 9, 21),
]
for x in plants:
    print(x.name, "|", x.status(), "|", x.is_overdue())
print(plants[0].to_dict())
`,
        solution: String.raw`SOON = 2  # days

class Plant:
    """One house plant that needs regular water."""

    def __init__(self, name, room, days_since_water, water_every):
        self.name = name
        self.room = room
        self.days_since_water = days_since_water
        self.water_every = water_every

    def status(self):
        if self.days_since_water > self.water_every:
            return "overdue"
        elif self.days_since_water >= self.water_every - SOON:
            return "due soon"
        return "ok"

    def is_overdue(self):
        return self.status() == "overdue"

    def to_dict(self):
        return {
            "name": self.name,
            "room": self.room,
            "days_since_water": self.days_since_water,
            "water_every": self.water_every,
            "status": self.status(),
            "overdue": self.is_overdue(),
        }


plants = [
    Plant("Fern", "Kitchen", 5, 3),
    Plant("Ivy", "Hallway", 7, 7),
    Plant("Cactus", "Office", 9, 21),
]
for x in plants:
    print(x.name, "|", x.status(), "|", x.is_overdue())
print(plants[0].to_dict())
`,
        expected: `Fern | overdue | True
Ivy | due soon | False
Cactus | ok | False
{'name': 'Fern', 'room': 'Kitchen', 'days_since_water': 5, 'water_every': 3, 'status': 'overdue', 'overdue': True}`,
        tests: String.raw`
_s = lambda d, e: Plant("x", "y", d, e).status()
assert _s(11, 10) is not None, "status() returns nothing yet. Return one of the three labels."
assert _s(11, 10) == "overdue", "11 days on a 10-day schedule should be 'overdue'. You returned " + repr(_s(11, 10)) + "."
assert _s(10, 10) == "due soon", "Exactly 10 days on a 10-day schedule is 'due soon', not overdue yet. You returned " + repr(_s(10, 10)) + "."
assert _s(8, 10) == "due soon", "8 days is within 2 days of the 10-day limit, so it is 'due soon'."
assert _s(7, 10) == "ok", "7 days on a 10-day schedule should be 'ok'. You returned " + repr(_s(7, 10)) + "."
assert _s(11, 21) == "ok", "Use this plant's own water_every, not a fixed number."
assert Plant("x", "y", 11, 10).is_overdue() is True, "is_overdue() should return True for an overdue plant."
assert Plant("x", "y", 10, 10).is_overdue() is False, "is_overdue() should return False when the status is not 'overdue'."
_d = Plant("x", "y", 5, 21).to_dict()
assert isinstance(_d, dict), "to_dict() should return a dictionary."
_want = {"name": "x", "room": "y", "days_since_water": 5, "water_every": 21, "status": "ok", "overdue": False}
_miss = [k for k in _want if k not in _d]
assert not _miss, "to_dict() is missing: " + ", ".join(_miss) + "."
assert _d == _want, "to_dict() should be " + str(_want) + " here. You returned " + str(_d) + "."
assert "Cactus | ok | False" in STDOUT, "The class works. Now keep the loop that prints the three plants."
`,
      },
    }],
  },

  // ===================================================
  // 5 SETUP
  // ===================================================
  {
    key: 'setup', label: 'SETUP', part: 'B', quizTotal: 3,
    briefing: 'Proposal done. Now we build. Set the project up once, properly, and do not move it again.',
    render: function () {
      const items = [
        ['src/', 'YOUR CODE', '<code>models.py</code> holds your class. <code>main.py</code> reads arguments, calls the steps in order and handles errors. Both files are in the same folder, so <code>from models import ThreatEvent</code> works when you run <code>python src/main.py</code>.'],
        ['data/', 'INPUT AND OUTPUT', 'Your sample input, the report your tool writes, and the text summary. Submit all of them, so a reader can see what the tool does without running it.'],
        ['README.md and AI_USAGE.md', 'DOCUMENTS', 'README: what it does, how to run it, one example command that works. AI_USAGE.md: one entry per AI session, started now. It is graded in Week 8 and is very hard to rebuild from memory. If you use little or no AI, log the help sources you do use (documentation, a course page, a classmate).'],
        ['tests/ and requirements.txt', 'WEEK 8', 'Create <code>tests/</code> now and leave it empty until next week. <code>requirements.txt</code> lists extra packages. If you only use the standard library, it stays nearly empty until you add pytest.'],
      ];
      return panel('blue', 'Project Structure First',
        '<p>Set this up on Wednesday or Thursday, before you write any logic. Copy your two sample JSON files from Part A into <code>data/</code>.</p>' +
        code('folders', String.raw`capstone/
├── src/
│   ├── main.py
│   └── models.py
├── data/
│   ├── input.json
│   ├── report.json
│   └── summary.txt
├── tests/            (Week 8)
├── .gitignore
├── AI_USAGE.md
├── README.md
└── requirements.txt`) +
        p('Windows: use Command Prompt, as in Week 1. Mac or Linux: use Terminal. Make the folders:') +
        code('terminal', String.raw`mkdir capstone
cd capstone
mkdir src data tests
git init`) +
        p('Copy your JSON files into <code>data/</code>. In VS Code, create a file named <code>.gitignore</code> in the capstone folder with these three lines. Git then skips files that Python makes for itself.') +
        code('.gitignore', String.raw`__pycache__/
venv/
*.log`) +
        p('Git now skips every file that ends in <code>.log</code>. If your project needs a log file as sample data, name it with <code>.txt</code>, for example <code>data/auth_log.txt</code>.') +
        p('Then make the first commit:') +
        code('terminal', String.raw`git add .
git commit -m "Proposal and sample data"`) +
        p('Make this folder outside your CVNP2646-CourseWork folder. On GitHub, create a new repository. Choose <strong>Public</strong> and do <strong>not</strong> add a README. Then connect the two, with your own username and project name:') +
        code('terminal', String.raw`git branch -M main
git remote add origin https://github.com/YourUsername/your-project.git
git push -u origin main`) +
        tip('Open the link in a private browser window to check that it works. Never commit passwords, API keys or real people\'s private data. Git does not track empty folders, so <code>tests/</code> will not show on GitHub until it has a file in it.')) +
      panel('', 'Why Each Piece Exists',
        '<p style="color:var(--text-dim); font-size:0.85em;">Read and click each card. The questions open after all four.</p><div class="concept-grid">' +
        items.map(function (c, i) {
          return '<div class="concept-card" id="card-setup-' + i + '" onclick="visitCard(\'setup\', ' + i + ', 4)"><h3>' + c[0] + '</h3>' +
            '<p style="color:var(--blue-info); font-size:0.78em; letter-spacing:1px; margin-bottom:8px;">' + c[1] + '</p><p>' + c[2] + '</p></div>';
        }).join('') + '</div><div id="card-setup-status" style="color:var(--text-dim); font-size:0.8em; margin-top:8px;">0 / 4 cards reviewed</div>') +
      panel('', 'Build in Layers',
        '<p>Run the tool after every layer, and commit when it works.</p>' +
        '<table><thead><tr><th>Layer</th><th>Day</th><th>You know it works when</th></tr></thead><tbody>' +
        '<tr><td>1. Class</td><td>Thu</td><td>You can create one object and every method gives the answer you expect</td></tr>' +
        '<tr><td>2. JSON in, JSON out</td><td>Thu-Fri</td><td>The report matches the one you worked out by hand</td></tr>' +
        '<tr><td>3. Command line, errors, logging</td><td>Sat</td><td>A wrong file name gives a clear message, not a crash</td></tr>' +
        '<tr><td>4. README, write-up</td><td>Sun</td><td>The command copied from your README runs</td></tr>' +
        '</tbody></table>') +
      quiz(5, 'Setup Check', [
        ['You run <code>python src/main.py</code> and get <code>FileNotFoundError: data/input.json</code>, but the file exists in <code>capstone/data/</code>. What is the most likely cause?', 2, ['The JSON has a missing comma', '<code>models.py</code> has the wrong class name', 'Your terminal is not in the <code>capstone</code> folder', 'Python cannot read files in subfolders']],
        ['When do you start <code>AI_USAGE.md</code>?', 0, ['Now, with one entry per session', 'In Week 8, just before it is graded', 'Only if AI wrote more than half of the code', 'After the demo video']],
        ['Which layer comes first?', 1, ['argparse with all of its flags', 'The class, with one object tested by hand', 'The README', 'The nice-to-have features']],
      ], 'id="setup-question-panel" style="display:none"');
    },
  },

  // ===================================================
  // 6 PIPELINE
  // ===================================================
  {
    key: 'pipeline', label: 'PIPELINE', part: 'B', quizTotal: 2,
    briefing: 'JSON in. Your class in the middle. JSON out. Get this path running end to end before you add anything else.',
    render: function () {
      return panel('blue', 'The Whole Path',
        code('pipeline', String.raw`data/events.json
   |  json.load()
   v
list of dictionaries
   |  one ThreatEvent(...) per record      load_records()
   v
list of ThreatEvent objects
   |  sort, count, to_dict()               build_report()
   v
report dictionary
   |  json.dump(report, f, indent=2)
   v
data/report.json  +  data/summary.txt`) +
        everyday('the path is the same: <code>checkouts.json</code>, then a list of <code>Checkout</code> objects, then a report dictionary, then <code>report.json</code>.')) +
      panel('', 'Reading and Writing',
        code('python', String.raw`def load_records(path):
    """Read the input JSON and return a list of ThreatEvent objects."""
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    return [ThreatEvent(r["source_ip"], r["event_type"], r["risk_score"])
            for r in data["events"]]

with open("data/report.json", "w", encoding="utf-8") as f:
    json.dump(report, f, indent=2)`) +
        cards([
          ['The list is inside', '<code>json.load(f)</code> returns the whole file. If your file starts with <code>{</code>, the records are one step in: <code>data["events"]</code>.'],
          ['Required or optional?', 'Use <code>r["field"]</code> for a field you must have. Use <code>r.get("field", default)</code> only when a default makes sense, or mistakes in your data will stay hidden.'],
          ['indent=2', 'Without it, the whole report is on one line. People will read your report, so make it readable.'],
          ['The extra file', 'The capstone needs one file that is not JSON. A one-line text summary is enough: <code>f.write("Critical events: 2 of 5\\n")</code>.'],
        ])) +
      quiz(6, 'Pipeline Check', [
        ['Your loader fails with <code>TypeError: string indices must be integers</code>. The file is <code>{"checkouts": [...]}</code> and the loop is <code>for r in data:</code>. What is wrong?', 3, ['The file is empty', '<code>json.load()</code> should be <code>json.loads()</code>', 'The indent is missing', 'The loop goes over the keys of the dictionary. Use <code>data["checkouts"]</code>']],
        ['The report says 2 overdue and your hand-made report says 3. What do you do first?', 1, ['Change the hand-made report to 2', 'Find the record they disagree about, and check it against your rule', 'Add argparse, then look again', 'Ask AI to rewrite the whole tool']],
      ]);
    },
    challenges: [{
      id: 'w7b1', title: 'Connect the pipeline',
      security: {
        scenario: 'Your <code>Host</code> class and <code>build_report()</code> are finished. Now connect them to real files: read <code>hosts.json</code>, write <code>report.json</code> and <code>summary.txt</code>.',
        task: '1) Complete <code>load_records(path)</code> so that it returns a list of <code>Host</code> objects. 2) In <code>run()</code>, save <code>report</code> to <code>output_path</code> as JSON with <code>indent=2</code>. 3) Write one line to <code>summary_path</code> in this form: <code>Overdue hosts: 2 of 3</code>.',
        hint: 'The records are in <code>data["hosts"]</code>. Build each object with <code>Host(r["name"], r["days_since_patch"], r["patch_every"])</code>. The two counts are in <code>report["summary"]</code>. Open output files with <code>"w"</code>.',
        starter: String.raw`import json
from pathlib import Path

class Host:
    def __init__(self, name, days_since_patch, patch_every):
        self.name = name
        self.days_since_patch = days_since_patch
        self.patch_every = patch_every

    def is_overdue(self):
        return self.days_since_patch > self.patch_every

    def to_dict(self):
        return {"name": self.name, "days_since_patch": self.days_since_patch, "overdue": self.is_overdue()}

def build_report(records):
    ordered = sorted(records, key=lambda r: r.days_since_patch, reverse=True)
    overdue = sum(1 for r in ordered if r.is_overdue())
    return {"summary": {"total": len(ordered), "overdue": overdue},
            "hosts": [r.to_dict() for r in ordered]}

def load_records(path):
    """Read the input JSON and return a list of Host objects."""
    return []  # TODO 1

def run(input_path, output_path, summary_path):
    report = build_report(load_records(input_path))
    # TODO 2: save report to output_path as JSON
    # TODO 3: write one line to summary_path
    return report


# --- Sample files for this page. Leave this part as it is. ---
Path("hosts.json").write_text(json.dumps({"site": "Main office", "hosts": [
    {"name": "web-01", "days_since_patch": 45, "patch_every": 30},
    {"name": "lab-07", "days_since_patch": 20, "patch_every": 60},
    {"name": "db-01", "days_since_patch": 62, "patch_every": 30}]}))
for old in ("report.json", "summary.txt"):
    Path(old).unlink(missing_ok=True)

run("hosts.json", "report.json", "summary.txt")
for name in ("summary.txt", "report.json"):
    print("---", name)
    print(Path(name).read_text() if Path(name).exists() else "(not written yet)")
`,
        solution: String.raw`import json
from pathlib import Path

class Host:
    def __init__(self, name, days_since_patch, patch_every):
        self.name = name
        self.days_since_patch = days_since_patch
        self.patch_every = patch_every

    def is_overdue(self):
        return self.days_since_patch > self.patch_every

    def to_dict(self):
        return {"name": self.name, "days_since_patch": self.days_since_patch, "overdue": self.is_overdue()}

def build_report(records):
    ordered = sorted(records, key=lambda r: r.days_since_patch, reverse=True)
    overdue = sum(1 for r in ordered if r.is_overdue())
    return {"summary": {"total": len(ordered), "overdue": overdue},
            "hosts": [r.to_dict() for r in ordered]}

def load_records(path):
    """Read the input JSON and return a list of Host objects."""
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    return [Host(r["name"], r["days_since_patch"], r["patch_every"]) for r in data["hosts"]]

def run(input_path, output_path, summary_path):
    report = build_report(load_records(input_path))
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)
    counts = report["summary"]
    with open(summary_path, "w", encoding="utf-8") as f:
        f.write(f"Overdue hosts: {counts['overdue']} of {counts['total']}\n")
    return report


# --- Sample files for this page. Leave this part as it is. ---
Path("hosts.json").write_text(json.dumps({"site": "Main office", "hosts": [
    {"name": "web-01", "days_since_patch": 45, "patch_every": 30},
    {"name": "lab-07", "days_since_patch": 20, "patch_every": 60},
    {"name": "db-01", "days_since_patch": 62, "patch_every": 30}]}))
for old in ("report.json", "summary.txt"):
    Path(old).unlink(missing_ok=True)

run("hosts.json", "report.json", "summary.txt")
for name in ("summary.txt", "report.json"):
    print("---", name)
    print(Path(name).read_text() if Path(name).exists() else "(not written yet)")
`,
        expected: `--- summary.txt
Overdue hosts: 2 of 3

--- report.json
{
  "summary": {
    "total": 3,
    "overdue": 2
  },
  "hosts": [
    {
      "name": "db-01",
      "days_since_patch": 62,
      "overdue": true
    },
    {
      "name": "web-01",
      "days_since_patch": 45,
      "overdue": true
    },
    {
      "name": "lab-07",
      "days_since_patch": 20,
      "overdue": false
    }
  ]
}`,
        tests: String.raw`
import json as _json
from pathlib import Path as _P
_P("check_in.json").write_text(_json.dumps({"site": "Test", "hosts": [
    {"name": "a", "days_since_patch": 5, "patch_every": 30}, {"name": "b", "days_since_patch": 31, "patch_every": 30},
    {"name": "c", "days_since_patch": 90, "patch_every": 60}, {"name": "d", "days_since_patch": 1, "patch_every": 7}]}))
for _o in ("check_out.json", "check_sum.txt"):
    _P(_o).unlink(missing_ok=True)
_recs = load_records("check_in.json")
assert _recs, "load_records() returns no records yet. Open the file at 'path', use json.load(), then go through data['hosts']."
assert all(isinstance(x, Host) for x in _recs), "load_records() should return Host objects, not plain dictionaries."
assert [x.name for x in _recs] == ["a", "b", "c", "d"], "load_records() should read the file given in 'path', not a fixed file name."
run("check_in.json", "check_out.json", "check_sum.txt")
assert _P("check_out.json").exists(), "run() did not write the JSON report. Use output_path, not a fixed file name."
_t = _P("check_out.json").read_text()
try:
    _d = _json.loads(_t)
except ValueError:
    raise AssertionError("The report file is not valid JSON. Use json.dump(report, f, indent=2), not str(report).")
assert isinstance(_d, dict) and _d.get("summary") == {"total": 4, "overdue": 2}, "The saved report should be the whole dictionary from build_report()."
assert "\n  " in _t, "Add indent=2 so that people can read the report."
assert _P("check_sum.txt").exists(), "run() did not write the text summary. Use summary_path."
assert _P("check_sum.txt").read_text().strip() == "Overdue hosts: 2 of 4", "For the test data the summary should be 'Overdue hosts: 2 of 4'. You wrote: " + _P("check_sum.txt").read_text().strip()
`,
      },
      everyday: {
        scenario: 'Your <code>Plant</code> class and <code>build_report()</code> are finished. Now connect them to real files: read <code>plants.json</code>, write <code>report.json</code> and <code>summary.txt</code>.',
        task: '1) Complete <code>load_records(path)</code> so that it returns a list of <code>Plant</code> objects. 2) In <code>run()</code>, save <code>report</code> to <code>output_path</code> as JSON with <code>indent=2</code>. 3) Write one line to <code>summary_path</code> in this form: <code>Overdue plants: 2 of 3</code>.',
        hint: 'The records are in <code>data["plants"]</code>. Build each object with <code>Plant(r["name"], r["days_since_water"], r["water_every"])</code>. The two counts are in <code>report["summary"]</code>. Open output files with <code>"w"</code>.',
        starter: String.raw`import json
from pathlib import Path

class Plant:
    def __init__(self, name, days_since_water, water_every):
        self.name = name
        self.days_since_water = days_since_water
        self.water_every = water_every

    def is_overdue(self):
        return self.days_since_water > self.water_every

    def to_dict(self):
        return {"name": self.name, "days_since_water": self.days_since_water, "overdue": self.is_overdue()}

def build_report(records):
    ordered = sorted(records, key=lambda r: r.days_since_water, reverse=True)
    overdue = sum(1 for r in ordered if r.is_overdue())
    return {"summary": {"total": len(ordered), "overdue": overdue},
            "plants": [r.to_dict() for r in ordered]}

def load_records(path):
    """Read the input JSON and return a list of Plant objects."""
    return []  # TODO 1

def run(input_path, output_path, summary_path):
    report = build_report(load_records(input_path))
    # TODO 2: save report to output_path as JSON
    # TODO 3: write one line to summary_path
    return report


# --- Sample files for this page. Leave this part as it is. ---
Path("plants.json").write_text(json.dumps({"home": "Apartment 4", "plants": [
    {"name": "Fern", "days_since_water": 5, "water_every": 3},
    {"name": "Cactus", "days_since_water": 4, "water_every": 21},
    {"name": "Ivy", "days_since_water": 9, "water_every": 7}]}))
for old in ("report.json", "summary.txt"):
    Path(old).unlink(missing_ok=True)

run("plants.json", "report.json", "summary.txt")
for name in ("summary.txt", "report.json"):
    print("---", name)
    print(Path(name).read_text() if Path(name).exists() else "(not written yet)")
`,
        solution: String.raw`import json
from pathlib import Path

class Plant:
    def __init__(self, name, days_since_water, water_every):
        self.name = name
        self.days_since_water = days_since_water
        self.water_every = water_every

    def is_overdue(self):
        return self.days_since_water > self.water_every

    def to_dict(self):
        return {"name": self.name, "days_since_water": self.days_since_water, "overdue": self.is_overdue()}

def build_report(records):
    ordered = sorted(records, key=lambda r: r.days_since_water, reverse=True)
    overdue = sum(1 for r in ordered if r.is_overdue())
    return {"summary": {"total": len(ordered), "overdue": overdue},
            "plants": [r.to_dict() for r in ordered]}

def load_records(path):
    """Read the input JSON and return a list of Plant objects."""
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    return [Plant(r["name"], r["days_since_water"], r["water_every"]) for r in data["plants"]]

def run(input_path, output_path, summary_path):
    report = build_report(load_records(input_path))
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)
    counts = report["summary"]
    with open(summary_path, "w", encoding="utf-8") as f:
        f.write(f"Overdue plants: {counts['overdue']} of {counts['total']}\n")
    return report


# --- Sample files for this page. Leave this part as it is. ---
Path("plants.json").write_text(json.dumps({"home": "Apartment 4", "plants": [
    {"name": "Fern", "days_since_water": 5, "water_every": 3},
    {"name": "Cactus", "days_since_water": 4, "water_every": 21},
    {"name": "Ivy", "days_since_water": 9, "water_every": 7}]}))
for old in ("report.json", "summary.txt"):
    Path(old).unlink(missing_ok=True)

run("plants.json", "report.json", "summary.txt")
for name in ("summary.txt", "report.json"):
    print("---", name)
    print(Path(name).read_text() if Path(name).exists() else "(not written yet)")
`,
        expected: `--- summary.txt
Overdue plants: 2 of 3

--- report.json
{
  "summary": {
    "total": 3,
    "overdue": 2
  },
  "plants": [
    {
      "name": "Ivy",
      "days_since_water": 9,
      "overdue": true
    },
    {
      "name": "Fern",
      "days_since_water": 5,
      "overdue": true
    },
    {
      "name": "Cactus",
      "days_since_water": 4,
      "overdue": false
    }
  ]
}`,
        tests: String.raw`
import json as _json
from pathlib import Path as _P
_P("check_in.json").write_text(_json.dumps({"home": "Test", "plants": [
    {"name": "a", "days_since_water": 2, "water_every": 3}, {"name": "b", "days_since_water": 4, "water_every": 3},
    {"name": "c", "days_since_water": 30, "water_every": 21}, {"name": "d", "days_since_water": 1, "water_every": 7}]}))
for _o in ("check_out.json", "check_sum.txt"):
    _P(_o).unlink(missing_ok=True)
_recs = load_records("check_in.json")
assert _recs, "load_records() returns no records yet. Open the file at 'path', use json.load(), then go through data['plants']."
assert all(isinstance(x, Plant) for x in _recs), "load_records() should return Plant objects, not plain dictionaries."
assert [x.name for x in _recs] == ["a", "b", "c", "d"], "load_records() should read the file given in 'path', not a fixed file name."
run("check_in.json", "check_out.json", "check_sum.txt")
assert _P("check_out.json").exists(), "run() did not write the JSON report. Use output_path, not a fixed file name."
_t = _P("check_out.json").read_text()
try:
    _d = _json.loads(_t)
except ValueError:
    raise AssertionError("The report file is not valid JSON. Use json.dump(report, f, indent=2), not str(report).")
assert isinstance(_d, dict) and _d.get("summary") == {"total": 4, "overdue": 2}, "The saved report should be the whole dictionary from build_report()."
assert "\n  " in _t, "Add indent=2 so that people can read the report."
assert _P("check_sum.txt").exists(), "run() did not write the text summary. Use summary_path."
assert _P("check_sum.txt").read_text().strip() == "Overdue plants: 2 of 4", "For the test data the summary should be 'Overdue plants: 2 of 4'. You wrote: " + _P("check_sum.txt").read_text().strip()
`,
      },
    }],
  },

  // ===================================================
  // 7 CLI
  // ===================================================
  {
    key: 'cli', label: 'CLI', part: 'B', quizTotal: 2,
    briefing: 'It runs with fixed file names. Now let other people choose the files, and make sure that a typing mistake does not crash the tool.',
    render: function () {
      return panel('blue', 'argparse: Let the User Choose the Files',
        '<p>Add this only after the pipeline works. It replaces the fixed file names.</p>' +
        code('python', String.raw`parser = argparse.ArgumentParser(description="Sort security events by risk and flag the critical ones.")
parser.add_argument("--input", required=True, help="input JSON file")
parser.add_argument("--output", required=True, help="output JSON report")
parser.add_argument("--summary", default="summary.txt", help="plain-text summary file")
args = parser.parse_args()

records = load_records(args.input)`) +
        everyday('the arguments are the same for the library tool. Only the description changes: "Sort library checkouts by days out and flag the overdue ones."') +
        cards([
          ['Everything arrives as text', '<code>--min-score 40</code> gives you <code>"40"</code>, a string. Add <code>type=int</code> when you need a number.'],
          ['Dashes become underscores', '<code>--min-score</code> in the terminal is <code>args.min_score</code> in Python.'],
          ['--help is free', 'argparse builds it from your <code>description</code> and <code>help</code> texts. The rubric asks for usage help, so write them well.'],
        ])) +
      panel('red', 'Expected Errors Should Not Crash',
        '<p>Users mistype file names. Files get damaged. Catch the errors you <em>expect</em>, say what is wrong in plain words, and stop.</p>' +
        code('python', String.raw`logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
try:
    records = load_records(args.input)
except FileNotFoundError:
    logging.error("Cannot find input file: %s", args.input)
    return 1
except json.JSONDecodeError as e:
    logging.error("Input file is not valid JSON: %s", e)
    return 1
except KeyError as e:
    logging.error("Input is missing the field %s", e)
    return 1`) +
        '<div class="danger-box"><strong>Avoid a bare</strong> <code>except: pass</code>. It hides every mistake, including your own typos, and you get an empty report with no explanation.</div>' +
        p('Returning <code>1</code> means "it failed" and <code>0</code> means "it worked". With <code>sys.exit(main())</code>, the terminal can see that number too. Logging or printed messages both meet the Week 7 requirement. Week 8 asks for the <code>logging</code> module.')) +
      quiz(7, 'Command Line Check', [
        ['A user types the wrong file name. What should your tool do?', 2, ['Show the full traceback, so they can debug it', 'Write an empty report and say nothing', 'Print a clear message with the file name, and stop', 'Create a new file with that name']],
        ['<code>--min-score 40</code> fails with <code>\'&gt;=\' not supported between instances of \'int\' and \'str\'</code>. What is the fix?', 0, ['Add <code>type=int</code> to that argument', 'Write <code>--min-score "40"</code> in the terminal', 'Change the scores in the JSON to text', 'Rename the argument to <code>--min_score</code>']],
      ]);
    },
    challenges: [{
      id: 'w7b2', title: 'Repair the command line',
      security: {
        scenario: 'This version of the Patch Reminder lists hosts that were last patched at least <code>--min-days</code> days ago. It works with the default, but it crashes as soon as someone uses it for real. On this page, <code>main()</code> gets its arguments as a list, because there is no terminal here.',
        task: 'Fix <strong>three</strong> problems. 1) <code>--min-days 30</code> crashes. 2) A file that does not exist crashes: print <code>ERROR: Cannot find input file: nope.json</code> (with the real name) and return <code>1</code>. 3) A record with a missing field crashes: print <code>ERROR: Input is missing the field \'days_since_patch\'</code> and return <code>1</code>.',
        hint: '1) Add <code>type=int</code> to <code>--min-days</code>. 2) and 3) Put the lines that read and filter the records inside <code>try:</code>, then add <code>except FileNotFoundError:</code> and <code>except KeyError as e:</code>. Printing <code>{e}</code> for a KeyError already includes the quotes.',
        starter: String.raw`import argparse
import json
from pathlib import Path

def main(argv):
    parser = argparse.ArgumentParser(description="List hosts that need patches.")
    parser.add_argument("--input", required=True, help="input JSON file")
    parser.add_argument("--min-days", default=0, help="only show hosts at or above this many days")
    args = parser.parse_args(argv)

    with open(args.input, encoding="utf-8") as f:
        records = json.load(f)["hosts"]
    shown = [r for r in records if r["days_since_patch"] >= args.min_days]

    for r in shown:
        print(r["name"], r["days_since_patch"])
    print(f"{len(shown)} of {len(records)} hosts shown")
    return 0


# --- Sample files for this page. Leave this part as it is. ---
Path("hosts.json").write_text(json.dumps({"hosts": [
    {"name": "web-01", "days_since_patch": 45},
    {"name": "lab-07", "days_since_patch": 20},
    {"name": "db-01", "days_since_patch": 30}]}))
Path("broken.json").write_text(json.dumps({"hosts": [{"name": "web-01"}]}))

print("exit code", main(["--input", "hosts.json", "--min-days", "30"]))
print("exit code", main(["--input", "nope.json"]))
print("exit code", main(["--input", "broken.json"]))
`,
        solution: String.raw`import argparse
import json
from pathlib import Path

def main(argv):
    parser = argparse.ArgumentParser(description="List hosts that need patches.")
    parser.add_argument("--input", required=True, help="input JSON file")
    parser.add_argument("--min-days", type=int, default=0, help="only show hosts at or above this many days")
    args = parser.parse_args(argv)

    try:
        with open(args.input, encoding="utf-8") as f:
            records = json.load(f)["hosts"]
        shown = [r for r in records if r["days_since_patch"] >= args.min_days]
    except FileNotFoundError:
        print(f"ERROR: Cannot find input file: {args.input}")
        return 1
    except KeyError as e:
        print(f"ERROR: Input is missing the field {e}")
        return 1

    for r in shown:
        print(r["name"], r["days_since_patch"])
    print(f"{len(shown)} of {len(records)} hosts shown")
    return 0


# --- Sample files for this page. Leave this part as it is. ---
Path("hosts.json").write_text(json.dumps({"hosts": [
    {"name": "web-01", "days_since_patch": 45},
    {"name": "lab-07", "days_since_patch": 20},
    {"name": "db-01", "days_since_patch": 30}]}))
Path("broken.json").write_text(json.dumps({"hosts": [{"name": "web-01"}]}))

print("exit code", main(["--input", "hosts.json", "--min-days", "30"]))
print("exit code", main(["--input", "nope.json"]))
print("exit code", main(["--input", "broken.json"]))
`,
        expected: `web-01 45
db-01 30
2 of 3 hosts shown
exit code 0
ERROR: Cannot find input file: nope.json
exit code 1
ERROR: Input is missing the field 'days_since_patch'
exit code 1`,
        tests: String.raw`
import io as _io, json as _json, contextlib as _c
from pathlib import Path as _P
def _go(argv, what):
    b = _io.StringIO()
    try:
        with _c.redirect_stdout(b):
            rc = main(argv)
    except (Exception, SystemExit) as e:
        raise AssertionError(what + " still crashes with " + type(e).__name__ + ".")
    return rc, b.getvalue()
_P("check_a.json").write_text(_json.dumps({"hosts": [{"name": "p", "days_since_patch": 9}, {"name": "q", "days_since_patch": 100}]}))
_P("check_b.json").write_text(_json.dumps({"hosts": [{"name": "p", "days_since_patch": 9}, {"name": "q"}]}))
_P("missing_file.json").unlink(missing_ok=True)
_rc, _o = _go(["--input", "check_a.json", "--min-days", "10"], "--min-days 10")
assert "q 100" in _o and "p 9" not in _o and "1 of 2 hosts shown" in _o, "With --min-days 10, a host at 100 days should be shown and one at 9 days should not. Compare numbers, not text."
assert _rc == 0, "Return 0 when everything worked."
_rc, _o = _go(["--input", "check_a.json"], "Running without --min-days")
assert "2 of 2 hosts shown" in _o, "Without --min-days, every host should be shown. Keep the default at 0."
_rc, _o = _go(["--input", "missing_file.json"], "A file that does not exist")
assert "ERROR: Cannot find input file: missing_file.json" in _o, "For a missing file, print 'ERROR: Cannot find input file: ' and the name from args.input."
assert _rc == 1, "Return 1 after the missing-file message."
_rc, _o = _go(["--input", "check_b.json"], "A record with a missing field")
assert "ERROR: Input is missing the field 'days_since_patch'" in _o, "For a KeyError, print: ERROR: Input is missing the field 'days_since_patch'"
assert _rc == 1, "Return 1 after the missing-field message."
assert STDOUT.count("exit code") == 3, "main() works. Now keep the three calls at the bottom."
`,
      },
      everyday: {
        scenario: 'This version of the Watering Reminder lists plants that were last watered at least <code>--min-days</code> days ago. It works with the default, but it crashes as soon as someone uses it for real. On this page, <code>main()</code> gets its arguments as a list, because there is no terminal here.',
        task: 'Fix <strong>three</strong> problems. 1) <code>--min-days 5</code> crashes. 2) A file that does not exist crashes: print <code>ERROR: Cannot find input file: nope.json</code> (with the real name) and return <code>1</code>. 3) A record with a missing field crashes: print <code>ERROR: Input is missing the field \'days_since_water\'</code> and return <code>1</code>.',
        hint: '1) Add <code>type=int</code> to <code>--min-days</code>. 2) and 3) Put the lines that read and filter the records inside <code>try:</code>, then add <code>except FileNotFoundError:</code> and <code>except KeyError as e:</code>. Printing <code>{e}</code> for a KeyError already includes the quotes.',
        starter: String.raw`import argparse
import json
from pathlib import Path

def main(argv):
    parser = argparse.ArgumentParser(description="List plants that need water.")
    parser.add_argument("--input", required=True, help="input JSON file")
    parser.add_argument("--min-days", default=0, help="only show plants at or above this many days")
    args = parser.parse_args(argv)

    with open(args.input, encoding="utf-8") as f:
        records = json.load(f)["plants"]
    shown = [r for r in records if r["days_since_water"] >= args.min_days]

    for r in shown:
        print(r["name"], r["days_since_water"])
    print(f"{len(shown)} of {len(records)} plants shown")
    return 0


# --- Sample files for this page. Leave this part as it is. ---
Path("plants.json").write_text(json.dumps({"plants": [
    {"name": "Fern", "days_since_water": 5},
    {"name": "Cactus", "days_since_water": 4},
    {"name": "Ivy", "days_since_water": 9}]}))
Path("broken.json").write_text(json.dumps({"plants": [{"name": "Fern"}]}))

print("exit code", main(["--input", "plants.json", "--min-days", "5"]))
print("exit code", main(["--input", "nope.json"]))
print("exit code", main(["--input", "broken.json"]))
`,
        solution: String.raw`import argparse
import json
from pathlib import Path

def main(argv):
    parser = argparse.ArgumentParser(description="List plants that need water.")
    parser.add_argument("--input", required=True, help="input JSON file")
    parser.add_argument("--min-days", type=int, default=0, help="only show plants at or above this many days")
    args = parser.parse_args(argv)

    try:
        with open(args.input, encoding="utf-8") as f:
            records = json.load(f)["plants"]
        shown = [r for r in records if r["days_since_water"] >= args.min_days]
    except FileNotFoundError:
        print(f"ERROR: Cannot find input file: {args.input}")
        return 1
    except KeyError as e:
        print(f"ERROR: Input is missing the field {e}")
        return 1

    for r in shown:
        print(r["name"], r["days_since_water"])
    print(f"{len(shown)} of {len(records)} plants shown")
    return 0


# --- Sample files for this page. Leave this part as it is. ---
Path("plants.json").write_text(json.dumps({"plants": [
    {"name": "Fern", "days_since_water": 5},
    {"name": "Cactus", "days_since_water": 4},
    {"name": "Ivy", "days_since_water": 9}]}))
Path("broken.json").write_text(json.dumps({"plants": [{"name": "Fern"}]}))

print("exit code", main(["--input", "plants.json", "--min-days", "5"]))
print("exit code", main(["--input", "nope.json"]))
print("exit code", main(["--input", "broken.json"]))
`,
        expected: `Fern 5
Ivy 9
2 of 3 plants shown
exit code 0
ERROR: Cannot find input file: nope.json
exit code 1
ERROR: Input is missing the field 'days_since_water'
exit code 1`,
        tests: String.raw`
import io as _io, json as _json, contextlib as _c
from pathlib import Path as _P
def _go(argv, what):
    b = _io.StringIO()
    try:
        with _c.redirect_stdout(b):
            rc = main(argv)
    except (Exception, SystemExit) as e:
        raise AssertionError(what + " still crashes with " + type(e).__name__ + ".")
    return rc, b.getvalue()
_P("check_a.json").write_text(_json.dumps({"plants": [{"name": "p", "days_since_water": 9}, {"name": "q", "days_since_water": 100}]}))
_P("check_b.json").write_text(_json.dumps({"plants": [{"name": "p", "days_since_water": 9}, {"name": "q"}]}))
_P("missing_file.json").unlink(missing_ok=True)
_rc, _o = _go(["--input", "check_a.json", "--min-days", "10"], "--min-days 10")
assert "q 100" in _o and "p 9" not in _o and "1 of 2 plants shown" in _o, "With --min-days 10, a plant at 100 days should be shown and one at 9 days should not. Compare numbers, not text."
assert _rc == 0, "Return 0 when everything worked."
_rc, _o = _go(["--input", "check_a.json"], "Running without --min-days")
assert "2 of 2 plants shown" in _o, "Without --min-days, every plant should be shown. Keep the default at 0."
_rc, _o = _go(["--input", "missing_file.json"], "A file that does not exist")
assert "ERROR: Cannot find input file: missing_file.json" in _o, "For a missing file, print 'ERROR: Cannot find input file: ' and the name from args.input."
assert _rc == 1, "Return 1 after the missing-file message."
_rc, _o = _go(["--input", "check_b.json"], "A record with a missing field")
assert "ERROR: Input is missing the field 'days_since_water'" in _o, "For a KeyError, print: ERROR: Input is missing the field 'days_since_water'"
assert _rc == 1, "Return 1 after the missing-field message."
assert STDOUT.count("exit code") == 3, "main() works. Now keep the three calls at the bottom."
`,
      },
    }],
  },

  // ===================================================
  // 8 REVIEW (AI code, README, checkpoint)
  // ===================================================
  {
    key: 'review', label: 'REVIEW', part: 'B', quizTotal: 2,
    briefing: 'An AI assistant just handed you code that looks perfect. Trust it as much as you trust a stranger: read it, run it, check it.',
    render: function () {
      return panel('blue', 'Review Code You Did Not Write',
        '<p>AI tools can save you hours this week. They also write confident code for data you do not have. Before you keep any of it, ask four questions:</p>' +
        cards([
          ['Do the fields match?', 'Compare every key in the code with your JSON file. An invented field name is one of the most common mistakes.'],
          ['Is the rule yours?', 'Check the limits. Is it "more than 30" or "30 or more"? Your proposal decides, not the AI.'],
          ['Is the answer right?', 'Run it on your sample data and compare with the report you made by hand. "It did not crash" is not a check.'],
          ['Can you explain it?', 'If you cannot explain every line, do not submit it. You may be asked to explain it in your demo.'],
        ])) +
      panel('', 'Write It Down the Same Day',
        code('markdown', String.raw`### Session 1: Feb 26, group overdue hosts by owner
**Prompt:** Write a function that groups overdue hosts by owner
**AI response, in short:** A loop that builds a dictionary
**My action:** Modified
**Why:** It used a field name that is not in my JSON
**How I checked it:** Ran it on my sample file, compared with my hand count`) +
        everyday('the same entry works for "group overdue plants by room". The log format does not change.') +
        p('Your <strong>checkpoint write-up</strong> (1 page) answers four questions: <strong>What Works</strong>, <strong>What\'s Missing</strong>, <strong>Changes from Proposal</strong>, <strong>AI Usage</strong>. An honest "this still crashes when..." does not cost points. It becomes your to-do list for Week 8.') +
        p('Your basic <strong>README</strong> needs a title, a one-line description, how to run it, and one example command. Copy that command out of the README and run it. If it fails, fix the README.')) +
      quiz(8, 'Review Check', [
        ['Which entry shows that AI code was really checked?', 1, ['"The code looked professional, so I accepted it"', '"Ran it on my 12 records. It found 4, the same number I counted by hand"', '"The AI said that it had tested the code"', '"It ran without an error message"']],
        ['Your proposal promised a filter that you did not finish. What goes in the checkpoint write-up?', 3, ['Nothing, and hope that nobody notices', 'A new version of the proposal without the filter', 'That it works, because you will finish it on Monday', 'The filter under What\'s Missing, with your plan for Week 8']],
      ]);
    },
    challenges: [{
      id: 'w7b3', title: 'Review the AI\'s code',
      security: {
        scenario: 'You asked an AI assistant: "Write a function that groups my overdue hosts by owner." It gave you the code below and said that it was ready to use. It has <strong>three</strong> mistakes. A host is overdue when <code>days_since_patch</code> is <strong>more than</strong> <code>patch_every</code>.',
        task: 'Repair <code>overdue_by_owner(records)</code>. It should return a dictionary: each owner who has overdue hosts, with a <strong>list</strong> of the names of those hosts, in the order of the data. Owners with nothing overdue are not in the result.',
        hint: 'Compare the field names in the function with the data. Then look at mail-01, which is at 14 of 14 days: is it overdue? Finally, Ops has two overdue hosts: what happens to the first when the second is stored? <code>groups.setdefault(owner, []).append(name)</code> keeps both.',
        starter: String.raw`hosts = [
    {"name": "web-01", "owner": "Ops", "days_since_patch": 45, "patch_every": 30},
    {"name": "mail-01", "owner": "Support", "days_since_patch": 14, "patch_every": 14},
    {"name": "db-01", "owner": "Data", "days_since_patch": 62, "patch_every": 30},
    {"name": "vpn-01", "owner": "Ops", "days_since_patch": 33, "patch_every": 30},
]

# AI-generated: "groups overdue hosts by owner"
def overdue_by_owner(records):
    groups = {}
    for r in records:
        if r["last_patch_days"] >= r["patch_every"]:
            groups[r["owner"]] = [r["name"]]
    return groups

for owner, names in overdue_by_owner(hosts).items():
    print(f"{owner}: {', '.join(names)}")
`,
        solution: String.raw`hosts = [
    {"name": "web-01", "owner": "Ops", "days_since_patch": 45, "patch_every": 30},
    {"name": "mail-01", "owner": "Support", "days_since_patch": 14, "patch_every": 14},
    {"name": "db-01", "owner": "Data", "days_since_patch": 62, "patch_every": 30},
    {"name": "vpn-01", "owner": "Ops", "days_since_patch": 33, "patch_every": 30},
]

# AI-generated, then corrected: field name, comparison, and keeping every name
def overdue_by_owner(records):
    groups = {}
    for r in records:
        if r["days_since_patch"] > r["patch_every"]:
            groups.setdefault(r["owner"], []).append(r["name"])
    return groups

for owner, names in overdue_by_owner(hosts).items():
    print(f"{owner}: {', '.join(names)}")
`,
        expected: `Ops: web-01, vpn-01
Data: db-01`,
        tests: String.raw`
_t = [{"name": "a", "owner": "X", "days_since_patch": 8, "patch_every": 7}, {"name": "b", "owner": "Y", "days_since_patch": 7, "patch_every": 7},
      {"name": "c", "owner": "X", "days_since_patch": 99, "patch_every": 60}, {"name": "d", "owner": "Z", "days_since_patch": 1, "patch_every": 7}]
_g = overdue_by_owner(_t)
assert isinstance(_g, dict), "overdue_by_owner() should return a dictionary."
_g = dict(_g)
assert "Y" not in _g, "A host at 7 of 7 days is not overdue yet. Check the comparison."
assert "Z" not in _g, "Owners with nothing overdue should not be in the result."
assert "X" in _g, "Owner X has two overdue hosts, but is not in your result."
assert isinstance(_g["X"], list), "Each value should be a list of names."
assert len(_g["X"]) == 2, "Owner X has two overdue hosts, but your list has " + str(len(_g["X"])) + ". Is the first name being replaced?"
assert _g == {"X": ["a", "c"]}, "For the test data the answer should be {'X': ['a', 'c']}. You returned " + str(_g) + "."
assert "Ops: web-01, vpn-01" in STDOUT, "The function works. Now keep the loop that prints the groups."
`,
      },
      everyday: {
        scenario: 'You asked an AI assistant: "Write a function that groups my overdue plants by room." It gave you the code below and said that it was ready to use. It has <strong>three</strong> mistakes. A plant is overdue when <code>days_since_water</code> is <strong>more than</strong> <code>water_every</code>.',
        task: 'Repair <code>overdue_by_room(records)</code>. It should return a dictionary: each room that has overdue plants, with a <strong>list</strong> of the names of those plants, in the order of the data. Rooms with nothing overdue are not in the result.',
        hint: 'Compare the field names in the function with the data. Then look at Ivy, which is at 7 of 7 days: is it overdue? Finally, the Kitchen has two overdue plants: what happens to the first when the second is stored? <code>groups.setdefault(room, []).append(name)</code> keeps both.',
        starter: String.raw`plants = [
    {"name": "Fern", "room": "Kitchen", "days_since_water": 5, "water_every": 3},
    {"name": "Ivy", "room": "Hallway", "days_since_water": 7, "water_every": 7},
    {"name": "Cactus", "room": "Office", "days_since_water": 30, "water_every": 21},
    {"name": "Basil", "room": "Kitchen", "days_since_water": 4, "water_every": 2},
]

# AI-generated: "groups overdue plants by room"
def overdue_by_room(records):
    groups = {}
    for r in records:
        if r["last_water_days"] >= r["water_every"]:
            groups[r["room"]] = [r["name"]]
    return groups

for room, names in overdue_by_room(plants).items():
    print(f"{room}: {', '.join(names)}")
`,
        solution: String.raw`plants = [
    {"name": "Fern", "room": "Kitchen", "days_since_water": 5, "water_every": 3},
    {"name": "Ivy", "room": "Hallway", "days_since_water": 7, "water_every": 7},
    {"name": "Cactus", "room": "Office", "days_since_water": 30, "water_every": 21},
    {"name": "Basil", "room": "Kitchen", "days_since_water": 4, "water_every": 2},
]

# AI-generated, then corrected: field name, comparison, and keeping every name
def overdue_by_room(records):
    groups = {}
    for r in records:
        if r["days_since_water"] > r["water_every"]:
            groups.setdefault(r["room"], []).append(r["name"])
    return groups

for room, names in overdue_by_room(plants).items():
    print(f"{room}: {', '.join(names)}")
`,
        expected: `Kitchen: Fern, Basil
Office: Cactus`,
        tests: String.raw`
_t = [{"name": "a", "room": "X", "days_since_water": 8, "water_every": 7}, {"name": "b", "room": "Y", "days_since_water": 7, "water_every": 7},
      {"name": "c", "room": "X", "days_since_water": 40, "water_every": 21}, {"name": "d", "room": "Z", "days_since_water": 1, "water_every": 7}]
_g = overdue_by_room(_t)
assert isinstance(_g, dict), "overdue_by_room() should return a dictionary."
_g = dict(_g)
assert "Y" not in _g, "A plant at 7 of 7 days is not overdue yet. Check the comparison."
assert "Z" not in _g, "Rooms with nothing overdue should not be in the result."
assert "X" in _g, "Room X has two overdue plants, but is not in your result."
assert isinstance(_g["X"], list), "Each value should be a list of names."
assert len(_g["X"]) == 2, "Room X has two overdue plants, but your list has " + str(len(_g["X"])) + ". Is the first name being replaced?"
assert _g == {"X": ["a", "c"]}, "For the test data the answer should be {'X': ['a', 'c']}. You returned " + str(_g) + "."
assert "Kitchen: Fern, Basil" in STDOUT, "The function works. Now keep the loop that prints the groups."
`,
      },
    }],
  },

  // ===================================================
  // 9 FINAL CHECK
  // ===================================================
  {
    key: 'final', label: 'FINAL', part: 'A + B', quizTotal: 4,
    briefing: 'Last stop. Four questions, then one package. Submit something that runs.',
    render: function () {
      return panel('', 'What to Submit',
        '<p>One submission in Brightspace for both parts, by <strong>Sunday, February 28, 11:59 pm Central</strong>. 45 points. Brightspace Grades shows some items on a larger scale. Your percentage stays the same: 40 out of 45 here appears as 80 out of 90 in Grades.</p>' +
        '<div class="concept-grid"><div class="concept-card"><h3>1. One PDF</h3><p><code>CVNP2646_W7_LASTNAME_FIRSTNAME.pdf</code></p>' +
        '<ul style="margin:10px 0 0 20px;"><li>Proposal, 1-2 pages, with your class sketch</li><li>Exactly three must-haves, at most two nice-to-haves</li><li>Day-by-day timeline to March 5</li><li>Checkpoint write-up, 1 page, all four sections</li><li>Your GitHub repository link at the top of page 1</li></ul></div>' +
        '<div class="concept-card"><h3>2. Your repository</h3><p>On GitHub, set to Public. A ZIP is accepted this week only if GitHub is giving you trouble. You need the link by Wednesday, March 3.</p>' +
        '<ul style="margin:10px 0 0 20px;"><li>Source code that runs with the exact command in the README</li><li>Sample input JSON, and the output JSON your tool wrote</li><li>At least one class that does real work</li><li>A missing file gives a clear message, not a crash</li><li>Logging or printed messages show progress</li><li><code>README.md</code> and <code>AI_USAGE.md</code></li></ul></div></div>' +
        p('No video and no quiz this week. If your design changed while you were building, leave the proposal as you wrote it on Wednesday and explain the change in the checkpoint.') +
        tip('Do not submit one of the sample projects, or the reminder tool from these missions, as your capstone. Your class, data and rules must be your own.')) +
      panel('blue', 'Head Start on Week 8',
        '<p>Week 8 work starts Monday, March 1 and everything is due <strong>Friday, March 5</strong>. Install pytest now with <code>python -m pip install pytest</code>, and write down the values right at your limits. They are your first tests. Your repository link goes into GitHub Links and Peer Review by Wednesday, March 3.</p><p>Peer review is graded separately from the capstone: 100 points, the whole Discussions part of your grade (11%). 20 points for posting your repo link by Wednesday, March 3; 40 points for each of two reviews by Friday, March 5.</p>') +
      quiz(9, 'Final Check', [
        ['Which feature list fits the assignment?', 2, ['Eight must-haves, so that there is plenty to grade', 'One must-have and five nice-to-haves', 'Three must-haves and one nice-to-have', 'Three must-haves that need a live API']],
        ['You added a nice-to-have on Saturday, and now the main report is wrong. What is the best move?', 0, ['Go back to the last working commit and submit that version', 'Submit the broken version, because it has more features', 'Delete the sample data so the problem does not show', 'Edit <code>report.json</code> by hand and submit it']],
        ['Which command is a good last test before you submit?', 3, ['The one that you remember from Thursday', '<code>python --version</code>', '<code>git init</code>', 'The one in your README, copied and pasted']],
        ['The input file has a record with no <code>days_out</code>. Which result is right for this MVP?', 1, ['A traceback that is 20 lines long', 'A message that names the missing field, then the tool stops', 'A report that leaves the record out and does not say so', 'The tool guesses a value']],
      ]);
    },
  },
  ];

  return {
    number: 7,
    operation: 'OPERATION: BLUEPRINT TO BUILD',
    opens: 'MON FEB 22, 2027',
    due: 'SUN FEB 28, 2027, 11:59 PM CENTRAL',
    completeText: 'Blueprint approved, tools ready. Finish the proposal by Wednesday, keep the build small, and submit one package by Sunday, February 28, 11:59 pm Central. See you in Week 8.',
    missions: missions,
  };
})();
