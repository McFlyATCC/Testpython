/* Week 8 missions: Capstone Hardening and Final Package (Spring 2027).
 * Format: see the comment at the top of ../shared/engine.js */

// ----- small markup helpers (names start with w8 so they cannot clash with the engine) -----
function w8Code(lang, src) {
  const colored = escapeHtml(src).replace(
    /(#[^\n]*)|("""[\s\S]*?"""|"[^"\n]*"|'[^'\n]*')|\b(def|class|return|if|elif|else|for|while|in|not|and|or|is|None|True|False|import|from|as|with|try|except|raise|assert|pass|continue)\b/g,
    function (all, comment, str, word) {
      if (comment) return '<span class="cm">' + comment + '</span>';
      if (lang !== 'python') return all;
      if (str) return '<span class="str">' + str + '</span>';
      return '<span class="kw">' + word + '</span>';
    });
  return '<div class="code-block"><span class="code-lang-tag">' + lang + '</span>' +
    '<button class="copy-btn" onclick="copyCode(this)">COPY</button><pre>' + colored + '</pre></div>';
}
function w8Panel(color, title, body) {
  return '<div class="panel"><div class="panel-accent ' + color + '"></div><div class="panel-title ' + color + '">' + title + '</div>' +
    body.replace(/<table>/g, '<div style="overflow-x:auto"><table>').replace(/<\/table>/g, '</table></div>') + '</div>'; // wide tables scroll on phones
}
function w8Question(mission, idx, text, options, correct) {
  return '<div class="quiz-question"><p><strong>Q' + (idx + 1) + ':</strong> ' + text + '</p><div class="quiz-options">' +
    options.map(function (o, i) {
      return '<button class="quiz-option" onclick="answerQuiz(' + mission + ', ' + idx + ', this, ' + (i === correct) + ')">' + o + '</button>';
    }).join('') + '</div></div>';
}
function w8Quiz(mission, title, questions) {
  return w8Panel('amber', title, questions.map(function (q, i) { return w8Question(mission, i, q[0], q[1], q[2]); }).join('') +
    '<div id="m' + mission + '-status" class="gate-status"></div>');
}
// Clickable cards; the quiz panel appears once all of them have been opened.
function w8Cards(key, cards) {
  return '<div class="concept-grid">' + cards.map(function (c, i) {
    return '<div class="concept-card" id="card-' + key + '-' + i + '" onclick="visitCard(\'' + key + '\', ' + i + ', ' + cards.length + ')">' +
      '<h3>' + c[0] + '</h3><p style="color:var(--blue-info); font-size:0.78em; letter-spacing:1px;">' + c[1] + '</p><p>' + c[2] + '</p></div>';
  }).join('') + '</div><div id="card-' + key + '-status" style="color:var(--text-dim); font-size:0.8em; margin-top:8px;">0 / ' + cards.length + ' cards reviewed</div>';
}
function w8AfterCards(key, html) { return '<div id="' + key + '-question-panel" style="display:none">' + html + '</div>'; }

const WEEK = {
  number: 8,
  operation: 'OPERATION: SHIP IT',
  opens: 'MON MAR 1, 2027 (EARLY ACCESS FEB 21)',
  due: 'FRI MAR 5, 2027, 11:59 PM CENTRAL',
  completeText: 'OPERATION: SHIP IT complete. You practiced every skill the final package needs. Now do it in your own repo: tests and hardening by Tuesday, repo link by Wednesday, everything submitted by Friday, March 5. Outstanding work, Analyst.',

  missions: [
    // =================================================== 00 ORIENT
    {
      key: 'ORIENT', label: 'ORIENT', part: 'A + B', quizTotal: 3,
      briefing: 'Last week of the course. Your MVP runs. In two days you make it trustworthy, then you show it to people. Five days, no weekend, no new features. Start here.',
      render() {
        return w8Panel('', 'From MVP to Finished Project', `
          <p>Your MVP runs. That was Week 7. Week 8 is about making it <strong>trustworthy</strong> and then <strong>showing it</strong>. A tool that only works in your environment is a prototype. A professional tool works for anyone who clones the repo, handles bad input gracefully, and proves it with tests.</p>
          <div class="concept-grid">
            <div class="concept-card"><h3>Part A: Testing &amp; Documentation (25 points)</h3>
              <p>At least 3 tests (normal, edge, invalid), input validation, clear error messages, the <code>logging</code> module, a complete README, and a clean checkout that works.</p></div>
            <div class="concept-card"><h3>Part B: Final Submission Package (65 points)</h3>
              <p>Final GitHub repository (30), a 3-5 minute demo video (15), <code>AI_USAGE.md</code> (10), and a reflection with four questions (10).</p></div>
          </div>
          <p>Keep the project you started in Week 7. The Security Track and the Everyday Track have the same requirements, points, and rubric. The sample tools in these missions are a <strong>Threat Log Triage</strong> tool and a <strong>Library Checkout Tracker</strong>. They are smaller than the Week 7 samples, so do not redesign your tool to match them. The switch at the top of the page changes the challenges.</p>`) +
        w8Panel('blue', 'Your Five Days', `
          <table><thead><tr><th>Day</th><th>Work</th><th>Done by 11:59 pm Central</th></tr></thead><tbody>
            <tr><td>Mon,&nbsp;Mar&nbsp;1</td><td>Part A: tests</td><td></td></tr>
            <tr><td>Tue,&nbsp;Mar&nbsp;2</td><td>Part A: validation, logging, README, clean checkout</td><td>Part A finished (your own checkpoint)</td></tr>
            <tr><td>Wed,&nbsp;Mar&nbsp;3</td><td>Part B: post repo link, record demo</td><td><strong>Repo link posted</strong> in GitHub Links and Peer Review</td></tr>
            <tr><td>Thu,&nbsp;Mar&nbsp;4</td><td>Part B: peer reviews, AI log, reflection</td><td></td></tr>
            <tr><td><strong>Fri,&nbsp;Mar&nbsp;5</strong></td><td>Peer fixes, last check, submit</td><td><strong>One package, two peer reviews, Final Quiz</strong></td></tr>
          </tbody></table>
          <div class="hint-box"><strong>There is no weekend after this deadline.</strong> Friday, March 5 is the last day of the course. If something breaks, message your instructor by Thursday.</div>
          <p>Peer review is graded separately from the capstone: 100 points, the whole Discussions part of your grade (11%). 20 points for posting your repo link by Wednesday, March 3; 40 points for each of two reviews by Friday, March 5.</p>`) +
        w8Panel('red', 'What Week 8 Is NOT', `
          <ul class="list">
            <li><strong>NOT adding features.</strong> New features without tests make the project harder to defend, not better.</li>
            <li><strong>NOT writing tests that only pass on your machine.</strong> Hard-coded absolute paths break the clean checkout.</li>
            <li><strong>NOT leaving debug <code>print()</code> calls in <code>src/</code>.</strong> The submitted code uses <code>logging</code>.</li>
          </ul>`) +
        w8Quiz(0, 'Orientation Check: 3 Questions', [
          ['What is the goal of Part A this week?', [
            'Add the nice-to-have features you skipped in Week 7',
            'Turn the working MVP into a tested, validated, documented tool',
            'Rebuild the tool around a web framework',
            'Record the demo before the code changes again'], 1],
          ['What has to be done by Wednesday, March 3?', [
            'The final package is submitted',
            'Both peer reviews are posted',
            'The Final Quiz is finished',
            'Your repo link is posted in GitHub Links and Peer Review'], 3],
          ['It is Tuesday, and you think of a great new feature. What do you do with it?', [
            'Write it into the Future Improvements answer of your reflection',
            'Build it tonight and test it on Thursday',
            'List it in the README so the project looks bigger',
            'Ask AI to add it, since that is fast'], 0],
        ]);
      },
    },

    // =================================================== 01 TESTS (Part A)
    {
      key: 'TESTS', label: 'TESTS', part: 'A', quizTotal: 3,
      briefing: 'Good tests are not random. They target the parts of your tool where bugs matter most. Three categories: normal, edge, invalid. A test that passes when the code is broken is worse than no test at all.',
      render() {
        return w8Panel('blue', 'Decide What to Test First', `
          <p>Do not start by asking AI for twenty tests. Every capstone has one main promise: "I analyze X and produce Y." The tests for that promise come first: the loader, the core rule in your class, and the report builder. Open all four cards.</p>` +
          w8Cards('TESTS', [
            ['Test the Promise First', 'NORMAL CASE', 'Ask yourself: "If this test fails, does my tool produce wrong output?" If yes, write it first. Starting with the easy helpers gives false confidence.'],
            ['Boundary Cases Catch Real Bugs', 'EDGE CASE', 'If <code>is_critical()</code> means <code>&gt;= 80</code>, test 79 and 80. If a library book is overdue after more than 21 days, test 21 and 22. Bugs hide at the edges, not in the middle. An empty list is an edge case too.'],
            ['Bad Input Must Fail Clearly', 'INVALID INPUT', 'A missing file, broken JSON, a missing field. The test proves your code raises the <em>right</em> error with a <em>useful</em> message.'],
            ['AI for Ideas, You for Assertions', 'EFFECTIVE AI USE', 'Ask AI "What categories of tests should I write for this function?" Then write the exact expected values yourself. AI assertions are often too weak to catch a real bug.'],
          ])) +
        w8AfterCards('TESTS',
          w8Panel('', 'Tests That Mean Something', `
            <p>A test has three parts: setup, action, and an assertion with an <strong>exact expected value</strong>. In your repo you run these with <code>pytest</code>:</p>` +
            w8Code('python', String.raw`# tests/test_tool.py
import pytest

# WEAK: passes even when the count is wrong
def test_summary():
    assert summarize_events([]) is not None

# STRONG: the name says what it checks, the assertion is exact
def test_summary_counts_critical():
    events = [ThreatEvent("10.0.0.5", "login_failed", 25),
              ThreatEvent("203.0.113.42", "scan", 85)]
    assert summarize_events(events)["critical_count"] == 1

# INVALID INPUT: pytest.raises passes only if the error really happens
def test_missing_field_is_named():
    with pytest.raises(ValueError, match="event_type"):
        validate_event({"source_ip": "10.0.0.5", "risk_score": 72})`) + `
            <p>The Everyday version has the same shape: two checkouts, one of them out 30 days, and <code>overdue_count == 1</code>.</p>
            <p>Run <code>pytest -v</code> from the <strong>project root</strong>, not from inside <code>tests/</code>. pytest finds files named <code>test_*.py</code> and functions named <code>test_*</code>.</p>
            <div class="hint-box"><strong>Test your tests.</strong> Break your function on purpose and run pytest again. If everything still passes, the tests are not testing anything.</div>`) +
          w8Quiz(1, 'Testing Check: 3 Questions', [
            ['What is wrong with <code>assert result is not None</code>?', [
              'pytest does not support it',
              'It fails when the result is an empty list',
              'It passes even when the function returns a wrong value',
              'It only works inside a class'], 2],
            ['A book is overdue when <code>days_out &gt; 21</code>. Which pair of values tests the edge?', [
              '21 and 22', '20 and 21', '1 and 30', '0 and 21'], 0],
            ['Which tests does the Part A rubric ask for?', [
              '100% line coverage',
              'One test for every method in the project',
              'Ten or more tests of any kind',
              'At least 3 meaningful tests that cover normal, edge, and invalid input'], 3],
          ]));
      },
      challenges: [{
        id: 'w8a1', title: 'Write Three Tests That Catch Bugs',
        security: {
          scenario: 'You have the core rule and the validator of a security log tool. Both are correct today. You need tests that will complain if someone breaks them tomorrow.',
          task: 'Fill in the three test functions. <code>test_normal</code>: a score of 85 is critical, a score of 25 is not. <code>test_edge</code>: 80 is critical, 79 is not. <code>test_invalid</code>: a record without <code>event_type</code> raises <code>ValueError</code>, and the message names the field. Press RUN first: the starter already prints three PASSED lines, because an empty test always passes. That is the trap. The checker breaks the tool in several ways and your tests must notice each time.',
          hint: 'For the first two: <code>assert ThreatEvent("10.0.0.5", "scan", 85).is_critical() is True</code>. pytest is not available in this browser page, so <code>test_invalid</code> uses try / except / else: call the validator in <code>try</code>, check <code>str(e)</code> in <code>except ValueError as e</code>, and put <code>assert False, "no error was raised"</code> in <code>else</code>. In your own repo you would write <code>with pytest.raises(ValueError, match="event_type"):</code>.',
          starter: String.raw`class ThreatEvent:
    def __init__(self, source_ip, event_type, risk_score):
        self.source_ip = source_ip
        self.event_type = event_type
        self.risk_score = risk_score

    def is_critical(self):
        return self.risk_score >= 80


def validate_event(record):
    for field in ["source_ip", "event_type", "risk_score"]:
        if field not in record:
            raise ValueError(f"Missing required field: {field}")
    return True


# ---- your tests ----
def test_normal():
    pass  # 85 is critical, 25 is not


def test_edge():
    pass  # 80 is critical, 79 is not


def test_invalid():
    pass  # no event_type: ValueError that names the field


for test in [test_normal, test_edge, test_invalid]:
    test()
    print(test.__name__, "PASSED")`,
          solution: String.raw`class ThreatEvent:
    def __init__(self, source_ip, event_type, risk_score):
        self.source_ip = source_ip
        self.event_type = event_type
        self.risk_score = risk_score

    def is_critical(self):
        return self.risk_score >= 80


def validate_event(record):
    for field in ["source_ip", "event_type", "risk_score"]:
        if field not in record:
            raise ValueError(f"Missing required field: {field}")
    return True


# ---- your tests ----
def test_normal():
    assert ThreatEvent("10.0.0.5", "scan", 85).is_critical() is True
    assert ThreatEvent("10.0.0.5", "scan", 25).is_critical() is False


def test_edge():
    assert ThreatEvent("10.0.0.5", "scan", 80).is_critical() is True
    assert ThreatEvent("10.0.0.5", "scan", 79).is_critical() is False


def test_invalid():
    try:
        validate_event({"source_ip": "10.0.0.5", "risk_score": 72})
    except ValueError as e:
        assert "event_type" in str(e)
    else:
        assert False, "no error was raised"


for test in [test_normal, test_edge, test_invalid]:
    test()
    print(test.__name__, "PASSED")`,
          expected: String.raw`test_normal PASSED
test_edge PASSED
test_invalid PASSED`,
          tests: String.raw`class _Good:
    def __init__(self, source_ip, event_type, risk_score):
        self.source_ip, self.event_type, self.risk_score = source_ip, event_type, risk_score
    def is_critical(self):
        return self.risk_score >= 80

def _validate(record):
    for field in ["source_ip", "event_type", "risk_score"]:
        if field not in record:
            raise ValueError(f"Missing required field: {field}")
    return True

def _rule(fn):
    class Broken(_Good):
        def is_critical(self):
            return fn(self.risk_score)
    return Broken

def _vague(record):
    if len(record) < 3:
        raise ValueError("bad record")
    return True

def _run(name, cls=_Good, val=_validate):
    globals()["ThreatEvent"], globals()["validate_event"] = cls, val
    try:
        globals()[name]()
        return True
    except Exception:
        return False

for _n in ["test_normal", "test_edge", "test_invalid"]:
    assert callable(globals().get(_n)), f"Keep a function named {_n}."
    assert _run(_n), f"{_n} fails on the correct code. Check the expected values in it."
assert not _run("test_normal", _rule(lambda s: False)), "test_normal still passes when is_critical() always returns False. Assert that a score of 85 is critical."
assert not _run("test_normal", _rule(lambda s: True)), "test_normal still passes when is_critical() always returns True. Also assert that a score of 25 is not critical."
assert not _run("test_edge", _rule(lambda s: s > 80)), "test_edge missed a bug: someone changed >= 80 to > 80. Assert that a score of exactly 80 is critical."
assert not _run("test_edge", _rule(lambda s: s >= 79)), "test_edge missed a bug: the limit slipped to 79. Assert that 79 is not critical."
assert not _run("test_invalid", val=lambda r: True), "test_invalid still passes when the validator never raises. After the call, fail the test on purpose (use else: assert False)."
assert not _run("test_invalid", val=_vague), "test_invalid accepts a vague message. Assert that the text event_type is in str(e)."
globals()["ThreatEvent"], globals()["validate_event"] = _Good, _validate`,
        },
        everyday: {
          scenario: 'You have the core rule and the validator of a library checkout tool. Both are correct today. You need tests that will complain if someone breaks them tomorrow.',
          task: 'Fill in the three test functions. <code>test_normal</code>: a book out 30 days is overdue, a book out 5 days is not. <code>test_edge</code>: 22 days is overdue, 21 is not. <code>test_invalid</code>: a record without <code>borrower</code> raises <code>ValueError</code>, and the message names the field. Press RUN first: the starter already prints three PASSED lines, because an empty test always passes. That is the trap. The checker breaks the tool in several ways and your tests must notice each time.',
          hint: 'For the first two: <code>assert Checkout("Bread Basics", "Sam", 30).is_overdue() is True</code>. pytest is not available in this browser page, so <code>test_invalid</code> uses try / except / else: call the validator in <code>try</code>, check <code>str(e)</code> in <code>except ValueError as e</code>, and put <code>assert False, "no error was raised"</code> in <code>else</code>. In your own repo you would write <code>with pytest.raises(ValueError, match="borrower"):</code>.',
          starter: String.raw`class Checkout:
    def __init__(self, title, borrower, days_out):
        self.title = title
        self.borrower = borrower
        self.days_out = days_out

    def is_overdue(self):
        return self.days_out > 21


def validate_checkout(record):
    for field in ["title", "borrower", "days_out"]:
        if field not in record:
            raise ValueError(f"Missing required field: {field}")
    return True


# ---- your tests ----
def test_normal():
    pass  # 30 days is overdue, 5 days is not


def test_edge():
    pass  # 22 days is overdue, 21 is not


def test_invalid():
    pass  # no borrower: ValueError that names the field


for test in [test_normal, test_edge, test_invalid]:
    test()
    print(test.__name__, "PASSED")`,
          solution: String.raw`class Checkout:
    def __init__(self, title, borrower, days_out):
        self.title = title
        self.borrower = borrower
        self.days_out = days_out

    def is_overdue(self):
        return self.days_out > 21


def validate_checkout(record):
    for field in ["title", "borrower", "days_out"]:
        if field not in record:
            raise ValueError(f"Missing required field: {field}")
    return True


# ---- your tests ----
def test_normal():
    assert Checkout("Bread Basics", "Sam", 30).is_overdue() is True
    assert Checkout("Bread Basics", "Sam", 5).is_overdue() is False


def test_edge():
    assert Checkout("Bread Basics", "Sam", 22).is_overdue() is True
    assert Checkout("Bread Basics", "Sam", 21).is_overdue() is False


def test_invalid():
    try:
        validate_checkout({"title": "Bread Basics", "days_out": 12})
    except ValueError as e:
        assert "borrower" in str(e)
    else:
        assert False, "no error was raised"


for test in [test_normal, test_edge, test_invalid]:
    test()
    print(test.__name__, "PASSED")`,
          expected: String.raw`test_normal PASSED
test_edge PASSED
test_invalid PASSED`,
          tests: String.raw`class _Good:
    def __init__(self, title, borrower, days_out):
        self.title, self.borrower, self.days_out = title, borrower, days_out
    def is_overdue(self):
        return self.days_out > 21

def _validate(record):
    for field in ["title", "borrower", "days_out"]:
        if field not in record:
            raise ValueError(f"Missing required field: {field}")
    return True

def _rule(fn):
    class Broken(_Good):
        def is_overdue(self):
            return fn(self.days_out)
    return Broken

def _vague(record):
    if len(record) < 3:
        raise ValueError("bad record")
    return True

def _run(name, cls=_Good, val=_validate):
    globals()["Checkout"], globals()["validate_checkout"] = cls, val
    try:
        globals()[name]()
        return True
    except Exception:
        return False

for _n in ["test_normal", "test_edge", "test_invalid"]:
    assert callable(globals().get(_n)), f"Keep a function named {_n}."
    assert _run(_n), f"{_n} fails on the correct code. Check the expected values in it."
assert not _run("test_normal", _rule(lambda d: False)), "test_normal still passes when is_overdue() always returns False. Assert that 30 days is overdue."
assert not _run("test_normal", _rule(lambda d: True)), "test_normal still passes when is_overdue() always returns True. Also assert that 5 days is not overdue."
assert not _run("test_edge", _rule(lambda d: d >= 21)), "test_edge missed a bug: someone changed > 21 to >= 21. Assert that exactly 21 days is not overdue."
assert not _run("test_edge", _rule(lambda d: d > 22)), "test_edge missed a bug: the limit slipped to 22. Assert that 22 days is overdue."
assert not _run("test_invalid", val=lambda r: True), "test_invalid still passes when the validator never raises. After the call, fail the test on purpose (use else: assert False)."
assert not _run("test_invalid", val=_vague), "test_invalid accepts a vague message. Assert that the text borrower is in str(e)."
globals()["Checkout"], globals()["validate_checkout"] = _Good, _validate`,
        },
      }],
    },

    // =================================================== 02 VALIDATE (Part A)
    {
      key: 'VALIDATE', label: 'VALIDATE', part: 'A', quizTotal: 2,
      briefing: 'If your tool crashes on bad input, it is not ready. Validate where data enters. And never skip a bad record in silence: the user has to know what was dropped, and why.',
      render() {
        return w8Panel('blue', 'Validate at the Entry Point', `
          <p>Validation belongs in the loader or in one function the loader calls, such as <code>validate_event()</code> or <code>validate_checkout()</code>. It should not be scattered through the code. When it lives in one place, tests are easier to write and errors are easier to find.</p>
          <p>Every capstone handles these failures:</p>
          <table><thead><tr><th>Failure</th><th>Python raises</th><th>What the user should see</th></tr></thead><tbody>
            <tr><td>Missing file</td><td><code>FileNotFoundError</code></td><td>File not found: data/nope.json. Check the path and try again.</td></tr>
            <tr><td>Broken JSON</td><td><code>json.JSONDecodeError</code></td><td>Invalid JSON in data/broken.json (line 1): Expecting value</td></tr>
            <tr><td>Missing field or wrong type</td><td>your own <code>ValueError</code></td><td>Skipping event 3: Missing required field: event_type</td></tr>
          </tbody></table>
          <p>Everyday parallel for the last row: <code>Skipping checkout 3: Missing required field: borrower</code>.</p>`) +
        w8Panel('', 'Raise Low, Catch High', `
          <p>The functions raise exceptions with clear messages. <code>main()</code> catches them, shows the message, and stops. No traceback for the user.</p>` +
          w8Code('python', String.raw`def main():
    args = parse_args()
    try:
        events = load_events(args.input)
        write_report(summarize_events(events), args.output)
    except FileNotFoundError as e:
        logging.error(f"File not found: {e.filename}. Check the path and try again.")
        sys.exit(1)
    except ValueError as e:          # validation, and broken JSON from the loader
        logging.error(str(e))
        sys.exit(1)`) + `
          <div class="hint-box"><strong>Why <code>sys.exit(1)</code>?</strong> A non-zero exit code tells the shell, or a scheduled job, that the run failed. It works by raising <code>SystemExit</code>, so a test can check it with <code>pytest.raises(SystemExit)</code>.</div>`) +
        w8Panel('red', 'What NOT to Do', w8Code('python', String.raw`# WRONG 1: swallows every error, the tool looks like it succeeded
except Exception:
    pass

# WRONG 2: checks the type before checking that the field exists
if not isinstance(record["risk_score"], (int, float)):   # KeyError crash
    raise ValueError("risk_score must be a number")`) + `
          <p>Skipping one bad record and continuing is fine. Skipping it <strong>without saying so</strong> is not.</p>`) +
        w8Quiz(2, 'Validation Check: 2 Questions', [
          ['Where should input validation live?', [
            'In the loader, or in one validation function the loader calls',
            'In each class method, right where a field is first used',
            'In the pytest tests only',
            'In the README, so users know what to type'], 0],
          ['Why check for missing fields <em>before</em> you check types?', [
            'Python requires that order',
            'It makes the loop faster',
            'Otherwise a missing field crashes with a KeyError instead of your message',
            'Type checks only work on complete records'], 2],
        ]);
      },
      challenges: [{
        id: 'w8a2', title: 'Fix the Silent Loader',
        security: {
          scenario: 'A teammate hardened the event loader. It never crashes, and that is the problem: two of the five events vanish and nobody is told.',
          task: 'Read the code and repair three bugs. (1) <code>check_event</code> looks at the type before it knows the field exists. (2) <code>load_events</code> hides every error. Print <code>Skipping event N: reason</code> instead. (3) People count from 1, not 0. Keep returning the list of good events.',
          hint: 'Move the loop over <code>REQUIRED</code> to the top of <code>check_event</code>. Use <code>enumerate(records, start=1)</code>. Change the handler to <code>except ValueError as e:</code> and print the event number with <code>e</code>.',
          starter: String.raw`REQUIRED = ["source_ip", "event_type", "risk_score"]


def check_event(record):
    if not isinstance(record["risk_score"], (int, float)):
        raise ValueError("risk_score must be a number")
    for field in REQUIRED:
        if field not in record:
            raise ValueError(f"Missing required field: {field}")


def load_events(records):
    good = []
    for i, record in enumerate(records):
        try:
            check_event(record)
        except Exception:
            continue
        good.append(record)
    return good


records = [
    {"source_ip": "10.0.0.5", "event_type": "login_failed", "risk_score": 25},
    {"source_ip": "198.51.100.7", "event_type": "scan"},
    {"source_ip": "203.0.113.42", "event_type": "scan", "risk_score": 85},
    {"source_ip": "10.0.0.5", "event_type": "login_failed", "risk_score": "high"},
    {"source_ip": "203.0.113.42", "event_type": "login_failed", "risk_score": 80},
]
events = load_events(records)
print(f"Loaded {len(events)} valid events")`,
          solution: String.raw`REQUIRED = ["source_ip", "event_type", "risk_score"]


def check_event(record):
    for field in REQUIRED:
        if field not in record:
            raise ValueError(f"Missing required field: {field}")
    if not isinstance(record["risk_score"], (int, float)):
        raise ValueError("risk_score must be a number")


def load_events(records):
    good = []
    for i, record in enumerate(records, start=1):
        try:
            check_event(record)
        except ValueError as e:
            print(f"Skipping event {i}: {e}")
            continue
        good.append(record)
    return good


records = [
    {"source_ip": "10.0.0.5", "event_type": "login_failed", "risk_score": 25},
    {"source_ip": "198.51.100.7", "event_type": "scan"},
    {"source_ip": "203.0.113.42", "event_type": "scan", "risk_score": 85},
    {"source_ip": "10.0.0.5", "event_type": "login_failed", "risk_score": "high"},
    {"source_ip": "203.0.113.42", "event_type": "login_failed", "risk_score": 80},
]
events = load_events(records)
print(f"Loaded {len(events)} valid events")`,
          expected: String.raw`Skipping event 2: Missing required field: risk_score
Skipping event 4: risk_score must be a number
Loaded 3 valid events`,
          tests: String.raw`import io as _io, contextlib as _ctx

def _try(record):
    try:
        check_event(record)
    except ValueError as e:
        return str(e)
    except KeyError as e:
        raise AssertionError(f"check_event crashed with KeyError {e}. Check that every field exists before you look at its type.")
    return ""

assert "risk_score" in _try({"source_ip": "10.1.1.1", "event_type": "scan"}), "check_event must raise ValueError and name risk_score when it is missing."
assert "event_type" in _try({"source_ip": "10.1.1.1", "risk_score": 5}), "check_event must raise ValueError and name event_type when it is missing."
assert "number" in _try({"source_ip": "10.1.1.1", "event_type": "scan", "risk_score": "9"}), "A risk_score given as text must raise: risk_score must be a number."
_a = {"source_ip": "10.9.9.9", "event_type": "scan", "risk_score": 1}
_buf = _io.StringIO()
with _ctx.redirect_stdout(_buf):
    _good = load_events([{"event_type": "scan", "risk_score": 3}, _a, {"source_ip": "x", "event_type": "y", "risk_score": None}])
_seen = _buf.getvalue()
assert _good == [_a], "load_events must return a list with only the valid records."
assert "Skipping" in _seen, "load_events still hides the problem. Print a Skipping line for each bad record."
assert "event 1:" in _seen and "event 3:" in _seen, "The event numbers are off. Count from 1 with enumerate(records, start=1)."
assert "source_ip" in _seen, "Include the reason (the exception message) in the Skipping line."
assert "Skipping event 2: Missing required field: risk_score" in STDOUT, "Expected this line: Skipping event 2: Missing required field: risk_score"
assert "Loaded 3 valid events" in STDOUT, "Keep the last line that prints how many valid events were loaded."`,
        },
        everyday: {
          scenario: 'A teammate hardened the library checkout loader. It never crashes, and that is the problem: two of the five checkouts vanish and nobody is told.',
          task: 'Read the code and repair three bugs. (1) <code>check_checkout</code> looks at the type before it knows the field exists. (2) <code>load_checkouts</code> hides every error. Print <code>Skipping checkout N: reason</code> instead. (3) People count from 1, not 0. Keep returning the list of good checkouts.',
          hint: 'Move the loop over <code>REQUIRED</code> to the top of <code>check_checkout</code>. Use <code>enumerate(records, start=1)</code>. Change the handler to <code>except ValueError as e:</code> and print the checkout number with <code>e</code>.',
          starter: String.raw`REQUIRED = ["title", "borrower", "days_out"]


def check_checkout(record):
    if not isinstance(record["days_out"], (int, float)):
        raise ValueError("days_out must be a number")
    for field in REQUIRED:
        if field not in record:
            raise ValueError(f"Missing required field: {field}")


def load_checkouts(records):
    good = []
    for i, record in enumerate(records):
        try:
            check_checkout(record)
        except Exception:
            continue
        good.append(record)
    return good


records = [
    {"title": "Trail Maps of Minnesota", "borrower": "Ana", "days_out": 5},
    {"title": "Hockey Legends", "borrower": "Lee"},
    {"title": "Bread Basics", "borrower": "Sam", "days_out": 30},
    {"title": "Garden Planner", "borrower": "Ana", "days_out": "two weeks"},
    {"title": "Learn Guitar", "borrower": "Sam", "days_out": 22},
]
checkouts = load_checkouts(records)
print(f"Loaded {len(checkouts)} valid checkouts")`,
          solution: String.raw`REQUIRED = ["title", "borrower", "days_out"]


def check_checkout(record):
    for field in REQUIRED:
        if field not in record:
            raise ValueError(f"Missing required field: {field}")
    if not isinstance(record["days_out"], (int, float)):
        raise ValueError("days_out must be a number")


def load_checkouts(records):
    good = []
    for i, record in enumerate(records, start=1):
        try:
            check_checkout(record)
        except ValueError as e:
            print(f"Skipping checkout {i}: {e}")
            continue
        good.append(record)
    return good


records = [
    {"title": "Trail Maps of Minnesota", "borrower": "Ana", "days_out": 5},
    {"title": "Hockey Legends", "borrower": "Lee"},
    {"title": "Bread Basics", "borrower": "Sam", "days_out": 30},
    {"title": "Garden Planner", "borrower": "Ana", "days_out": "two weeks"},
    {"title": "Learn Guitar", "borrower": "Sam", "days_out": 22},
]
checkouts = load_checkouts(records)
print(f"Loaded {len(checkouts)} valid checkouts")`,
          expected: String.raw`Skipping checkout 2: Missing required field: days_out
Skipping checkout 4: days_out must be a number
Loaded 3 valid checkouts`,
          tests: String.raw`import io as _io, contextlib as _ctx

def _try(record):
    try:
        check_checkout(record)
    except ValueError as e:
        return str(e)
    except KeyError as e:
        raise AssertionError(f"check_checkout crashed with KeyError {e}. Check that every field exists before you look at its type.")
    return ""

assert "days_out" in _try({"title": "Atlas", "borrower": "Kim"}), "check_checkout must raise ValueError and name days_out when it is missing."
assert "borrower" in _try({"title": "Atlas", "days_out": 5}), "check_checkout must raise ValueError and name borrower when it is missing."
assert "number" in _try({"title": "Atlas", "borrower": "Kim", "days_out": "9"}), "A days_out given as text must raise: days_out must be a number."
_a = {"title": "Atlas", "borrower": "Kim", "days_out": 1}
_buf = _io.StringIO()
with _ctx.redirect_stdout(_buf):
    _good = load_checkouts([{"borrower": "Kim", "days_out": 3}, _a, {"title": "x", "borrower": "y", "days_out": None}])
_seen = _buf.getvalue()
assert _good == [_a], "load_checkouts must return a list with only the valid records."
assert "Skipping" in _seen, "load_checkouts still hides the problem. Print a Skipping line for each bad record."
assert "checkout 1:" in _seen and "checkout 3:" in _seen, "The checkout numbers are off. Count from 1 with enumerate(records, start=1)."
assert "title" in _seen, "Include the reason (the exception message) in the Skipping line."
assert "Skipping checkout 2: Missing required field: days_out" in STDOUT, "Expected this line: Skipping checkout 2: Missing required field: days_out"
assert "Loaded 3 valid checkouts" in STDOUT, "Keep the last line that prints how many valid checkouts were loaded."`,
        },
      }],
    },

    // =================================================== 03 LOGGING (Part A)
    {
      key: 'LOGGING', label: 'LOGGING', part: 'A', quizTotal: 2,
      briefing: 'print() has no level, no timestamp, and no file. The logging module has all three. INFO for progress, WARNING for something odd you handled, ERROR for a failure. And never log a secret.',
      render() {
        return w8Panel('blue', 'Replace print() with logging', `
          <p><code>print()</code> is fine while you debug. In the finished tool you want to know <em>when</em> something happened and <em>how serious</em> it was, even if nobody was watching the terminal.</p>
          <table><thead><tr><th>Level</th><th>Use it for</th><th>Security example</th><th>Everyday example</th></tr></thead><tbody>
            <tr><td><code>DEBUG</code></td><td>Detail you only want with <code>--verbose</code></td><td>Processing event 2</td><td>Processing checkout 2</td></tr>
            <tr><td><code>INFO</code></td><td>Normal progress</td><td>Loaded 3 valid events</td><td>Loaded 3 valid checkouts</td></tr>
            <tr><td><code>WARNING</code></td><td>Something odd that you handled</td><td>Skipping event 3</td><td>Skipping checkout 3</td></tr>
            <tr><td><code>ERROR</code></td><td>A failure that stops the run</td><td>File not found: data/events.json</td><td>File not found: data/checkouts.json</td></tr>
          </tbody></table>
          <p>Configure logging once, in <code>main()</code>. Every other file only asks for its logger.</p>` +
          w8Code('python', String.raw`# src/main.py, inside main()
logging.basicConfig(
    level=logging.DEBUG if args.verbose else logging.INFO,
    format="%(asctime)s | %(levelname)-7s | %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S",
    handlers=[logging.StreamHandler(sys.stdout),      # terminal
              logging.FileHandler("app.log")],        # file
)

# top of src/loader.py
logger = logging.getLogger(__name__)
logger.info(f"Loaded {len(events)} valid events")`)) +
        w8Panel('amber', 'Logging Rules', `
          <ul class="list">
            <li><strong>Never log passwords, tokens, or anyone's real personal information.</strong> Logging a whole record with <code>{record}</code> is the usual way it leaks. Name the fields you need. A library card number counts too.</li>
            <li><strong>Add <code>*.log</code> to <code>.gitignore</code>.</strong> Log files are made at run time. They are not source code.</li>
            <li><strong>Quick check:</strong> search <code>src/</code> for <code>print(</code>. Each one should be a logger call, or gone.</li>
          </ul>`) +
        w8Quiz(3, 'Logging Check: 2 Questions', [
          ['Your tool skips one bad record and keeps going. Which level fits?', [
            '<code>DEBUG</code>', '<code>INFO</code>', '<code>ERROR</code>', '<code>WARNING</code>'], 3],
          ['The level is set to <code>INFO</code>. Which messages appear?', [
            'Only INFO messages',
            'INFO, WARNING, and ERROR, but not DEBUG',
            'DEBUG and INFO only',
            'All four levels'], 1],
        ]);
      },
      challenges: [{
        id: 'w8a3', title: 'From print() to logger',
        security: {
          scenario: 'This event processor prints everything, including an <code>api_token</code> that must never end up in a log file.',
          task: 'Replace every <code>print()</code> in <code>process_events</code> with the right <code>logger</code> call: DEBUG for "Processing", WARNING for a skipped event, INFO for the loaded count, ERROR when there are no valid events. The DEBUG message may show the <code>event_type</code>, but never the whole record. The setup lines are correct, leave them alone.',
          hint: '<code>logger.debug(f"Processing event {i}: {event[\'event_type\']}")</code>, then <code>logger.warning(...)</code>, <code>logger.info(...)</code>, <code>logger.error(...)</code>. You do not type the level name into the message; the format adds it. DEBUG lines will not show in the output because the level is INFO. That is correct.',
          starter: String.raw`import logging
import sys

# force=True is only needed here, because this page runs your code many times
logging.basicConfig(level=logging.INFO, stream=sys.stdout, force=True,
                    format="%(levelname)-7s | %(message)s")
logger = logging.getLogger("triage")


def process_events(events):
    valid = []
    for i, event in enumerate(events, start=1):
        print(f"Processing event {i}: {event}")
        if "risk_score" not in event:
            print(f"WARNING Skipping event {i}: no risk_score")
            continue
        valid.append(event)
    if valid:
        print(f"Loaded {len(valid)} valid events")
    else:
        print("ERROR No valid events found")
    return valid


process_events([
    {"event_type": "login_failed", "risk_score": 25, "api_token": "tok-4471"},
    {"event_type": "scan", "api_token": "tok-4471"},
    {"event_type": "scan", "risk_score": 85, "api_token": "tok-4471"},
])
process_events([])`,
          solution: String.raw`import logging
import sys

# force=True is only needed here, because this page runs your code many times
logging.basicConfig(level=logging.INFO, stream=sys.stdout, force=True,
                    format="%(levelname)-7s | %(message)s")
logger = logging.getLogger("triage")


def process_events(events):
    valid = []
    for i, event in enumerate(events, start=1):
        logger.debug(f"Processing event {i}: {event['event_type']}")
        if "risk_score" not in event:
            logger.warning(f"Skipping event {i}: no risk_score")
            continue
        valid.append(event)
    if valid:
        logger.info(f"Loaded {len(valid)} valid events")
    else:
        logger.error("No valid events found")
    return valid


process_events([
    {"event_type": "login_failed", "risk_score": 25, "api_token": "tok-4471"},
    {"event_type": "scan", "api_token": "tok-4471"},
    {"event_type": "scan", "risk_score": 85, "api_token": "tok-4471"},
])
process_events([])`,
          expected: String.raw`WARNING | Skipping event 2: no risk_score
INFO    | Loaded 2 valid events
ERROR   | No valid events found`,
          tests: String.raw`import io as _io, contextlib as _ctx, logging as _lg

class _Catch(_lg.Handler):
    def __init__(self):
        super().__init__(0)
        self.got = []
    def emit(self, r):
        self.got.append((r.levelname, r.getMessage()))

def _watch(data):
    root = _lg.getLogger()
    old, saved, h, out = root.level, root.handlers[:], _Catch(), _io.StringIO()
    root.handlers[:] = [h]
    root.setLevel(0)
    try:
        with _ctx.redirect_stdout(out):
            result = process_events(data)
    finally:
        root.handlers[:] = saved
        root.setLevel(old)
    return result, h.got, out.getvalue()

_ok = {"event_type": "malware", "risk_score": 95, "api_token": "SECRET-9"}
_res, _got, _printed = _watch([{"event_type": "scan", "api_token": "SECRET-9"}, _ok])
assert _printed == "", "There is still a print() in process_events. Turn every one into a logger call."
_by = {}
for _l, _m in _got:
    _by.setdefault(_l, []).append(_m)
assert not any("SECRET-9" in m for _, m in _got), "A log message contains the api_token. Log event['event_type'], not the whole event."
assert any("Processing" in m for m in _by.get("DEBUG", [])), "Use logger.debug() for the Processing message. Keep it, do not delete it."
assert any("event 1" in m for m in _by.get("WARNING", [])), "A skipped event should be a logger.warning() that says which event."
assert any("1 valid" in m for m in _by.get("INFO", [])), "The loaded count should be logger.info()."
assert not _by.get("ERROR"), "Only use logger.error() when there are no valid events."
assert _res == [_ok], "process_events must still return the list of valid events."
assert any(l == "ERROR" for l, _ in _watch([])[1]), "With no valid events, call logger.error()."
assert "INFO    | Loaded 2 valid events" in STDOUT, "Leave the logging setup and the two calls at the bottom as they were."`,
        },
        everyday: {
          scenario: 'This checkout processor prints everything, including a <code>card_number</code> that belongs to a library member and must never end up in a log file.',
          task: 'Replace every <code>print()</code> in <code>process_checkouts</code> with the right <code>logger</code> call: DEBUG for "Processing", WARNING for a skipped checkout, INFO for the loaded count, ERROR when there are no valid checkouts. The DEBUG message may show the <code>title</code>, but never the whole record. The setup lines are correct, leave them alone.',
          hint: '<code>logger.debug(f"Processing checkout {i}: {checkout[\'title\']}")</code>, then <code>logger.warning(...)</code>, <code>logger.info(...)</code>, <code>logger.error(...)</code>. You do not type the level name into the message; the format adds it. DEBUG lines will not show in the output because the level is INFO. That is correct.',
          starter: String.raw`import logging
import sys

# force=True is only needed here, because this page runs your code many times
logging.basicConfig(level=logging.INFO, stream=sys.stdout, force=True,
                    format="%(levelname)-7s | %(message)s")
logger = logging.getLogger("library")


def process_checkouts(checkouts):
    valid = []
    for i, checkout in enumerate(checkouts, start=1):
        print(f"Processing checkout {i}: {checkout}")
        if "days_out" not in checkout:
            print(f"WARNING Skipping checkout {i}: no days_out")
            continue
        valid.append(checkout)
    if valid:
        print(f"Loaded {len(valid)} valid checkouts")
    else:
        print("ERROR No valid checkouts found")
    return valid


process_checkouts([
    {"title": "Bread Basics", "days_out": 30, "card_number": "LIB-2093"},
    {"title": "Hockey Legends", "card_number": "LIB-2093"},
    {"title": "Learn Guitar", "days_out": 22, "card_number": "LIB-2093"},
])
process_checkouts([])`,
          solution: String.raw`import logging
import sys

# force=True is only needed here, because this page runs your code many times
logging.basicConfig(level=logging.INFO, stream=sys.stdout, force=True,
                    format="%(levelname)-7s | %(message)s")
logger = logging.getLogger("library")


def process_checkouts(checkouts):
    valid = []
    for i, checkout in enumerate(checkouts, start=1):
        logger.debug(f"Processing checkout {i}: {checkout['title']}")
        if "days_out" not in checkout:
            logger.warning(f"Skipping checkout {i}: no days_out")
            continue
        valid.append(checkout)
    if valid:
        logger.info(f"Loaded {len(valid)} valid checkouts")
    else:
        logger.error("No valid checkouts found")
    return valid


process_checkouts([
    {"title": "Bread Basics", "days_out": 30, "card_number": "LIB-2093"},
    {"title": "Hockey Legends", "card_number": "LIB-2093"},
    {"title": "Learn Guitar", "days_out": 22, "card_number": "LIB-2093"},
])
process_checkouts([])`,
          expected: String.raw`WARNING | Skipping checkout 2: no days_out
INFO    | Loaded 2 valid checkouts
ERROR   | No valid checkouts found`,
          tests: String.raw`import io as _io, contextlib as _ctx, logging as _lg

class _Catch(_lg.Handler):
    def __init__(self):
        super().__init__(0)
        self.got = []
    def emit(self, r):
        self.got.append((r.levelname, r.getMessage()))

def _watch(data):
    root = _lg.getLogger()
    old, saved, h, out = root.level, root.handlers[:], _Catch(), _io.StringIO()
    root.handlers[:] = [h]
    root.setLevel(0)
    try:
        with _ctx.redirect_stdout(out):
            result = process_checkouts(data)
    finally:
        root.handlers[:] = saved
        root.setLevel(old)
    return result, h.got, out.getvalue()

_ok = {"title": "Atlas", "days_out": 3, "card_number": "SECRET-9"}
_res, _got, _printed = _watch([{"title": "Maps", "card_number": "SECRET-9"}, _ok])
assert _printed == "", "There is still a print() in process_checkouts. Turn every one into a logger call."
_by = {}
for _l, _m in _got:
    _by.setdefault(_l, []).append(_m)
assert not any("SECRET-9" in m for _, m in _got), "A log message contains the card_number. Log checkout['title'], not the whole checkout."
assert any("Processing" in m for m in _by.get("DEBUG", [])), "Use logger.debug() for the Processing message. Keep it, do not delete it."
assert any("checkout 1" in m for m in _by.get("WARNING", [])), "A skipped checkout should be a logger.warning() that says which checkout."
assert any("1 valid" in m for m in _by.get("INFO", [])), "The loaded count should be logger.info()."
assert not _by.get("ERROR"), "Only use logger.error() when there are no valid checkouts."
assert _res == [_ok], "process_checkouts must still return the list of valid checkouts."
assert any(l == "ERROR" for l, _ in _watch([])[1]), "With no valid checkouts, call logger.error()."
assert "INFO    | Loaded 2 valid checkouts" in STDOUT, "Leave the logging setup and the two calls at the bottom as they were."`,
        },
      }],
    },

    // =================================================== 04 README + CLEAN CHECKOUT (Part A)
    {
      key: 'README', label: 'README', part: 'A', quizTotal: 3,
      briefing: 'A README is a contract with anyone who clones your repo. Prove it is honest: clone into a new folder and follow it word for word. If anything fails, the README or the code is wrong, not the reader.',
      render() {
        return w8Panel('blue', 'What the README Must Contain', `
          <ul class="list">
            <li><strong>Overview:</strong> what problem it solves and for whom, in 1 to 3 sentences</li>
            <li><strong>Features:</strong> what it does today. Nothing promised but unbuilt</li>
            <li><strong>Installation:</strong> Python version, clone, <code>pip install -r requirements.txt</code></li>
            <li><strong>Usage:</strong> a real command with real paths</li>
            <li><strong>Sample input and output</strong> (or links to them)</li>
            <li><strong>Running tests:</strong> <code>pytest -v</code></li>
            <li><strong>Project structure:</strong> <code>src/</code>, <code>tests/</code>, <code>data/</code> and what is in them</li>
          </ul>
          <p>AI can review it: "Review this README for clarity. Do NOT add features that do not exist." Then run every command yourself. The README is documentation, not marketing.</p>`) +
        w8Panel('', 'The Clean Checkout Test', `
          <p>This is the most honest test you have. Push your work, then test it like someone who has never seen it.</p>
          <p>First leave your capstone folder. Windows (Command Prompt): <code>cd %USERPROFILE%</code>. Mac or Linux (Terminal): <code>cd ~</code>. Check that you are outside your capstone folder before you clone. On a Mac, type <code>python3</code> to make the <code>venv</code>. Run these lines one at a time:</p>` +
          w8Code('bash', String.raw`git clone https://github.com/yourusername/your-project.git test-clone
cd test-clone
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
python src/main.py --input data/sample_input.json --output test_results.json
pytest -v`) + `
          <table><thead><tr><th>What breaks</th><th>Fix</th></tr></thead><tbody>
            <tr><td><code>FileNotFoundError</code> for sample data</td><td>Commit the <code>data/</code> folder</td></tr>
            <tr><td>A path like <code>C:/Users/...</code> in the code</td><td>Use the CLI argument or a relative path</td></tr>
            <tr><td>The output folder does not exist</td><td>Git does not store empty folders. Create it in code</td></tr>
            <tr><td><code>ModuleNotFoundError: pytest</code></td><td>Add <code>pytest</code> to <code>requirements.txt</code></td></tr>
          </tbody></table>
          <p>Run it Tuesday, and again Friday after your last commit.</p>`) +
        w8Quiz(4, 'README Check: 3 Questions', [
          ['AI improves your README and adds a "Web Dashboard" section your project does not have. What do you do?', [
            'Keep it, it sounds impressive',
            'Plan to build it before Friday',
            'Delete it and document only what exists',
            'Keep it, but in smaller text'], 2],
          ['Your tool uses <code>json</code>, <code>logging</code>, and <code>argparse</code>, and your tests use pytest. What goes in <code>requirements.txt</code>?', [
            'All four', 'Only <code>pytest</code>', 'Nothing, leave the file out', 'Only the first three'], 1],
          ['Which check shows that a stranger could use your tool?', [
            'Clone it into a new folder and follow only the README',
            'Run pytest once more in the folder you always work in',
            'Ask AI whether the README looks complete',
            'Read the README aloud and fix typos'], 0],
        ]);
      },
      challenges: [{
        id: 'w8a4', title: 'It Works on My Machine',
        security: {
          scenario: 'Sam\'s report builder works on Sam\'s laptop. In a fresh clone it crashes. The first lines below recreate a fresh clone of the repo, with only <code>data/events.json</code> in it.',
          task: 'Repair <code>build_report(input_path, output_path)</code> so it works anywhere. It must read the file it is given, and it must create the output folder if that folder is missing. Fix one crash, press RUN, and read the next one.',
          hint: 'Open <code>input_path</code> instead of the hard-coded path. Then add <code>Path(output_path).parent.mkdir(parents=True, exist_ok=True)</code> before you write. That line also works when the output is just <code>report.json</code> with no folder.',
          starter: String.raw`import json
import shutil
from pathlib import Path

# --- a fresh clone: only what was committed exists ---
shutil.rmtree("capstone", ignore_errors=True)
Path("capstone/data").mkdir(parents=True)
Path("capstone/data/events.json").write_text(json.dumps({"events": [
    {"source_ip": "203.0.113.42", "risk_score": 85},
    {"source_ip": "10.0.0.5", "risk_score": 25},
    {"source_ip": "203.0.113.42", "risk_score": 80},
]}))


def build_report(input_path, output_path):
    with open("C:/Users/Sam/Desktop/events.json", encoding="utf-8") as f:
        events = json.load(f)["events"]
    report = {
        "total_events": len(events),
        "critical_count": len([e for e in events if e["risk_score"] >= 80]),
    }
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)


build_report("capstone/data/events.json", "capstone/output/report.json")
print(Path("capstone/output/report.json").read_text())`,
          solution: String.raw`import json
import shutil
from pathlib import Path

# --- a fresh clone: only what was committed exists ---
shutil.rmtree("capstone", ignore_errors=True)
Path("capstone/data").mkdir(parents=True)
Path("capstone/data/events.json").write_text(json.dumps({"events": [
    {"source_ip": "203.0.113.42", "risk_score": 85},
    {"source_ip": "10.0.0.5", "risk_score": 25},
    {"source_ip": "203.0.113.42", "risk_score": 80},
]}))


def build_report(input_path, output_path):
    with open(input_path, encoding="utf-8") as f:
        events = json.load(f)["events"]
    report = {
        "total_events": len(events),
        "critical_count": len([e for e in events if e["risk_score"] >= 80]),
    }
    Path(output_path).parent.mkdir(parents=True, exist_ok=True)
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)


build_report("capstone/data/events.json", "capstone/output/report.json")
print(Path("capstone/output/report.json").read_text())`,
          expected: String.raw`{
  "total_events": 3,
  "critical_count": 2
}`,
          tests: String.raw`import json as _j, os as _os, tempfile as _t
from pathlib import Path as _P
_home = _os.getcwd()
with _t.TemporaryDirectory() as _d:
    _os.chdir(_d)
    try:
        _P("other.json").write_text(_j.dumps({"events": [{"source_ip": "x", "risk_score": 99}]}))
        try:
            build_report("other.json", "a/b/out.json")
        except FileNotFoundError as e:
            raise AssertionError(f"build_report could not open {e.filename}. Create the output folder, including nested ones (parents=True), and read from input_path.")
        except FileExistsError:
            raise AssertionError("mkdir complained that the folder exists. Add exist_ok=True.")
        assert _P("a/b/out.json").exists(), "Write the report to output_path, not to a fixed name."
        assert _j.loads(_P("a/b/out.json").read_text()) == {"total_events": 1, "critical_count": 1}, "Given a different input file, the report is wrong. Read the file at input_path and keep the counts."
        try:
            build_report("other.json", "a/b/out.json")
        except FileExistsError:
            raise AssertionError("The second run crashed because the folder already exists. Add exist_ok=True.")
        try:
            build_report("other.json", "report.json")
        except Exception as e:
            raise AssertionError(f"--output report.json (no folder) crashed with {type(e).__name__}. Path(output_path).parent handles that case.")
        assert _P("report.json").exists(), "With output_path report.json the file should appear in the current folder."
    finally:
        _os.chdir(_home)
assert '"critical_count": 2' in STDOUT, "Keep the last two lines, which build the sample report and print it."`,
        },
        everyday: {
          scenario: 'Sam\'s report builder for the library works on Sam\'s laptop. In a fresh clone it crashes. The first lines below recreate a fresh clone of the repo, with only <code>data/checkouts.json</code> in it.',
          task: 'Repair <code>build_report(input_path, output_path)</code> so it works anywhere. It must read the file it is given, and it must create the output folder if that folder is missing. Fix one crash, press RUN, and read the next one.',
          hint: 'Open <code>input_path</code> instead of the hard-coded path. Then add <code>Path(output_path).parent.mkdir(parents=True, exist_ok=True)</code> before you write. That line also works when the output is just <code>report.json</code> with no folder.',
          starter: String.raw`import json
import shutil
from pathlib import Path

# --- a fresh clone: only what was committed exists ---
shutil.rmtree("capstone", ignore_errors=True)
Path("capstone/data").mkdir(parents=True)
Path("capstone/data/checkouts.json").write_text(json.dumps({"checkouts": [
    {"title": "Bread Basics", "days_out": 30},
    {"title": "Trail Maps of Minnesota", "days_out": 5},
    {"title": "Learn Guitar", "days_out": 22},
]}))


def build_report(input_path, output_path):
    with open("C:/Users/Sam/Desktop/checkouts.json", encoding="utf-8") as f:
        checkouts = json.load(f)["checkouts"]
    report = {
        "total_checkouts": len(checkouts),
        "overdue_count": len([c for c in checkouts if c["days_out"] > 21]),
    }
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)


build_report("capstone/data/checkouts.json", "capstone/output/report.json")
print(Path("capstone/output/report.json").read_text())`,
          solution: String.raw`import json
import shutil
from pathlib import Path

# --- a fresh clone: only what was committed exists ---
shutil.rmtree("capstone", ignore_errors=True)
Path("capstone/data").mkdir(parents=True)
Path("capstone/data/checkouts.json").write_text(json.dumps({"checkouts": [
    {"title": "Bread Basics", "days_out": 30},
    {"title": "Trail Maps of Minnesota", "days_out": 5},
    {"title": "Learn Guitar", "days_out": 22},
]}))


def build_report(input_path, output_path):
    with open(input_path, encoding="utf-8") as f:
        checkouts = json.load(f)["checkouts"]
    report = {
        "total_checkouts": len(checkouts),
        "overdue_count": len([c for c in checkouts if c["days_out"] > 21]),
    }
    Path(output_path).parent.mkdir(parents=True, exist_ok=True)
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)


build_report("capstone/data/checkouts.json", "capstone/output/report.json")
print(Path("capstone/output/report.json").read_text())`,
          expected: String.raw`{
  "total_checkouts": 3,
  "overdue_count": 2
}`,
          tests: String.raw`import json as _j, os as _os, tempfile as _t
from pathlib import Path as _P
_home = _os.getcwd()
with _t.TemporaryDirectory() as _d:
    _os.chdir(_d)
    try:
        _P("other.json").write_text(_j.dumps({"checkouts": [{"title": "x", "days_out": 40}]}))
        try:
            build_report("other.json", "a/b/out.json")
        except FileNotFoundError as e:
            raise AssertionError(f"build_report could not open {e.filename}. Create the output folder, including nested ones (parents=True), and read from input_path.")
        except FileExistsError:
            raise AssertionError("mkdir complained that the folder exists. Add exist_ok=True.")
        assert _P("a/b/out.json").exists(), "Write the report to output_path, not to a fixed name."
        assert _j.loads(_P("a/b/out.json").read_text()) == {"total_checkouts": 1, "overdue_count": 1}, "Given a different input file, the report is wrong. Read the file at input_path and keep the counts."
        try:
            build_report("other.json", "a/b/out.json")
        except FileExistsError:
            raise AssertionError("The second run crashed because the folder already exists. Add exist_ok=True.")
        try:
            build_report("other.json", "report.json")
        except Exception as e:
            raise AssertionError(f"--output report.json (no folder) crashed with {type(e).__name__}. Path(output_path).parent handles that case.")
        assert _P("report.json").exists(), "With output_path report.json the file should appear in the current folder."
    finally:
        _os.chdir(_home)
assert '"overdue_count": 2' in STDOUT, "Keep the last two lines, which build the sample report and print it."`,
        },
      }],
    },

    // =================================================== 05 SHARE (Part B)
    {
      key: 'SHARE', label: 'SHARE', part: 'B', quizTotal: 2,
      briefing: 'Part A is done. Part B is packaging. Audit the repository first, then post it for peer review by Wednesday. Do not record a single frame of video until the repo is clean and the tests pass.',
      render() {
        return w8Panel('blue', 'Repository Audit (30 of the 65 points)', `
          <p>The question is no longer "does it run?" It is "could someone else use and change this?" Open all six cards.</p>` +
          w8Cards('SHARE', [
            ['Source Code', '12 POINTS', 'Clean, commented, organized. No commented-out blocks, no debug prints, no vague TODOs. A docstring on every class and public function. Delete old code with confidence: Git keeps the history.'],
            ['Tests', '8 POINTS', 'Run <code>pytest -v</code> one more time before you record anything. All green. Any data file the tests use is committed.'],
            ['README and Docs', '5 POINTS', 'The first two lines say what the tool does and who it helps. Every command runs exactly as written.'],
            ['Sample Data', '3 POINTS', 'Input and output JSON are in <code>data/</code>, at the path the README shows. Invented data only. No real names, addresses, or passwords in a public repo.'],
            ['requirements.txt', '2 POINTS', 'Installs in a fresh virtual environment. Third-party packages only. If pytest is the only one, one line is enough.'],
            ['.gitignore', 'HOUSEKEEPING', 'Keeps <code>venv/</code>, <code>__pycache__/</code>, and <code>*.log</code> out of the repo.'],
          ])) +
        w8AfterCards('SHARE',
          w8Panel('', 'Comments That Help', w8Code('python', String.raw`# BEFORE
def summarize(filepath):  # asdf
    # print("debugging here")
    # idk why this works but it does
    ...

# AFTER
def summarize_checkouts(checkouts):
    """Return total_checkouts, overdue_count, and borrowers (sorted, no repeats)."""
    # A set removes repeats; sorted() keeps the order the same on every run
    ...`)) +
          w8Panel('amber', 'Peer Review: Post Wednesday, Review by Friday', `
            <p>Peer review is graded separately from the capstone: 100 points, the whole Discussions part of your grade (11%). 20 points for posting your repo link by Wednesday, March 3; 40 points for each of two reviews by Friday, March 5.</p>
            <p><strong>By Wednesday, March 3:</strong> post your repo link in <strong>GitHub Links and Peer Review</strong>, with one or two sentences on what your tool does and one thing you want feedback on. Open the link in a private browser window first. A private repo cannot be reviewed.</p>
            <p><strong>By Friday, March 5:</strong> review two classmates' projects, from either track. Clone, follow the README, run the tool and the tests, then write:</p>
            <ol>
              <li>What worked when you followed the README</li>
              <li>What was unclear or stopped you in the README or the tool</li>
              <li>One specific improvement, and why</li>
            </ol>
            <p>Review on Thursday if you can, so the author has time to use what you found.</p>`) +
          w8Quiz(5, 'Share Check: 2 Questions', [
            ['Which peer review comment helps the author most?', [
              '"Great project, works perfectly!"',
              '"I would have used a different class design."',
              '"Your README is confusing."',
              '"Step 3 says data/input.json, but the repo has data/sample_input.json. Change the README command."'], 3],
            ['You find 40 lines of an old parser, commented out "just in case". What do you do?', [
              'Move them to the bottom of the file',
              'Delete them. The old version is in your Git history',
              'Keep them and add a TODO',
              'Rename the function to old_parser and keep it'], 1],
          ]));
      },
    },

    // =================================================== 06 AI LOG + REFLECTION (Part B)
    {
      key: 'WRITEUP', label: 'WRITE-UP', part: 'B', quizTotal: 3,
      briefing: 'Two documents show how you think: the AI log and the reflection. Specific prompts. Real decisions. A real bug with a real function name. Generic sentences are not evidence.',
      render() {
        return w8Panel('blue', 'AI_USAGE.md: Engineering Notes, Not Marketing (10 points)', `
          <p>It documents how you directed the AI, judged its output, and took responsibility for what you kept. Required: summary statistics, 3 to 5 key prompts, at least 2 examples of AI code you modified or rejected, how you verified AI code, and a short reflection.</p>` +
          w8Code('markdown', String.raw`### Session 5: 2027-03-02, validation
**Prompt:** "Write a function that checks my JSON checkouts for required fields."
**Response:** Code that checked only the first checkout in the list.
**My action:** Rejected.
**Why:** A bad record later in the file would get through. I wrote my own loop.
**Verified:** pytest, plus a run on a file with two broken records.`) + `
          <p>A Security Track entry looks the same with events in place of checkouts. Compare both with this one, which is worth almost nothing: <em>"Used AI to help write tests. It suggested some tests. I used them."</em> No prompt, no decision, no verification.</p>
          <p><strong>Used little or no AI?</strong> You can still earn all 10 points. Log at least three help sources you did use (documentation, a course page, a classmate). For each one, write what you looked up, what you took from it, what you changed or rejected, and how you checked it.</p>`) +
        w8Panel('', 'Reflection: Four Questions, Your Own Voice (10 points)', `
          <p>One or two solid paragraphs each, saved as <code>CVNP2646_W8_LASTNAME_FIRSTNAME.pdf</code>. <strong>AI may not write this part.</strong></p>
          <table><thead><tr><th>Question</th><th>Says nothing</th><th>Says something</th></tr></thead><tbody>
            <tr><td>Technical Growth</td><td>"I learned a lot about Python."</td><td>"My first loader read <code>record['days_out']</code> straight away and crashed with a KeyError on checkout 3..."</td></tr>
            <tr><td>Problem Solving</td><td>"I had some bugs but fixed them."</td><td>"My report said 1 critical event when I counted 2. I printed each score next to <code>is_critical()</code>..."</td></tr>
            <tr><td>AI Collaboration</td><td>"AI saved me a lot of time."</td><td>"I rejected a validator that only looked at the first record..."</td></tr>
            <tr><td>Future Improvements</td><td>"I would add more features."</td><td>"I would move the 21-day limit into a JSON config file, so a volunteer can change it..."</td></tr>
          </tbody></table>
          <p>For the AI Collaboration question: if you used little or no AI, write about why you worked without it. That earns full points too.</p>`) +
        w8Quiz(6, 'Write-Up Check: 3 Questions', [
          ['Which log entry shows judgment?', [
            '"Used Copilot for the testing section."',
            '"Prompt: test ideas for my loader. Kept the categories, rejected two tests that only checked for not None, ran pytest."',
            '"AI wrote my tests and they all pass."',
            '"AI was very helpful and accurate this week."'], 1],
          ['You used AI on Monday but forgot to log it. What now?', [
            'Add the entry now with what you remember, and say it was written later',
            'Leave it out, one session does not matter',
            'Ask AI to invent a realistic prompt',
            'Write that you did not use AI in Week 8'], 0],
          ['What makes a reflection answer strong?', [
            'Formal language and long sentences',
            'A list of every topic in the course',
            'A named function, bug, or decision from your own project',
            'Praise for the course'], 2],
        ]);
      },
      challenges: [{
        id: 'w8b1', title: 'Review the AI\'s Code',
        security: {
          scenario: 'You asked an AI: "Write a function that counts critical events (score 80 or more) for each source IP." It answered with the code below. It runs. It is also wrong in three places.',
          task: 'Find and fix the three bugs in <code>critical_by_source</code>. Then complete <code>AI_LOG</code>: set <code>action</code> to <code>"Modified"</code> or <code>"Rejected"</code>, and write one sentence in <code>why</code> that says what was wrong.',
          hint: 'Check three things. Does a score of exactly 80 count? What happens the second time the same source appears? How many events has the loop seen when it reaches <code>return</code>? Counting pattern: <code>counts[key] = counts.get(key, 0) + 1</code>.',
          starter: String.raw`import json


# AI suggestion, not reviewed yet
def critical_by_source(events):
    counts = {}
    for event in events:
        if event["risk_score"] > 80:
            counts[event["source_ip"]] = 1
        return counts


AI_LOG = {
    "prompt": "Count critical events (score 80 or more) for each source IP.",
    "action": "Accepted",
    "why": "",
}

events = [
    {"source_ip": "203.0.113.42", "risk_score": 85},
    {"source_ip": "10.0.0.5", "risk_score": 25},
    {"source_ip": "203.0.113.42", "risk_score": 80},
    {"source_ip": "198.51.100.7", "risk_score": 92},
]
print(json.dumps(critical_by_source(events), indent=2))
print("Action:", AI_LOG["action"])`,
          solution: String.raw`import json


# AI suggestion, reviewed and fixed
def critical_by_source(events):
    counts = {}
    for event in events:
        if event["risk_score"] >= 80:
            source = event["source_ip"]
            counts[source] = counts.get(source, 0) + 1
    return counts


AI_LOG = {
    "prompt": "Count critical events (score 80 or more) for each source IP.",
    "action": "Modified",
    "why": "It missed a score of exactly 80, never counted past 1, and returned after the first event.",
}

events = [
    {"source_ip": "203.0.113.42", "risk_score": 85},
    {"source_ip": "10.0.0.5", "risk_score": 25},
    {"source_ip": "203.0.113.42", "risk_score": 80},
    {"source_ip": "198.51.100.7", "risk_score": 92},
]
print(json.dumps(critical_by_source(events), indent=2))
print("Action:", AI_LOG["action"])`,
          expected: String.raw`{
  "203.0.113.42": 2,
  "198.51.100.7": 1
}
Action: Modified`,
          tests: String.raw`def _e(ip, s):
    return {"source_ip": ip, "risk_score": s}
_r = critical_by_source([_e("a", 10), _e("b", 95)])
assert _r == {"b": 1}, "The function stops too early. Look at how far return is indented: it runs after the first event."
assert critical_by_source([_e("a", 80), _e("b", 79)]) == {"a": 1}, "The limit is wrong. A score of exactly 80 is critical, 79 is not."
assert critical_by_source([_e("a", 90), _e("a", 91), _e("a", 92)]) == {"a": 3}, "A source with three critical events should count 3. Add 1 each time instead of storing 1."
assert critical_by_source([]) == {}, "An empty list should give an empty dictionary."
assert str(AI_LOG.get("action", "")).strip().lower() in ("modified", "rejected"), "The code is fixed. Now set AI_LOG action to Modified or Rejected. You did not accept it as-is."
assert len(str(AI_LOG.get("why", "")).split()) >= 5, "Write a full sentence in AI_LOG why. What exactly was wrong with the suggestion?"`,
        },
        everyday: {
          scenario: 'You asked an AI: "Write a function that counts overdue books (more than 21 days) for each borrower." It answered with the code below. It runs. It is also wrong in three places.',
          task: 'Find and fix the three bugs in <code>overdue_by_borrower</code>. Then complete <code>AI_LOG</code>: set <code>action</code> to <code>"Modified"</code> or <code>"Rejected"</code>, and write one sentence in <code>why</code> that says what was wrong.',
          hint: 'Check three things. Does a book out exactly 21 days count? What happens the second time the same borrower appears? How many checkouts has the loop seen when it reaches <code>return</code>? Counting pattern: <code>counts[key] = counts.get(key, 0) + 1</code>.',
          starter: String.raw`import json


# AI suggestion, not reviewed yet
def overdue_by_borrower(checkouts):
    counts = {}
    for checkout in checkouts:
        if checkout["days_out"] >= 21:
            counts[checkout["borrower"]] = 1
        return counts


AI_LOG = {
    "prompt": "Count overdue books (more than 21 days) for each borrower.",
    "action": "Accepted",
    "why": "",
}

checkouts = [
    {"borrower": "Sam", "days_out": 30},
    {"borrower": "Ana", "days_out": 21},
    {"borrower": "Sam", "days_out": 22},
    {"borrower": "Lee", "days_out": 24},
]
print(json.dumps(overdue_by_borrower(checkouts), indent=2))
print("Action:", AI_LOG["action"])`,
          solution: String.raw`import json


# AI suggestion, reviewed and fixed
def overdue_by_borrower(checkouts):
    counts = {}
    for checkout in checkouts:
        if checkout["days_out"] > 21:
            borrower = checkout["borrower"]
            counts[borrower] = counts.get(borrower, 0) + 1
    return counts


AI_LOG = {
    "prompt": "Count overdue books (more than 21 days) for each borrower.",
    "action": "Modified",
    "why": "It counted a book at exactly 21 days, never counted past 1, and returned after the first checkout.",
}

checkouts = [
    {"borrower": "Sam", "days_out": 30},
    {"borrower": "Ana", "days_out": 21},
    {"borrower": "Sam", "days_out": 22},
    {"borrower": "Lee", "days_out": 24},
]
print(json.dumps(overdue_by_borrower(checkouts), indent=2))
print("Action:", AI_LOG["action"])`,
          expected: String.raw`{
  "Sam": 2,
  "Lee": 1
}
Action: Modified`,
          tests: String.raw`def _c(name, d):
    return {"borrower": name, "days_out": d}
_r = overdue_by_borrower([_c("a", 1), _c("b", 40)])
assert _r == {"b": 1}, "The function stops too early. Look at how far return is indented: it runs after the first checkout."
assert overdue_by_borrower([_c("a", 22), _c("b", 21)]) == {"a": 1}, "The limit is wrong. 22 days is overdue, exactly 21 is not."
assert overdue_by_borrower([_c("a", 30), _c("a", 31), _c("a", 32)]) == {"a": 3}, "A borrower with three overdue books should count 3. Add 1 each time instead of storing 1."
assert overdue_by_borrower([]) == {}, "An empty list should give an empty dictionary."
assert str(AI_LOG.get("action", "")).strip().lower() in ("modified", "rejected"), "The code is fixed. Now set AI_LOG action to Modified or Rejected. You did not accept it as-is."
assert len(str(AI_LOG.get("why", "")).split()) >= 5, "Write a full sentence in AI_LOG why. What exactly was wrong with the suggestion?"`,
        },
      }],
    },

    // =================================================== 07 DEMO (Part B)
    {
      key: 'DEMO', label: 'DEMO', part: 'B', quizTotal: 2,
      briefing: 'The video is a structured proof, not a code walkthrough. The problem, a live run, a few features, why it matters. Three to five minutes. One rehearsal minimum.',
      render() {
        return w8Panel('blue', 'Problem, Demo, Impact (15 points)', `
          <table><thead><tr><th>Section</th><th>Security example</th><th>Everyday example</th></tr></thead><tbody>
            <tr><td><strong>Problem</strong><br>30 seconds</td><td>Analysts read long logs to find the few events that matter.</td><td>A volunteer reads every checkout record to find overdue books.</td></tr>
            <tr><td><strong>Live demo</strong><br>3 to 4 minutes</td><td>Run on a file with two broken events, open the report, show <code>is_critical()</code>, run the tests.</td><td>Run on a file with two broken records, open the report, show <code>is_overdue()</code>, run the tests.</td></tr>
            <tr><td><strong>Impact</strong><br>30 seconds</td><td>The analyst starts with a short list.</td><td>The volunteer sends reminders instead of searching.</td></tr>
          </tbody></table>
          <p>During the live demo, highlight 2 or 3 key features. The whole video stays between 3 and 5 minutes. Voice only is fine; showing your face is preferred, not required.</p>`) +
        w8Panel('', 'Before You Press Record', `
          <ul class="list">
            <li>Terminal font 16pt or larger. Notifications off</li>
            <li>Every command tested today, on the committed sample data</li>
            <li>A 10-second microphone test, then one full run-through out loud with a timer</li>
            <li>Upload to YouTube as <strong>Unlisted</strong>, not Private, and open the link in a private browser window</li>
          </ul>
          <div class="hint-box"><strong>Retake it</strong> if we cannot hear you, cannot read the text, or it runs under 3 or over 5 minutes. <strong>Do not retake it</strong> because one sentence was awkward. This is the only video for Week 8.</div>`) +
        w8Quiz(7, 'Demo Check: 2 Questions', [
          ['What belongs in the longest part of the video?', [
            'Reading the source code line by line',
            'Your tool running on real sample data, with the output on screen',
            'The history of how you picked the idea',
            'Features you would like to build next'], 1],
          ['Your YouTube video is set to Private. What happens?', [
            'Nothing, your instructor has the link',
            'It becomes Unlisted after a day',
            'It plays, but without sound',
            'Your instructor cannot open it, so it cannot be graded'], 3],
        ]);
      },
      challenges: [{
        id: 'w8b2', title: 'Output People Can Read',
        security: {
          scenario: 'A JSON report is hard to read in a video. For the demo you want three short lines: a headline and the two events to look at first.',
          task: 'Write <code>demo_lines(events, top=2)</code>. It returns a <strong>list of strings</strong>. First a headline: how many events are critical (80 or more), out of how many, and the whole-number percent. Then the <code>top</code> highest scores, numbered from 1. For an empty list return <code>["No events to report"]</code>.',
          hint: 'Handle the empty list first, or you will divide by zero. Percent: <code>f"{critical / total * 100:.0f}%"</code>. Highest first: <code>sorted(events, key=lambda e: e["risk_score"], reverse=True)[:top]</code>. Number them with <code>enumerate(..., start=1)</code>.',
          starter: String.raw`def demo_lines(events, top=2):
    # 1. empty list? return ["No events to report"]
    # 2. headline with count, total, and percent
    # 3. one line for each of the top events, highest score first
    return []


events = [
    {"source_ip": "10.0.0.5", "risk_score": 25},
    {"source_ip": "203.0.113.42", "risk_score": 85},
    {"source_ip": "198.51.100.7", "risk_score": 92},
    {"source_ip": "10.0.0.8", "risk_score": 61},
    {"source_ip": "203.0.113.9", "risk_score": 80},
]
for line in demo_lines(events):
    print(line)
for line in demo_lines([]):
    print(line)`,
          solution: String.raw`def demo_lines(events, top=2):
    if not events:
        return ["No events to report"]
    total = len(events)
    critical = len([e for e in events if e["risk_score"] >= 80])
    lines = [f"{critical} of {total} events are critical ({critical / total * 100:.0f}%)"]
    worst = sorted(events, key=lambda e: e["risk_score"], reverse=True)[:top]
    for i, event in enumerate(worst, start=1):
        lines.append(f"{i}. {event['source_ip']}: score {event['risk_score']}")
    return lines


events = [
    {"source_ip": "10.0.0.5", "risk_score": 25},
    {"source_ip": "203.0.113.42", "risk_score": 85},
    {"source_ip": "198.51.100.7", "risk_score": 92},
    {"source_ip": "10.0.0.8", "risk_score": 61},
    {"source_ip": "203.0.113.9", "risk_score": 80},
]
for line in demo_lines(events):
    print(line)
for line in demo_lines([]):
    print(line)`,
          expected: String.raw`3 of 5 events are critical (60%)
1. 198.51.100.7: score 92
2. 203.0.113.42: score 85
No events to report`,
          tests: String.raw`try:
    _none = demo_lines([])
except ZeroDivisionError:
    raise AssertionError("An empty list divides by zero. Return early when there are no events.")
assert _none == ["No events to report"], "For an empty list, return a list with one string: No events to report"
_e = [{"source_ip": "a", "risk_score": 79}, {"source_ip": "b", "risk_score": 10}, {"source_ip": "c", "risk_score": 80}]
_copy = list(_e)
_r = demo_lines(_e)
assert isinstance(_r, list), "Return a list of strings, do not print inside the function."
assert _r and _r[0] == "1 of 3 events are critical (33%)", f"Headline is wrong for scores 79, 10, 80. Expected '1 of 3 events are critical (33%)', got {_r[0] if _r else 'nothing'!r}. Only 80 or more is critical."
assert _r[1:] == ["1. c: score 80", "2. a: score 79"], f"After the headline, list the 2 highest scores, highest first, like '1. c: score 80'. Got {_r[1:]}"
assert len(demo_lines(_e, top=1)) == 2, "Use the top argument. With top=1 there should be the headline and one more line."
assert _e == _copy, "Your function changed the order of the caller's list. Use sorted(events, ...) instead of events.sort()."
assert "3 of 5 events are critical (60%)" in STDOUT, "Keep the lines at the bottom that print the demo output."`,
        },
        everyday: {
          scenario: 'A JSON report is hard to read in a video. For the demo you want three short lines: a headline and the two books to ask about first.',
          task: 'Write <code>demo_lines(checkouts, top=2)</code>. It returns a <strong>list of strings</strong>. First a headline: how many checkouts are overdue (more than 21 days), out of how many, and the whole-number percent. Then the <code>top</code> longest checkouts, numbered from 1. For an empty list return <code>["No checkouts to report"]</code>.',
          hint: 'Handle the empty list first, or you will divide by zero. Percent: <code>f"{overdue / total * 100:.0f}%"</code>. Longest first: <code>sorted(checkouts, key=lambda c: c["days_out"], reverse=True)[:top]</code>. Number them with <code>enumerate(..., start=1)</code>.',
          starter: String.raw`def demo_lines(checkouts, top=2):
    # 1. empty list? return ["No checkouts to report"]
    # 2. headline with count, total, and percent
    # 3. one line for each of the top checkouts, most days first
    return []


checkouts = [
    {"title": "Trail Maps of Minnesota", "days_out": 5},
    {"title": "Hockey Legends", "days_out": 24},
    {"title": "Bread Basics", "days_out": 30},
    {"title": "Garden Planner", "days_out": 21},
    {"title": "Learn Guitar", "days_out": 22},
]
for line in demo_lines(checkouts):
    print(line)
for line in demo_lines([]):
    print(line)`,
          solution: String.raw`def demo_lines(checkouts, top=2):
    if not checkouts:
        return ["No checkouts to report"]
    total = len(checkouts)
    overdue = len([c for c in checkouts if c["days_out"] > 21])
    lines = [f"{overdue} of {total} checkouts are overdue ({overdue / total * 100:.0f}%)"]
    longest = sorted(checkouts, key=lambda c: c["days_out"], reverse=True)[:top]
    for i, checkout in enumerate(longest, start=1):
        lines.append(f"{i}. {checkout['title']}: {checkout['days_out']} days")
    return lines


checkouts = [
    {"title": "Trail Maps of Minnesota", "days_out": 5},
    {"title": "Hockey Legends", "days_out": 24},
    {"title": "Bread Basics", "days_out": 30},
    {"title": "Garden Planner", "days_out": 21},
    {"title": "Learn Guitar", "days_out": 22},
]
for line in demo_lines(checkouts):
    print(line)
for line in demo_lines([]):
    print(line)`,
          expected: String.raw`3 of 5 checkouts are overdue (60%)
1. Bread Basics: 30 days
2. Hockey Legends: 24 days
No checkouts to report`,
          tests: String.raw`try:
    _none = demo_lines([])
except ZeroDivisionError:
    raise AssertionError("An empty list divides by zero. Return early when there are no checkouts.")
assert _none == ["No checkouts to report"], "For an empty list, return a list with one string: No checkouts to report"
_e = [{"title": "a", "days_out": 21}, {"title": "b", "days_out": 3}, {"title": "c", "days_out": 22}]
_copy = list(_e)
_r = demo_lines(_e)
assert isinstance(_r, list), "Return a list of strings, do not print inside the function."
assert _r and _r[0] == "1 of 3 checkouts are overdue (33%)", f"Headline is wrong for 21, 3, and 22 days. Expected '1 of 3 checkouts are overdue (33%)', got {_r[0] if _r else 'nothing'!r}. Only more than 21 days is overdue."
assert _r[1:] == ["1. c: 22 days", "2. a: 21 days"], f"After the headline, list the 2 longest checkouts, most days first, like '1. c: 22 days'. Got {_r[1:]}"
assert len(demo_lines(_e, top=1)) == 2, "Use the top argument. With top=1 there should be the headline and one more line."
assert _e == _copy, "Your function changed the order of the caller's list. Use sorted(checkouts, ...) instead of checkouts.sort()."
assert "3 of 5 checkouts are overdue (60%)" in STDOUT, "Keep the lines at the bottom that print the demo output."`,
        },
      }],
    },

    // =================================================== 08 FINAL CHECK
    {
      key: 'FINAL', label: 'FINAL', part: 'A + B', quizTotal: 4,
      briefing: 'Final check. Four questions over both parts, then the submission list. Every link you submit will be opened. Open them yourself first.',
      render() {
        return w8Quiz(8, 'Final Check: 4 Questions', [
          ['Someone changes <code>&gt;= 80</code> to <code>&gt; 80</code> in your class. Which test catches it?', [
            'A test with a score of 95',
            'A test with a score of 50',
            'A test with a score of exactly 80',
            'A test that the result is not None'], 2],
          ['Your tool gets a file with 20 records, and record 7 has no <code>borrower</code>. What should a hardened tool do?', [
            'Log a warning that names record 7 and the missing field, then process the other 19',
            'Stop with a KeyError traceback',
            'Skip the record quietly so the output stays clean',
            'Fill in a made-up name and continue'], 0],
          ['It runs for you, but your peer reviewer gets <code>FileNotFoundError: C:/Users/you/data.json</code>. What is the real fix?', [
            'Tell the reviewer to create that folder',
            'Read the path from <code>--input</code> and commit the sample data',
            'Catch the error and print nothing',
            'Send the reviewer the file by email'], 1],
          ['Which part of the final package may AI <strong>not</strong> write?', [
            'Test case ideas', 'Docstring suggestions', 'README wording', 'Your reflection'], 3],
        ]) +
        w8Panel('', 'What You Submit: One Package by Friday, March 5, 11:59 pm Central', `
          <p>One submission in Brightspace for both parts, 90 points. Brightspace Grades shows some items on a larger scale. Your percentage stays the same: 80 out of 90 here appears as 160 out of 180 in Grades.</p>
          <ol>
            <li><strong>GitHub repository link</strong>, final version, set to Public, with <code>README.md</code> at the root, <code>requirements.txt</code>, <code>src/</code>, <code>tests/</code>, sample data, and <code>AI_USAGE.md</code></li>
            <li><strong>Demo video link</strong>, 3 to 5 minutes (YouTube unlisted or similar)</li>
            <li><code>CVNP2646_W8_LASTNAME_FIRSTNAME.pdf</code> with your answers to the four reflection questions, and both links at the top of page 1</li>
          </ol>`) +
        w8Panel('blue', 'Checklist Before You Submit', `
          <h3>Part A: Testing &amp; Documentation (25)</h3>
          <ul class="list">
            <li>At least 3 tests: normal, edge, invalid. All pass</li>
            <li>Missing files, bad JSON, and bad records give a clear message, not a traceback</li>
            <li><code>logging</code> is configured, with sensible levels and no private data</li>
            <li>The README has every section, and every command in it works</li>
            <li>A clean checkout passes, run again after your last commit</li>
          </ul>
          <h3>Part B: Final Submission Package (65)</h3>
          <ul class="list">
            <li>Code is clean and commented, sample input and output are in <code>data/</code></li>
            <li>The demo shows the problem, a live run, 2 or 3 key features, and the impact</li>
            <li><code>AI_USAGE.md</code> has statistics, 3 to 5 prompts, 2 or more modified or rejected examples, and how you verified (or at least three help sources if you used little or no AI)</li>
            <li>All four reflection answers name something specific from your project</li>
          </ul>
          <h3>Also due</h3>
          <ul class="list">
            <li>Repo link posted in GitHub Links and Peer Review by Wednesday, March 3 (20 points)</li>
            <li>Two peer reviews by Friday, March 5 (40 points each)</li>
            <li>Final Quiz by Friday, March 5: 50 questions, one attempt, 90-minute limit once you start. You may use your notes. Every question comes from the Week 1 to 6 quiz pools, so review those quizzes.</li>
            <li>Course-end survey, open through March 5</li>
          </ul>
          <div class="hint-box"><strong>Open both links in a private browser window before you submit.</strong> A link your instructor cannot open cannot be graded.</div>`);
      },
    },
  ],
};
