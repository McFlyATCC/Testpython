/* Week 2 missions: Part A core Python, Part B files, JSON, modules, Git. Format: see ../shared/engine.js */

// ----- small HTML builders used by the missions below -----
function w2Code(code, lang) {
  const kw = 'def|return|if|elif|else|for|in|while|with|as|import|from|and|or|not|True|False|None|pass|try|except';
  const token = new RegExp('(#.*)|("""[\\s\\S]*?"""|f?"(?:\\\\.|[^"\\\\\\n])*"|f?\'(?:\\\\.|[^\'\\\\\\n])*\')|\\b(' + kw + ')\\b|\\b(\\d[\\d_]*(?:\\.\\d+)?)\\b|\\b([A-Za-z_]\\w*)(?=\\()', 'g');
  const classes = ['cm', 'str', 'kw', 'num', 'fn'];
  let html = '', last = 0;
  code = code.replace(/^\n/, '');
  if (lang === 'text' || lang === 'bash') html = escapeHtml(code);
  else {
    code.replace(token, function () {
      const m = arguments, at = m[6];
      const kind = [1, 2, 3, 4, 5].findIndex(function (g) { return m[g] !== undefined; });
      html += escapeHtml(code.slice(last, at)) + '<span class="' + classes[kind] + '">' + escapeHtml(m[0]) + '</span>';
      last = at + m[0].length;
    });
    html += escapeHtml(code.slice(last));
  }
  return '<div class="code-block"><span class="code-lang-tag">' + (lang || 'python') + '</span>' +
    '<button class="copy-btn" type="button" onclick="copyCode(this)">COPY</button><pre>' + html + '</pre></div>';
}
function w2Panel(color, title, body) {
  return '<div class="panel"><div class="panel-accent ' + color + '"></div><div class="panel-title ' + color + '">' + title + '</div>' + body + '</div>';
}
// questions: [text, [options], index of the right option]
function w2Quiz(mission, title, questions, hiddenKey) {
  return '<div class="panel"' + (hiddenKey ? ' id="' + hiddenKey + '-question-panel" style="display:none"' : '') + '>' +
    '<div class="panel-accent amber"></div><div class="panel-title amber">' + title + '</div>' +
    questions.map(function (q, i) {
      return '<div class="quiz-question"><p><strong>Q' + (i + 1) + ':</strong> ' + q[0] + '</p><div class="quiz-options">' +
        q[1].map(function (o, k) { return '<button class="quiz-option" type="button" onclick="answerQuiz(' + mission + ', ' + i + ', this, ' + (k === q[2]) + ')">' + o + '</button>'; }).join('') + '</div></div>';
    }).join('') + '<div id="m' + mission + '-status" class="gate-status"></div></div>';
}
// cards: [title, tag, html]
function w2Cards(key, title, cards) {
  return w2Panel('', title, '<p style="color:var(--text-dim); font-size:0.85em;">Read each card, then click it to mark it as read. The questions unlock after the last one.</p><div class="concept-grid">' +
    cards.map(function (c, i) {
      return '<div class="concept-card" style="min-width:0;" id="card-' + key + '-' + i + '" onclick="visitCard(\'' + key + '\', ' + i + ', ' + cards.length + ')"><h3>' + c[0] + '</h3>' +
        '<p style="color:var(--blue-info); font-size:0.78em; letter-spacing:1px; margin-bottom:8px;">' + c[1] + '</p>' + c[2] + '</div>';
    }).join('') + '</div><div id="card-' + key + '-status" style="color:var(--text-dim); font-size:0.8em; margin-top:8px; letter-spacing:1px;">0 / ' + cards.length + ' cards reviewed</div>');
}
function w2List(items) { return '<ul style="margin-top:10px; padding-left:18px;">' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; }
function w2Everyday(text) { return '<div class="hint-box"><strong>Everyday parallel:</strong> ' + text + '</div>'; }

