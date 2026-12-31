/* Week 1 missions: Part A (tools, Git, first script) and Part B (Python basics).
 * Format: see the comment at the top of ../shared/engine.js. */
const WEEK = (function () {
  const R = String.raw;

  // ----- small builders so each mission below stays readable -----
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function colorPython(code) {
    const token = /(#[^\n]*)|(f?"[^"\n]*"|f?'[^'\n]*')|\b(def|return|if|elif|else|for|while|in|not|and|or|try|except|import|from|True|False|None)\b|\b(print|input|int|float|str|bool|len|any|type|range)(?=\()|\b(\d+(?:\.\d+)?)\b/g;
    let out = '', last = 0;
    code.replace(token, function (m, cm, str, kw, fn, num, at) {
      out += esc(code.slice(last, at)) + '<span class="' + (cm ? 'cm' : str ? 'str' : kw ? 'kw' : fn ? 'fn' : 'num') + '">' + esc(m) + '</span>';
      last = at + m.length;
      return m;
    });
    return out + esc(code.slice(last));
  }
  function block(html, lang) {
    return '<div class="code-block">' + (lang === 'terminal' ? '' : '<span class="code-lang-tag">' + lang + '</span>') + '<button class="copy-btn" type="button" onclick="copyCode(this)">COPY</button><pre>' + html + '</pre></div>';
  }
  function py(code) { return block(colorPython(code.trim()), 'python'); }
  function term(code) { return block(esc(code.trim()).replace(/^(#.*)$/gm, '<span class="cm">$1</span>'), 'terminal'); }
  function panel(title, body, color) {
    return '<div class="panel"><div class="panel-accent ' + (color || '') + '"></div><div class="panel-title ' + (color || '') + '">' + title + '</div>' + body + '</div>';
  }
  function list(items) { return '<ul style="padding-left:20px; margin-top:8px;">' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; }
  function everyday(text) { return '<p style="margin-top:10px; color:var(--blue-info);"><strong>Everyday parallel:</strong> ' + text + '</p>'; }
  function cards(key, items) {
    return '<div class="concept-grid">' + items.map(function (c, i) {
      return '<div class="concept-card" style="min-width:0;" id="card-' + key + '-' + i + '" onclick="visitCard(\'' + key + '\', ' + i + ', ' + items.length + ')"><h3>' + c[0] + '</h3>' + c[1] + '</div>';
    }).join('') + '</div><div id="card-' + key + '-status" style="color:var(--text-dim); font-size:0.8em; margin-top:8px; letter-spacing:1px;">0 / ' + items.length + ' cards reviewed</div>';
  }
  // questions: [text, [options], index of the right option]. Pass a key to keep the quiz hidden until its cards are read.
  function quiz(mission, title, questions, key) {
    return '<div class="panel"' + (key ? ' id="' + key + '-question-panel" style="display:none"' : '') + '><div class="panel-accent amber"></div><div class="panel-title amber">' + title + '</div>' +
      questions.map(function (q, n) {
        return '<div class="quiz-question"><p><strong>Q' + (n + 1) + ':</strong> ' + q[0] + '</p><div class="quiz-options">' +
          q[1].map(function (o, i) { return '<button class="quiz-option" type="button" onclick="answerQuiz(' + mission + ', ' + n + ', this, ' + (i === q[2]) + ')">' + o + '</button>'; }).join('') + '</div></div>';
      }).join('') + '<div id="m' + mission + '-status" class="gate-status"></div></div>';
  }

  const missions = [

    // ===================================================
    // 0 ORIENT
    // ===================================================
    {
      key: 'ORIENT', label: 'ORIENT', part: 'A + B', quizTotal: 3,
      briefing: 'Welcome to OPERATION: FIRST LIGHT. Python was designed to read almost like plain English: readable by humans, actionable by machines. This week you set up your tools, push code to GitHub, and write scripts that run. Your mission starts here.',
      render: function () {
        return panel('This Week at a Glance',
          '<p>This is an 8-week course, so each week has two parts. One assignment covers both: 50 points, turned in as a single PDF or DOCX, due <strong>Sunday, January 17, 11:59 pm Central</strong>.</p>' +
          '<div style="overflow-x:auto;"><table><tr><th>Part</th><th>What you build</th><th>Points</th></tr>' +
          '<tr><td>A</td><td>Python, VS Code, and Git installed. A GitHub repository with <code>README.md</code> and <code>week1/hello.py</code>. Your instructor added as a collaborator.</td><td>25</td></tr>' +
          '<tr><td>B</td><td>Three scripts in <code>week1</code>: a validator, a strength checker, and <code>python_basics.py</code>.</td><td>25</td></tr></table></div>', 'blue') +
        panel('Plan by Day',
          '<div style="overflow-x:auto;"><table><tr><th>When</th><th>Do this</th><th>Missions that help</th></tr>' +
          '<tr><td>Mon-Tue, Jan 11-12</td><td>Install Python, VS Code, and Git</td><td>00, 01</td></tr>' +
          '<tr><td>Wed-Thu, Jan 13-14</td><td>Introduction post (due Wed, Jan 13). Repository, clone, <code>hello.py</code>, first push</td><td>01 to 04</td></tr>' +
          '<tr><td>Fri-Sat, Jan 15-16</td><td>The three Part B scripts</td><td>05 to 08</td></tr>' +
          '<tr><td>Sun, Jan 17</td><td>Build your document, submit it, take Quiz 1</td><td>09</td></tr></table></div>' +
          '<p>These missions are practice for the assignment. They take about 90 minutes in all, and your progress is saved in this browser.</p>') +
        panel('Pick a Track',
          '<p>Every coding challenge comes in two versions. Use the switch at the top of the page any time. Both versions teach the same skill at the same difficulty.</p>' +
          list(['<strong>Security Track:</strong> ports, servers, logins, and hostnames.', '<strong>Everyday Track:</strong> libraries, cafés, skating, and gardens.'])) +
        panel('Why Python?',
          list(['<strong>Origin:</strong> started by Guido van Rossum over Christmas 1989, first released in 1991, and named after Monty Python\'s Flying Circus, not the snake.',
            '<strong>Rapid development:</strong> you can build a working tool in hours, not days. Speed matters when you respond to an incident.',
            '<strong>Library ecosystem:</strong> Scapy for network packets, <code>hashlib</code> for hashing, <code>re</code> for searching logs.',
            '<strong>Automation:</strong> reading logs, checking settings, and writing reports. Python takes over the repetitive work.',
            '<strong>Version:</strong> Python 2 reached end of life on January 1, 2020. This course uses Python 3 only.']) +
          everyday('the same strengths let a café total its sales or a library find overdue books with a short script.'), 'blue') +
        quiz(0, 'Orientation Check: 3 Questions', [
          ['When is the Week 1 assignment due, and how many files do you submit?', ['Friday, January 15; one file for each part', 'Sunday, January 17; one PDF or DOCX for the whole week', 'Sunday, January 17; ten separate screenshots', 'Sunday, January 24; one PDF or DOCX for the whole week'], 1],
          ['Which Python version does this course use?', ['Python 2', 'Either one; scripts run the same in both', 'Python 3'], 2],
          ['You choose the Everyday Track for one script and the Security Track for the next. What happens?', ['That is fine. You may switch from task to task.', 'You lose points, because the tracks have different rubrics.', 'You have to email the instructor first.', 'You must redo the first script.'], 0],
        ]);
      },
    },

    // ===================================================
    // 1 GIT
    // ===================================================
    {
      key: 'GIT', label: 'GIT', part: 'A', quizTotal: 4,
      briefing: 'Tools first. Git records every change you make, and GitHub keeps a copy your team can see. Four commands carry your work from your computer to the world: clone, add, commit, push. Learn the order. You will use it every week.',
      render: function () {
        return panel('Check Your Installs',
          '<p>After you install Python, VS Code, and Git, open a <strong>new</strong> terminal and run these two commands. A terminal that was open before the install will not see the new programs. If VS Code was open too, close it and open it again.</p>' +
          term('python --version\ngit --version') +
          list(['On Mac and Linux, type <code>python3</code> instead of <code>python</code>.', 'On Windows, check <strong>Add python.exe to PATH</strong> in the installer. If you skip it, Windows says <code>\'python\' is not recognized</code>.']) +
          '<p style="margin-top:10px;">Then tell Git who you are. You do this once:</p>' +
          term('git config --global user.name "Your Name"\ngit config --global user.email "your.email@example.com"'), 'blue') +
        panel('From Your Computer to GitHub',
          '<p>Open all four cards to unlock the questions.</p>' +
          cards('GIT', [
            ['1. Clone', '<p>Copy your GitHub repository to your computer. You do this once.</p>' + term('git clone https://github.com/YourUsername/CVNP2646-CourseWork.git\ncd CVNP2646-CourseWork') + '<p>Every later command must run inside this folder.</p>'],
            ['2. Add', '<p>Choose which changes go into the next snapshot. This is called staging.</p>' + term('git status\ngit add .') + '<p>The dot means "everything that changed in this folder." <code>git status</code> shows what is staged.</p>'],
            ['3. Commit', '<p>Save the staged changes as a snapshot, with a message that says what changed.</p>' + term('git commit -m "Add hello.py"') + '<p>Good: <code>Add course README and first Python script</code><br>Too vague: <code>update</code></p><p style="margin-top:8px; color:var(--amber);">A commit is only on your computer until you push.</p>'],
            ['4. Push', '<p>Send your commits to GitHub.</p>' + term('git push') + '<p>Refresh your repository page. If your files and commit message are there, it worked. The first push asks you to sign in.</p>'],
          ])) +
        panel('What Your Repository Looks Like by Sunday',
          block(esc('CVNP2646-CourseWork/\n├── README.md\n└── week1/\n    ├── hello.py\n    ├── ip_validator.py      or  color_validator.py\n    ├── password_checker.py  or  menu_checker.py\n    └── python_basics.py'), 'folders') +
          list(['Add <strong>McFlyATCC</strong> under Settings → Collaborators, with Write access if GitHub asks for a role.', 'You don\'t need to wait for the invitation to be accepted.', 'Security teams track detection rules and response scripts this way. Any group that edits shared files, from a recipe collection to a club website, can use the same steps.'])) +
        quiz(1, 'Git Check: 4 Questions', [
          ['What is the correct order for sending a new file to GitHub?', ['commit, add, push', 'push, add, commit', 'add, commit, push', 'add, push, commit'], 2],
          ['You ran <code>git commit</code> and saw no errors, but the file is not on GitHub. What is the most likely reason?', ['You have not run <code>git push</code> yet', 'GitHub takes a day to update', 'The commit message was too long', 'You need to clone the repository again'], 0],
          ['Which commit message is best?', ['<code>update</code>', '<code>my homework file for the week 1 thing</code>', '<code>final FINAL version</code>', '<code>Add ip_validator.py with IPv4 validation</code>'], 3],
          ['You installed Python, but the terminal still says <code>\'python\' is not recognized</code>. What should you try first?', ['Create a new GitHub account', 'Open a new terminal, and check that Python was added to PATH', 'Rename the script to <code>python.py</code>', 'Install Python 2 as well'], 1],
        ], 'GIT');
      },
    },

    // ===================================================
    // 2 TYPES
    // ===================================================
    {
      key: 'TYPES', label: 'TYPES', part: 'A', quizTotal: 4,
      briefing: 'Repository online. Now master the four core data types: int, float, str, bool. Every value you store, every number you compare, every limit you set starts with choosing the right type.',
      render: function () {
        return panel('The Four Core Data Types',
          '<p>Open all four cards to unlock the questions.</p>' +
          cards('TYPES', [
            ['Integer (int)', '<p>Whole numbers with no decimal point.</p><p style="margin-top:8px; color:var(--blue-info);">Security: <code>ssh_port = 22</code><br>Everyday: <code>cups_sold = 143</code></p><p style="margin-top:8px;">Math: <code>+</code> <code>-</code> <code>*</code> <code>/</code> <code>//</code> (floor division) <code>%</code> (remainder) <code>**</code> (power)</p><p style="margin-top:8px; color:var(--amber);"><code>10 / 5</code> gives <code>2.0</code>, a float. <code>10 // 5</code> gives <code>2</code>.</p>'],
            ['Float (float)', '<p>Numbers with a decimal point.</p><p style="margin-top:8px; color:var(--blue-info);">Security: <code>cvss_score = 7.5</code><br>Everyday: <code>latte_price = 4.5</code></p><p style="margin-top:8px; color:var(--amber);"><code>0.1 + 0.2</code> gives <code>0.30000000000000004</code>, because computers store decimals in binary. Don\'t compare floats with <code>==</code>.</p>'],
            ['String (str)', '<p>Text in single or double quotes.</p><p style="margin-top:8px; color:var(--blue-info);">Security: <code>ip_address = "192.168.1.100"</code><br>Everyday: <code>book_title = "Holes"</code></p><p style="margin-top:8px;">Useful methods: <code>.upper()</code> <code>.lower()</code> <code>.strip()</code> <code>.split()</code></p><p style="margin-top:8px; color:var(--amber);"><code>"443"</code> is text. <code>443</code> is a number.</p>'],
            ['Boolean (bool)', '<p><code>True</code> or <code>False</code>. The capital letter is required, and there are no quotes.</p><p style="margin-top:8px; color:var(--blue-info);">Security: <code>port_open = True</code><br>Everyday: <code>is_open = False</code></p><p style="margin-top:8px;">Combine them with <code>and</code>, <code>or</code>, <code>not</code>.</p><p style="margin-top:8px; color:var(--amber);">In an <code>if</code>, values such as <code>0</code>, <code>""</code>, <code>None</code>, and <code>[]</code> count as false.</p>'],
          ]), 'blue') +
        panel('Naming Variables',
          py(R`
# Follow these: snake_case for variables, UPPERCASE for fixed values
failed_login_count = 5
is_admin = True
MAX_LOGIN_ATTEMPTS = 3

# These names cause errors
# 2fast = 100          cannot start with a number
# user-name = "admin"  hyphens are not allowed
# class = "firewall"   reserved Python word

# type() tells you what you have
print(type(failed_login_count))   # <class 'int'>`) +
          list(['Descriptive beats short: <code>attacker_ip</code> tells the reader more than <code>i</code>.', 'PEP 8 is Python\'s official style guide. Professional Python code follows it.']) +
          everyday('<code>cups_sold</code>, <code>is_open</code>, and <code>MAX_BOOKS_PER_CARD</code> follow the same rules.')) +
        quiz(2, 'Data Types Check: 4 Questions', [
          ['What does <code>10 / 5</code> return in Python 3?', ['<code>2</code>', '<code>2.0</code>', '<code>"2"</code>', 'An error'], 1],
          ['Which line stores a boolean?', ['<code>is_open = "True"</code>', '<code>is_open = true</code>', '<code>is_open = "yes"</code>', '<code>is_open = True</code>'], 3],
          ['Which type should hold an IP address like <code>192.168.1.1</code> or a phone number like <code>218-555-0142</code>?', ['str', 'int', 'float', 'bool'], 0],
          ['Which name follows the convention for a fixed limit?', ['<code>maxLoginAttempts</code>', '<code>max-login-attempts</code>', '<code>MAX_LOGIN_ATTEMPTS</code>', '<code>3max_attempts</code>'], 2],
        ], 'TYPES');
      },
      challenges: [{
        id: 'w1a1', title: 'Right value, right type',
        security: {
          scenario: 'You are writing down facts about a server. A teammate typed every value in quotes, so Python thinks they are all text.',
          task: 'Give <code>open_port</code>, <code>cpu_usage</code>, and <code>is_online</code> the right types (int, float, bool). Then finish the program so it prints the type of all four variables.',
          hint: 'Remove the quotes around numbers and around <code>True</code>. To print a type, put one function inside another: <code>print(type(open_port))</code>.',
          starter: R`# Facts about one server
server_name = "web-01"
open_port = "443"
cpu_usage = "72.5"
is_online = "True"

print("Server:", server_name)
print(type(server_name))

print("Open port:", open_port)
# TODO: print the type of open_port

print("CPU usage:", cpu_usage)
# TODO: print the type of cpu_usage

print("Online:", is_online)
# TODO: print the type of is_online
`,
          solution: R`# Facts about one server
server_name = "web-01"
open_port = 443
cpu_usage = 72.5
is_online = True

print("Server:", server_name)
print(type(server_name))

print("Open port:", open_port)
print(type(open_port))

print("CPU usage:", cpu_usage)
print(type(cpu_usage))

print("Online:", is_online)
print(type(is_online))
`,
          expected: R`Server: web-01
<class 'str'>
Open port: 443
<class 'int'>
CPU usage: 72.5
<class 'float'>
Online: True
<class 'bool'>`,
          tests: R`
assert type(server_name) is str, "server_name should stay a string: keep its quotes."
assert type(open_port) is int, f"open_port is a {type(open_port).__name__}. Remove the quotes so it is an int."
assert open_port == 443, "Keep the port number 443."
assert type(cpu_usage) is float, f"cpu_usage is a {type(cpu_usage).__name__}. Write 72.5 without quotes so it is a float."
assert type(is_online) is bool, f"is_online is a {type(is_online).__name__}. Write True with a capital T and no quotes."
for name in ["int", "float", "bool"]:
    assert f"<class '{name}'>" in STDOUT, f"The types are right, but <class '{name}'> was never printed. Use print(type(...))."
assert "Server: web-01" in STDOUT and "CPU usage: 72.5" in STDOUT, "Keep the original print lines too."
`,
        },
        everyday: {
          scenario: 'You are writing down facts about a library branch. A coworker typed every value in quotes, so Python thinks they are all text.',
          task: 'Give <code>books_out</code>, <code>late_fee</code>, and <code>is_open</code> the right types (int, float, bool). Then finish the program so it prints the type of all four variables.',
          hint: 'Remove the quotes around numbers and around <code>True</code>. To print a type, put one function inside another: <code>print(type(books_out))</code>.',
          starter: R`# Facts about one library branch
branch_name = "Maple Street Library"
books_out = "143"
late_fee = "0.25"
is_open = "True"

print("Branch:", branch_name)
print(type(branch_name))

print("Books out:", books_out)
# TODO: print the type of books_out

print("Late fee:", late_fee)
# TODO: print the type of late_fee

print("Open:", is_open)
# TODO: print the type of is_open
`,
          solution: R`# Facts about one library branch
branch_name = "Maple Street Library"
books_out = 143
late_fee = 0.25
is_open = True

print("Branch:", branch_name)
print(type(branch_name))

print("Books out:", books_out)
print(type(books_out))

print("Late fee:", late_fee)
print(type(late_fee))

print("Open:", is_open)
print(type(is_open))
`,
          expected: R`Branch: Maple Street Library
<class 'str'>
Books out: 143
<class 'int'>
Late fee: 0.25
<class 'float'>
Open: True
<class 'bool'>`,
          tests: R`
assert type(branch_name) is str, "branch_name should stay a string: keep its quotes."
assert type(books_out) is int, f"books_out is a {type(books_out).__name__}. Remove the quotes so it is an int."
assert books_out == 143, "Keep the number 143."
assert type(late_fee) is float, f"late_fee is a {type(late_fee).__name__}. Write 0.25 without quotes so it is a float."
assert type(is_open) is bool, f"is_open is a {type(is_open).__name__}. Write True with a capital T and no quotes."
for name in ["int", "float", "bool"]:
    assert f"<class '{name}'>" in STDOUT, f"The types are right, but <class '{name}'> was never printed. Use print(type(...))."
assert "Branch: Maple Street Library" in STDOUT and "Late fee: 0.25" in STDOUT, "Keep the original print lines too."
`,
        },
      }],
    },

    // ===================================================
    // 3 I/O
    // ===================================================
    {
      key: 'IO', label: 'I/O', part: 'A', quizTotal: 2,
      briefing: 'Types locked in. Now master input and output. input() always returns a string, so convert before you do math. F-strings turn raw values into a report someone can read.',
      render: function () {
        return panel('Input Is Always Text',
          py(R`
# input() always returns a string
port_text = input("Enter port number: ")   # you type 443, you get "443"

# Convert before doing math
port = int(port_text)       # "443" becomes 443
score = float("7.5")        # "7.5" becomes 7.5`) +
          list(['Even if the user types a number, you get a string back.', 'Python won\'t warn you ahead of time. The mistake shows up when that line runs.', 'If the text is not a number, <code>int()</code> stops with a <code>ValueError</code>. You will handle that with <code>try/except</code> in Part B.']) +
          everyday('a café register asks "How many cups?" and gets <code>"3"</code>. It needs <code>int()</code> before it can multiply by the price.'), 'blue') +
        panel('F-String Formatting',
          py(R`
username = "admin"
port = 443
risk_score = 87.654

print(f"User {username} connected on port {port}")
print(f"Risk score: {risk_score:.2f}")   # 87.65 (2 decimal places)
print(f"Attempts: {1234:,}")             # 1,234 (thousands separator)
print(f"{username:20} → {port}")         # pads the name to 20 characters
print("=" * 40)                          # a line of 40 equal signs`) +
          list(['Put <code>f</code> before the opening quote. Without it, the braces print as plain text.', 'You will use <code>{value:20}</code> to line up the columns in your validator\'s output.']) +
          everyday('<code>f"Total: ${total:.2f}"</code> prints a price with two decimals.')) +
        quiz(3, 'I/O Check: 2 Questions', [
          ['You run <code>count = input("How many? ")</code> and type 7. What is the type of <code>count</code>?', ['int', 'float', 'It depends on what you type', 'str'], 3],
          ['Given <code>price = 4.5</code>, which line prints <code>Price: 4.50</code>?', ['<code>print("Price: {price:.2f}")</code>', '<code>print(f"Price: {price:.2f}")</code>', '<code>print(f"Price: {price}")</code>', '<code>print("Price: " + price)</code>'], 1],
        ]);
      },
      challenges: [{
        id: 'w1a2', title: 'Convert, calculate, report',
        security: {
          scenario: 'A login report gives you two values as text: 45 failed attempts in 12.5 minutes. You want to know how fast they came in.',
          task: 'Convert the text to numbers, calculate <code>per_minute</code> (attempts divided by minutes), and print the report. The top and bottom lines are 24 equal signs.',
          hint: 'Use <code>int()</code> for the count and <code>float()</code> for the minutes. For the lines, <code>"=" * 24</code>. For two decimal places, <code>{per_minute:.2f}</code>.',
          starter: R`username = "jsmith"
attempts_text = "45"      # these arrive as text, just like input()
minutes_text = "12.5"

# TODO: convert the text to numbers
attempts = attempts_text
minutes = minutes_text

# TODO: divide attempts by minutes
per_minute = 0

# TODO: print the report with f-strings
print("LOGIN REPORT")
`,
          solution: R`username = "jsmith"
attempts_text = "45"      # these arrive as text, just like input()
minutes_text = "12.5"

attempts = int(attempts_text)
minutes = float(minutes_text)

per_minute = attempts / minutes

print("=" * 24)
print("LOGIN REPORT")
print(f"User: {username}")
print(f"Failed attempts: {attempts}")
print(f"Rate: {per_minute:.2f} per minute")
print("=" * 24)
`,
          expected: R`========================
LOGIN REPORT
User: jsmith
Failed attempts: 45
Rate: 3.60 per minute
========================`,
          tests: R`
assert type(attempts) is int, "attempts is not an int yet. Try int(attempts_text)."
assert type(minutes) is float, "minutes is not a float yet. Try float(minutes_text)."
assert abs(per_minute - 3.6) < 0.001, f"per_minute is {per_minute}, but 45 attempts in 12.5 minutes is 3.6. Divide attempts by minutes."
assert "{" not in STDOUT, "Braces were printed as text. Put an f before the opening quote."
assert "User: jsmith" in STDOUT, "Print a line that says User: jsmith"
assert "Failed attempts: 45" in STDOUT, "Print a line that says Failed attempts: 45"
assert "Rate: 3.60 per minute" in STDOUT, "The rate line should read Rate: 3.60 per minute. Use {per_minute:.2f} for two decimal places."
assert STDOUT.count("=" * 24) == 2 and "=" * 25 not in STDOUT, 'Print a line of 24 equal signs above and below the report: print("=" * 24)'
`,
        },
        everyday: {
          scenario: 'The rink\'s timer gives you two values as text: 45 laps in 12.5 minutes. A skater wants to know their pace.',
          task: 'Convert the text to numbers, calculate <code>per_minute</code> (laps divided by minutes), and print the report. The top and bottom lines are 24 equal signs.',
          hint: 'Use <code>int()</code> for the count and <code>float()</code> for the minutes. For the lines, <code>"=" * 24</code>. For two decimal places, <code>{per_minute:.2f}</code>.',
          starter: R`skater = "Jo"
laps_text = "45"          # these arrive as text, just like input()
minutes_text = "12.5"

# TODO: convert the text to numbers
laps = laps_text
minutes = minutes_text

# TODO: divide laps by minutes
per_minute = 0

# TODO: print the report with f-strings
print("SKATING REPORT")
`,
          solution: R`skater = "Jo"
laps_text = "45"          # these arrive as text, just like input()
minutes_text = "12.5"

laps = int(laps_text)
minutes = float(minutes_text)

per_minute = laps / minutes

print("=" * 24)
print("SKATING REPORT")
print(f"Skater: {skater}")
print(f"Laps: {laps}")
print(f"Pace: {per_minute:.2f} per minute")
print("=" * 24)
`,
          expected: R`========================
SKATING REPORT
Skater: Jo
Laps: 45
Pace: 3.60 per minute
========================`,
          tests: R`
assert type(laps) is int, "laps is not an int yet. Try int(laps_text)."
assert type(minutes) is float, "minutes is not a float yet. Try float(minutes_text)."
assert abs(per_minute - 3.6) < 0.001, f"per_minute is {per_minute}, but 45 laps in 12.5 minutes is 3.6. Divide laps by minutes."
assert "{" not in STDOUT, "Braces were printed as text. Put an f before the opening quote."
assert "Skater: Jo" in STDOUT, "Print a line that says Skater: Jo"
assert "Laps: 45" in STDOUT, "Print a line that says Laps: 45"
assert "Pace: 3.60 per minute" in STDOUT, "The pace line should read Pace: 3.60 per minute. Use {per_minute:.2f} for two decimal places."
assert STDOUT.count("=" * 24) == 2 and "=" * 25 not in STDOUT, 'Print a line of 24 equal signs above and below the report: print("=" * 24)'
`,
        },
      }],
    },

    // ===================================================
    // 4 DEBUG
    // ===================================================
    {
      key: 'DEBUG', label: 'DEBUG', part: 'A', quizTotal: 2,
      briefing: 'Your code will break. Everyone\'s does. An error message is not a failure; it is a report that names the problem and the line. Learn to read it from the bottom up.',
      render: function () {
        return panel('Anatomy of a Traceback',
          block(esc(R`Traceback (most recent call last):
  File "week1/hello.py", line 3, in <module>
    print("Open ports: " + open_ports)
          ~~~~~~~~~~~~~~~^~~~~~~~~~~~
TypeError: can only concatenate str (not "int") to str`), 'output') +
          '<ol style="padding-left:20px;"><li><strong>Read the last line first.</strong> It gives the kind of error and a short explanation.</li><li><strong>Find the line number.</strong> Here it is line 3 of <code>hello.py</code>.</li><li><strong>Fix that one problem and run again.</strong> Python stops at the first error, so a second one may be waiting.</li></ol>', 'blue') +
        panel('Errors You Will Meet This Week',
          '<div style="overflow-x:auto;"><table><tr><th>Error</th><th>Usual cause</th><th>Example</th></tr>' +
          '<tr><td>SyntaxError</td><td>A missing quote, parenthesis, or colon</td><td><code>print("Hello"</code></td></tr>' +
          '<tr><td>IndentationError</td><td>Code under an <code>if</code>, <code>for</code>, or <code>def</code> is not indented 4 spaces</td><td><code>if ready:</code> with nothing indented below it</td></tr>' +
          '<tr><td>NameError</td><td>A misspelled name, or a variable that was never created</td><td><code>print(usrname)</code></td></tr>' +
          '<tr><td>TypeError</td><td>Mixing types, such as text plus a number</td><td><code>"Total: " + 5</code></td></tr>' +
          '<tr><td>ValueError</td><td>Right type, but a value that can\'t be used</td><td><code>int("abc")</code></td></tr></table></div>' +
          '<p>With a SyntaxError, the real mistake is sometimes on the line <em>above</em> the one Python points to.</p>') +
        quiz(4, 'Debug Check: 2 Questions', [
          ['Which part of a traceback should you read first?', ['The last line', 'The first line', 'The line with the file name'], 0],
          ['You created <code>total_books = 12</code>, then wrote <code>print(total_book)</code>. Which error appears?', ['SyntaxError', 'TypeError', 'NameError', 'ValueError'], 2],
        ]);
      },
      challenges: [{
        id: 'w1a3', title: 'Fix three bugs',
        security: {
          scenario: 'A teammate left you a short report about open ports on a server. It has three bugs, and Python shows you only one at a time.',
          task: 'Press RUN, read the last line of the error, fix that bug, and run it again. Keep going until the output matches.',
          hint: 'Bug 1 is a missing character on a <code>print</code> line. Bug 2 joins text and a number; an f-string solves it. Bug 3 is a misspelled variable name.',
          starter: R`# Open port report (3 bugs)
host = "web-01"
open_ports = 3
max_ports = 5

print("Host: " + host
print("Open ports: " + open_ports)

ports_left = max_port - open_ports
print(f"Ports left before the limit: {ports_left}")
`,
          solution: R`# Open port report
host = "web-01"
open_ports = 3
max_ports = 5

print("Host: " + host)
print(f"Open ports: {open_ports}")

ports_left = max_ports - open_ports
print(f"Ports left before the limit: {ports_left}")
`,
          expected: R`Host: web-01
Open ports: 3
Ports left before the limit: 2`,
          tests: R`
assert "Host: web-01" in STDOUT, "The first line should print Host: web-01"
assert "Open ports: 3" in STDOUT, "The second line should print Open ports: 3"
assert type(open_ports) is int and type(max_ports) is int, "Keep open_ports and max_ports as numbers. Change the print line instead."
assert ports_left == max_ports - open_ports == 2, f"ports_left is {ports_left}. It should be max_ports minus open_ports, which is 2."
assert "Ports left before the limit: 2" in STDOUT, "The last line should print Ports left before the limit: 2"
`,
        },
        everyday: {
          scenario: 'A coworker left you a short report about a library card. It has three bugs, and Python shows you only one at a time.',
          task: 'Press RUN, read the last line of the error, fix that bug, and run it again. Keep going until the output matches.',
          hint: 'Bug 1 is a missing character on a <code>print</code> line. Bug 2 joins text and a number; an f-string solves it. Bug 3 is a misspelled variable name.',
          starter: R`# Library card report (3 bugs)
reader = "Sam"
books_out = 3
max_books = 5

print("Reader: " + reader
print("Books out: " + books_out)

books_left = max_book - books_out
print(f"Books left before the limit: {books_left}")
`,
          solution: R`# Library card report
reader = "Sam"
books_out = 3
max_books = 5

print("Reader: " + reader)
print(f"Books out: {books_out}")

books_left = max_books - books_out
print(f"Books left before the limit: {books_left}")
`,
          expected: R`Reader: Sam
Books out: 3
Books left before the limit: 2`,
          tests: R`
assert "Reader: Sam" in STDOUT, "The first line should print Reader: Sam"
assert "Books out: 3" in STDOUT, "The second line should print Books out: 3"
assert type(books_out) is int and type(max_books) is int, "Keep books_out and max_books as numbers. Change the print line instead."
assert books_left == max_books - books_out == 2, f"books_left is {books_left}. It should be max_books minus books_out, which is 2."
assert "Books left before the limit: 2" in STDOUT, "The last line should print Books left before the limit: 2"
`,
        },
      }],
    },

    // ===================================================
    // 5 RUN
    // ===================================================
    {
      key: 'RUN', label: 'RUN', part: 'B', quizTotal: 4,
      briefing: 'Part A complete. Now look under the hood: how Python runs your file, how virtual environments keep projects apart, and which tools come built in. A clean, isolated workspace keeps one project from breaking another.',
      render: function () {
        return panel('What Happens When You Press Run',
          block(esc('Source code (.py)\n    ↓\nCompiled to bytecode (automatic)\n    ↓\nPython interpreter runs the bytecode'), 'steps') +
          list(['"Interpreted" is a simplification. Python compiles your code to bytecode first, then runs that.', 'You never do this step yourself. <code>python week1/hello.py</code> handles it.', 'When one file <em>imports</em> another, Python saves the imported file\'s bytecode in a <code>__pycache__</code> folder so it loads faster next time. You can ignore that folder.', 'Type <code>python</code> by itself to open the interactive REPL, where you can try one line at a time. Type <code>exit()</code> to leave.']), 'blue') +
        panel('Virtual Environments and Libraries',
          '<p>Open all four cards to unlock the questions.</p>' +
          cards('RUN', [
            ['Why use one?', '<p>Project A needs one version of a library, and Project B needs another. Installed globally, only one version can win.</p><p style="margin-top:8px;">A virtual environment (venv) gives each project its own set of libraries. A venv for a packet tool and a venv for a café menu printer never get in each other\'s way.</p>'],
            ['Create and activate', term('# Create it, outside your repository folder\npython -m venv week1_env\n\n# Activate on Windows\nweek1_env\\Scripts\\activate\n\n# Activate on Mac or Linux\nsource week1_env/bin/activate') + '<p>Your prompt now starts with <code>(week1_env)</code>. Type <code>deactivate</code> to leave.</p><p style="margin-top:8px;">On Windows, use Command Prompt, not the VS Code terminal. If you see <code>running scripts is disabled</code>, you are in PowerShell: type <code>cmd</code>, press Enter, and activate again.</p>'],
            ['Install and share', term('# Security example\npip install scapy\n\n# Everyday example\npip install rich\n\n# Save the list of libraries\npip freeze > requirements.txt') + '<p>Share <code>requirements.txt</code>, not the environment folder. Anyone can rebuild it with <code>pip install -r requirements.txt</code>.</p>'],
            ['Already built in', '<p>The standard library comes with Python, so there is nothing to install. One example is <code>hashlib</code>:</p>' + py('import hashlib\n\ntext = "hello"\nprint(hashlib.sha256(text.encode()).hexdigest())') + '<p>A SHA-256 hash is a 64-character fingerprint. Change one letter and the whole fingerprint changes. That is how you check that a downloaded tool, or a saved recipe file, has not changed. MD5 is older and no longer safe for security work.</p>'],
          ])) +
        panel('Optional: Shebang Lines',
          '<p>You will see this as the first line of many scripts. On Mac and Linux it tells the system to run the file with Python 3.</p>' +
          term('#!/usr/bin/env python3') +
          '<p>After <code>chmod +x script.py</code>, you can run the file as <code>./script.py</code>. On Windows, keep using <code>python script.py</code>; the line does no harm.</p>') +
        quiz(5, 'Runtime Check: 4 Questions', [
          ['What does Python do with your <code>.py</code> file before running it?', ['Turns it into a Windows <code>.exe</code> file', 'Compiles it to bytecode automatically', 'Uploads it to python.org to be checked'], 1],
          ['Which command creates a virtual environment named <code>week1_env</code>?', ['<code>python venv week1_env</code>', '<code>pip install week1_env</code>', '<code>python -m venv week1_env</code>', '<code>git clone week1_env</code>'], 2],
          ['Your venv is active and you run <code>pip install rich</code>. Where does the library go?', ['Into the active virtual environment only', 'Into every Python project on your computer', 'Into your GitHub repository'], 0],
          ['Two files have different SHA-256 hashes. What do you know?', ['One of them contains a virus', 'They have the same size', 'Nothing; hashes are random', 'Their contents are not identical'], 3],
        ], 'RUN');
      },
    },

    // ===================================================
    // 6 LOGIC
    // ===================================================
    {
      key: 'LOGIC', label: 'LOGIC', part: 'B', quizTotal: 3,
      briefing: 'Now give your code the power to decide. Conditions choose, loops repeat, and functions package the logic so you can use it again. Your strength checker is built from exactly these pieces.',
      render: function () {
        return panel('Decide and Repeat',
          py(R`
threat_level = 7

if threat_level >= 8:
    print("HIGH")
elif threat_level >= 5:
    print("MEDIUM")          # this one prints
else:
    print("LOW")

for port in [22, 80, 443]:
    print(f"Checking port {port}")`) +
          list(['Every <code>if</code>, <code>elif</code>, <code>else</code>, <code>for</code>, and <code>def</code> line ends with a colon.', 'The lines that belong to it are indented 4 spaces. In Python, indentation is not optional.', 'Python tests the conditions from top to bottom and runs only the first match.']) +
          everyday('<code>if busy_level >= 7:</code> open the second register, and <code>for drink in menu:</code> print each drink.'), 'blue') +
        panel('Package It in a Function',
          py(R`
def is_long_enough(text):
    """Return True when text has at least 8 characters."""
    return len(text) >= 8

print(is_long_enough("tea"))          # False
print(is_long_enough("Hot Cocoa"))    # True`) +
          list(['<code>def</code> creates the function. Nothing happens until you call it by name.', '<code>return</code> hands a value back to the caller. <code>print</code> only shows it on the screen.', 'If a function has no <code>return</code>, it gives back <code>None</code>.'])) +
        panel('Check Every Character with any()',
          py(R`
text = "Hot Cocoa 3"

print(any(c.isdigit() for c in text))   # True: there is a 3
print(any(c.isupper() for c in text))   # True: H and C
print("$" in text)                      # False: no dollar sign`) +
          '<p>Read the first one aloud: "Is any character <code>c</code> in <code>text</code> a digit?" You will use this pattern in <code>password_checker.py</code> or <code>menu_checker.py</code>.</p>') +
        quiz(6, 'Logic Check: 3 Questions', [
          ['With <code>score = 5</code>, what does this print? <code>if score >= 5: print("A")</code>, then <code>elif score >= 3: print("B")</code>', ['A and then B', 'B', 'A', 'Nothing'], 2],
          ['A function calculates a rating and <em>prints</em> it, but has no <code>return</code>. What does <code>rating = check("abc")</code> store?', ['<code>None</code>', 'The rating', '<code>"abc"</code>', '<code>True</code>'], 0],
          ['What does <code>any(c.isupper() for c in "library")</code> return?', ['<code>True</code>', '<code>"L"</code>', 'An error', '<code>False</code>'], 3],
        ]);
      },
      challenges: [{
        id: 'w1b1', title: 'Score three checks',
        security: {
          scenario: 'Your team names servers like <code>web-01</code>: a word, a dash, and a number. You want a quick rating of how well a name follows the rule.',
          task: 'Finish <code>rate_hostname(name)</code>. Give one point for each check: at least 5 characters, contains a number, contains a dash. Return <code>"GOOD"</code> for 3 points, <code>"FAIR"</code> for 2, and <code>"POOR"</code> for 1 or 0.',
          hint: 'For the number: <code>if any(c.isdigit() for c in name):</code>. For the dash: <code>if "-" in name:</code>. Then use <code>if</code>, <code>elif</code>, <code>else</code> with <code>return</code>.',
          starter: R`def rate_hostname(name):
    points = 0

    # Check 1: at least 5 characters
    if len(name) >= 5:
        points += 1

    # TODO Check 2: contains a number

    # TODO Check 3: contains a dash

    # TODO: return "GOOD" for 3 points, "FAIR" for 2, "POOR" for less
    return "POOR"


for name in ["web-01", "server1", "mail"]:
    print(f"{name:10} → {rate_hostname(name)}")
`,
          solution: R`def rate_hostname(name):
    points = 0

    # Check 1: at least 5 characters
    if len(name) >= 5:
        points += 1

    # Check 2: contains a number
    if any(c.isdigit() for c in name):
        points += 1

    # Check 3: contains a dash
    if "-" in name:
        points += 1

    if points == 3:
        return "GOOD"
    elif points == 2:
        return "FAIR"
    else:
        return "POOR"


for name in ["web-01", "server1", "mail"]:
    print(f"{name:10} → {rate_hostname(name)}")
`,
          expected: R`web-01     → GOOD
server1    → FAIR
mail       → POOR`,
          tests: R`
def _check(name, want, why):
    got = rate_hostname(name)
    assert got is not None, "rate_hostname gave back None. Use return, not print, inside the function."
    assert got == want, f"rate_hostname({name!r}) returned {got!r}, but it should be {want!r}: {why}"
_check("web-01", "GOOD", "it passes all three checks.")
_check("server1", "FAIR", "long enough and has a number, but no dash.")
_check("db-server", "FAIR", "long enough and has a dash, but no number.")
_check("a-1", "FAIR", "it has a number and a dash, but is too short.")
_check("mail", "POOR", "it passes none of the checks.")
_check("firewall", "POOR", "it is only long enough.")
_check("app-7", "GOOD", "exactly 5 characters is enough.")
assert "GOOD" in STDOUT and "FAIR" in STDOUT, "Keep the loop at the bottom that prints each rating."
`,
        },
        everyday: {
          scenario: 'A community garden labels its plant beds like <code>kale-12</code>: a plant, a dash, and a bed number. You want a quick rating of how well a tag follows the rule.',
          task: 'Finish <code>rate_plant_tag(tag)</code>. Give one point for each check: at least 5 characters, contains a number, contains a dash. Return <code>"GOOD"</code> for 3 points, <code>"FAIR"</code> for 2, and <code>"POOR"</code> for 1 or 0.',
          hint: 'For the number: <code>if any(c.isdigit() for c in tag):</code>. For the dash: <code>if "-" in tag:</code>. Then use <code>if</code>, <code>elif</code>, <code>else</code> with <code>return</code>.',
          starter: R`def rate_plant_tag(tag):
    points = 0

    # Check 1: at least 5 characters
    if len(tag) >= 5:
        points += 1

    # TODO Check 2: contains a number

    # TODO Check 3: contains a dash

    # TODO: return "GOOD" for 3 points, "FAIR" for 2, "POOR" for less
    return "POOR"


for tag in ["kale-12", "tomato4", "peas"]:
    print(f"{tag:10} → {rate_plant_tag(tag)}")
`,
          solution: R`def rate_plant_tag(tag):
    points = 0

    # Check 1: at least 5 characters
    if len(tag) >= 5:
        points += 1

    # Check 2: contains a number
    if any(c.isdigit() for c in tag):
        points += 1

    # Check 3: contains a dash
    if "-" in tag:
        points += 1

    if points == 3:
        return "GOOD"
    elif points == 2:
        return "FAIR"
    else:
        return "POOR"


for tag in ["kale-12", "tomato4", "peas"]:
    print(f"{tag:10} → {rate_plant_tag(tag)}")
`,
          expected: R`kale-12    → GOOD
tomato4    → FAIR
peas       → POOR`,
          tests: R`
def _check(tag, want, why):
    got = rate_plant_tag(tag)
    assert got is not None, "rate_plant_tag gave back None. Use return, not print, inside the function."
    assert got == want, f"rate_plant_tag({tag!r}) returned {got!r}, but it should be {want!r}: {why}"
_check("kale-12", "GOOD", "it passes all three checks.")
_check("tomato4", "FAIR", "long enough and has a number, but no dash.")
_check("sun-flower", "FAIR", "long enough and has a dash, but no number.")
_check("a-1", "FAIR", "it has a number and a dash, but is too short.")
_check("peas", "POOR", "it passes none of the checks.")
_check("carrots", "POOR", "it is only long enough.")
_check("dil-7", "GOOD", "exactly 5 characters is enough.")
assert "GOOD" in STDOUT and "FAIR" in STDOUT, "Keep the loop at the bottom that prints each rating."
`,
        },
      }],
    },

    // ===================================================
    // 7 ARGV
    // ===================================================
    {
      key: 'ARGV', label: 'ARGV', part: 'B', quizTotal: 2,
      briefing: 'Your functions work. Now let the user hand them data from the command line. Professional tools take targets and options as arguments, and sys.argv is where those arguments live.',
      render: function () {
        return panel('What sys.argv Contains',
          term('python port_checker.py 192.168.1.1 80') +
          py(R`
import sys

print(sys.argv[0])     # 'port_checker.py'  (script name)
print(sys.argv[1])     # '192.168.1.1'      (first argument)
print(sys.argv[2])     # '80'               (second argument)
print(len(sys.argv))   # 3                  (total items)`) +
          list(['<code>sys.argv</code> is a list. Index 0 is always the script name.', 'Arguments are always strings. Convert with <code>int()</code> when you need a number.', 'Check <code>len(sys.argv)</code> before you use an index. If the item isn\'t there, Python stops with an <code>IndexError</code>.']) +
          everyday('<code>python tip_calculator.py 24.50 20</code> puts the bill in <code>sys.argv[1]</code> and the tip in <code>sys.argv[2]</code>.'), 'blue') +
        panel('The Usage Message Pattern',
          py(R`
import sys

if len(sys.argv) < 2:
    print("Usage: python port_checker.py PORT")
    sys.exit(1)     # stop here; 1 means "something went wrong"

port = int(sys.argv[1])`) +
          '<p>A good tool tells people how to use it instead of crashing. Your Week 1 scripts don\'t need arguments, but you will see this pattern in almost every command-line tool.</p>') +
        quiz(7, 'Arguments Check: 2 Questions', [
          ['You run <code>python scanner.py 192.168.1.1 80 --verbose</code>. What is <code>sys.argv[2]</code>?', ['<code>\'192.168.1.1\'</code>', '<code>\'80\'</code>', '<code>80</code> as an integer', '<code>\'--verbose\'</code>'], 1],
          ['You run <code>python menu.py</code> with nothing after it. What is <code>len(sys.argv)</code>?', ['0', 'It causes an error', '1'], 2],
        ]);
      },
      challenges: [{
        id: 'w1b2', title: 'Read an argument safely',
        security: {
          scenario: 'You are building <code>port_checker.py</code>. Someone runs it with a port number, and it says whether that port is on your watch list. This page has no command line, so the program passes in lists that look just like <code>sys.argv</code>.',
          task: 'Finish <code>main(argv)</code>. If there is no argument, return the usage message. Otherwise convert <code>argv[1]</code> to a number and return the matching message.',
          hint: 'Test <code>len(argv) &lt; 2</code> first. Then <code>port = int(argv[1])</code>, because <code>"23"</code> is never equal to <code>23</code>. Use <code>if port in WATCH_LIST:</code>.',
          starter: R`WATCH_LIST = [21, 23, 3389]


def main(argv):
    # TODO: if argv has no argument after the script name, return
    #       "Usage: python port_checker.py PORT"

    # TODO: convert the argument to a number
    port = argv[1]

    # TODO: return "Port 23 is on the watch list"
    #       or     "Port 443 is not on the watch list"
    return port


# Each list looks like sys.argv would
print(main(["port_checker.py", "23"]))
print(main(["port_checker.py", "443"]))
print(main(["port_checker.py"]))
`,
          solution: R`WATCH_LIST = [21, 23, 3389]


def main(argv):
    if len(argv) < 2:
        return "Usage: python port_checker.py PORT"

    port = int(argv[1])

    if port in WATCH_LIST:
        return f"Port {port} is on the watch list"
    else:
        return f"Port {port} is not on the watch list"


# Each list looks like sys.argv would
print(main(["port_checker.py", "23"]))
print(main(["port_checker.py", "443"]))
print(main(["port_checker.py"]))
`,
          expected: R`Port 23 is on the watch list
Port 443 is not on the watch list
Usage: python port_checker.py PORT`,
          tests: R`
def _run_main(argv):
    got = main(argv)
    assert got is not None, "main gave back None. Use return for every message, not print."
    return got
try:
    _usage = _run_main(["port_checker.py"])
except IndexError:
    raise AssertionError("With no argument, argv[1] does not exist. Check len(argv) before you use it.")
assert _usage == "Usage: python port_checker.py PORT", f"With no argument, main returned {_usage!r}. Return the usage message exactly."
for p in [21, 3389]:
    _g = _run_main(["port_checker.py", str(p)])
    assert _g == f"Port {p} is on the watch list", f"For port {p}, main returned {_g!r}. It is on the list. Did you convert the text with int()?"
for p in [443, 8080]:
    _g = _run_main(["port_checker.py", str(p)])
    assert _g == f"Port {p} is not on the watch list", f"For port {p}, main returned {_g!r}, but it should say the port is not on the watch list."
assert "Port 23 is on the watch list" in STDOUT, "Keep the three print lines at the bottom."
`,
        },
        everyday: {
          scenario: 'You are building <code>table_finder.py</code> for a café. Someone runs it with a table number, and it says whether that table is on the patio. This page has no command line, so the program passes in lists that look just like <code>sys.argv</code>.',
          task: 'Finish <code>main(argv)</code>. If there is no argument, return the usage message. Otherwise convert <code>argv[1]</code> to a number and return the matching message.',
          hint: 'Test <code>len(argv) &lt; 2</code> first. Then <code>table = int(argv[1])</code>, because <code>"7"</code> is never equal to <code>7</code>. Use <code>if table in PATIO_TABLES:</code>.',
          starter: R`PATIO_TABLES = [4, 7, 12]


def main(argv):
    # TODO: if argv has no argument after the script name, return
    #       "Usage: python table_finder.py TABLE"

    # TODO: convert the argument to a number
    table = argv[1]

    # TODO: return "Table 7 is on the patio"
    #       or     "Table 3 is not on the patio"
    return table


# Each list looks like sys.argv would
print(main(["table_finder.py", "7"]))
print(main(["table_finder.py", "3"]))
print(main(["table_finder.py"]))
`,
          solution: R`PATIO_TABLES = [4, 7, 12]


def main(argv):
    if len(argv) < 2:
        return "Usage: python table_finder.py TABLE"

    table = int(argv[1])

    if table in PATIO_TABLES:
        return f"Table {table} is on the patio"
    else:
        return f"Table {table} is not on the patio"


# Each list looks like sys.argv would
print(main(["table_finder.py", "7"]))
print(main(["table_finder.py", "3"]))
print(main(["table_finder.py"]))
`,
          expected: R`Table 7 is on the patio
Table 3 is not on the patio
Usage: python table_finder.py TABLE`,
          tests: R`
def _run_main(argv):
    got = main(argv)
    assert got is not None, "main gave back None. Use return for every message, not print."
    return got
try:
    _usage = _run_main(["table_finder.py"])
except IndexError:
    raise AssertionError("With no argument, argv[1] does not exist. Check len(argv) before you use it.")
assert _usage == "Usage: python table_finder.py TABLE", f"With no argument, main returned {_usage!r}. Return the usage message exactly."
for t in [4, 12]:
    _g = _run_main(["table_finder.py", str(t)])
    assert _g == f"Table {t} is on the patio", f"For table {t}, main returned {_g!r}. It is on the list. Did you convert the text with int()?"
for t in [1, 20]:
    _g = _run_main(["table_finder.py", str(t)])
    assert _g == f"Table {t} is not on the patio", f"For table {t}, main returned {_g!r}, but it should say the table is not on the patio."
assert "Table 7 is on the patio" in STDOUT, "Keep the three print lines at the bottom."
`,
        },
      }],
    },

    // ===================================================
    // 8 VALIDATE
    // ===================================================
    {
      key: 'VALIDATE', label: 'VALIDATE', part: 'B', quizTotal: 3,
      briefing: 'Never trust input. Users mistype, files arrive damaged, and attackers send garbage on purpose. A validator splits the text, checks every part, and survives bad data without crashing. Repair one now, then build your own.',
      render: function () {
        return panel('The Validator Pattern',
          '<p>Your first Part B script uses these three steps:</p>' +
          '<ol style="padding-left:20px;"><li><strong>Split</strong> the text and count the parts.</li><li><strong>Convert</strong> each part to a number.</li><li><strong>Check</strong> that each number is in range.</li></ol>' +
          py(R`
"192.168.1.1".split('.')    # ['192', '168', '1', '1']   4 parts
"192.168.1".split('.')      # ['192', '168', '1']        only 3
"255,165,0".split(',')      # ['255', '165', '0']        a paint color`) +
          '<p>The parts are still strings. Each one needs <code>int()</code> before you compare it with a number.</p>', 'blue') +
        panel('Survive Bad Input with try/except',
          py(R`
def to_number(text):
    try:
        return int(text)
    except ValueError:
        return None          # not a number, but no crash

print(to_number("80"))       # 80
print(to_number("abc"))      # None`) +
          list(['Python runs the <code>try</code> lines. If one of them raises a <code>ValueError</code>, it jumps to <code>except</code>.', 'Name the error you expect. A bare <code>except:</code> hides other mistakes, such as a misspelled variable.'])) +
        panel('Return False Early, Return True Last',
          '<p>One bad part makes the whole value invalid, so return <code>False</code> as soon as you find it. You know the value is good only after <em>every</em> part has passed, so <code>return True</code> goes after the loop, not inside it.</p>' +
          '<p>Test values from every group: a good one, one out of range, one with too few parts, one with too many, and one that isn\'t a number.</p>') +
        quiz(8, 'Validator Check: 3 Questions', [
          ['What does <code>len("10,20,30,40".split(","))</code> return?', ['4', '3', '11', '5'], 0],
          ['Which error does <code>int("red")</code> raise?', ['TypeError', 'NameError', 'SyntaxError', 'ValueError'], 3],
          ['A validator has <code>return True</code> indented <em>inside</em> its <code>for</code> loop, after the range check. What goes wrong?', ['Nothing; it works the same', 'It approves the value after checking only the first part', 'It always returns <code>False</code>', 'Python shows a SyntaxError'], 1],
        ]);
      },
      challenges: [{
        id: 'w1b3', title: 'Repair the validator',
        security: {
          scenario: 'A firewall rule uses port ranges such as <code>20-80</code>. A valid range has two numbers joined by a dash, each from 1 to 65535. This validator has three bugs.',
          task: 'Fix <code>validate_port_range(text)</code> so it returns <code>True</code> or <code>False</code> correctly and never crashes. You don\'t need to check which number is larger.',
          hint: 'Bug 1: look at the character it splits on. Bug 2: can a number be below 1 <em>and</em> above 65535 at the same time? Bug 3: <code>"ssh-http"</code> crashes <code>int()</code>, so wrap the loop in <code>try</code> and return <code>False</code> in <code>except ValueError</code>.',
          starter: R`# This validator has 3 bugs
def validate_port_range(text):
    parts = text.split(",")

    if len(parts) != 2:
        return False

    for part in parts:
        num = int(part)
        if num < 1 and num > 65535:
            return False

    return True


for text in ["20-80", "0-1024", "8080", "1-70000", "ssh-http"]:
    status = "✓ VALID" if validate_port_range(text) else "✗ INVALID"
    print(f"{text:10} → {status}")
`,
          solution: R`def validate_port_range(text):
    parts = text.split("-")

    if len(parts) != 2:
        return False

    try:
        for part in parts:
            num = int(part)
            if num < 1 or num > 65535:
                return False
    except ValueError:
        return False

    return True


for text in ["20-80", "0-1024", "8080", "1-70000", "ssh-http"]:
    status = "✓ VALID" if validate_port_range(text) else "✗ INVALID"
    print(f"{text:10} → {status}")
`,
          expected: R`20-80      → ✓ VALID
0-1024     → ✗ INVALID
8080       → ✗ INVALID
1-70000    → ✗ INVALID
ssh-http   → ✗ INVALID`,
          tests: R`
def _check(text, want, why):
    try:
        got = validate_port_range(text)
    except ValueError:
        raise AssertionError(f"validate_port_range({text!r}) crashed. Use try/except ValueError and return False.")
    assert got is not None, "The function gave back None. Every path needs return True or return False."
    assert got is want, f"validate_port_range({text!r}) returned {got}, but it should be {want}: {why}"
_check("20-80", True, "two numbers joined by a dash. What does the function split on?")
_check("1-65535", True, "1 and 65535 are both allowed.")
_check("0-1024", False, "0 is below 1. Look at the word between the two range checks.")
_check("1-70000", False, "70000 is above 65535. Look at the word between the two range checks.")
_check("8080", False, "there is only one number.")
_check("20-80-90", False, "there are three numbers.")
_check("20,80", False, "the numbers must be joined by a dash.")
_check("ssh-http", False, "those are not numbers.")
_check("22-", False, "the second number is missing.")
assert STDOUT.count("INVALID") == 4 and "✓ VALID" in STDOUT, "Keep the test loop at the bottom."
`,
        },
        everyday: {
          scenario: 'A library copy desk takes page ranges such as <code>12-30</code> for a 500-page book. A valid range has two numbers joined by a dash, each from 1 to 500. This validator has three bugs.',
          task: 'Fix <code>validate_page_range(text)</code> so it returns <code>True</code> or <code>False</code> correctly and never crashes. You don\'t need to check which number is larger.',
          hint: 'Bug 1: look at the character it splits on. Bug 2: can a number be below 1 <em>and</em> above 500 at the same time? Bug 3: <code>"start-end"</code> crashes <code>int()</code>, so wrap the loop in <code>try</code> and return <code>False</code> in <code>except ValueError</code>.',
          starter: R`# This validator has 3 bugs
def validate_page_range(text):
    parts = text.split(",")

    if len(parts) != 2:
        return False

    for part in parts:
        num = int(part)
        if num < 1 and num > 500:
            return False

    return True


for text in ["12-30", "0-25", "44", "1-900", "start-end"]:
    status = "✓ VALID" if validate_page_range(text) else "✗ INVALID"
    print(f"{text:10} → {status}")
`,
          solution: R`def validate_page_range(text):
    parts = text.split("-")

    if len(parts) != 2:
        return False

    try:
        for part in parts:
            num = int(part)
            if num < 1 or num > 500:
                return False
    except ValueError:
        return False

    return True


for text in ["12-30", "0-25", "44", "1-900", "start-end"]:
    status = "✓ VALID" if validate_page_range(text) else "✗ INVALID"
    print(f"{text:10} → {status}")
`,
          expected: R`12-30      → ✓ VALID
0-25       → ✗ INVALID
44         → ✗ INVALID
1-900      → ✗ INVALID
start-end  → ✗ INVALID`,
          tests: R`
def _check(text, want, why):
    try:
        got = validate_page_range(text)
    except ValueError:
        raise AssertionError(f"validate_page_range({text!r}) crashed. Use try/except ValueError and return False.")
    assert got is not None, "The function gave back None. Every path needs return True or return False."
    assert got is want, f"validate_page_range({text!r}) returned {got}, but it should be {want}: {why}"
_check("12-30", True, "two numbers joined by a dash. What does the function split on?")
_check("1-500", True, "1 and 500 are both allowed.")
_check("0-25", False, "0 is below 1. Look at the word between the two range checks.")
_check("1-900", False, "900 is above 500. Look at the word between the two range checks.")
_check("44", False, "there is only one number.")
_check("12-30-45", False, "there are three numbers.")
_check("12,30", False, "the numbers must be joined by a dash.")
_check("start-end", False, "those are not numbers.")
_check("12-", False, "the second number is missing.")
assert STDOUT.count("INVALID") == 4 and "✓ VALID" in STDOUT, "Keep the test loop at the bottom."
`,
        },
      }],
    },

    // ===================================================
    // 9 FINAL
    // ===================================================
    {
      key: 'FINAL', label: 'FINAL', part: 'A + B', quizTotal: 4,
      briefing: 'Final checks stand between you and a complete toolkit. Four questions, then review your submission list. Everything is due Sunday, January 17, at 11:59 pm Central.',
      render: function () {
        return quiz(9, 'Final Check: 4 Questions', [
          ['You edited <code>hello.py</code> and saved it in VS Code. What still has to happen before the change is on GitHub?', ['Nothing; saving uploads it', 'Only <code>git push</code>', '<code>git add</code>, <code>git commit</code>, then <code>git push</code>', '<code>git clone</code>, then <code>git push</code>'], 2],
          ['What does <code>"5" + "5"</code> give you?', ['<code>10</code>', '<code>"55"</code>', '<code>55</code> as an integer', 'A TypeError'], 1],
          ['A strength checker meets 4 of its 5 requirements. The code says <code>if met == 5</code> return STRONG, <code>elif met >= 3</code> return MEDIUM, <code>else</code> return WEAK. What does it return?', ['MEDIUM', 'STRONG', 'WEAK', 'MEDIUM and then WEAK'], 0],
          ['Your validator crashes with a <code>ValueError</code> when someone enters letters instead of numbers. What is the best fix?', ['Tell users to type only numbers', 'Delete the line with <code>int()</code>', 'Move <code>return True</code> to the top', 'Wrap the conversion in <code>try</code> and return <code>False</code> in <code>except ValueError</code>'], 3],
        ]) +
        panel('What to Submit by Sunday, January 17, 11:59 pm Central',
          '<p>One file for the whole week: <code>CVNP2646_W1_LASTNAME_FIRSTNAME.pdf</code> or <code>.docx</code>. Put your name, your track, and a link to your GitHub repository at the top. Label each screenshot.</p>' +
          '<div style="overflow-x:auto;"><table><tr><th>Screenshot</th><th>What it shows</th></tr>' +
          '<tr><td>1</td><td>VS Code with the Python extension installed</td></tr>' +
          '<tr><td>2</td><td>One terminal with <code>python --version</code> and <code>git --version</code></td></tr>' +
          '<tr><td>3</td><td>The Collaborators page with McFlyATCC added</td></tr>' +
          '<tr><td>4</td><td>A successful <code>git clone</code></td></tr>' +
          '<tr><td>5</td><td><code>hello.py</code> and its output</td></tr>' +
          '<tr><td>6</td><td><code>ip_validator.py</code> or <code>color_validator.py</code>, with at least 3 tests</td></tr>' +
          '<tr><td>7</td><td><code>password_checker.py</code> or <code>menu_checker.py</code>, with at least 3 tests</td></tr>' +
          '<tr><td>8</td><td><code>python_basics.py</code> and its output</td></tr>' +
          '<tr><td>9</td><td>Your GitHub repository: username, README, and all four Python files in <code>week1</code></td></tr>' +
          '<tr><td>10</td><td>Your GitHub commits page with Part A and Part B messages</td></tr></table></div>' +
          list(['End with a reflection of 2 to 4 sentences covering both parts.', 'Never test with a password you really use. Your repository is public.', 'Take Quiz 1, due the same night. 20 questions, 30-minute limit once you start. It closes at the due time. You may retake it until then, and your highest score counts. Your lowest weekly quiz is dropped.'])) +
        panel('Where to Get Help', '<p>The Week 1 Assignment Guide shows every step for both tracks. If an install won\'t work, message your instructor early in the week. Everything else depends on it.</p>', 'blue');
      },
    },
  ];

  return {
    number: 1,
    operation: 'OPERATION: FIRST LIGHT',
    opens: 'MON JAN 11, 2027',
    due: 'SUN JAN 17, 2027, 11:59 PM CENTRAL',
    completeText: 'OPERATION: FIRST LIGHT COMPLETE. Your tools are chosen, your Git workflow is set, and your Python runs. Now open the Week 1 Assignment and build your own scripts. Outstanding work, Analyst.',
    missions: missions,
  };
})();