const WEEK = {
  number: 2,
  operation: 'OPERATION: DATA CORE',
  opens: 'MON JAN 18, 2027',
  due: 'SUN JAN 24, 2027, 11:59 PM CENTRAL',
  completeText: 'OPERATION: DATA CORE complete. You can control types, format results, read and write files, parse JSON, and split a program into modules. Now finish the six assignment programs, push them to GitHub, and submit by Sunday, January 24. Outstanding work, Analyst.',
  missions: [

    // ===== 0 ORIENT =====
    {
      key: 'ORIENT', label: 'ORIENT', part: 'A + B', quizTotal: 3,
      briefing: 'Welcome to OPERATION: DATA CORE. Part A makes your Python correct and readable: indentation, types, conversion, formatted output. Part B puts it to work on real files, JSON, and modules. Two parts, one week, one submission. Read the plan, then move out.',
      render: function () {
        return w2Panel('', 'Two Parts, One Week',
          '<p>This week is about making every tool you write from here on <strong>correct, readable, and predictable</strong>, then feeding it real data. A tool that silently gives a wrong answer because of a type error is worse than a tool that crashes.</p>' +
          '<div class="concept-grid"><div class="concept-card"><h3>Part A: Core Python</h3><p>Three scripts in <code>week2/part_a</code></p>' +
          w2List(['Task 1, powers of 2: <code>subnet_calculator.py</code> or <code>bracket_calculator.py</code>', 'Task 2, score reporter: <code>cvss_reporter.py</code> or <code>rating_reporter.py</code>', 'Task 3, number bases: <code>hex_converter.py</code> or <code>color_converter.py</code>']) +
          '</div><div class="concept-card"><h3>Part B: Files, JSON, Modules</h3><p>Three programs in <code>week2/part_b</code></p>' +
          w2List(['Task 4, JSON parser: <code>threat_parser.py</code> or <code>request_parser.py</code>', 'Task 5, log analyzer: <code>log_analyzer.py</code> or <code>bus_analyzer.py</code>', 'Task 6, four modules: <code>scanner/</code> or <code>theater/</code>']) + '</div></div>') +
        w2Panel('blue', 'Plan for the Week',
          '<table><thead><tr><th>When</th><th>What</th></tr></thead><tbody>' +
          '<tr><td>Mon Jan 18</td><td>College closed for Martin Luther King Jr. Day. The week is open if you want a head start.</td></tr>' +
          '<tr><td>By Wed Jan 20</td><td>Part A: Python Academy page, Missions 01 to 03, Tasks 1 to 3</td></tr>' +
          '<tr><td>Thu Jan 21 to Sat Jan 23</td><td>Part B: Python with JSON and Files page, Missions 04 to 07, Tasks 4 to 6</td></tr>' +
          '<tr><td>Sun Jan 24</td><td>Final push, one 3-6 minute video (audio only is fine; showing your face is preferred), one PDF, and Quiz 2. Everything is due at 11:59 pm Central.</td></tr></tbody></table>') +
        w2Panel('blue', 'Pick a Track',
          '<p>Every challenge comes in two versions. The <strong>Security Track</strong> uses accounts, ports, and logs. The <strong>Everyday Track</strong> uses libraries, bakeries, trails, and hockey. The Python and the difficulty are the same. Switch any time with the buttons at the top of the page. Either version counts.</p>') +
        w2Quiz(0, 'Orientation Check: 3 Questions', [
          ['Your six assignment programs go into which folders?', ['All six in <code>week2/</code>', '<code>week3/</code> for Part A and <code>week4/</code> for Part B', '<code>week2/part_a</code> and <code>week2/part_b</code>', 'One new repository per program'], 2],
          ['What do you turn in to Brightspace by Sunday, January 24?', ['One PDF with your repo link, video link, screenshots, and reflections', 'Six <code>.py</code> files and two videos', 'A separate PDF for each part', 'Only the link to your GitHub repository'], 0],
          ['Which variable name follows both Python syntax rules and PEP 8, the official style guide?', ['<code>failed-attempts</code>', '<code>failed_attempts</code>', '<code>FailedAttempts</code>', '<code>2failed_attempts</code>'], 1],
        ]);
      },
    },

    // ===== 1 SYNTAX =====
    {
      key: 'SYNTAX', label: 'SYNTAX', part: 'A', quizTotal: 2,
      briefing: 'Orientation complete. Now understand indentation. In Python, indentation IS syntax, not style and not preference. Four spaces per level. Blocks are defined by indentation, not curly braces. Get this wrong and nothing runs.',
      render: function () {
        return w2Panel('blue', 'Indentation Is Syntax',
          '<p>In most programming languages, indentation is a style choice. In Python, it is part of the language itself: four spaces per level, consistent throughout the file.</p>') +
        w2Cards('SYNTAX', 'Review All Four Cards', [
          ['Indentation Defines Code Blocks', 'THE RULE', w2Code(String.raw`
# No curly braces: spaces mark the block
def check_port(port):
    if port < 1024:           # 4 spaces
        print("System port")  # 8 spaces
        if port == 22:        # 8 spaces
            print("SSH")      # 12 spaces
    else:                     # back to 4
        print("User port")    # 8 spaces`) + w2List(['Each level of nesting adds 4 spaces', 'The <code>else</code> lines up with its <code>if</code>', 'A line that ends with a colon needs an indented block below it']) +
            w2Everyday('swap the port for an age and the messages for "Child ticket" and "Adult ticket". The shape is identical.')],
          ['The 4-Space Standard', 'PEP 8', w2List(['PEP 8 (Python\'s official style guide) specifies 4 spaces per level', 'Do not use tabs. Mixing tabs and spaces can raise <code>TabError</code>', 'Set your editor to insert 4 spaces when you press Tab (VS Code does this for Python files)', 'Every line in the same block must have the same indentation'])],
          ['Common IndentationError', 'WHAT GOES WRONG', w2Code(String.raw`
def broken_function():
    print("First line")    # 4 spaces
  print("Second line")     # 2 spaces: ERROR

if True:
print("No indent")
# IndentationError: expected an indented block`) + w2List(['Python tells you the line where it got confused. The mistake is on that line or just above it', 'VS Code underlines indentation problems before you run the code'])],
          ['Comments and Docstrings', 'DOCUMENTATION', w2Code(String.raw`
# Single-line comment: starts with a hash

def check_status(code):
    """
    Docstring: says what the function does.
    Shows up in help() and editor tooltips.
    """
    pass  # placeholder that does nothing`) + '<p style="font-size:0.88em;">Your assignment is graded on helpful comments. Explain <em>why</em>, not what the line already says.</p>'],
        ]) +
        w2Quiz(1, 'Syntax Check', [
          ['A line inside a function has 2 spaces while the lines above it have 4. What does Python raise?', ['<code>ValueError</code>', '<code>NameError</code>', '<code>IndentationError</code>', 'Nothing, Python fixes it'], 2],
          ['Where does an <code>else:</code> belong?', ['At the same indentation as its <code>if</code>', 'Indented 4 spaces deeper than its <code>if</code>', 'Always at the left edge of the file', 'On the same line as its <code>if</code>'], 0],
        ], 'SYNTAX');
      },
      challenges: [{
        id: 'w2a1', title: 'Fix the Broken Script',
        security: {
          scenario: 'A teammate pasted this account lockout check from a chat window and the spacing got scrambled. It will not even start.',
          task: 'Repair <code>check_account</code>. There are three mistakes: two indentation errors and one missing character. Do not rewrite the logic. Run it, read the error, fix one thing, and run it again.',
          starter: String.raw`MAX_ATTEMPTS = 5

def check_account(attempts):
    """Return LOCKED when attempts reach the limit, otherwise OK."""
    if attempts >= MAX_ATTEMPTS:
    status = "LOCKED"
    else
        status = "OK"
      return status

print("alice:", check_account(2))
print("bob:", check_account(5))
print("carol:", check_account(9))
`,
          hint: 'The line after an <code>if ...:</code> must be indented 4 more spaces than the <code>if</code>. <code>else</code> needs a colon. <code>return</code> belongs to the function, so it lines up with <code>if</code>.',
          solution: String.raw`MAX_ATTEMPTS = 5

def check_account(attempts):
    """Return LOCKED when attempts reach the limit, otherwise OK."""
    if attempts >= MAX_ATTEMPTS:
        status = "LOCKED"
    else:
        status = "OK"
    return status

print("alice:", check_account(2))
print("bob:", check_account(5))
print("carol:", check_account(9))
`,
          expected: 'alice: OK\nbob: LOCKED\ncarol: LOCKED',
          tests: String.raw`
assert "check_account" in globals(), "Keep the function named check_account."
assert check_account(0) is not None, "check_account(0) returned nothing. Line up return with the if, not inside the else."
assert check_account(20) is not None, "check_account(20) returned nothing. Line up return with the if."
assert check_account(4) == "OK", "4 attempts is under the limit of 5, so it should be OK."
assert check_account(5) == "LOCKED", "5 attempts reaches the limit, so it should be LOCKED."
assert check_account(100) == "LOCKED", "100 attempts should be LOCKED."
assert "bob: LOCKED" in STDOUT, "Keep the three print lines at the bottom, at the left edge."
`,
        },
        everyday: {
          scenario: 'The library desk uses this script to see whether a patron can check out another book. Someone pasted it from an email and the spacing got scrambled. It will not even start.',
          task: 'Repair <code>check_card</code>. There are three mistakes: two indentation errors and one missing character. Do not rewrite the logic. Run it, read the error, fix one thing, and run it again.',
          starter: String.raw`MAX_BOOKS = 5

def check_card(books_out):
    """Return FULL when books_out reaches the limit, otherwise OK."""
    if books_out >= MAX_BOOKS:
    status = "FULL"
    else
        status = "OK"
      return status

print("Alice:", check_card(2))
print("Bob:", check_card(5))
print("Carol:", check_card(9))
`,
          hint: 'The line after an <code>if ...:</code> must be indented 4 more spaces than the <code>if</code>. <code>else</code> needs a colon. <code>return</code> belongs to the function, so it lines up with <code>if</code>.',
          solution: String.raw`MAX_BOOKS = 5

def check_card(books_out):
    """Return FULL when books_out reaches the limit, otherwise OK."""
    if books_out >= MAX_BOOKS:
        status = "FULL"
    else:
        status = "OK"
    return status

print("Alice:", check_card(2))
print("Bob:", check_card(5))
print("Carol:", check_card(9))
`,
          expected: 'Alice: OK\nBob: FULL\nCarol: FULL',
          tests: String.raw`
assert "check_card" in globals(), "Keep the function named check_card."
assert check_card(0) is not None, "check_card(0) returned nothing. Line up return with the if, not inside the else."
assert check_card(20) is not None, "check_card(20) returned nothing. Line up return with the if."
assert check_card(4) == "OK", "4 books is under the limit of 5, so it should be OK."
assert check_card(5) == "FULL", "5 books reaches the limit, so it should be FULL."
assert check_card(100) == "FULL", "100 books should be FULL."
assert "Bob: FULL" in STDOUT, "Keep the three print lines at the bottom, at the left edge."
`,
        },
      }],
    },

    // ===== 2 TYPES =====
    {
      key: 'TYPES', label: 'TYPES', part: 'A', quizTotal: 4,
      briefing: 'Indentation confirmed. Now data types. int for port numbers and counts. float for scores and rates. str for IP addresses and log entries. bool for yes or no decisions. And remember: input() always returns a string. The most common beginner crash is forgetting to convert it.',
      render: function () {
        return w2Cards('TYPES', 'The Four Data Types', [
          ['Integer', 'INT: COUNTS, PORTS, POWERS', w2Code(String.raw`
ssh_port = 22
total_packets = 1_048_576  # underscores ok

print(2 ** 10)    # 1024 (exponent)
print(10 / 5)     # 2.0  (/ gives a float)
print(10 // 3)    # 3    (floor division)
print(10 % 3)     # 1    (remainder)`) + w2Everyday('teams in a league, seats sold, books on a shelf.')],
          ['Float', 'FLOAT: SCORES, RATES', w2Code(String.raw`
cvss_score = 7.5
failure_rate = 0.583

# Precision trap
a = 0.1 + 0.2
print(a)          # 0.30000000000000004
print(a == 0.3)   # False!

# Fix: compare with a tolerance
print(abs(a - 0.3) < 0.0001)  # True`) + w2Everyday('movie ratings, prices, miles. Avoid <code>==</code> between floats that came from a calculation.')],
          ['String', 'STR: IPS, LOG LINES', w2Code(String.raw`
ip = "192.168.1.100"
log = "FAILED LOGIN user=root"

print(ip.split("."))
# ['192', '168', '1', '100']
print(log.startswith("FAILED"))  # True
print("tcp".upper())             # TCP

# Strings never change in place.
# Methods hand back a new string.
new_log = log.replace("FAILED", "BLOCKED")`) + w2Everyday('titles, stop names, a date like <code>"2026-12-01"</code> that you split on dashes.')],
          ['Boolean', 'BOOL: DECISIONS', w2Code(String.raw`
is_admin = True
account_locked = False

if is_admin and not account_locked:
    print("Access granted")

# These count as False:
# 0   0.0   ""   []   {}   None
# Almost everything else is True:
print(bool("False"))  # True! Non-empty text`) + w2Everyday('<code>on_order</code>, <code>is_member</code>, <code>sold_out</code>.')],
        ]) +
        w2Panel('', 'Type Conversion',
          '<p>Python is strongly typed: <code>"7" + 1</code> raises <code>TypeError</code>. You convert on purpose. That forces you to think about what kind of data you have at every step.</p>' + w2Code(String.raw`
port = int("443")         # "443" becomes 443
whole = int(3.9)          # 3 (cuts off, does not round)
score = float("7.5")      # 7.5
message = "Attempts: " + str(5)

# Number bases (you need these for Task 3)
int("FF", 16)             # 255   hex text to a number
hex(255)                  # '0xff' number to hex text`) +
          '<div class="danger-box"><strong>Everything from <code>input()</code> or a text file is a string.</strong> If the user types 7, <code>input()</code> gives you <code>"7"</code>, and <code>100 / "7"</code> is a <code>TypeError</code>. Write <code>int(input("Attempts: "))</code>. <code>int("ssh")</code> raises <code>ValueError</code>.</div>') +
        w2Quiz(2, 'Data Types Check: 4 Questions', [
          ['What does <code>10 // 3</code> return?', ['<code>3.333...</code>', '<code>1</code>', '<code>4</code>', '<code>3</code>'], 3],
          ['What does <code>int(7.9)</code> return?', ['<code>8</code>', '<code>7</code>', '<code>7.9</code>', 'It raises <code>ValueError</code>'], 1],
          ['Which value counts as False in an <code>if</code>?', ['<code>0</code>', '<code>"False"</code>', '<code>[0]</code>', '<code>1</code>'], 0],
          ['<code>score = input("Score: ")</code> and the user types 9. What is <code>score * 2</code>?', ['<code>18</code>', '<code>18.0</code>', '<code>"99"</code>', 'It raises <code>TypeError</code>'], 2],
        ], 'TYPES');
      },
      challenges: [{
        id: 'w2a2', title: 'Split, Convert, Describe',
        security: {
          scenario: 'A network inventory lists services as text, like <code>443/tcp</code>. You need the port as a real number, plus its hex value for a packet capture tool.',
          task: 'Finish <code>describe_service(text)</code>. Split the text on the slash, convert the port to an <code>int</code>, make the protocol uppercase, and <strong>return</strong> a string in the format shown below.',
          starter: String.raw`def describe_service(text):
    """Turn "443/tcp" into "TCP port 443 = 0x1bb"."""
    parts = text.split("/")
    # TODO: port is the first part, converted to an int
    # TODO: protocol is the second part, in uppercase
    # TODO: return an f-string that uses hex(port)


print(describe_service("443/tcp"))
print(describe_service("53/udp"))
print(describe_service("22/tcp"))
`,
          hint: '<code>parts[0]</code> is the text <code>"443"</code>. <code>hex()</code> only accepts an integer, so convert first: <code>port = int(parts[0])</code>. Then <code>return f"{protocol} port {port} = {hex(port)}"</code>.',
          solution: String.raw`def describe_service(text):
    """Turn "443/tcp" into "TCP port 443 = 0x1bb"."""
    parts = text.split("/")
    port = int(parts[0])
    protocol = parts[1].upper()
    return f"{protocol} port {port} = {hex(port)}"


print(describe_service("443/tcp"))
print(describe_service("53/udp"))
print(describe_service("22/tcp"))
`,
          expected: 'TCP port 443 = 0x1bb\nUDP port 53 = 0x35\nTCP port 22 = 0x16',
          tests: String.raw`
_r = describe_service("8080/tcp")
assert _r is not None, "describe_service returned None. Use return, not print, inside the function."
assert isinstance(_r, str), "describe_service should return one string."
assert "TCP" in _r, "Make the protocol uppercase with .upper()."
assert "0x1f90" in _r, "The hex value is missing. Use hex(port) on the integer."
assert _r == "TCP port 8080 = 0x1f90", "Check spacing and order. For 8080/tcp I expected 'TCP port 8080 = 0x1f90' but got '" + _r + "'."
assert describe_service("0443/udp") == "UDP port 443 = 0x1bb", "Print the converted integer, not the original text ('0443' should become 443)."
assert "UDP port 53 = 0x35" in STDOUT, "Keep the three print lines at the bottom."
`,
        },
        everyday: {
          scenario: 'A smart porch light saves its slider positions as text, like <code>255/red</code>. The light needs the position as a real number, plus its hex value for the color code.',
          task: 'Finish <code>describe_slider(text)</code>. Split the text on the slash, convert the level to an <code>int</code>, make the color uppercase, and <strong>return</strong> a string in the format shown below.',
          starter: String.raw`def describe_slider(text):
    """Turn "255/red" into "RED level 255 = 0xff"."""
    parts = text.split("/")
    # TODO: level is the first part, converted to an int
    # TODO: color is the second part, in uppercase
    # TODO: return an f-string that uses hex(level)


print(describe_slider("255/red"))
print(describe_slider("128/green"))
print(describe_slider("20/blue"))
`,
          hint: '<code>parts[0]</code> is the text <code>"255"</code>. <code>hex()</code> only accepts an integer, so convert first: <code>level = int(parts[0])</code>. Then <code>return f"{color} level {level} = {hex(level)}"</code>.',
          solution: String.raw`def describe_slider(text):
    """Turn "255/red" into "RED level 255 = 0xff"."""
    parts = text.split("/")
    level = int(parts[0])
    color = parts[1].upper()
    return f"{color} level {level} = {hex(level)}"


print(describe_slider("255/red"))
print(describe_slider("128/green"))
print(describe_slider("20/blue"))
`,
          expected: 'RED level 255 = 0xff\nGREEN level 128 = 0x80\nBLUE level 20 = 0x14',
          tests: String.raw`
_r = describe_slider("90/amber")
assert _r is not None, "describe_slider returned None. Use return, not print, inside the function."
assert isinstance(_r, str), "describe_slider should return one string."
assert "AMBER" in _r, "Make the color uppercase with .upper()."
assert "0x5a" in _r, "The hex value is missing. Use hex(level) on the integer."
assert _r == "AMBER level 90 = 0x5a", "Check spacing and order. For 90/amber I expected 'AMBER level 90 = 0x5a' but got '" + _r + "'."
assert describe_slider("007/red") == "RED level 7 = 0x7", "Print the converted integer, not the original text ('007' should become 7)."
assert "GREEN level 128 = 0x80" in STDOUT, "Keep the three print lines at the bottom."
`,
        },
      }],
    },

    // ===== 3 CALCS =====
    {
      key: 'CALCS', label: 'CALCS', part: 'A', quizTotal: 2,
      briefing: 'Type conversion locked. Now perform professional calculations. Weighted scoring. UPPERCASE constants. Multi-line expressions with parentheses. f-strings with decimal precision. This is how working tools compute and display results, and it closes out Part A.',
      render: function () {
        return w2Panel('blue', 'Weighted Scores and Constants',
          '<p>Working tools do not dump raw numbers. They produce <strong>weighted, formatted, readable results</strong>.</p>' + w2Code(String.raw`
# UPPERCASE names tell readers: this value never changes
VULN_WEIGHT     = 0.4
EXPLOIT_WEIGHT  = 0.3
ASSET_WEIGHT    = 0.2
EXPOSURE_WEIGHT = 0.1
# The weights add up to 1.0

vulnerability_score  = 85
exploit_availability = 90
asset_criticality    = 75
current_exposure     = 60

# Parentheses let one expression span several lines
threat_score = (
    vulnerability_score  * VULN_WEIGHT    +
    exploit_availability * EXPLOIT_WEIGHT +
    asset_criticality    * ASSET_WEIGHT   +
    current_exposure     * EXPOSURE_WEIGHT
)

print(f"Threat Score: {threat_score:.1f}/100")  # Threat Score: 82.0/100`) +
          w2Everyday('a course grade works the same way: homework * 0.4 + quizzes * 0.3 + project * 0.3.')) +
        w2Panel('', 'F-String Formatting Reference', w2Code(String.raw`
score = 87.654
count = 1234567
rate = 0.583
name = "Router"

print(f"{score:.0f}")      # 88         (rounds)
print(f"{score:.2f}")      # 87.65
print(f"{score:>10.2f}")   #      87.65 (right-aligned, 10 wide)
print(f"{name:<10}|")      # Router    |(left-aligned, 10 wide)
print(f"{count:,}")        # 1,234,567
print(f"{rate:.1%}")       # 58.3%      (multiplies by 100 for you)
print("=" * 40)            # a divider line`)) +
        w2Panel('', 'Check the Highest Range First',
          '<p>Task 2 sorts a score into categories. Python stops at the first condition that is true, so start at the top and work down.</p>' + w2Code(String.raw`
if temperature >= 90:
    label = "HOT"
elif temperature >= 60:    # only reached when it is below 90
    label = "WARM"
else:
    label = "COLD"`)) +
        w2Quiz(3, 'Calculations Check', [
          ['What does <code>f"{0.583:.1%}"</code> produce?', ['<code>0.6%</code>', '<code>58%</code>', '<code>0.583%</code>', '<code>58.3%</code>'], 3],
          ['Why is <code>VULN_WEIGHT</code> written in uppercase?', ['Python makes uppercase variables read-only', 'It tells readers the value is a constant that should not change', 'Uppercase names run faster', 'Only uppercase names can hold floats'], 1],
        ]);
      },
      challenges: [{
        id: 'w2a3', title: 'Weighted Score Report',
        security: {
          scenario: 'Your team has more findings than time. You will rank each system by a weighted risk score: likelihood counts for 60 percent and impact for 40 percent.',
          task: 'Finish both functions. <code>risk_score</code> returns the weighted number. <code>report_line</code> returns one formatted line: the name left-aligned in 14 characters, the score with one decimal, then <code>ACT NOW</code> for 70 or higher and <code>MONITOR</code> for anything lower.',
          starter: String.raw`LIKELIHOOD_WEIGHT = 0.6
IMPACT_WEIGHT = 0.4


def risk_score(likelihood, impact):
    """Return the weighted score (0 to 100)."""
    # TODO: multiply each value by its weight and add them


def report_line(name, likelihood, impact):
    """Return a line like: Web server    |  84.0 | ACT NOW"""
    score = risk_score(likelihood, impact)
    # TODO: choose the action
    # TODO: return f"{name:<14}| {score:>5.1f} | {action}"


print(report_line("Web server", 90, 75))
print(report_line("Mail gateway", 70, 70))
print(report_line("Print server", 30, 45))
`,
          hint: 'Return the calculation: <code>return likelihood * LIKELIHOOD_WEIGHT + impact * IMPACT_WEIGHT</code>. In <code>report_line</code>, use <code>if score &gt;= 70:</code> to set <code>action</code>, then return the f-string from the comment.',
          solution: String.raw`LIKELIHOOD_WEIGHT = 0.6
IMPACT_WEIGHT = 0.4


def risk_score(likelihood, impact):
    """Return the weighted score (0 to 100)."""
    return likelihood * LIKELIHOOD_WEIGHT + impact * IMPACT_WEIGHT


def report_line(name, likelihood, impact):
    """Return a line like: Web server    |  84.0 | ACT NOW"""
    score = risk_score(likelihood, impact)
    if score >= 70:
        action = "ACT NOW"
    else:
        action = "MONITOR"
    return f"{name:<14}| {score:>5.1f} | {action}"


print(report_line("Web server", 90, 75))
print(report_line("Mail gateway", 70, 70))
print(report_line("Print server", 30, 45))
`,
          expected: 'Web server    |  84.0 | ACT NOW\nMail gateway  |  70.0 | ACT NOW\nPrint server  |  36.0 | MONITOR',
          tests: String.raw`
_s = risk_score(50, 100)
assert _s is not None, "risk_score returned None. Did you forget return?"
assert abs(_s - 80) > 0.01, "The weights look swapped. Likelihood gets 0.6 and impact gets 0.4."
assert abs(_s - 70) < 0.01, "risk_score(50, 100) should be 70: 50 * 0.6 + 100 * 0.4. Yours gave " + str(_s) + "."
assert abs(risk_score(10, 20) - 14) < 0.01, "risk_score(10, 20) should be 14. Use the parameters, not fixed numbers."
_l = report_line("DNS", 100, 100)
assert _l is not None, "report_line returned None. Return the f-string instead of printing it."
assert "ACT NOW" in _l, "A score of 100 should say ACT NOW."
assert "MONITOR" in report_line("DNS", 0, 0), "A score of 0 should say MONITOR."
assert "ACT NOW" in report_line("DNS", 70, 70), "A score of exactly 70 should say ACT NOW. Use >= instead of >."
assert _l == "DNS           | 100.0 | ACT NOW", "Close. Check the format: name:<14, score:>5.1f, with | between the columns."
assert "Print server  |  36.0 | MONITOR" in STDOUT, "Keep the three print lines at the bottom."
`,
        },
        everyday: {
          scenario: 'You are scoring a chili cook-off. Taste counts for 60 percent and presentation for 40 percent, and the best entries win a ribbon.',
          task: 'Finish both functions. <code>chili_score</code> returns the weighted number. <code>report_line</code> returns one formatted line: the name left-aligned in 14 characters, the score with one decimal, then <code>RIBBON</code> for 70 or higher and <code>THANKS</code> for anything lower.',
          starter: String.raw`TASTE_WEIGHT = 0.6
LOOKS_WEIGHT = 0.4


def chili_score(taste, looks):
    """Return the weighted score (0 to 100)."""
    # TODO: multiply each value by its weight and add them


def report_line(name, taste, looks):
    """Return a line like: Smoky Joe     |  84.0 | RIBBON"""
    score = chili_score(taste, looks)
    # TODO: choose the prize
    # TODO: return f"{name:<14}| {score:>5.1f} | {prize}"


print(report_line("Smoky Joe", 90, 75))
print(report_line("Green Machine", 70, 70))
print(report_line("Mild Mannered", 30, 45))
`,
          hint: 'Return the calculation: <code>return taste * TASTE_WEIGHT + looks * LOOKS_WEIGHT</code>. In <code>report_line</code>, use <code>if score &gt;= 70:</code> to set <code>prize</code>, then return the f-string from the comment.',
          solution: String.raw`TASTE_WEIGHT = 0.6
LOOKS_WEIGHT = 0.4


def chili_score(taste, looks):
    """Return the weighted score (0 to 100)."""
    return taste * TASTE_WEIGHT + looks * LOOKS_WEIGHT


def report_line(name, taste, looks):
    """Return a line like: Smoky Joe     |  84.0 | RIBBON"""
    score = chili_score(taste, looks)
    if score >= 70:
        prize = "RIBBON"
    else:
        prize = "THANKS"
    return f"{name:<14}| {score:>5.1f} | {prize}"


print(report_line("Smoky Joe", 90, 75))
print(report_line("Green Machine", 70, 70))
print(report_line("Mild Mannered", 30, 45))
`,
          expected: 'Smoky Joe     |  84.0 | RIBBON\nGreen Machine |  70.0 | RIBBON\nMild Mannered |  36.0 | THANKS',
          tests: String.raw`
_s = chili_score(50, 100)
assert _s is not None, "chili_score returned None. Did you forget return?"
assert abs(_s - 80) > 0.01, "The weights look swapped. Taste gets 0.6 and looks gets 0.4."
assert abs(_s - 70) < 0.01, "chili_score(50, 100) should be 70: 50 * 0.6 + 100 * 0.4. Yours gave " + str(_s) + "."
assert abs(chili_score(10, 20) - 14) < 0.01, "chili_score(10, 20) should be 14. Use the parameters, not fixed numbers."
_l = report_line("Bo", 100, 100)
assert _l is not None, "report_line returned None. Return the f-string instead of printing it."
assert "RIBBON" in _l, "A score of 100 should say RIBBON."
assert "THANKS" in report_line("Bo", 0, 0), "A score of 0 should say THANKS."
assert "RIBBON" in report_line("Bo", 70, 70), "A score of exactly 70 should say RIBBON. Use >= instead of >."
assert _l == "Bo            | 100.0 | RIBBON", "Close. Check the format: name:<14, score:>5.1f, with | between the columns."
assert "Mild Mannered |  36.0 | THANKS" in STDOUT, "Keep the three print lines at the bottom."
`,
        },
      }],
    },

    // ===== 4 FILES =====
    {
      key: 'FILES', label: 'FILES', part: 'B', quizTotal: 3,
      briefing: 'Part A complete. Part B starts with file operations. Context managers close files automatically, even when errors occur. File modes decide what you can do, and "w" erases existing content. Know the difference before you touch evidence.',
      render: function () {
        return w2Cards('FILES', 'File Operations with Context Managers', [
          ['The with Statement', 'FOUNDATION', w2Code(String.raw`
# Risky: an error before close()
# leaves the file open
f = open("security.log", "r")
data = f.read()
f.close()

# Safe: a context manager
with open("security.log", "r") as f:
    data = f.read()
# closed here, even after an error`) + w2Everyday('the same two lines read <code>recipe.txt</code> or <code>bus.log</code>.')],
          ['File Modes', 'KNOW THESE', w2Code(String.raw`
"r"   # read only (the default)
"w"   # write: creates the file,
      # or ERASES what was there
"a"   # append: adds to the end
"x"   # create: fails if it exists
"rb"  # read raw bytes, for files that
      # are not text (.pcap, .jpg)`) + '<p style="font-size:0.88em;">Never use <code>"w"</code> when you mean <code>"a"</code>. Python does not warn you.</p>'],
          ['Reading Line by Line', 'MEMORY EFFICIENT', w2Code(String.raw`
with open("security.log") as f:
    for line in f:
        parts = line.split()
        # "2026-12-01 08:15 FAILED bob"
        # parts[2] is "FAILED"
        if parts[2] == "FAILED":
            print(parts[3])`) + w2List(['<code>for line in f</code> reads one line at a time, so huge logs are fine', '<code>f.read()</code> gives one big string, <code>f.readlines()</code> gives a list', '<code>line.split()</code> also drops the newline at the end'])],
          ['Writing Reports', 'NEWLINES ARE YOUR JOB', w2Code(String.raw`
with open("report.txt", "w") as f:
    f.write("=== Report ===\n")
    f.write("3 failed logins\n")

# Add more later without erasing
with open("report.txt", "a") as f:
    f.write("Reviewed by: Sam\n")`) + '<p style="font-size:0.88em;"><code>write()</code> does not add a line break. Without <code>\\n</code> everything lands on one line.</p>'],
        ]) +
        w2Quiz(4, 'File Operations Check: 3 Questions', [
          ['You need to add entries to an existing log without erasing it. Which mode?', ['<code>"a"</code>', '<code>"w"</code>', '<code>"r"</code>', '<code>"x"</code>'], 0],
          ['What does <code>for line in f:</code> do when <code>f</code> is an open text file?', ['Loops over every character', 'Loads the whole file, then loops', 'Reads one line at a time', 'Fails unless you call <code>f.readlines()</code> first'], 2],
          ['An error happens inside a <code>with open(...)</code> block. What happens to the file?', ['It stays open until you restart Python', 'It is closed automatically', 'It is deleted', 'You must call <code>f.close()</code> in the error handler'], 1],
        ], 'FILES');
      },
      challenges: [{
        id: 'w2b1', title: 'Log File to Text File',
        security: {
          scenario: 'The help desk exported today\'s login log. You need the name of every user whose login failed, saved to a file so someone can call them.',
          task: 'Finish <code>failed_users(filename)</code> so it reads the log and returns a list of user names from the <code>FAILED</code> lines, in order. Then write those names to <code>call_list.txt</code>, one per line. The starter creates <code>logins.log</code> for you.',
          starter: String.raw`# Setup: creates the practice log. Leave this part alone.
with open("logins.log", "w") as f:
    f.write("2026-12-01 08:15 FAILED bob\n")
    f.write("2026-12-01 08:17 SUCCESS alice\n")
    f.write("2026-12-01 08:20 FAILED dana\n")
    f.write("2026-12-01 08:31 SUCCESS FAILED_test_user\n")


def failed_users(filename):
    """Return a list of the users with a FAILED login."""
    users = []
    # TODO: open filename using with, and loop over the lines
    # TODO: split each line; parts[2] is the result, parts[3] is the user
    return users


users = failed_users("logins.log")

# TODO: write each user to call_list.txt, one per line

print("Users to call:", users)
with open("call_list.txt") as f:
    print(f.read())
`,
          hint: 'Inside the loop: <code>parts = line.split()</code>, then <code>if parts[2] == "FAILED":</code> append <code>parts[3]</code>. To save: <code>with open("call_list.txt", "w") as f:</code> and <code>f.write(user + "\\n")</code> for each user.',
          solution: String.raw`# Setup: creates the practice log. Leave this part alone.
with open("logins.log", "w") as f:
    f.write("2026-12-01 08:15 FAILED bob\n")
    f.write("2026-12-01 08:17 SUCCESS alice\n")
    f.write("2026-12-01 08:20 FAILED dana\n")
    f.write("2026-12-01 08:31 SUCCESS FAILED_test_user\n")


def failed_users(filename):
    """Return a list of the users with a FAILED login."""
    users = []
    with open(filename) as f:
        for line in f:
            parts = line.split()
            if parts[2] == "FAILED":
                users.append(parts[3])
    return users


users = failed_users("logins.log")

with open("call_list.txt", "w") as f:
    for user in users:
        f.write(user + "\n")

print("Users to call:", users)
with open("call_list.txt") as f:
    print(f.read())
`,
          expected: "Users to call: ['bob', 'dana']\nbob\ndana",
          tests: String.raw`
_u = failed_users("logins.log")
assert _u, "failed_users returned an empty list. Open the file, loop over the lines, and append matching users."
assert "FAILED_test_user" not in _u, "One successful login has FAILED in the user name. Compare parts[2] == 'FAILED' instead of searching the whole line."
assert _u == ["bob", "dana"], "Expected ['bob', 'dana'] from logins.log but got " + str(_u) + "."
with open("_check.log", "w") as _f:
    _f.write("2026-12-02 09:00 FAILED zoe\n2026-12-02 09:01 SUCCESS bob\n2026-12-02 09:02 FAILED eli\n")
assert failed_users("_check.log") == ["zoe", "eli"], "I tried a different log and got the wrong users. Open the filename parameter, not a fixed name."
with open("call_list.txt") as _f:
    _t = _f.read()
assert _t.strip(), "call_list.txt is empty. Write the names inside the with block."
assert "bobdana" not in _t, "The names ran together. Add a newline after each name."
assert _t.split() == ["bob", "dana"], "call_list.txt should hold only bob and dana, once each. Open it with 'w' so old runs are replaced."
assert len(_t.strip().splitlines()) == 2, "Put each name on its own line in call_list.txt."
`,
        },
        everyday: {
          scenario: 'A bakery exported this morning\'s order log. You need the name of every item that came out late, saved to a file so the owner can apologize to those customers.',
          task: 'Finish <code>late_items(filename)</code> so it reads the log and returns a list of item names from the <code>LATE</code> lines, in order. Then write those names to <code>late_list.txt</code>, one per line. The starter creates <code>orders.log</code> for you.',
          starter: String.raw`# Setup: creates the practice log. Leave this part alone.
with open("orders.log", "w") as f:
    f.write("2026-12-01 08:15 LATE muffins\n")
    f.write("2026-12-01 08:17 READY bagels\n")
    f.write("2026-12-01 08:20 LATE scones\n")
    f.write("2026-12-01 08:31 READY LATE_night_cookies\n")


def late_items(filename):
    """Return a list of the items that were LATE."""
    items = []
    # TODO: open filename using with, and loop over the lines
    # TODO: split each line; parts[2] is the status, parts[3] is the item
    return items


items = late_items("orders.log")

# TODO: write each item to late_list.txt, one per line

print("Late items:", items)
with open("late_list.txt") as f:
    print(f.read())
`,
          hint: 'Inside the loop: <code>parts = line.split()</code>, then <code>if parts[2] == "LATE":</code> append <code>parts[3]</code>. To save: <code>with open("late_list.txt", "w") as f:</code> and <code>f.write(item + "\\n")</code> for each item.',
          solution: String.raw`# Setup: creates the practice log. Leave this part alone.
with open("orders.log", "w") as f:
    f.write("2026-12-01 08:15 LATE muffins\n")
    f.write("2026-12-01 08:17 READY bagels\n")
    f.write("2026-12-01 08:20 LATE scones\n")
    f.write("2026-12-01 08:31 READY LATE_night_cookies\n")


def late_items(filename):
    """Return a list of the items that were LATE."""
    items = []
    with open(filename) as f:
        for line in f:
            parts = line.split()
            if parts[2] == "LATE":
                items.append(parts[3])
    return items


items = late_items("orders.log")

with open("late_list.txt", "w") as f:
    for item in items:
        f.write(item + "\n")

print("Late items:", items)
with open("late_list.txt") as f:
    print(f.read())
`,
          expected: "Late items: ['muffins', 'scones']\nmuffins\nscones",
          tests: String.raw`
_u = late_items("orders.log")
assert _u, "late_items returned an empty list. Open the file, loop over the lines, and append matching items."
assert "LATE_night_cookies" not in _u, "One order that was READY has LATE in the item name. Compare parts[2] == 'LATE' instead of searching the whole line."
assert _u == ["muffins", "scones"], "Expected ['muffins', 'scones'] from orders.log but got " + str(_u) + "."
with open("_check.log", "w") as _f:
    _f.write("2026-12-02 09:00 LATE pie\n2026-12-02 09:01 READY muffins\n2026-12-02 09:02 LATE bread\n")
assert late_items("_check.log") == ["pie", "bread"], "I tried a different log and got the wrong items. Open the filename parameter, not a fixed name."
with open("late_list.txt") as _f:
    _t = _f.read()
assert _t.strip(), "late_list.txt is empty. Write the names inside the with block."
assert "muffinsscones" not in _t, "The names ran together. Add a newline after each name."
assert _t.split() == ["muffins", "scones"], "late_list.txt should hold only muffins and scones, once each. Open it with 'w' so old runs are replaced."
assert len(_t.strip().splitlines()) == 2, "Put each name on its own line in late_list.txt."
`,
        },
      }],
    },

    // ===== 5 JSON =====
    {
      key: 'JSON', label: 'JSON', part: 'B', quizTotal: 3,
      briefing: 'File operations confirmed. Now parse JSON, the format most web services use to trade data. Four functions cover everything: loads(), dumps(), load(), dump(). The "s" means string. No "s" means file. Memorize these four.',
      render: function () {
        return w2Cards('JSON', 'The Complete JSON Toolkit', [
          ['JSON Structure', 'DATA FORMAT', w2Code(String.raw`
{
  "ip": "203.0.113.45",
  "threat_score": 85,
  "categories": ["brute_force", "scan"],
  "malicious": true,
  "last_checked": null,
  "source": {
    "name": "ThreatFeed",
    "confidence": 0.95
  }
}`, 'json') + '<p style="font-size:0.88em;"><code>{}</code> becomes a <code>dict</code>, <code>[]</code> a <code>list</code>, <code>true</code>/<code>false</code> become <code>True</code>/<code>False</code>, and <code>null</code> becomes <code>None</code>. JSON needs double quotes and allows no trailing commas.</p>' + w2Everyday('a playlist, a library catalog, and a bus schedule all arrive in this shape.')],
          ['The Four Functions', 'CORE TOOLKIT', w2Code(String.raw`
import json

# Strings: the s stands for string
data = json.loads(text)
text = json.dumps(data, indent=2)

# Files: no s
with open("feed.json") as f:
    data = json.load(f)
with open("out.json", "w") as f:
    json.dump(data, f, indent=2)`)],
          ['Reaching Nested Data', 'NAVIGATION', w2Code(String.raw`
feed = {
    "feed_name": "Daily Feed",
    "threats": [
        {"id": "T1",
         "source": {"country": "US"}}
    ]
}

feed["feed_name"]          # "Daily Feed"
feed["threats"][0]["id"]   # "T1"

for threat in feed["threats"]:
    print(threat["source"]["country"])

# Missing key? .get() returns a default
# instead of raising KeyError
score = threat.get("score", 0)   # 0`)],
          ['Load, Filter, Save', 'FULL PIPELINE', w2Code(String.raw`
import json

with open("feed.json") as f:
    feed = json.load(f)

urgent = []
for threat in feed["threats"]:
    if threat["severity"] == "CRITICAL":
        urgent.append(threat["id"])

with open("urgent.json", "w") as f:
    json.dump({"ids": urgent}, f, indent=2)`) + '<p style="font-size:0.88em;">Task 4 and Task 5 both use pieces of this pattern.</p>'],
        ]) +
        w2Quiz(5, 'JSON Check: 3 Questions', [
          ['You have an open file object <code>f</code> that holds JSON. Which call gives you the Python data?', ['<code>json.loads(f)</code>', '<code>json.dump(f)</code>', '<code>json.read(f)</code>', '<code>json.load(f)</code>'], 3],
          ['Which function turns a dictionary into a JSON <em>string</em>?', ['<code>json.load()</code>', '<code>json.dumps()</code>', '<code>json.loads()</code>', '<code>json.dump()</code>'], 1],
          ['The key <code>"score"</code> is missing from <code>item</code>. What does <code>item.get("score", 0)</code> do?', ['Raises <code>KeyError</code>', 'Returns <code>None</code>', 'Returns <code>0</code>', 'Adds the key to the dictionary'], 2],
        ], 'JSON');
      },
      challenges: [{
        id: 'w2b2', title: 'Filter a JSON File',
        security: {
          scenario: 'A scanner exported its results to <code>hosts.json</code>. You want only the hosts with a high score. One host was offline, so its <code>risk</code> has no score at all.',
          task: 'Finish <code>hosts_over(data, minimum)</code>. Return a list of host names whose <code>risk</code> score is at least <code>minimum</code>, treating a missing score as 0. Then load <code>hosts.json</code> with <code>json.load()</code>, and save the result to <code>high_risk.json</code> with <code>json.dump()</code>.',
          starter: String.raw`import json

# Setup: creates the practice file. Leave this part alone.
with open("hosts.json", "w") as f:
    f.write("""{
  "scan": "Tuesday scan",
  "hosts": [
    {"name": "web01", "risk": {"score": 92, "level": "high"}},
    {"name": "mail01", "risk": {"score": 41, "level": "low"}},
    {"name": "lab07", "risk": {"level": "unknown"}},
    {"name": "db02", "risk": {"score": 80, "level": "high"}}
  ]
}""")


def hosts_over(data, minimum):
    """Return names of hosts with a risk score of minimum or more."""
    names = []
    # TODO: loop over data["hosts"]
    # TODO: get the score from the nested risk dictionary with .get()
    return names


# TODO: load hosts.json into data
data = {"hosts": []}

high = hosts_over(data, 80)
print("High risk:", high)

# TODO: save {"count": ..., "hosts": ...} to high_risk.json with indent=2

with open("high_risk.json") as f:
    print(f.read())
`,
          hint: 'The score is two levels down: <code>host["risk"].get("score", 0)</code>. Load with <code>with open("hosts.json") as f:</code> and <code>data = json.load(f)</code>. Save with <code>json.dump({"count": len(high), "hosts": high}, f, indent=2)</code>.',
          solution: String.raw`import json

# Setup: creates the practice file. Leave this part alone.
with open("hosts.json", "w") as f:
    f.write("""{
  "scan": "Tuesday scan",
  "hosts": [
    {"name": "web01", "risk": {"score": 92, "level": "high"}},
    {"name": "mail01", "risk": {"score": 41, "level": "low"}},
    {"name": "lab07", "risk": {"level": "unknown"}},
    {"name": "db02", "risk": {"score": 80, "level": "high"}}
  ]
}""")


def hosts_over(data, minimum):
    """Return names of hosts with a risk score of minimum or more."""
    names = []
    for host in data["hosts"]:
        score = host["risk"].get("score", 0)
        if score >= minimum:
            names.append(host["name"])
    return names


with open("hosts.json") as f:
    data = json.load(f)

high = hosts_over(data, 80)
print("High risk:", high)

with open("high_risk.json", "w") as f:
    json.dump({"count": len(high), "hosts": high}, f, indent=2)

with open("high_risk.json") as f:
    print(f.read())
`,
          expected: `High risk: ['web01', 'db02']
{
  "count": 2,
  "hosts": [
    "web01",
    "db02"
  ]
}`,
          tests: String.raw`
_d = {"hosts": [{"name": "a", "risk": {"score": 50}}, {"name": "b", "risk": {}}, {"name": "c", "risk": {"score": 49}}]}
_r = hosts_over(_d, 50)
assert _r, "hosts_over returned an empty list for data that has a match. Loop over data['hosts'] and append names."
assert "c" not in _r, "hosts_over ignored the minimum. Compare the score to the minimum parameter."
assert _r == ["a"], "With a minimum of 50 I expected ['a'] but got " + str(_r) + "."
assert hosts_over(_d, 0) == ["a", "b", "c"], "A missing score should count as 0, so a minimum of 0 keeps every host."
assert len(data["hosts"]) == 4, "Load hosts.json into data with json.load(f)."
import json as _json
with open("high_risk.json") as _f:
    _t = _f.read()
try:
    _j = _json.loads(_t)
except ValueError:
    raise AssertionError("high_risk.json is not valid JSON. Save it with json.dump, not str().")
assert isinstance(_j, dict) and _j.get("hosts") == ["web01", "db02"], "high_risk.json should have a 'hosts' list with web01 and db02. A score equal to the minimum counts."
assert _j.get("count") == 2, "high_risk.json needs a 'count' of 2. Use len(high)."
assert "\n" in _t, "Add indent=2 to json.dump so people can read the file."
assert "High risk: ['web01', 'db02']" in STDOUT, "Keep the line that prints the high risk list."
`,
        },
        everyday: {
          scenario: 'A state park exported its trails to <code>trails.json</code>. Your group wants only the long hikes. One new trail has not been measured, so its <code>length</code> has no miles at all.',
          task: 'Finish <code>trails_over(data, minimum)</code>. Return a list of trail names whose <code>length</code> in miles is at least <code>minimum</code>, treating missing miles as 0. Then load <code>trails.json</code> with <code>json.load()</code>, and save the result to <code>long_hikes.json</code> with <code>json.dump()</code>.',
          starter: String.raw`import json

# Setup: creates the practice file. Leave this part alone.
with open("trails.json", "w") as f:
    f.write("""{
  "park": "Glacial Lakes",
  "trails": [
    {"name": "Kettle Ridge", "length": {"miles": 9, "label": "long"}},
    {"name": "Boardwalk", "length": {"miles": 1, "label": "short"}},
    {"name": "New Spur", "length": {"label": "unmeasured"}},
    {"name": "Oak Savanna", "length": {"miles": 6, "label": "long"}}
  ]
}""")


def trails_over(data, minimum):
    """Return names of trails that are minimum miles or longer."""
    names = []
    # TODO: loop over data["trails"]
    # TODO: get the miles from the nested length dictionary with .get()
    return names


# TODO: load trails.json into data
data = {"trails": []}

long_hikes = trails_over(data, 6)
print("Long hikes:", long_hikes)

# TODO: save {"count": ..., "trails": ...} to long_hikes.json with indent=2

with open("long_hikes.json") as f:
    print(f.read())
`,
          hint: 'The miles are two levels down: <code>trail["length"].get("miles", 0)</code>. Load with <code>with open("trails.json") as f:</code> and <code>data = json.load(f)</code>. Save with <code>json.dump({"count": len(long_hikes), "trails": long_hikes}, f, indent=2)</code>.',
          solution: String.raw`import json

# Setup: creates the practice file. Leave this part alone.
with open("trails.json", "w") as f:
    f.write("""{
  "park": "Glacial Lakes",
  "trails": [
    {"name": "Kettle Ridge", "length": {"miles": 9, "label": "long"}},
    {"name": "Boardwalk", "length": {"miles": 1, "label": "short"}},
    {"name": "New Spur", "length": {"label": "unmeasured"}},
    {"name": "Oak Savanna", "length": {"miles": 6, "label": "long"}}
  ]
}""")


def trails_over(data, minimum):
    """Return names of trails that are minimum miles or longer."""
    names = []
    for trail in data["trails"]:
        miles = trail["length"].get("miles", 0)
        if miles >= minimum:
            names.append(trail["name"])
    return names


with open("trails.json") as f:
    data = json.load(f)

long_hikes = trails_over(data, 6)
print("Long hikes:", long_hikes)

with open("long_hikes.json", "w") as f:
    json.dump({"count": len(long_hikes), "trails": long_hikes}, f, indent=2)

with open("long_hikes.json") as f:
    print(f.read())
`,
          expected: `Long hikes: ['Kettle Ridge', 'Oak Savanna']
{
  "count": 2,
  "trails": [
    "Kettle Ridge",
    "Oak Savanna"
  ]
}`,
          tests: String.raw`
_d = {"trails": [{"name": "a", "length": {"miles": 5}}, {"name": "b", "length": {}}, {"name": "c", "length": {"miles": 4}}]}
_r = trails_over(_d, 5)
assert _r, "trails_over returned an empty list for data that has a match. Loop over data['trails'] and append names."
assert "c" not in _r, "trails_over ignored the minimum. Compare the miles to the minimum parameter."
assert _r == ["a"], "With a minimum of 5 I expected ['a'] but got " + str(_r) + "."
assert trails_over(_d, 0) == ["a", "b", "c"], "Missing miles should count as 0, so a minimum of 0 keeps every trail."
assert len(data["trails"]) == 4, "Load trails.json into data with json.load(f)."
import json as _json
with open("long_hikes.json") as _f:
    _t = _f.read()
try:
    _j = _json.loads(_t)
except ValueError:
    raise AssertionError("long_hikes.json is not valid JSON. Save it with json.dump, not str().")
assert isinstance(_j, dict) and _j.get("trails") == ["Kettle Ridge", "Oak Savanna"], "long_hikes.json should have a 'trails' list with Kettle Ridge and Oak Savanna. A length equal to the minimum counts."
assert _j.get("count") == 2, "long_hikes.json needs a 'count' of 2. Use len(long_hikes)."
assert "\n" in _t, "Add indent=2 to json.dump so people can read the file."
assert "Long hikes: ['Kettle Ridge', 'Oak Savanna']" in STDOUT, "Keep the line that prints the long hikes."
`,
        },
      }],
    },

    // ===== 6 MODULES =====
    {
      key: 'MODULES', label: 'MODULES', part: 'B', quizTotal: 2,
      briefing: 'JSON mastered. Now organize code into modules. Real tools grow beyond one file. One module for helpers, one for reports, and main.py to run the show. Write once, import everywhere. Fix a bug in one module and every tool that uses it benefits.',
      render: function () {
        return w2Panel('blue', 'One File, One Job',
          '<p>Instead of one 500-line file, split the code into modules. A module is just a <code>.py</code> file. Task 6 asks for four of them:</p>' + w2Code(String.raw`
Security Track              Everyday Track
scanner/                    theater/
  utils.py                    utils.py          helper functions
  port_checker.py             seat_checker.py   the rules
  report_gen.py               report_gen.py     saves the JSON report
  main.py                     main.py           imports the rest, runs it`, 'text') +
          w2List(['Write <code>get_timestamp()</code> once in <code>utils.py</code> and use it in ten programs', 'Test one module without running the whole program', 'Fix a bug in <code>report_gen.py</code> and every program that imports it gets the fix'])) +
        w2Panel('', 'Import Patterns', w2Code(String.raw`
# Import specific functions (what the assignment uses)
from utils import validate_ip, get_timestamp
validate_ip("192.168.1.1")

# Import the whole module, then use its name
import utils
utils.validate_ip("192.168.1.1")

# Avoid this: nobody can tell where a name came from
# from utils import *

# Bottom of main.py: run main() only when this file is
# started directly, not when another file imports it
if __name__ == "__main__":
    main()`) +
          '<div class="hint-box"><strong>If you see ModuleNotFoundError:</strong> Python looks for modules next to the file you run. Keep all four files in one folder, write <code>from utils</code> (no <code>.py</code>), and check the spelling of the file name.</div>' +
          w2Everyday('<code>from utils import validate_show_date</code> works exactly the same way.')) +
        w2Quiz(6, 'Modules Check', [
          ['<code>get_timestamp()</code> lives in <code>utils.py</code>. Which line in <code>main.py</code> imports only that function?', ['<code>import get_timestamp from utils</code>', '<code>from utils.py import get_timestamp</code>', '<code>from utils import get_timestamp</code>', '<code>include utils.get_timestamp</code>'], 2],
          ['You wrote <code>import utils</code>. How do you call the function?', ['<code>utils.get_timestamp()</code>', '<code>get_timestamp()</code>', '<code>utils/get_timestamp()</code>', '<code>get_timestamp(utils)</code>'], 0],
        ]);
      },
      challenges: [{
        id: 'w2b3', title: 'Write the main.py',
        security: {
          scenario: 'A teammate already wrote two modules for checking server names. <code>name_rules.py</code> has <code>is_valid_name(name)</code>, which returns True or False. <code>name_report.py</code> has <code>make_report(good, bad)</code>, which returns the report text.',
          task: 'Write the main program. Import one function from each module. Then finish <code>run(names)</code> so it sorts the names into <code>good</code> and <code>bad</code> lists and returns the report.',
          starter: String.raw`# Setup: saves two module files, like creating them in VS Code.
# Read them, but leave this part alone.
import importlib
with open("name_rules.py", "w") as f:
    f.write('''
def is_valid_name(name):
    """Lowercase name with a dash, such as web-01."""
    return name == name.lower() and "-" in name
''')
with open("name_report.py", "w") as f:
    f.write('''
def make_report(good, bad):
    return f"Good: {len(good)}  Rename: {', '.join(bad)}"
''')
importlib.invalidate_caches()

# ---------- main.py starts here ----------
# TODO: import is_valid_name from name_rules
# TODO: import make_report from name_report


def run(names):
    """Sort names into good and bad, then return the report."""
    good = []
    bad = []
    # TODO: loop over names and use is_valid_name
    # TODO: return make_report(good, bad)


print(run(["web-01", "MAIL-02", "db-03", "printer"]))
`,
          hint: 'Start with <code>from name_rules import is_valid_name</code>. In the loop: <code>if is_valid_name(name):</code> append to <code>good</code>, <code>else:</code> append to <code>bad</code>. After the loop, <code>return make_report(good, bad)</code>.',
          solution: String.raw`# Setup: saves two module files, like creating them in VS Code.
# Read them, but leave this part alone.
import importlib
with open("name_rules.py", "w") as f:
    f.write('''
def is_valid_name(name):
    """Lowercase name with a dash, such as web-01."""
    return name == name.lower() and "-" in name
''')
with open("name_report.py", "w") as f:
    f.write('''
def make_report(good, bad):
    return f"Good: {len(good)}  Rename: {', '.join(bad)}"
''')
importlib.invalidate_caches()

# ---------- main.py starts here ----------
from name_rules import is_valid_name
from name_report import make_report


def run(names):
    """Sort names into good and bad, then return the report."""
    good = []
    bad = []
    for name in names:
        if is_valid_name(name):
            good.append(name)
        else:
            bad.append(name)
    return make_report(good, bad)


print(run(["web-01", "MAIL-02", "db-03", "printer"]))
`,
          expected: 'Good: 2  Rename: MAIL-02, printer',
          tests: String.raw`
import sys as _sys
_g = globals()
assert "is_valid_name" in _g or "name_rules" in _g, "Import is_valid_name from name_rules at the top of main.py."
assert "make_report" in _g or "name_report" in _g, "Import make_report from name_report at the top of main.py."
assert "is_valid_name" not in _g or is_valid_name.__module__ == "name_rules", "Import is_valid_name from the module instead of writing it again."
_r = run(["a-1", "B-2", "c-3", "d-4", "e5"])
assert _r is not None, "run returned None. End it with: return make_report(good, bad)"
assert _r != "Good: 2  Rename: a-1, c-3, d-4", "good and bad are swapped. Append to good when is_valid_name is True."
assert _r == "Good: 3  Rename: B-2, e5", "For a-1, B-2, c-3, d-4, e5 I expected 'Good: 3  Rename: B-2, e5' but got '" + str(_r) + "'."
assert "Good: 2  Rename: MAIL-02, printer" in STDOUT, "Keep the print line at the bottom."
`,
        },
        everyday: {
          scenario: 'A friend already wrote two modules for the community garden\'s plant tags. <code>tag_rules.py</code> has <code>is_valid_tag(tag)</code>, which returns True or False. <code>tag_report.py</code> has <code>make_report(good, bad)</code>, which returns the report text.',
          task: 'Write the main program. Import one function from each module. Then finish <code>run(tags)</code> so it sorts the tags into <code>good</code> and <code>bad</code> lists and returns the report.',
          starter: String.raw`# Setup: saves two module files, like creating them in VS Code.
# Read them, but leave this part alone.
import importlib
with open("tag_rules.py", "w") as f:
    f.write('''
def is_valid_tag(tag):
    """Lowercase plant and bed number, such as basil-01."""
    return tag == tag.lower() and "-" in tag
''')
with open("tag_report.py", "w") as f:
    f.write('''
def make_report(good, bad):
    return f"Good: {len(good)}  Reprint: {', '.join(bad)}"
''')
importlib.invalidate_caches()

# ---------- main.py starts here ----------
# TODO: import is_valid_tag from tag_rules
# TODO: import make_report from tag_report


def run(tags):
    """Sort tags into good and bad, then return the report."""
    good = []
    bad = []
    # TODO: loop over tags and use is_valid_tag
    # TODO: return make_report(good, bad)


print(run(["basil-01", "KALE-02", "beet-03", "tomato"]))
`,
          hint: 'Start with <code>from tag_rules import is_valid_tag</code>. In the loop: <code>if is_valid_tag(tag):</code> append to <code>good</code>, <code>else:</code> append to <code>bad</code>. After the loop, <code>return make_report(good, bad)</code>.',
          solution: String.raw`# Setup: saves two module files, like creating them in VS Code.
# Read them, but leave this part alone.
import importlib
with open("tag_rules.py", "w") as f:
    f.write('''
def is_valid_tag(tag):
    """Lowercase plant and bed number, such as basil-01."""
    return tag == tag.lower() and "-" in tag
''')
with open("tag_report.py", "w") as f:
    f.write('''
def make_report(good, bad):
    return f"Good: {len(good)}  Reprint: {', '.join(bad)}"
''')
importlib.invalidate_caches()

# ---------- main.py starts here ----------
from tag_rules import is_valid_tag
from tag_report import make_report


def run(tags):
    """Sort tags into good and bad, then return the report."""
    good = []
    bad = []
    for tag in tags:
        if is_valid_tag(tag):
            good.append(tag)
        else:
            bad.append(tag)
    return make_report(good, bad)


print(run(["basil-01", "KALE-02", "beet-03", "tomato"]))
`,
          expected: 'Good: 2  Reprint: KALE-02, tomato',
          tests: String.raw`
_g = globals()
assert "is_valid_tag" in _g or "tag_rules" in _g, "Import is_valid_tag from tag_rules at the top of main.py."
assert "make_report" in _g or "tag_report" in _g, "Import make_report from tag_report at the top of main.py."
assert "is_valid_tag" not in _g or is_valid_tag.__module__ == "tag_rules", "Import is_valid_tag from the module instead of writing it again."
_r = run(["a-1", "B-2", "c-3", "d-4", "e5"])
assert _r is not None, "run returned None. End it with: return make_report(good, bad)"
assert _r != "Good: 2  Reprint: a-1, c-3, d-4", "good and bad are swapped. Append to good when is_valid_tag is True."
assert _r == "Good: 3  Reprint: B-2, e5", "For a-1, B-2, c-3, d-4, e5 I expected 'Good: 3  Reprint: B-2, e5' but got '" + str(_r) + "'."
assert "Good: 2  Reprint: KALE-02, tomato" in STDOUT, "Keep the print line at the bottom."
`,
        },
      }],
    },

    // ===== 7 GIT + AI =====
    {
      key: 'GIT_AI', label: 'GIT + AI', part: 'B', quizTotal: 3,
      briefing: 'Modules confirmed. Now two professional habits. Git tracks every change to your code, documented and reversible. And when an AI assistant hands you code, you review it like it came from a stranger. Because it did.',
      render: function () {
        return w2Panel('blue', 'Why Git Matters',
          '<table><thead><tr><th>Reason</th><th>What Git Gives You</th></tr></thead><tbody>' +
          '<tr><td>Audit trail</td><td>Who changed this rule, when, and why?</td></tr>' +
          '<tr><td>Collaboration</td><td>Several people working on the same script</td></tr>' +
          '<tr><td>Backup</td><td>Hard drive dies? The code is on GitHub.</td></tr>' +
          '<tr><td>Rollback</td><td>New version breaks things? <code>git revert</code>.</td></tr></tbody></table>' +
          w2Code(String.raw`
# Run these in your repository folder. A new VS Code terminal opens there.
git status                             # what changed? run this constantly
git add week2/part_a/hex_converter.py  # stage one file (or color_converter.py)
git add .                              # or stage everything that changed
git commit -m "Add hex_converter.py with three test values"
git push                               # upload to GitHub

git log --oneline                      # history, for your own review`, 'bash') +
          '<div class="hint-box"><strong>Write messages for a stranger.</strong> "updates" says nothing. "Add rating_reporter.py for movie verdicts" says everything. Commit after each task, because Screenshot 4 shows your commit history.</div>') +
        w2Panel('red', 'Review AI Code Before You Trust It',
          '<p>Copilot and ChatGPT write code that looks right. Your job is to prove it. Ask four questions every time:</p>' +
          w2List(['<strong>Edges:</strong> does it work at the lowest and highest allowed value?', '<strong>Bad input:</strong> what happens with letters, a negative number, or an empty string?', '<strong>Logic:</strong> is each <code>and</code>, <code>or</code>, <code>&lt;</code>, and <code>&lt;=</code> correct?', '<strong>Return value:</strong> does every path return something?']) +
          '<div class="danger-box">If you cannot explain a line in your video, do not submit it. Never paste passwords, keys, or private data into an AI tool.</div>') +
        w2Quiz(7, 'Git and AI Check: 3 Questions', [
          ['What does <code>git status</code> show?', ['The full commit history', 'Files that changed or are staged since the last commit', 'Whether GitHub is online', 'The grade on your last push'], 1],
          ['You ran <code>git add</code> and <code>git commit</code>, but nothing shows on GitHub. What did you forget?', ['<code>git push</code>', '<code>git init</code>', '<code>git status</code>', '<code>git log</code>'], 0],
          ['An AI assistant gives you a function that runs without errors. What is the best next step?', ['Submit it, since it runs', 'Ask a second AI tool whether it is good', 'Add a comment that says AI wrote it, then move on', 'Test it with edge cases and bad input, and make sure you can explain each line'], 3],
        ]);
      },
      challenges: [{
        id: 'w2b4', title: 'Repair the AI Suggestion',
        security: {
          scenario: 'You asked an AI assistant for "a function that checks whether text typed by a user is a valid port number, 1 to 65535." It gave you this. It looks fine and it runs, until you test it.',
          task: 'Fix <code>is_valid_port(text)</code>. It must return <code>True</code> for whole numbers from 1 through 65535 and <code>False</code> for everything else, including letters and empty text. It must never crash.',
          starter: String.raw`# AI suggestion. Find the problems and fix them.
def is_valid_port(text):
    """Return True if text is a port number from 1 to 65535."""
    port = int(text)
    if port > 0 or port < 65535:
        return True


for sample in ["80", "65535", "0", "99999", "ssh", ""]:
    print(repr(sample), is_valid_port(sample))
`,
          hint: 'Three problems: <code>int("ssh")</code> crashes, so first check <code>if not text.isdigit(): return False</code>. Every number passes an <code>or</code> like that one, so you need <code>and</code>. And 65535 itself is allowed. You can write <code>return 1 &lt;= port &lt;= 65535</code>.',
          solution: String.raw`# Reviewed and fixed.
def is_valid_port(text):
    """Return True if text is a port number from 1 to 65535."""
    if not text.isdigit():
        return False
    port = int(text)
    return 1 <= port <= 65535


for sample in ["80", "65535", "0", "99999", "ssh", ""]:
    print(repr(sample), is_valid_port(sample))
`,
          expected: "'80' True\n'65535' True\n'0' False\n'99999' False\n'ssh' False\n'' False",
          tests: String.raw`
def _t(x):
    try:
        return is_valid_port(x)
    except Exception as e:
        raise AssertionError("is_valid_port(" + repr(x) + ") crashed with " + type(e).__name__ + ". Check the text before you call int().")
assert _t("443") is True, "443 is a valid port, so return True (not a string)."
assert _t("1") is True, "1 is the lowest valid port and should be True."
assert _t("65535") is True, "65535 is the highest valid port and should be True. Use <=."
for _x in ["0", "65536", "99999", "-5", "http", "", "80.5"]:
    _v = _t(_x)
    assert _v is not None, "is_valid_port(" + repr(_x) + ") returned None. Make every path return True or False."
    assert _v is False, repr(_x) + " is not a valid port and should return False."
assert "'99999' False" in STDOUT, "Keep the loop at the bottom that prints the samples."
`,
        },
        everyday: {
          scenario: 'You asked an AI assistant for "a function that checks whether text typed by a coach is a valid hockey jersey number, 1 to 98." It gave you this. It looks fine and it runs, until you test it.',
          task: 'Fix <code>is_valid_jersey(text)</code>. It must return <code>True</code> for whole numbers from 1 through 98 and <code>False</code> for everything else, including letters and empty text. It must never crash.',
          starter: String.raw`# AI suggestion. Find the problems and fix them.
def is_valid_jersey(text):
    """Return True if text is a jersey number from 1 to 98."""
    number = int(text)
    if number > 0 or number < 98:
        return True


for sample in ["17", "98", "0", "250", "goalie", ""]:
    print(repr(sample), is_valid_jersey(sample))
`,
          hint: 'Three problems: <code>int("goalie")</code> crashes, so first check <code>if not text.isdigit(): return False</code>. Every number passes an <code>or</code> like that one, so you need <code>and</code>. And 98 itself is allowed. You can write <code>return 1 &lt;= number &lt;= 98</code>.',
          solution: String.raw`# Reviewed and fixed.
def is_valid_jersey(text):
    """Return True if text is a jersey number from 1 to 98."""
    if not text.isdigit():
        return False
    number = int(text)
    return 1 <= number <= 98


for sample in ["17", "98", "0", "250", "goalie", ""]:
    print(repr(sample), is_valid_jersey(sample))
`,
          expected: "'17' True\n'98' True\n'0' False\n'250' False\n'goalie' False\n'' False",
          tests: String.raw`
def _t(x):
    try:
        return is_valid_jersey(x)
    except Exception as e:
        raise AssertionError("is_valid_jersey(" + repr(x) + ") crashed with " + type(e).__name__ + ". Check the text before you call int().")
assert _t("42") is True, "42 is a valid jersey number, so return True (not a string)."
assert _t("1") is True, "1 is the lowest valid number and should be True."
assert _t("98") is True, "98 is the highest valid number and should be True. Use <=."
for _x in ["0", "99", "250", "-5", "center", "", "8.5"]:
    _v = _t(_x)
    assert _v is not None, "is_valid_jersey(" + repr(_x) + ") returned None. Make every path return True or False."
    assert _v is False, repr(_x) + " is not a valid jersey number and should return False."
assert "'250' False" in STDOUT, "Keep the loop at the bottom that prints the samples."
`,
        },
      }],
    },

    // ===== 8 FINAL =====
    {
      key: 'FINAL', label: 'FINAL', part: 'A + B', quizTotal: 4,
      briefing: 'Final check. Four questions across both parts, then the list of what you owe me by Sunday night. Prove you can explain it, not just run it.',
      render: function () {
        return w2Quiz(8, 'Final Check: 4 Questions', [
          ['What does <code>2 ** 5</code> equal?', ['<code>10</code>', '<code>25</code>', '<code>32</code>', '<code>7</code>'], 2],
          ['A log line is <code>"2026-12-01 08:15:23 LATE Route-10 Main-Street 45"</code> and <code>parts = line.split()</code>. What is <code>parts[5]</code>?', ['<code>"45"</code>, a string', '<code>45</code>, an integer', '<code>"Main-Street"</code>', 'It raises <code>IndexError</code>'], 0],
          ['You reopen <code>report.txt</code> with mode <code>"w"</code> to add one line. What happens?', ['The line is added at the end', 'The line is added at the top', 'Python raises <code>FileExistsError</code>', 'The old report is erased and only the new line remains'], 3],
          ['<code>main.py</code> says <code>from utils import get_timestamp</code>. Where should <code>utils.py</code> be?', ['In your Downloads folder', 'In the same folder as <code>main.py</code>', 'In <code>week2/part_a</code>', 'Pasted at the bottom of <code>main.py</code>'], 1],
        ]) +
        w2Panel('', 'What to Submit by Sunday, January 24, 11:59 pm Central',
          '<p><strong>On GitHub:</strong></p>' + w2List([
            'Three Part A scripts in <code>week2/part_a</code>, one track version of each task',
            'Three Part B programs in <code>week2/part_b</code>, plus your sample data files. Task 6 is a folder with four files',
            'A clear commit message for each significant change']) +
          '<p style="margin-top:14px;"><strong>In Brightspace, one PDF named <code>CVNP2646_W2_LASTNAME_FIRSTNAME.pdf</code> with:</strong></p>' + w2List([
            'Your name, the date, and the track you used for each part',
            'Your GitHub repository URL',
            'Your video URL: one video, 3-6 minutes, covering both parts (audio only is fine; showing your face is preferred)',
            'Screenshot 1: Task 1 output with both test cases',
            'Screenshot 2: Task 2 output with all three score levels',
            'Screenshot 3: Task 3 output with all three hex-to-decimal conversions',
            'Screenshot 4: GitHub commit history with your username',
            'Part A reflection, 1-2 sentences',
            'Part B reflection, 1-2 sentences, plus your AI tool usage']) +
          '<p style="margin-top:14px;"><strong>Also due Sunday:</strong> Quiz 2, 10 questions from each part. 20 questions, 30-minute limit once you start. It closes at the due time. You may retake it until then, and your highest score counts. Your lowest weekly quiz is dropped.</p>' +
          '<div class="hint-box">Test your video link in a private browser window. If it asks you to sign in, your instructor cannot watch it.</div>');
      },
    },
  ],
};
