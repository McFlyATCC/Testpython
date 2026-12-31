/* Week 5 missions: Part A (inventory scoring) and Part B (two-file auditor). Run by ../shared/engine.js.
 * Challenges use a fixed "today" of Feb 8 2027 so everyone sees the same day counts. */

// One quiz question. `correct` is the index of the right option.
function w5Quiz(mission, idx, question, options, correct) {
  return '<div class="quiz-question"><p><strong>Q' + (idx + 1) + ':</strong> ' + question + '</p><div class="quiz-options">' +
    options.map(function (o, i) {
      return '<button class="quiz-option" type="button" onclick="answerQuiz(' + mission + ', ' + idx + ', this, ' + (i === correct) + ')">' + o + '</button>';
    }).join('') + '</div></div>';
}
// A Python code block with a copy button. `code` is plain text.
function w5Code(code) {
  const safe = code.trim().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return '<div class="code-block"><span class="code-lang-tag">python</span>' +
    '<button class="copy-btn" type="button" onclick="copyCode(this)">COPY</button><pre style="font-family:var(--font)">' + safe + '</pre></div>';
}

const WEEK = {
  number: 5,
  operation: 'OPERATION: ROLL CALL',
  opens: 'MON FEB 8, 2027',
  due: 'SUN FEB 14, 2027, 11:59 PM CENTRAL',
  completeText: 'OPERATION COMPLETE. You can score an inventory, rank it, and join two files to find the records that break the rules. Now build both tools in week5/ and submit by Sunday, February 14.',
  missions: [

// ===================================================
// 00 ORIENT
// ===================================================
{
  key: 'm0', label: 'ORIENT', part: 'A + B',
  briefing: 'Twenty records. Limited time. You cannot fix everything at once, so this week you learn to rank what matters, then find out who holds access they should not.',
  quizTotal: 3,
  render: function () { return `
  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">Two Tools This Week</div>
    <p>You build two small tools and turn them in as one package. Part A turns dates and tags into a 0-100 score and a ranked report. Part B joins two JSON files on a shared ID and flags the records that break the rules.</p>
    <div style="overflow-x:auto"><table>
      <thead><tr><th></th><th>Security Track</th><th>Everyday Track</th></tr></thead>
      <tbody>
        <tr><td><strong>Part A</strong> (35 pts)</td><td>Patch Status Tracker: rank 20 computers by patch risk</td><td>Equipment Service Tracker: rank 20 pieces of community center equipment by how badly they need service</td></tr>
        <tr><td><strong>Part B</strong> (35 pts)</td><td>Permissions Auditor: join users to roles, flag access problems</td><td>Class Roster Auditor: join members to group sign-ups, flag roster problems</td></tr>
      </tbody>
    </table></div>
    <p>Both tracks use the same Python and the same points. Use the track buttons at the top to switch the challenges whenever you like.</p>
  </div>

  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">Why Not Just Sort by Date?</div>
    <div class="concept-grid">
      <div class="concept-card" style="cursor:default">
        <h3>The Problem</h3>
        <p>A system unpatched for 60 days means very different things for a dev VM versus a production payment server exposed to the internet. Single-factor rules miss this context entirely.</p>
      </div>
      <div class="concept-card" style="cursor:default">
        <h3>The Part A Pipeline</h3>
        <p>JSON file → <code>load_inventory()</code> → <code>analyze_inventory()</code> → filter and sort → JSON report + text summary.</p>
      </div>
      <div class="concept-card" style="cursor:default">
        <h3>Permission Drift</h3>
        <p>People get promoted, change teams, or leave, while their access stays the same. Part B finds that drift by comparing one file against another.</p>
      </div>
      <div class="concept-card" style="cursor:default">
        <h3>Same Idea, Everyday</h3>
        <p>A lobby elevator and a leaf blower can both be 60 days past service. Only one of them stops the building. And a member who cancelled in fall can still hold a spot in spring swim class.</p>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">Your Week</div>
    <div style="overflow-x:auto"><table>
      <thead><tr><th>When</th><th>Missions</th><th>Project work</th></tr></thead>
      <tbody>
        <tr><td>Mon-Tue, Feb 8-9</td><td>00 to 04</td><td>Part A: load the inventory, day counts, filters</td></tr>
        <tr><td>Wed, Feb 10</td><td></td><td>Part A: scoring, ranking, JSON and text reports</td></tr>
        <tr><td>Thu, Feb 11</td><td>05 to 08</td><td>Part B: lookups, grouping, the 3 required rules</td></tr>
        <tr><td>Fri-Sat, Feb 12-13</td><td>09</td><td>Part B: 2+ AI-assisted rules, both reports, README</td></tr>
        <tr><td><strong>Sun, Feb 14</strong></td><td></td><td>Record one video, submit one PDF, and take Quiz 5 by 11:59 pm Central</td></tr>
      </tbody>
    </table></div>
    <p>The missions take about 90 minutes in total. Your progress is saved in this browser.</p>
  </div>

  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Orientation Check</div>
    ${w5Quiz(0, 0, 'A production database that faces the internet has gone 60 days without a patch. So has a development test machine. How should their scores compare?', [
      'The same, because patch age is the only factor that counts',
      'The test machine scores higher, because nobody watches it',
      'The database scores higher, because its environment and exposure add points',
      'Neither gets a score until 90 days have passed'], 2)}
    ${w5Quiz(0, 1, 'What do the two Part B files have in common that lets you join them?', [
      'They have the same number of records',
      'They share an ID field, such as <code>user_id</code> or <code>member_id</code>',
      'They are sorted in the same order',
      'They have identical field names throughout'], 1)}
    ${w5Quiz(0, 2, 'What do you turn in, and when?', [
      'One PDF covering both parts, by Sunday, February 14, 11:59 pm Central',
      'Two PDFs, one on Wednesday and one on Sunday',
      'Only the GitHub link, by Friday, February 12',
      'One PDF and two separate videos, by Monday, February 15'], 0)}
    <div id="m0-status" class="gate-status"></div>
  </div>`; },
},

// ===================================================
// 01 DATES (Part A)
// ===================================================
{
  key: 'm1', label: 'DATES', part: 'A',
  briefing: 'Every score this week starts with a date. strptime parses the string, subtraction gives you a timedelta, and .days gives you the number you need.',
  quizTotal: 1,
  render: function () { return `
  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">The datetime Module</div>
    <p>JSON has no date type, so dates arrive as text. To find an age, convert the string into a <code>datetime</code> object, then subtract it from today.</p>
    ${w5Code(`
from datetime import datetime

# Parse a date string into a datetime object
last_patch = datetime.strptime("2026-08-15", "%Y-%m-%d")

# Get today's date and time
today = datetime.now()

# Calculate the difference: a timedelta object
delta = today - last_patch

# Extract the number of days as an integer
print(f"Last patched {delta.days} days ago")`)}
    <p><strong>Everyday parallel:</strong> swap "last patched" for "last serviced" and the same lines tell you how overdue a pool heater is.</p>
  </div>

  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">Open All Four Datetime Cards</div>
    <p style="color:var(--text-dim);">Click each card. The question unlocks after all four.</p>
    <div class="concept-grid">
      <div class="concept-card" id="card-m1-0" onclick="visitCard('m1', 0, 4)">
        <h3>datetime.strptime()</h3>
        <p><strong>String Parse Time.</strong> Converts a date string to a datetime object using a format string. If the format does not match the string, Python raises a <code>ValueError</code>.</p>
      </div>
      <div class="concept-card" id="card-m1-1" onclick="visitCard('m1', 1, 4)">
        <h3>datetime.now()</h3>
        <p>Returns the current local date and time. Your project uses this for "today". These challenges use a fixed <code>TODAY</code> instead, so the expected output never changes.</p>
      </div>
      <div class="concept-card" id="card-m1-2" onclick="visitCard('m1', 2, 4)">
        <h3>timedelta.days</h3>
        <p>Subtracting two datetimes gives a <code>timedelta</code>, not a number. Read its <code>.days</code> attribute to get an <code>int</code>. It is an attribute, so no parentheses.</p>
      </div>
      <div class="concept-card" id="card-m1-3" onclick="visitCard('m1', 3, 4)">
        <h3>Format Codes</h3>
        <p><code>%Y</code> = 4-digit year (2026)<br><code>%m</code> = 2-digit month (01-12)<br><code>%d</code> = 2-digit day (01-31)<br>Capitals matter: <code>%M</code> means minutes.</p>
      </div>
    </div>
    <div id="card-m1-status" style="color:var(--text-dim); font-size:0.8em;">0 / 4 cards reviewed</div>
  </div>

  <div class="panel" id="m1-question-panel" style="display:none">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Comprehension Check</div>
    ${w5Quiz(1, 0, 'Which expression gives a positive number of days since the date string "2026-06-15"?', [
      'datetime.days("2026-06-15")',
      '(datetime.strptime("2026-06-15", "%Y-%m-%d") - datetime.now()).days',
      'datetime.now() - "2026-06-15"',
      '(datetime.now() - datetime.strptime("2026-06-15", "%Y-%m-%d")).days'], 3)}
    <div id="m1-status" class="gate-status"></div>
  </div>`; },
  challenges: [{
    id: 'w5a1', title: 'Count the days',
    security: {
      scenario: 'You are a SOC analyst. The host inventory stores patch dates as text, so nothing downstream can use them yet.',
      task: 'Finish <code>calculate_days_since_patch(host)</code> so it returns whole days from <code>last_patch_date</code> to <code>TODAY</code>. Then, in the loop, save the result on each host as <code>days_since_patch</code>.',
      starter: String.raw`from datetime import datetime

TODAY = datetime(2027, 2, 8)   # your project will use datetime.now()

hosts = [
    {"hostname": "FIN-WKS-001", "last_patch_date": "2026-08-05"},
    {"hostname": "FIN-WKS-002", "last_patch_date": "2026-11-25"},
    {"hostname": "HR-WKS-001", "last_patch_date": "2026-12-26"},
]

def calculate_days_since_patch(host):
    """Return whole days between last_patch_date and TODAY."""
    # 1. parse the string  2. subtract it from TODAY  3. return the days
    return 0

for host in hosts:
    # save the day count on the host as "days_since_patch"
    print(f"{host['hostname']}: {host.get('days_since_patch', '?')} days since last patch")
`,
      expected: `FIN-WKS-001: 187 days since last patch
FIN-WKS-002: 75 days since last patch
HR-WKS-001: 44 days since last patch`,
      hint: 'Parse with <code>datetime.strptime(host["last_patch_date"], "%Y-%m-%d")</code>. The later date goes first in the subtraction. In the loop, assign to <code>host["days_since_patch"]</code> above the print.',
      solution: String.raw`from datetime import datetime

TODAY = datetime(2027, 2, 8)   # your project will use datetime.now()

hosts = [
    {"hostname": "FIN-WKS-001", "last_patch_date": "2026-08-05"},
    {"hostname": "FIN-WKS-002", "last_patch_date": "2026-11-25"},
    {"hostname": "HR-WKS-001", "last_patch_date": "2026-12-26"},
]

def calculate_days_since_patch(host):
    """Return whole days between last_patch_date and TODAY."""
    patch_date = datetime.strptime(host["last_patch_date"], "%Y-%m-%d")
    delta = TODAY - patch_date
    return delta.days

for host in hosts:
    host["days_since_patch"] = calculate_days_since_patch(host)
    print(f"{host['hostname']}: {host.get('days_since_patch', '?')} days since last patch")
`,
      tests: String.raw`_r = calculate_days_since_patch({"hostname": "TEST", "last_patch_date": "2027-01-29"})
assert _r is not None, "calculate_days_since_patch returned None. Did you forget the return line?"
assert isinstance(_r, int), "Return a whole number, not a timedelta. Read .days on the result of the subtraction."
assert _r != -10, "Your day count is negative. Put TODAY first: TODAY - patch_date."
assert _r == 10, f"A host patched on 2027-01-29 should give 10 days, but the function returned {_r}."
assert calculate_days_since_patch({"last_patch_date": "2027-02-08"}) == 0, "A host patched today should give 0 days."
assert all("days_since_patch" in h for h in hosts), 'The function works. Now save the result in the loop: host["days_since_patch"] = ...'
assert [h["days_since_patch"] for h in hosts] == [187, 75, 44], "The days_since_patch values on the hosts are not right yet."
assert "FIN-WKS-001: 187 days" in STDOUT, "Save days_since_patch before the print line, so the print can show it."
`,
    },
    everyday: {
      scenario: 'You help run the Riverbend Community Center. The equipment list stores service dates as text, so nobody can tell what is overdue.',
      task: 'Finish <code>calculate_days_since_service(item)</code> so it returns whole days from <code>last_service_date</code> to <code>TODAY</code>. Then, in the loop, save the result on each item as <code>days_since_service</code>.',
      starter: String.raw`from datetime import datetime

TODAY = datetime(2027, 2, 8)   # your project will use datetime.now()

items = [
    {"item_name": "Ice Resurfacer", "last_service_date": "2026-08-05"},
    {"item_name": "Skate Sharpener", "last_service_date": "2026-11-24"},
    {"item_name": "Kitchen Refrigerator", "last_service_date": "2026-12-25"},
]

def calculate_days_since_service(item):
    """Return whole days between last_service_date and TODAY."""
    # 1. parse the string  2. subtract it from TODAY  3. return the days
    return 0

for item in items:
    # save the day count on the item as "days_since_service"
    print(f"{item['item_name']}: {item.get('days_since_service', '?')} days since last service")
`,
      expected: `Ice Resurfacer: 187 days since last service
Skate Sharpener: 76 days since last service
Kitchen Refrigerator: 45 days since last service`,
      hint: 'Parse with <code>datetime.strptime(item["last_service_date"], "%Y-%m-%d")</code>. The later date goes first in the subtraction. In the loop, assign to <code>item["days_since_service"]</code> above the print.',
      solution: String.raw`from datetime import datetime

TODAY = datetime(2027, 2, 8)   # your project will use datetime.now()

items = [
    {"item_name": "Ice Resurfacer", "last_service_date": "2026-08-05"},
    {"item_name": "Skate Sharpener", "last_service_date": "2026-11-24"},
    {"item_name": "Kitchen Refrigerator", "last_service_date": "2026-12-25"},
]

def calculate_days_since_service(item):
    """Return whole days between last_service_date and TODAY."""
    service_date = datetime.strptime(item["last_service_date"], "%Y-%m-%d")
    delta = TODAY - service_date
    return delta.days

for item in items:
    item["days_since_service"] = calculate_days_since_service(item)
    print(f"{item['item_name']}: {item.get('days_since_service', '?')} days since last service")
`,
      tests: String.raw`_r = calculate_days_since_service({"item_name": "TEST", "last_service_date": "2027-01-29"})
assert _r is not None, "calculate_days_since_service returned None. Did you forget the return line?"
assert isinstance(_r, int), "Return a whole number, not a timedelta. Read .days on the result of the subtraction."
assert _r != -10, "Your day count is negative. Put TODAY first: TODAY - service_date."
assert _r == 10, f"An item serviced on 2027-01-29 should give 10 days, but the function returned {_r}."
assert calculate_days_since_service({"last_service_date": "2027-02-08"}) == 0, "An item serviced today should give 0 days."
assert all("days_since_service" in i for i in items), 'The function works. Now save the result in the loop: item["days_since_service"] = ...'
assert [i["days_since_service"] for i in items] == [187, 76, 45], "The days_since_service values on the items are not right yet."
assert "Ice Resurfacer: 187 days" in STDOUT, "Save days_since_service before the print line, so the print can show it."
`,
    },
  }],
},

// ===================================================
// 02 FILTER (Part A)
// ===================================================
{
  key: 'm2', label: 'FILTER', part: 'A',
  briefing: 'Dates confirmed. Now isolate the records that matter. List comprehensions do the work, and .get() keeps a missing key from taking down your script.',
  quizTotal: 2,
  render: function () { return `
  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">Filtering Lists of Dictionaries</div>
    <p>Your inventory is a list of dictionaries. A list comprehension is the clean Python way to filter it. Each pattern below produces a new list containing only the records that match.</p>
    ${w5Code(`
# Exact match
critical_hosts = [h for h in hosts if h['criticality'] == 'critical']

# Case-insensitive partial match
windows_hosts = [h for h in hosts if 'windows' in h['os'].lower()]

# Two conditions: both must be true
critical_prod = [h for h in hosts
                 if h['criticality'] == 'critical'
                 and h['environment'] == 'production']`)}
    <p><strong>Everyday parallel:</strong> <code>[i for i in items if 'yard' in i['type'].lower()]</code> finds every piece of yard equipment.</p>
  </div>

  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">Safe Key Access with .get()</div>
    <p>Not every record will have every key. If a host lacks <code>tags</code> and you write <code>h['tags']</code>, Python raises a <code>KeyError</code> and your script stops. Use <code>.get()</code> to provide a safe default.</p>
    ${w5Code(`
# WRONG: crashes if any host has no 'tags' key
if 'pci-scope' in host['tags']:

# CORRECT: uses [] when the 'tags' key is absent
if 'pci-scope' in host.get('tags', []):`)}
    <div class="hint-box"><strong>Rule of thumb:</strong> Use <code>host['key']</code> only when you are certain the key exists, like <code>hostname</code>. Use <code>host.get('key', default)</code> for optional fields like <code>tags</code>.</div>
  </div>

  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Filter Check</div>
    ${w5Quiz(2, 0, "What does <code>h.get('tags', [])</code> return when a record has no <code>'tags'</code> key?", [
      'It raises a KeyError', '<code>None</code>', 'An empty list, <code>[]</code>', "The string <code>'tags'</code>"], 2)}
    ${w5Quiz(2, 1, "The data says <code>\"Windows 11 Pro\"</code>. Which test finds it no matter how the user types the search word?", [
      "<code>os_type.lower() in h['os'].lower()</code>",
      "<code>os_type == h['os']</code>",
      "<code>h['os'].lower() in os_type</code>",
      "<code>os_type.lower() in h['os']</code>"], 0)}
    <div id="m2-status" class="gate-status"></div>
  </div>`; },
  challenges: [{
    id: 'w5a2', title: 'Two filters',
    security: {
      scenario: 'Your manager asks two questions: which hosts are in PCI scope, and which Windows machines are more than 90 days behind? One host in the data has no <code>tags</code> key at all.',
      task: 'Write <code>filter_by_tag(hosts, tag)</code> and <code>filter_overdue(hosts, os_type, min_days)</code>. The second keeps hosts whose <code>os</code> contains <code>os_type</code> (any capitalization) <em>and</em> whose <code>days_since_patch</code> is greater than <code>min_days</code>.',
      starter: String.raw`hosts = [
    {"hostname": "FIN-WKS-001", "os": "Windows 11 Pro", "days_since_patch": 187, "tags": ["pci-scope", "internet-facing"]},
    {"hostname": "DB-SRV-002", "os": "Windows Server 2022", "days_since_patch": 16, "tags": ["pci-scope"]},
    {"hostname": "WEB-SRV-001", "os": "Ubuntu 22.04 LTS", "days_since_patch": 302, "tags": ["internet-facing", "pci-scope"]},
    {"hostname": "DEV-WKS-002", "os": "macOS 14", "days_since_patch": 80},
    {"hostname": "HR-WKS-002", "os": "Windows 11 Pro", "days_since_patch": 253, "tags": ["hipaa"]},
]

def filter_by_tag(hosts, tag):
    """Return hosts that carry the tag. Some hosts have no 'tags' key."""
    return []

def filter_overdue(hosts, os_type, min_days):
    """Return hosts matching os_type with days_since_patch over min_days."""
    return []

print("PCI scope:", [h["hostname"] for h in filter_by_tag(hosts, "pci-scope")])
print("Windows, over 90 days:", [h["hostname"] for h in filter_overdue(hosts, "WINDOWS", 90)])
`,
      expected: `PCI scope: ['FIN-WKS-001', 'DB-SRV-002', 'WEB-SRV-001']
Windows, over 90 days: ['FIN-WKS-001', 'HR-WKS-002']`,
      hint: 'Both functions can be one <code>return [h for h in hosts if ...]</code> line. Use <code>h.get("tags", [])</code> in the first. In the second, lowercase both sides of the <code>in</code> test and join the two conditions with <code>and</code>.',
      solution: String.raw`hosts = [
    {"hostname": "FIN-WKS-001", "os": "Windows 11 Pro", "days_since_patch": 187, "tags": ["pci-scope", "internet-facing"]},
    {"hostname": "DB-SRV-002", "os": "Windows Server 2022", "days_since_patch": 16, "tags": ["pci-scope"]},
    {"hostname": "WEB-SRV-001", "os": "Ubuntu 22.04 LTS", "days_since_patch": 302, "tags": ["internet-facing", "pci-scope"]},
    {"hostname": "DEV-WKS-002", "os": "macOS 14", "days_since_patch": 80},
    {"hostname": "HR-WKS-002", "os": "Windows 11 Pro", "days_since_patch": 253, "tags": ["hipaa"]},
]

def filter_by_tag(hosts, tag):
    """Return hosts that carry the tag. Some hosts have no 'tags' key."""
    return [h for h in hosts if tag in h.get("tags", [])]

def filter_overdue(hosts, os_type, min_days):
    """Return hosts matching os_type with days_since_patch over min_days."""
    return [h for h in hosts
            if os_type.lower() in h["os"].lower()
            and h["days_since_patch"] > min_days]

print("PCI scope:", [h["hostname"] for h in filter_by_tag(hosts, "pci-scope")])
print("Windows, over 90 days:", [h["hostname"] for h in filter_overdue(hosts, "WINDOWS", 90)])
`,
      tests: String.raw`_t = [
    {"hostname": "A", "os": "Ubuntu 22.04 LTS", "days_since_patch": 31, "tags": ["hipaa"]},
    {"hostname": "B", "os": "ubuntu 24.04", "days_since_patch": 30},
    {"hostname": "C", "os": "macOS 14", "days_since_patch": 99, "tags": []},
]
def _names(r, fn):
    assert r is not None, f"{fn} returned None. Did you forget the return line?"
    assert all(isinstance(h, dict) for h in r), f"{fn} should return the whole host dictionaries, not just names."
    return [h["hostname"] for h in r]
try:
    _r = _names(filter_by_tag(_t, "hipaa"), "filter_by_tag")
except KeyError:
    raise AssertionError('A host with no tags key crashed filter_by_tag. Use h.get("tags", []).')
assert _r == ["A"], f"filter_by_tag for 'hipaa' on a test list should find only A, but found {_r}. Use the tag parameter, not a fixed word."
_r = _names(filter_overdue(_t, "UBUNTU", 30), "filter_overdue")
assert _r != [], "filter_overdue found nothing for 'UBUNTU'. Lowercase both the search word and h['os']."
assert "C" not in _r, "filter_overdue ignored os_type. Both conditions must be true, so join them with and."
assert "B" not in _r, "A host at exactly min_days is not overdue yet. Use > min_days, and use the parameter instead of 90."
assert _r == ["A"], f"filter_overdue should find only A in the test list, but found {_r}."
assert "['FIN-WKS-001', 'DB-SRV-002', 'WEB-SRV-001']" in STDOUT and "['FIN-WKS-001', 'HR-WKS-002']" in STDOUT, "Both functions work. Keep the two print lines and the original hosts so your output matches."
`,
    },
    everyday: {
      scenario: 'The center director asks two questions: which equipment does the kids program use, and which kitchen items are more than 90 days past service? One item in the data has no <code>tags</code> key at all.',
      task: 'Write <code>filter_by_tag(items, tag)</code> and <code>filter_overdue(items, item_type, min_days)</code>. The second keeps items whose <code>type</code> contains <code>item_type</code> (any capitalization) <em>and</em> whose <code>days_since_service</code> is greater than <code>min_days</code>.',
      starter: String.raw`items = [
    {"item_name": "Kitchen Refrigerator", "type": "Kitchen appliance", "days_since_service": 45, "tags": ["food-service"]},
    {"item_name": "Chest Freezer", "type": "Kitchen appliance", "days_since_service": 240, "tags": ["food-service"]},
    {"item_name": "Commercial Oven", "type": "Kitchen appliance", "days_since_service": 210, "tags": ["kids-program", "food-service"]},
    {"item_name": "Popcorn Machine", "type": "Kitchen appliance", "days_since_service": 12},
    {"item_name": "Shuttle Van A", "type": "Vehicle", "days_since_service": 275, "tags": ["kids-program", "public-use"]},
]

def filter_by_tag(items, tag):
    """Return items that carry the tag. Some items have no 'tags' key."""
    return []

def filter_overdue(items, item_type, min_days):
    """Return items matching item_type with days_since_service over min_days."""
    return []

print("Kids program:", [i["item_name"] for i in filter_by_tag(items, "kids-program")])
print("Kitchen, over 90 days:", [i["item_name"] for i in filter_overdue(items, "KITCHEN", 90)])
`,
      expected: `Kids program: ['Commercial Oven', 'Shuttle Van A']
Kitchen, over 90 days: ['Chest Freezer', 'Commercial Oven']`,
      hint: 'Both functions can be one <code>return [i for i in items if ...]</code> line. Use <code>i.get("tags", [])</code> in the first. In the second, lowercase both sides of the <code>in</code> test and join the two conditions with <code>and</code>.',
      solution: String.raw`items = [
    {"item_name": "Kitchen Refrigerator", "type": "Kitchen appliance", "days_since_service": 45, "tags": ["food-service"]},
    {"item_name": "Chest Freezer", "type": "Kitchen appliance", "days_since_service": 240, "tags": ["food-service"]},
    {"item_name": "Commercial Oven", "type": "Kitchen appliance", "days_since_service": 210, "tags": ["kids-program", "food-service"]},
    {"item_name": "Popcorn Machine", "type": "Kitchen appliance", "days_since_service": 12},
    {"item_name": "Shuttle Van A", "type": "Vehicle", "days_since_service": 275, "tags": ["kids-program", "public-use"]},
]

def filter_by_tag(items, tag):
    """Return items that carry the tag. Some items have no 'tags' key."""
    return [i for i in items if tag in i.get("tags", [])]

def filter_overdue(items, item_type, min_days):
    """Return items matching item_type with days_since_service over min_days."""
    return [i for i in items
            if item_type.lower() in i["type"].lower()
            and i["days_since_service"] > min_days]

print("Kids program:", [i["item_name"] for i in filter_by_tag(items, "kids-program")])
print("Kitchen, over 90 days:", [i["item_name"] for i in filter_overdue(items, "KITCHEN", 90)])
`,
      tests: String.raw`_t = [
    {"item_name": "A", "type": "Yard equipment", "days_since_service": 31, "tags": ["public-use"]},
    {"item_name": "B", "type": "yard tool", "days_since_service": 30},
    {"item_name": "C", "type": "Vehicle", "days_since_service": 99, "tags": []},
]
def _names(r, fn):
    assert r is not None, f"{fn} returned None. Did you forget the return line?"
    assert all(isinstance(i, dict) for i in r), f"{fn} should return the whole item dictionaries, not just names."
    return [i["item_name"] for i in r]
try:
    _r = _names(filter_by_tag(_t, "public-use"), "filter_by_tag")
except KeyError:
    raise AssertionError('An item with no tags key crashed filter_by_tag. Use i.get("tags", []).')
assert _r == ["A"], f"filter_by_tag for 'public-use' on a test list should find only A, but found {_r}. Use the tag parameter, not a fixed word."
_r = _names(filter_overdue(_t, "YARD", 30), "filter_overdue")
assert _r != [], "filter_overdue found nothing for 'YARD'. Lowercase both the search word and i['type']."
assert "C" not in _r, "filter_overdue ignored item_type. Both conditions must be true, so join them with and."
assert "B" not in _r, "An item at exactly min_days is not overdue yet. Use > min_days, and use the parameter instead of 90."
assert _r == ["A"], f"filter_overdue should find only A in the test list, but found {_r}."
assert "['Commercial Oven', 'Shuttle Van A']" in STDOUT and "['Chest Freezer', 'Commercial Oven']" in STDOUT, "Both functions work. Keep the two print lines and the original items so your output matches."
`,
    },
  }],
},

// ===================================================
// 03 SCORING (Part A)
// ===================================================
{
  key: 'm3', label: 'SCORING', part: 'A',
  briefing: 'Filtering solid. Now the six scoring factors. Someone left us a scoring function that runs, prints numbers, and gets them wrong. Find out why.',
  quizTotal: 3,
  render: function () { return `
  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">The Six Scoring Factors</div>
    <p>Your scoring function adds up points from six independent factors, then caps the total at 100. Every factor is checked for every record.</p>
    <div style="overflow-x:auto"><table>
      <thead><tr><th>Security Track</th><th>Everyday Track</th><th>Points</th></tr></thead>
      <tbody>
        <tr><td><strong>Criticality:</strong> critical / high / medium / low</td><td><strong>Importance:</strong> critical / high / medium / low</td><td>40 / 25 / 10 / 5</td></tr>
        <tr><td><strong>Patch age:</strong> &gt;90 / &gt;60 / &gt;30 days</td><td><strong>Days since service:</strong> &gt;90 / &gt;60 / &gt;30 days</td><td>30 / 20 / 10</td></tr>
        <tr><td><strong>Environment:</strong> production / staging / development</td><td><strong>Usage:</strong> daily / weekly / seasonal</td><td>15 / 8 / 3</td></tr>
        <tr><td>Tag <code>pci-scope</code></td><td>Tag <code>kids-program</code></td><td>+10</td></tr>
        <tr><td>Tag <code>hipaa</code></td><td>Tag <code>food-service</code></td><td>+10</td></tr>
        <tr><td>Tag <code>internet-facing</code></td><td>Tag <code>public-use</code></td><td>+15</td></tr>
      </tbody>
    </table></div>
    <div class="hint-box"><strong>Order matters for age:</strong> Always check <code>&gt;90</code> FIRST, then <code>&gt;60</code>, then <code>&gt;30</code>, with <code>if / elif / elif</code>. Python stops at the first true branch, so exactly one bracket applies.</div>
  </div>

  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">Scores by Hand</div>
    ${w5Code(`
# High criticality, 65 days old, staging, hipaa tag
#   25 + 20 + 8 + 10 = 63

# Critical, 95 days, production, internet-facing + pci-scope
#   40 + 30 + 15 + 15 + 10 = 110, capped at 100
score = min(110, 100)

# Look up points in a dictionary instead of a long if chain
CRITICALITY_POINTS = {"critical": 40, "high": 25, "medium": 10, "low": 5}
points = CRITICALITY_POINTS.get(host["criticality"], 0)`)}
    <p><strong>Everyday parallel:</strong> a high-importance popcorn machine, used weekly, 65 days since service, tagged food-service, also scores 25 + 20 + 8 + 10 = 63. In your project video you add up one real record by hand like this.</p>
  </div>

  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Scoring Check</div>
    ${w5Quiz(3, 0, 'A record is exactly 90 days old. How many age points does it get?', ['30', '20', '10', '0'], 1)}
    ${w5Quiz(3, 1, 'Medium criticality (or importance), 20 days old, development (or seasonal), no tags. What is the score?', ['8', '18', '23', '13'], 3)}
    ${w5Quiz(3, 2, 'Your code tests <code>if days &gt; 30</code> first and <code>elif days &gt; 90</code> second. What happens to a record that is 200 days old?', [
      'It gets 30 points, because Python picks the best match',
      'It gets 40 points, because both branches run',
      'It gets 10 points, because the first true branch wins',
      'Python raises a SyntaxError'], 2)}
    <div id="m3-status" class="gate-status"></div>
  </div>`; },
  challenges: [{
    id: 'w5a3', title: 'Repair the scorer',
    security: {
      scenario: 'A coworker wrote this risk scorer in a hurry. The numbers are wrong, and on the last host it crashes.',
      task: 'Run it and read the output. Then fix the <strong>three bugs</strong> in <code>calculate_risk_score(host)</code> so it follows the points table above. The point values in the dictionaries are correct.',
      starter: String.raw`CRITICALITY_POINTS = {"critical": 40, "high": 25, "medium": 10, "low": 5}
ENVIRONMENT_POINTS = {"production": 15, "staging": 8, "development": 3}
TAG_POINTS = {"pci-scope": 10, "hipaa": 10, "internet-facing": 15}

def calculate_risk_score(host):
    """Return a 0-100 risk score from six factors. (Has 3 bugs.)"""
    score = CRITICALITY_POINTS.get(host["criticality"], 0)
    score += ENVIRONMENT_POINTS.get(host["environment"], 0)

    days = host["days_since_patch"]
    if days > 30:
        score += 10
    elif days > 60:
        score += 20
    elif days > 90:
        score += 30

    for tag in host["tags"]:
        score += TAG_POINTS.get(tag, 0)

    return score

hosts = [
    {"hostname": "WEB-SRV-001", "criticality": "critical", "environment": "production",
     "days_since_patch": 302, "tags": ["internet-facing", "pci-scope"]},
    {"hostname": "FIN-WKS-002", "criticality": "high", "environment": "production",
     "days_since_patch": 75, "tags": ["pci-scope"]},
    {"hostname": "DEV-WKS-002", "criticality": "low", "environment": "development",
     "days_since_patch": 80},
]

for host in hosts:
    print(f"{host['hostname']}: {calculate_risk_score(host)}")
`,
      expected: `WEB-SRV-001: 100
FIN-WKS-002: 70
DEV-WKS-002: 28`,
      hint: 'The traceback names the missing key, and <code>.get()</code> fixes that one. For the wrong numbers, trace <code>FIN-WKS-002</code> by hand: 75 days should add 20. Which branch does Python take first? The last bug only shows once the first two are fixed: what is the highest score allowed?',
      solution: String.raw`CRITICALITY_POINTS = {"critical": 40, "high": 25, "medium": 10, "low": 5}
ENVIRONMENT_POINTS = {"production": 15, "staging": 8, "development": 3}
TAG_POINTS = {"pci-scope": 10, "hipaa": 10, "internet-facing": 15}

def calculate_risk_score(host):
    """Return a 0-100 risk score from six factors."""
    score = CRITICALITY_POINTS.get(host["criticality"], 0)
    score += ENVIRONMENT_POINTS.get(host["environment"], 0)

    days = host["days_since_patch"]
    if days > 90:                        # fix 1: biggest bracket first
        score += 30
    elif days > 60:
        score += 20
    elif days > 30:
        score += 10

    for tag in host.get("tags", []):     # fix 2: tags may be missing
        score += TAG_POINTS.get(tag, 0)

    return min(score, 100)               # fix 3: cap at 100

hosts = [
    {"hostname": "WEB-SRV-001", "criticality": "critical", "environment": "production",
     "days_since_patch": 302, "tags": ["internet-facing", "pci-scope"]},
    {"hostname": "FIN-WKS-002", "criticality": "high", "environment": "production",
     "days_since_patch": 75, "tags": ["pci-scope"]},
    {"hostname": "DEV-WKS-002", "criticality": "low", "environment": "development",
     "days_since_patch": 80},
]

for host in hosts:
    print(f"{host['hostname']}: {calculate_risk_score(host)}")
`,
      tests: String.raw`def _h(c, e, d, tags=()):
    return {"hostname": "T", "criticality": c, "environment": e, "days_since_patch": d, "tags": list(tags)}
try:
    _r = calculate_risk_score({"hostname": "T", "criticality": "low", "environment": "staging", "days_since_patch": 5})
except KeyError:
    raise AssertionError('A host with no tags key still crashes the function. Use host.get("tags", []).')
assert _r is not None, "calculate_risk_score returned None. Keep a return line at the end."
assert _r == 13, f"Low (5) + staging (8) + 5 days (0) should be 13, but got {_r}."
for _d, _p in ((91, 30), (90, 20), (61, 20), (60, 10), (31, 10), (30, 0)):
    _r = calculate_risk_score(_h("low", "development", _d)) - 8
    assert _r == _p, f"{_d} days should add {_p} age points, but your function adds {_r}. Check >90 first, then >60, then >30."
_r = calculate_risk_score(_h("medium", "staging", 10, ["hipaa", "internet-facing"]))
assert _r == 43, f"Medium (10) + staging (8) + hipaa (10) + internet-facing (15) should be 43, but got {_r}."
_r = calculate_risk_score(_h("critical", "production", 95, ["internet-facing", "pci-scope", "hipaa"]))
assert _r <= 100, f"A worst-case host scored {_r}. Cap the result with min(score, 100)."
assert _r == 100, f"A worst-case host should score 100, but got {_r}."
assert "WEB-SRV-001: 100" in STDOUT and "FIN-WKS-002: 70" in STDOUT and "DEV-WKS-002: 28" in STDOUT, "The function works. Keep the original hosts and print loop so your output matches."
`,
    },
    everyday: {
      scenario: 'A volunteer wrote this equipment scorer in a hurry. The numbers are wrong, and on the last item it crashes.',
      task: 'Run it and read the output. Then fix the <strong>three bugs</strong> in <code>calculate_priority_score(item)</code> so it follows the points table above. The point values in the dictionaries are correct.',
      starter: String.raw`IMPORTANCE_POINTS = {"critical": 40, "high": 25, "medium": 10, "low": 5}
USAGE_POINTS = {"daily": 15, "weekly": 8, "seasonal": 3}
TAG_POINTS = {"kids-program": 10, "food-service": 10, "public-use": 15}

def calculate_priority_score(item):
    """Return a 0-100 priority score from six factors. (Has 3 bugs.)"""
    score = IMPORTANCE_POINTS.get(item["importance"], 0)
    score += USAGE_POINTS.get(item["usage"], 0)

    days = item["days_since_service"]
    if days > 30:
        score += 10
    elif days > 60:
        score += 20
    elif days > 90:
        score += 30

    for tag in item["tags"]:
        score += TAG_POINTS.get(tag, 0)

    return score

items = [
    {"item_name": "Lobby Elevator", "importance": "critical", "usage": "daily",
     "days_since_service": 290, "tags": ["kids-program", "public-use"]},
    {"item_name": "Skate Sharpener", "importance": "high", "usage": "daily",
     "days_since_service": 76, "tags": ["kids-program"]},
    {"item_name": "Leaf Blower", "importance": "low", "usage": "seasonal",
     "days_since_service": 79},
]

for item in items:
    print(f"{item['item_name']}: {calculate_priority_score(item)}")
`,
      expected: `Lobby Elevator: 100
Skate Sharpener: 70
Leaf Blower: 28`,
      hint: 'The traceback names the missing key, and <code>.get()</code> fixes that one. For the wrong numbers, trace the Skate Sharpener by hand: 76 days should add 20. Which branch does Python take first? The last bug only shows once the first two are fixed: what is the highest score allowed?',
      solution: String.raw`IMPORTANCE_POINTS = {"critical": 40, "high": 25, "medium": 10, "low": 5}
USAGE_POINTS = {"daily": 15, "weekly": 8, "seasonal": 3}
TAG_POINTS = {"kids-program": 10, "food-service": 10, "public-use": 15}

def calculate_priority_score(item):
    """Return a 0-100 priority score from six factors."""
    score = IMPORTANCE_POINTS.get(item["importance"], 0)
    score += USAGE_POINTS.get(item["usage"], 0)

    days = item["days_since_service"]
    if days > 90:                        # fix 1: biggest bracket first
        score += 30
    elif days > 60:
        score += 20
    elif days > 30:
        score += 10

    for tag in item.get("tags", []):     # fix 2: tags may be missing
        score += TAG_POINTS.get(tag, 0)

    return min(score, 100)               # fix 3: cap at 100

items = [
    {"item_name": "Lobby Elevator", "importance": "critical", "usage": "daily",
     "days_since_service": 290, "tags": ["kids-program", "public-use"]},
    {"item_name": "Skate Sharpener", "importance": "high", "usage": "daily",
     "days_since_service": 76, "tags": ["kids-program"]},
    {"item_name": "Leaf Blower", "importance": "low", "usage": "seasonal",
     "days_since_service": 79},
]

for item in items:
    print(f"{item['item_name']}: {calculate_priority_score(item)}")
`,
      tests: String.raw`def _i(c, u, d, tags=()):
    return {"item_name": "T", "importance": c, "usage": u, "days_since_service": d, "tags": list(tags)}
try:
    _r = calculate_priority_score({"item_name": "T", "importance": "low", "usage": "weekly", "days_since_service": 5})
except KeyError:
    raise AssertionError('An item with no tags key still crashes the function. Use item.get("tags", []).')
assert _r is not None, "calculate_priority_score returned None. Keep a return line at the end."
assert _r == 13, f"Low (5) + weekly (8) + 5 days (0) should be 13, but got {_r}."
for _d, _p in ((91, 30), (90, 20), (61, 20), (60, 10), (31, 10), (30, 0)):
    _r = calculate_priority_score(_i("low", "seasonal", _d)) - 8
    assert _r == _p, f"{_d} days should add {_p} age points, but your function adds {_r}. Check >90 first, then >60, then >30."
_r = calculate_priority_score(_i("medium", "weekly", 10, ["food-service", "public-use"]))
assert _r == 43, f"Medium (10) + weekly (8) + food-service (10) + public-use (15) should be 43, but got {_r}."
_r = calculate_priority_score(_i("critical", "daily", 95, ["public-use", "kids-program", "food-service"]))
assert _r <= 100, f"A worst-case item scored {_r}. Cap the result with min(score, 100)."
assert _r == 100, f"A worst-case item should score 100, but got {_r}."
assert "Lobby Elevator: 100" in STDOUT and "Skate Sharpener: 70" in STDOUT and "Leaf Blower: 28" in STDOUT, "The function works. Keep the original items and print loop so your output matches."
`,
    },
  }],
},

// ===================================================
// 04 RANKING (Part A)
// ===================================================
{
  key: 'm4', label: 'RANKING', part: 'A',
  briefing: 'You have scores. A manager has one minute. Rank the records, count them by level, and put the worst ones at the top of the page.',
  quizTotal: 2,
  render: function () { return `
  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">From Score to Level</div>
    <div style="overflow-x:auto"><table>
      <thead><tr><th>Score</th><th>Level</th><th>What the report says to do</th></tr></thead>
      <tbody>
        <tr><td>70 and up</td><td style="color:var(--red-alert)">critical</td><td>Next 48 hours</td></tr>
        <tr><td>50 to 69</td><td style="color:var(--amber)">high</td><td>This week</td></tr>
        <tr><td>25 to 49</td><td style="color:var(--blue-info)">medium</td><td>This month</td></tr>
        <tr><td>below 25</td><td style="color:var(--green-primary)">low</td><td>Normal schedule</td></tr>
      </tbody>
    </table></div>
    <p>The boundaries use <code>&gt;=</code>. A score of exactly 70 is critical, not high.</p>
  </div>

  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">Sorting Dictionaries</div>
    <p>Python cannot compare two dictionaries, so <code>sorted()</code> needs a <code>key</code>: a small function that pulls out the value to sort by.</p>
    ${w5Code(`
# Highest score first
ranked = sorted(hosts, key=lambda h: h['risk_score'], reverse=True)

# Break ties: same score, so the older patch goes first
ranked = sorted(hosts, key=lambda h: (h['risk_score'], h['days_since_patch']),
                reverse=True)

# First three only
top_three = ranked[:3]`)}
    <p><strong>Everyday parallel:</strong> four pieces of equipment score 100 this week. Sorting by <code>(priority_score, days_since_service)</code> tells the director which one to call about first.</p>
  </div>

  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">The Whole Part A Pipeline</div>
    <p><code>analyze_inventory()</code> adds one field at a time. Each step reads what the step before it stored.</p>
    ${w5Code(`
def analyze_inventory(hosts):
    for host in hosts:
        host['days_since_patch'] = calculate_days_since_patch(host)
        host['risk_score'] = calculate_risk_score(host)
        host['risk_level'] = get_risk_level(host['risk_score'])
    return hosts`)}
  </div>

  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Ranking Check</div>
    ${w5Quiz(4, 0, 'In <code>analyze_inventory()</code>, what goes wrong if you move the <code>risk_score</code> line above the <code>days_since_patch</code> line?', [
      'Scoring runs before the day count exists, so it raises a KeyError or uses a wrong default',
      'Nothing, because Python runs the lines in whatever order it needs',
      'The hosts come back sorted lowest first',
      'Every host gets a score of 100'], 0)}
    ${w5Quiz(4, 1, 'You leave out <code>reverse=True</code>. What does your "Top 5" list show?', [
      'The same five records in a random order', 'The five lowest scores', 'An error message', 'The five highest scores, lowest of them first'], 1)}
    <div id="m4-status" class="gate-status"></div>
  </div>`; },
  challenges: [{
    id: 'w5a4', title: 'Rank and count',
    security: {
      scenario: 'The weekly patch report needs a "Top 3" list and a count for every risk level, including levels with nobody in them.',
      task: 'Write <code>top_hosts(hosts, count)</code>: the first <code>count</code> hosts by <code>risk_score</code>, highest first, with ties broken by more <code>days_since_patch</code>. Then write <code>count_levels(hosts)</code>: a dictionary with all four levels as keys.',
      starter: String.raw`hosts = [
    {"hostname": "DB-SRV-001", "risk_score": 100, "days_since_patch": 215},
    {"hostname": "STG-APP-001", "risk_score": 48, "days_since_patch": 335},
    {"hostname": "FIN-WKS-001", "risk_score": 95, "days_since_patch": 187},
    {"hostname": "WEB-SRV-001", "risk_score": 100, "days_since_patch": 302},
    {"hostname": "IT-SRV-DC02", "risk_score": 50, "days_since_patch": 39},
    {"hostname": "DEV-WKS-001", "risk_score": 8, "days_since_patch": 13},
]

def get_risk_level(score):
    if score >= 70:
        return "critical"
    elif score >= 50:
        return "high"
    elif score >= 25:
        return "medium"
    return "low"

def top_hosts(hosts, count):
    """Highest risk_score first; ties go to more days_since_patch."""
    return hosts[:count]

def count_levels(hosts):
    """Return a count for critical, high, medium, and low."""
    counts = {"critical": 0, "high": 0, "medium": 0, "low": 0}
    # add 1 to the right level for each host
    return counts

for number, host in enumerate(top_hosts(hosts, 3), start=1):
    print(f"{number}. {host['hostname']} (Score: {host['risk_score']}, {host['days_since_patch']} days)")
print(count_levels(hosts))
`,
      expected: `1. WEB-SRV-001 (Score: 100, 302 days)
2. DB-SRV-001 (Score: 100, 215 days)
3. FIN-WKS-001 (Score: 95, 187 days)
{'critical': 3, 'high': 1, 'medium': 1, 'low': 1}`,
      hint: 'Sort with a key that returns a tuple: <code>(h["risk_score"], h["days_since_patch"])</code>, plus <code>reverse=True</code>. Then slice with <code>[:count]</code>. For the counts, call <code>get_risk_level()</code> on each score and add 1 to that key.',
      solution: String.raw`hosts = [
    {"hostname": "DB-SRV-001", "risk_score": 100, "days_since_patch": 215},
    {"hostname": "STG-APP-001", "risk_score": 48, "days_since_patch": 335},
    {"hostname": "FIN-WKS-001", "risk_score": 95, "days_since_patch": 187},
    {"hostname": "WEB-SRV-001", "risk_score": 100, "days_since_patch": 302},
    {"hostname": "IT-SRV-DC02", "risk_score": 50, "days_since_patch": 39},
    {"hostname": "DEV-WKS-001", "risk_score": 8, "days_since_patch": 13},
]

def get_risk_level(score):
    if score >= 70:
        return "critical"
    elif score >= 50:
        return "high"
    elif score >= 25:
        return "medium"
    return "low"

def top_hosts(hosts, count):
    """Highest risk_score first; ties go to more days_since_patch."""
    ranked = sorted(hosts, key=lambda h: (h["risk_score"], h["days_since_patch"]), reverse=True)
    return ranked[:count]

def count_levels(hosts):
    """Return a count for critical, high, medium, and low."""
    counts = {"critical": 0, "high": 0, "medium": 0, "low": 0}
    for host in hosts:
        counts[get_risk_level(host["risk_score"])] += 1
    return counts

for number, host in enumerate(top_hosts(hosts, 3), start=1):
    print(f"{number}. {host['hostname']} (Score: {host['risk_score']}, {host['days_since_patch']} days)")
print(count_levels(hosts))
`,
      tests: String.raw`_t = [
    {"hostname": "A", "risk_score": 30, "days_since_patch": 5},
    {"hostname": "B", "risk_score": 60, "days_since_patch": 10},
    {"hostname": "C", "risk_score": 60, "days_since_patch": 99},
    {"hostname": "D", "risk_score": 10, "days_since_patch": 400},
]
_r = top_hosts(_t, 4)
assert _r is not None, "top_hosts returned None. Note that list.sort() returns None; use sorted() and return the result."
_n = [h["hostname"] for h in _r]
assert _n != ["A", "B", "C", "D"], "top_hosts is not sorting yet. Use sorted() with a key and reverse=True."
assert _n[0] != "D", "Sort by risk_score, highest first. Your list starts with the wrong end or the wrong field."
assert _n == ["C", "B", "A", "D"], f"On a test list with a tie, the order should be C, B, A, D but was {', '.join(_n)}. Break ties with days_since_patch in the key."
assert len(top_hosts(_t, 2)) == 2, "top_hosts should return only as many hosts as count asks for. Slice with [:count]."
_c = count_levels(_t)
assert _c is not None, "count_levels returned None. Keep the return line."
assert set(_c) == {"critical", "high", "medium", "low"}, "count_levels should always have all four levels, even when a count is 0."
assert _c == {"critical": 0, "high": 2, "medium": 1, "low": 1}, f"count_levels is wrong for a test list. Expected high 2, medium 1, low 1, but got {_c}."
assert "1. WEB-SRV-001 (Score: 100, 302 days)" in STDOUT and "{'critical': 3, 'high': 1, 'medium': 1, 'low': 1}" in STDOUT, "Both functions work. Keep the original hosts and print lines so your output matches."
`,
    },
    everyday: {
      scenario: 'The Monday equipment report needs a "Top 3" list and a count for every priority level, including levels with nothing in them.',
      task: 'Write <code>top_items(items, count)</code>: the first <code>count</code> items by <code>priority_score</code>, highest first, with ties broken by more <code>days_since_service</code>. Then write <code>count_levels(items)</code>: a dictionary with all four levels as keys.',
      starter: String.raw`items = [
    {"item_name": "Commercial Oven", "priority_score": 100, "days_since_service": 210},
    {"item_name": "Pottery Kiln", "priority_score": 48, "days_since_service": 330},
    {"item_name": "Ice Resurfacer", "priority_score": 95, "days_since_service": 187},
    {"item_name": "Lobby Elevator", "priority_score": 100, "days_since_service": 290},
    {"item_name": "Shuttle Van B", "priority_score": 50, "days_since_service": 40},
    {"item_name": "Popcorn Machine", "priority_score": 8, "days_since_service": 12},
]

def get_priority_level(score):
    if score >= 70:
        return "critical"
    elif score >= 50:
        return "high"
    elif score >= 25:
        return "medium"
    return "low"

def top_items(items, count):
    """Highest priority_score first; ties go to more days_since_service."""
    return items[:count]

def count_levels(items):
    """Return a count for critical, high, medium, and low."""
    counts = {"critical": 0, "high": 0, "medium": 0, "low": 0}
    # add 1 to the right level for each item
    return counts

for number, item in enumerate(top_items(items, 3), start=1):
    print(f"{number}. {item['item_name']} (Score: {item['priority_score']}, {item['days_since_service']} days)")
print(count_levels(items))
`,
      expected: `1. Lobby Elevator (Score: 100, 290 days)
2. Commercial Oven (Score: 100, 210 days)
3. Ice Resurfacer (Score: 95, 187 days)
{'critical': 3, 'high': 1, 'medium': 1, 'low': 1}`,
      hint: 'Sort with a key that returns a tuple: <code>(i["priority_score"], i["days_since_service"])</code>, plus <code>reverse=True</code>. Then slice with <code>[:count]</code>. For the counts, call <code>get_priority_level()</code> on each score and add 1 to that key.',
      solution: String.raw`items = [
    {"item_name": "Commercial Oven", "priority_score": 100, "days_since_service": 210},
    {"item_name": "Pottery Kiln", "priority_score": 48, "days_since_service": 330},
    {"item_name": "Ice Resurfacer", "priority_score": 95, "days_since_service": 187},
    {"item_name": "Lobby Elevator", "priority_score": 100, "days_since_service": 290},
    {"item_name": "Shuttle Van B", "priority_score": 50, "days_since_service": 40},
    {"item_name": "Popcorn Machine", "priority_score": 8, "days_since_service": 12},
]

def get_priority_level(score):
    if score >= 70:
        return "critical"
    elif score >= 50:
        return "high"
    elif score >= 25:
        return "medium"
    return "low"

def top_items(items, count):
    """Highest priority_score first; ties go to more days_since_service."""
    ranked = sorted(items, key=lambda i: (i["priority_score"], i["days_since_service"]), reverse=True)
    return ranked[:count]

def count_levels(items):
    """Return a count for critical, high, medium, and low."""
    counts = {"critical": 0, "high": 0, "medium": 0, "low": 0}
    for item in items:
        counts[get_priority_level(item["priority_score"])] += 1
    return counts

for number, item in enumerate(top_items(items, 3), start=1):
    print(f"{number}. {item['item_name']} (Score: {item['priority_score']}, {item['days_since_service']} days)")
print(count_levels(items))
`,
      tests: String.raw`_t = [
    {"item_name": "A", "priority_score": 30, "days_since_service": 5},
    {"item_name": "B", "priority_score": 60, "days_since_service": 10},
    {"item_name": "C", "priority_score": 60, "days_since_service": 99},
    {"item_name": "D", "priority_score": 10, "days_since_service": 400},
]
_r = top_items(_t, 4)
assert _r is not None, "top_items returned None. Note that list.sort() returns None; use sorted() and return the result."
_n = [i["item_name"] for i in _r]
assert _n != ["A", "B", "C", "D"], "top_items is not sorting yet. Use sorted() with a key and reverse=True."
assert _n[0] != "D", "Sort by priority_score, highest first. Your list starts with the wrong end or the wrong field."
assert _n == ["C", "B", "A", "D"], f"On a test list with a tie, the order should be C, B, A, D but was {', '.join(_n)}. Break ties with days_since_service in the key."
assert len(top_items(_t, 2)) == 2, "top_items should return only as many items as count asks for. Slice with [:count]."
_c = count_levels(_t)
assert _c is not None, "count_levels returned None. Keep the return line."
assert set(_c) == {"critical", "high", "medium", "low"}, "count_levels should always have all four levels, even when a count is 0."
assert _c == {"critical": 0, "high": 2, "medium": 1, "low": 1}, f"count_levels is wrong for a test list. Expected high 2, medium 1, low 1, but got {_c}."
assert "1. Lobby Elevator (Score: 100, 290 days)" in STDOUT and "{'critical': 3, 'high': 1, 'medium': 1, 'low': 1}" in STDOUT, "Both functions work. Keep the original items and print lines so your output matches."
`,
    },
  }],
},

// ===================================================
// 05 JOINS (Part B)
// ===================================================
{
  key: 'm5', label: 'JOINS', part: 'B',
  briefing: 'Part A is under control. Part B: two files, one shared ID, and records that should agree but do not. First, build an index so you can look anyone up instantly.',
  quizTotal: 2,
  render: function () { return `
  <div class="panel">
    <div class="panel-accent red"></div>
    <div class="panel-title red">The Performance Problem</div>
    <p>You could join users to roles with one loop inside another. For 10,000 users and 50,000 role assignments, that is up to 500 million comparisons on every audit run.</p>
    ${w5Code(`
# SLOW: a loop inside a loop
for assignment in role_assignments:       # 50,000 iterations
    for user in users_list:               # up to 10,000 iterations each
        if user["user_id"] == assignment["user_id"]:
            print(f"{user['username']}: {assignment['role']}")`)}
    <div class="danger-box"><strong>Why this matters:</strong> A slow audit tool gets skipped. Build a dictionary first and the same job takes about 60,000 steps: 10,000 to build the index and 50,000 lookups.</div>
  </div>

  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">Open All Four Join Cards</div>
    <p style="color:var(--text-dim);">Click each card. The questions unlock after all four.</p>
    <div class="concept-grid">
      <div class="concept-card" id="card-m5-0" onclick="visitCard('m5', 0, 4)">
        <h3>Build the Index</h3>
        <p>Turn the user list into a dictionary keyed by <code>user_id</code>. Loop once and assign, or use a comprehension:</p>
        <p><code>{u["user_id"]: u for u in users}</code></p>
      </div>
      <div class="concept-card" id="card-m5-1" onclick="visitCard('m5', 1, 4)">
        <h3>O(1) Lookup</h3>
        <p>Once indexed, <code>users_dict["U001"]</code> takes about the same time whether you have 10 users or 10 million. "O(1)" is shorthand for that.</p>
      </div>
      <div class="concept-card" id="card-m5-2" onclick="visitCard('m5', 2, 4)">
        <h3>Safe Lookup with .get()</h3>
        <p>A role might point at a user who no longer exists. <code>users_dict.get(user_id)</code> returns <code>None</code> instead of raising a <code>KeyError</code>. Two files are often out of sync, so expect it.</p>
      </div>
      <div class="concept-card" id="card-m5-3" onclick="visitCard('m5', 3, 4)">
        <h3>Foreign Keys</h3>
        <p>The shared <code>user_id</code> is a <em>foreign key</em>, the same concept SQL databases use for JOIN. At the community center, <code>member_id</code> links each class sign-up to a member the same way.</p>
      </div>
    </div>
    <div id="card-m5-status" style="color:var(--text-dim); font-size:0.8em;">0 / 4 cards reviewed</div>
  </div>

  <div class="panel" id="m5-question-panel" style="display:none">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Join Check</div>
    ${w5Quiz(5, 0, 'Which expression builds an index from a list of user dictionaries?', [
      '<code>dict(users)</code>',
      '<code>{u: u["user_id"] for u in users}</code>',
      '<code>{u["user_id"]: u for u in users}</code>',
      '<code>[u["user_id"] for u in users]</code>'], 2)}
    ${w5Quiz(5, 1, 'The roles file lists <code>U021</code>, but the users file does not. What does <code>users_dict["U021"]</code> do?', [
      'Raises a KeyError and stops the program',
      'Returns <code>None</code>',
      'Returns an empty dictionary',
      'Adds U021 to the dictionary'], 0)}
    <div id="m5-status" class="gate-status"></div>
  </div>`; },
  challenges: [{
    id: 'w5b1', title: 'Look it up',
    security: {
      scenario: 'The roles file knows IDs but not names. You need readable lines for an access review, and one role belongs to an ID that is not in the users file.',
      task: 'Write <code>build_user_lookup(users_data)</code>, which returns a dictionary of user records keyed by <code>user_id</code>. Then write <code>describe_role(users_dict, entry)</code>, which returns one line of text and handles an unknown ID without crashing.',
      starter: String.raw`users_data = [
    {"user_id": "U001", "username": "jdoe", "status": "active", "department": "IT"},
    {"user_id": "U002", "username": "asmith", "status": "disabled", "department": "HR"},
    {"user_id": "U003", "username": "mjohnson", "status": "active", "department": "Finance"},
]
roles_data = [
    {"user_id": "U001", "role": "admin"},
    {"user_id": "U002", "role": "hr_manager"},
    {"user_id": "U021", "role": "contractor"},
]

def build_user_lookup(users_data):
    """Return {user_id: user_dict, ...}."""
    return {}

def describe_role(users_dict, entry):
    """Return 'jdoe (IT, active) has role admin'
    or 'U021 has role contractor but no user record'."""
    return ""

users_dict = build_user_lookup(users_data)
for entry in roles_data:
    print(describe_role(users_dict, entry))
`,
      expected: `jdoe (IT, active) has role admin
asmith (HR, disabled) has role hr_manager
U021 has role contractor but no user record`,
      hint: 'In <code>describe_role</code>, start with <code>user = users_dict.get(entry["user_id"])</code>. If <code>user is None</code>, return the "no user record" line. Otherwise build the line with an f-string from <code>user</code> and <code>entry</code>.',
      solution: String.raw`users_data = [
    {"user_id": "U001", "username": "jdoe", "status": "active", "department": "IT"},
    {"user_id": "U002", "username": "asmith", "status": "disabled", "department": "HR"},
    {"user_id": "U003", "username": "mjohnson", "status": "active", "department": "Finance"},
]
roles_data = [
    {"user_id": "U001", "role": "admin"},
    {"user_id": "U002", "role": "hr_manager"},
    {"user_id": "U021", "role": "contractor"},
]

def build_user_lookup(users_data):
    """Return {user_id: user_dict, ...}."""
    return {user["user_id"]: user for user in users_data}

def describe_role(users_dict, entry):
    """Return 'jdoe (IT, active) has role admin'
    or 'U021 has role contractor but no user record'."""
    user = users_dict.get(entry["user_id"])
    if user is None:
        return f"{entry['user_id']} has role {entry['role']} but no user record"
    return f"{user['username']} ({user['department']}, {user['status']}) has role {entry['role']}"

users_dict = build_user_lookup(users_data)
for entry in roles_data:
    print(describe_role(users_dict, entry))
`,
      tests: String.raw`_u = [{"user_id": "X1", "username": "tlee", "status": "active", "department": "Legal"},
      {"user_id": "X2", "username": "rpark", "status": "disabled", "department": "Sales"}]
_d = build_user_lookup(_u)
assert isinstance(_d, dict), "build_user_lookup should return a dictionary."
assert _d != {}, "build_user_lookup returned an empty dictionary. Add one entry per user, with user_id as the key."
assert set(_d) == {"X1", "X2"}, f"The keys should be the user_id values. Yours are {list(_d)}."
assert _d["X2"] == _u[1], "Each value should be the whole user dictionary, not just one field."
_r = describe_role(_d, {"user_id": "X2", "role": "viewer"})
assert _r is not None, "describe_role returned None. Return the text instead of printing it."
assert _r == "rpark (Sales, disabled) has role viewer", f"Expected 'rpark (Sales, disabled) has role viewer' but got '{_r}'."
try:
    _r = describe_role(_d, {"user_id": "X9", "role": "editor"})
except (KeyError, TypeError):
    raise AssertionError("An unknown user_id crashed describe_role. Use users_dict.get(...) and check for None first.")
assert _r == "X9 has role editor but no user record", f"For an unknown ID, expected 'X9 has role editor but no user record' but got '{_r}'."
assert "U021 has role contractor but no user record" in STDOUT, "Both functions work. Keep the original data and print loop so your output matches."
`,
    },
    everyday: {
      scenario: 'The sign-up sheet knows member IDs but not names. The front desk needs readable lines, and one sign-up belongs to an ID that is not in the members file.',
      task: 'Write <code>build_member_lookup(members_data)</code>, which returns a dictionary of member records keyed by <code>member_id</code>. Then write <code>describe_signup(members_dict, entry)</code>, which returns one line of text and handles an unknown ID without crashing.',
      starter: String.raw`members_data = [
    {"member_id": "M001", "name": "Avery K.", "status": "active", "plan": "Staff"},
    {"member_id": "M002", "name": "Blake R.", "status": "cancelled", "plan": "Family"},
    {"member_id": "M003", "name": "Casey J.", "status": "active", "plan": "Student"},
]
signups_data = [
    {"member_id": "M001", "group": "yoga_leader"},
    {"member_id": "M002", "group": "swim_family"},
    {"member_id": "M021", "group": "water_aerobics"},
]

def build_member_lookup(members_data):
    """Return {member_id: member_dict, ...}."""
    return {}

def describe_signup(members_dict, entry):
    """Return 'Avery K. (Staff, active) is in yoga_leader'
    or 'M021 is in water_aerobics but has no member record'."""
    return ""

members_dict = build_member_lookup(members_data)
for entry in signups_data:
    print(describe_signup(members_dict, entry))
`,
      expected: `Avery K. (Staff, active) is in yoga_leader
Blake R. (Family, cancelled) is in swim_family
M021 is in water_aerobics but has no member record`,
      hint: 'In <code>describe_signup</code>, start with <code>member = members_dict.get(entry["member_id"])</code>. If <code>member is None</code>, return the "no member record" line. Otherwise build the line with an f-string from <code>member</code> and <code>entry</code>.',
      solution: String.raw`members_data = [
    {"member_id": "M001", "name": "Avery K.", "status": "active", "plan": "Staff"},
    {"member_id": "M002", "name": "Blake R.", "status": "cancelled", "plan": "Family"},
    {"member_id": "M003", "name": "Casey J.", "status": "active", "plan": "Student"},
]
signups_data = [
    {"member_id": "M001", "group": "yoga_leader"},
    {"member_id": "M002", "group": "swim_family"},
    {"member_id": "M021", "group": "water_aerobics"},
]

def build_member_lookup(members_data):
    """Return {member_id: member_dict, ...}."""
    return {member["member_id"]: member for member in members_data}

def describe_signup(members_dict, entry):
    """Return 'Avery K. (Staff, active) is in yoga_leader'
    or 'M021 is in water_aerobics but has no member record'."""
    member = members_dict.get(entry["member_id"])
    if member is None:
        return f"{entry['member_id']} is in {entry['group']} but has no member record"
    return f"{member['name']} ({member['plan']}, {member['status']}) is in {entry['group']}"

members_dict = build_member_lookup(members_data)
for entry in signups_data:
    print(describe_signup(members_dict, entry))
`,
      tests: String.raw`_u = [{"member_id": "X1", "name": "Toby L.", "status": "active", "plan": "Senior"},
      {"member_id": "X2", "name": "Remy P.", "status": "cancelled", "plan": "Adult"}]
_d = build_member_lookup(_u)
assert isinstance(_d, dict), "build_member_lookup should return a dictionary."
assert _d != {}, "build_member_lookup returned an empty dictionary. Add one entry per member, with member_id as the key."
assert set(_d) == {"X1", "X2"}, f"The keys should be the member_id values. Yours are {list(_d)}."
assert _d["X2"] == _u[1], "Each value should be the whole member dictionary, not just one field."
_r = describe_signup(_d, {"member_id": "X2", "group": "choir"})
assert _r is not None, "describe_signup returned None. Return the text instead of printing it."
assert _r == "Remy P. (Adult, cancelled) is in choir", f"Expected 'Remy P. (Adult, cancelled) is in choir' but got '{_r}'."
try:
    _r = describe_signup(_d, {"member_id": "X9", "group": "chess_club"})
except (KeyError, TypeError):
    raise AssertionError("An unknown member_id crashed describe_signup. Use members_dict.get(...) and check for None first.")
assert _r == "X9 is in chess_club but has no member record", f"For an unknown ID, expected 'X9 is in chess_club but has no member record' but got '{_r}'."
assert "M021 is in water_aerobics but has no member record" in STDOUT, "Both functions work. Keep the original data and print loop so your output matches."
`,
    },
  }],
},

// ===================================================
// 06 GROUPING (Part B)
// ===================================================
{
  key: 'm6', label: 'GROUPING', part: 'B',
  briefing: 'One user, many roles. Collect them all without losing any. The code in your queue loses most of them, and that is how a bad audit gets signed off.',
  quizTotal: 2,
  render: function () { return `
  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">The Grouping Problem</div>
    <p>Users have multiple roles, so you need a list of roles per user. With a regular dictionary, every append needs a check first.</p>
    ${w5Code(`
# Regular dict: check, create, then append
roles_by_user = {}
for assignment in role_assignments:
    user_id = assignment["user_id"]
    if user_id not in roles_by_user:    # first time we see this user?
        roles_by_user[user_id] = []     # start an empty list
    roles_by_user[user_id].append(assignment["role"])`)}
  </div>

  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">defaultdict: Clean Grouping</div>
    <p><code>defaultdict(list)</code> from the <code>collections</code> module creates an empty list the first time you use a new key. The check disappears.</p>
    ${w5Code(`
from collections import defaultdict

roles_by_user = defaultdict(list)
for assignment in role_assignments:
    roles_by_user[assignment["user_id"]].append(assignment["role"])

# Result: {"U001": ["admin", "editor"], "U002": ["viewer"]}`)}
    <div class="hint-box"><strong>How it works:</strong> The argument is a <em>factory function</em>. For a missing key, <code>defaultdict(list)</code> calls <code>list()</code> and stores the <code>[]</code> it returns. You can also use <code>defaultdict(int)</code> for counters or <code>defaultdict(set)</code> to drop duplicates.</div>
    <div class="danger-box"><strong>Watch out:</strong> just reading <code>roles_by_user["U999"]</code> adds an empty U999 entry. Finish with <code>return dict(roles_by_user)</code> so later code cannot create users by accident.</div>
    <p><strong>Everyday parallel:</strong> one member, many sign-ups. <code>groups["M001"]</code> ends up as <code>["front_desk_leader", "yoga_leader"]</code>.</p>
  </div>

  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Grouping Check</div>
    ${w5Quiz(6, 0, 'What does <code>defaultdict(list)</code> do when you access a key that has never been set?', [
      'Raises a KeyError',
      'Returns <code>None</code> and leaves the dictionary alone',
      'Returns the string "list"',
      'Stores an empty list under that key and returns it'], 3)}
    ${w5Quiz(6, 1, 'Which one counts how many roles each user has?', [
      '<code>counts = defaultdict(str)</code>, then <code>counts[uid] += 1</code>',
      '<code>counts = defaultdict(int)</code>, then <code>counts[uid] += 1</code>',
      '<code>counts = {}</code>, then <code>counts[uid] += 1</code>',
      '<code>counts = defaultdict(list)</code>, then <code>counts[uid] += 1</code>'], 1)}
    <div id="m6-status" class="gate-status"></div>
  </div>`; },
  challenges: [{
    id: 'w5b2', title: 'The vanishing roles',
    security: {
      scenario: 'This function should list every role each user holds. It crashes in the print loop, and even when you get past that, U009 shows one role instead of three.',
      task: 'Find and fix the <strong>two bugs</strong> in <code>group_roles_by_user(roles_data)</code>. It should return <code>{user_id: [role, role, ...]}</code> with roles in file order. Using <code>defaultdict(list)</code> is the cleanest repair.',
      starter: String.raw`roles_data = [
    {"user_id": "U001", "role": "admin", "assigned_date": "2026-01-15"},
    {"user_id": "U009", "role": "it_support", "assigned_date": "2026-05-01"},
    {"user_id": "U001", "role": "sysadmin", "assigned_date": "2026-03-02"},
    {"user_id": "U009", "role": "admin", "assigned_date": "2026-05-01"},
    {"user_id": "U009", "role": "auditor", "assigned_date": "2026-09-14"},
    {"user_id": "U006", "role": "developer", "assigned_date": "2026-02-18"},
]

def group_roles_by_user(roles_data):
    """Return {user_id: [role, role, ...]}. (Has 2 bugs.)"""
    user_roles = {}
    for entry in roles_data:
        user_roles[entry["user_id"]] = []
        user_roles[entry["user_id"]].append(entry)
    return user_roles

for user_id, roles in group_roles_by_user(roles_data).items():
    print(f"{user_id} has {len(roles)} role(s): {', '.join(roles)}")
`,
      expected: `U001 has 2 role(s): admin, sysadmin
U009 has 3 role(s): it_support, admin, auditor
U006 has 1 role(s): developer`,
      hint: 'The error says <code>join</code> expected a string but found a dictionary, so look at what gets appended. Then ask: the second time the loop sees U009, what does the line ending in <code>= []</code> do to the list you already had?',
      solution: String.raw`from collections import defaultdict

roles_data = [
    {"user_id": "U001", "role": "admin", "assigned_date": "2026-01-15"},
    {"user_id": "U009", "role": "it_support", "assigned_date": "2026-05-01"},
    {"user_id": "U001", "role": "sysadmin", "assigned_date": "2026-03-02"},
    {"user_id": "U009", "role": "admin", "assigned_date": "2026-05-01"},
    {"user_id": "U009", "role": "auditor", "assigned_date": "2026-09-14"},
    {"user_id": "U006", "role": "developer", "assigned_date": "2026-02-18"},
]

def group_roles_by_user(roles_data):
    """Return {user_id: [role, role, ...]}."""
    user_roles = defaultdict(list)                          # fix 1: no more resetting
    for entry in roles_data:
        user_roles[entry["user_id"]].append(entry["role"])  # fix 2: the role, not the record
    return dict(user_roles)

for user_id, roles in group_roles_by_user(roles_data).items():
    print(f"{user_id} has {len(roles)} role(s): {', '.join(roles)}")
`,
      tests: String.raw`_t = [{"user_id": "X1", "role": "viewer"}, {"user_id": "X2", "role": "editor"}, {"user_id": "X1", "role": "owner"}]
_r = group_roles_by_user(_t)
assert isinstance(_r, dict), "group_roles_by_user should return a dictionary. Check the return line."
assert set(_r) == {"X1", "X2"}, f"The keys should be the user IDs. Yours are {list(_r)}."
assert all(isinstance(v, list) for v in _r.values()), "Each value should be a list of roles."
assert not any(isinstance(x, dict) for v in _r.values() for x in v), 'You are appending the whole record. Append entry["role"].'
assert len(_r["X1"]) == 2, "A user with two roles kept only some of them. The list is being reset each time the loop sees that user."
assert _r == {"X1": ["viewer", "owner"], "X2": ["editor"]}, f"On a test list, expected X1: viewer, owner and X2: editor, but got {_r}."
assert "U009 has 3 role(s): it_support, admin, auditor" in STDOUT, "The function works. Keep the original data and print loop so your output matches."
`,
    },
    everyday: {
      scenario: 'This function should list every group each member joined. It crashes in the print loop, and even when you get past that, M009 shows one group instead of three.',
      task: 'Find and fix the <strong>two bugs</strong> in <code>group_signups_by_member(signups_data)</code>. It should return <code>{member_id: [group, group, ...]}</code> with groups in file order. Using <code>defaultdict(list)</code> is the cleanest repair.',
      starter: String.raw`signups_data = [
    {"member_id": "M001", "group": "front_desk_leader", "joined_date": "2026-01-15"},
    {"member_id": "M009", "group": "gym_volunteers", "joined_date": "2026-05-01"},
    {"member_id": "M001", "group": "yoga_leader", "joined_date": "2026-03-02"},
    {"member_id": "M009", "group": "beginner_yoga", "joined_date": "2026-05-01"},
    {"member_id": "M009", "group": "advanced_yoga", "joined_date": "2026-09-14"},
    {"member_id": "M006", "group": "swim_family", "joined_date": "2026-02-18"},
]

def group_signups_by_member(signups_data):
    """Return {member_id: [group, group, ...]}. (Has 2 bugs.)"""
    member_groups = {}
    for entry in signups_data:
        member_groups[entry["member_id"]] = []
        member_groups[entry["member_id"]].append(entry)
    return member_groups

for member_id, groups in group_signups_by_member(signups_data).items():
    print(f"{member_id} is in {len(groups)} group(s): {', '.join(groups)}")
`,
      expected: `M001 is in 2 group(s): front_desk_leader, yoga_leader
M009 is in 3 group(s): gym_volunteers, beginner_yoga, advanced_yoga
M006 is in 1 group(s): swim_family`,
      hint: 'The error says <code>join</code> expected a string but found a dictionary, so look at what gets appended. Then ask: the second time the loop sees M009, what does the line ending in <code>= []</code> do to the list you already had?',
      solution: String.raw`from collections import defaultdict

signups_data = [
    {"member_id": "M001", "group": "front_desk_leader", "joined_date": "2026-01-15"},
    {"member_id": "M009", "group": "gym_volunteers", "joined_date": "2026-05-01"},
    {"member_id": "M001", "group": "yoga_leader", "joined_date": "2026-03-02"},
    {"member_id": "M009", "group": "beginner_yoga", "joined_date": "2026-05-01"},
    {"member_id": "M009", "group": "advanced_yoga", "joined_date": "2026-09-14"},
    {"member_id": "M006", "group": "swim_family", "joined_date": "2026-02-18"},
]

def group_signups_by_member(signups_data):
    """Return {member_id: [group, group, ...]}."""
    member_groups = defaultdict(list)                            # fix 1: no more resetting
    for entry in signups_data:
        member_groups[entry["member_id"]].append(entry["group"])  # fix 2: the group, not the record
    return dict(member_groups)

for member_id, groups in group_signups_by_member(signups_data).items():
    print(f"{member_id} is in {len(groups)} group(s): {', '.join(groups)}")
`,
      tests: String.raw`_t = [{"member_id": "X1", "group": "choir"}, {"member_id": "X2", "group": "chess_club"}, {"member_id": "X1", "group": "book_club"}]
_r = group_signups_by_member(_t)
assert isinstance(_r, dict), "group_signups_by_member should return a dictionary. Check the return line."
assert set(_r) == {"X1", "X2"}, f"The keys should be the member IDs. Yours are {list(_r)}."
assert all(isinstance(v, list) for v in _r.values()), "Each value should be a list of groups."
assert not any(isinstance(x, dict) for v in _r.values() for x in v), 'You are appending the whole record. Append entry["group"].'
assert len(_r["X1"]) == 2, "A member in two groups kept only some of them. The list is being reset each time the loop sees that member."
assert _r == {"X1": ["choir", "book_club"], "X2": ["chess_club"]}, f"On a test list, expected X1: choir, book_club and X2: chess_club, but got {_r}."
assert "M009 is in 3 group(s): gym_volunteers, beginner_yoga, advanced_yoga" in STDOUT, "The function works. Keep the original data and print loop so your output matches."
`,
    },
  }],
},

// ===================================================
// 07 SETS (Part B)
// ===================================================
{
  key: 'm7', label: 'SETS', part: 'B',
  briefing: 'Two lists that should agree and do not. Difference, intersection, union: each one answers an audit question in a single line.',
  quizTotal: 3,
  render: function () { return `
  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">Set Operations for Drift Detection</div>
    <p>A set holds unique values and supports difference, intersection, and union. For an audit, sets of IDs replace pages of loop logic with one-liners.</p>
    ${w5Code(`
# Who should have access (approved baseline)
baseline = {"U001", "U002", "U003", "U004"}

# Who has access right now
current  = {"U001", "U003", "U099", "U100"}

missing      = baseline - current    # {"U002", "U004"}
unauthorized = current - baseline    # {"U099", "U100"}
compliant    = baseline & current    # {"U001", "U003"}
all_users    = baseline | current    # all six IDs`)}
    <div style="overflow-x:auto"><table>
      <thead><tr><th>Operator</th><th>Returns</th><th>Access review</th><th>Class roster</th></tr></thead>
      <tbody>
        <tr><td><code>A - B</code></td><td>In A, not in B</td><td>Approved, but no access</td><td>Signed up, did not come</td></tr>
        <tr><td><code>B - A</code></td><td>In B, not in A</td><td>Access nobody approved</td><td>Walked in without signing up</td></tr>
        <tr><td><code>A &amp; B</code></td><td>In both</td><td>Approved and active</td><td>Signed up and came</td></tr>
        <tr><td><code>A | B</code></td><td>In either one</td><td>Everyone to review</td><td>Everyone to email</td></tr>
      </tbody>
    </table></div>
  </div>

  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">Building Sets, and Printing Them</div>
    ${w5Code(`
# Pull just the IDs out of a list of records
users_with_roles = {r["user_id"] for r in roles_data}

# Fast membership test: no scan through a list
if "U002" in users_with_roles:
    print("U002 still holds a role")

# Sets have no order, so sort before you print or save
print(sorted(users_with_roles))`)}
    <div class="hint-box"><strong>JSON has no set type.</strong> <code>json.dump()</code> raises a <code>TypeError</code> if your report contains a set. <code>sorted(my_set)</code> gives you a list, which fixes both the order and the error.</div>
  </div>

  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Set Check</div>
    ${w5Quiz(7, 0, 'You want IDs that hold a role but do not appear in the users file. Which expression finds them?', [
      '<code>user_ids - role_ids</code>', '<code>role_ids - user_ids</code>', '<code>role_ids &amp; user_ids</code>', '<code>role_ids | user_ids</code>'], 1)}
    ${w5Quiz(7, 1, 'You want accounts that are disabled <em>and</em> still hold a role. Which expression finds them?', [
      '<code>disabled_ids &amp; role_ids</code>', '<code>disabled_ids - role_ids</code>', '<code>disabled_ids | role_ids</code>', '<code>role_ids - disabled_ids</code>'], 0)}
    ${w5Quiz(7, 2, 'Why is <code>x in my_set</code> faster than <code>x in my_list</code> on large data?', [
      'Sets are always sorted, so Python can stop early',
      'Sets store fewer characters per item',
      'A set jumps to where the value would be, while a list is checked item by item',
      'Python keeps lists on disk and sets in memory'], 2)}
    <div id="m7-status" class="gate-status"></div>
  </div>`; },
  challenges: [{
    id: 'w5b3', title: 'Compare two lists',
    security: {
      scenario: 'IT approved four people for the backup server. The server exported who can log in today, and that export lists one person twice.',
      task: 'Write <code>compare_access(approved, current)</code>. Both inputs are lists of IDs. Return a dictionary with three <strong>sorted lists</strong>: <code>"missing"</code> (approved, no access), <code>"unauthorized"</code> (access, not approved), and <code>"compliant"</code> (both).',
      starter: String.raw`approved = ["U001", "U009", "U010", "U013"]
current = ["U009", "U001", "U017", "U009", "U003"]

def compare_access(approved, current):
    """Compare two lists of IDs with set operations."""
    # turn each list into a set, then use -, -, and &
    return {"missing": [], "unauthorized": [], "compliant": []}

report = compare_access(approved, current)
for name, ids in report.items():
    print(f"{name}: {ids}")
`,
      expected: `missing: ['U010', 'U013']
unauthorized: ['U003', 'U017']
compliant: ['U001', 'U009']`,
      hint: 'Start with <code>approved_ids = set(approved)</code> and <code>current_ids = set(current)</code>. Subtract in both directions, use <code>&amp;</code> for the overlap, and wrap each result in <code>sorted()</code>.',
      solution: String.raw`approved = ["U001", "U009", "U010", "U013"]
current = ["U009", "U001", "U017", "U009", "U003"]

def compare_access(approved, current):
    """Compare two lists of IDs with set operations."""
    approved_ids = set(approved)
    current_ids = set(current)
    return {
        "missing": sorted(approved_ids - current_ids),
        "unauthorized": sorted(current_ids - approved_ids),
        "compliant": sorted(approved_ids & current_ids),
    }

report = compare_access(approved, current)
for name, ids in report.items():
    print(f"{name}: {ids}")
`,
      tests: String.raw`try:
    _r = compare_access(["C", "A", "B", "D"], ["Z", "B", "Y", "B", "A"])
except TypeError as e:
    raise AssertionError(f"Python could not combine the two inputs ({e}). Lists do not support - or &, so convert each one with set() first.")
assert isinstance(_r, dict), "compare_access should return a dictionary."
assert set(_r) == {"missing", "unauthorized", "compliant"}, f"The keys should be missing, unauthorized, and compliant. Yours are {list(_r)}."
assert not any(isinstance(v, set) for v in _r.values()), "A value is still a set. Wrap each one in sorted() so it becomes a list that JSON can save."
assert any(_r.values()), "All three lists are empty. Fill them in with -, -, and & on the two sets."
assert _r["missing"] != ["Y", "Z"], "missing and unauthorized are swapped. Missing means approved - current."
assert sorted(_r["missing"]) == ["C", "D"], f"On test data, missing should be ['C', 'D'] but got {_r['missing']}."
assert sorted(_r["unauthorized"]) == ["Y", "Z"], f"On test data, unauthorized should be ['Y', 'Z'] but got {_r['unauthorized']}."
assert sorted(_r["compliant"]) == ["A", "B"], f"On test data, compliant should be ['A', 'B'] with no repeats, but got {_r['compliant']}."
assert _r == {"missing": ["C", "D"], "unauthorized": ["Y", "Z"], "compliant": ["A", "B"]}, "The IDs are right but not in order. Wrap each result in sorted()."
assert "missing: ['U010', 'U013']" in STDOUT and "unauthorized: ['U003', 'U017']" in STDOUT, "The function works. Keep the original lists and print loop so your output matches."
`,
    },
    everyday: {
      scenario: 'Four members signed up for the Saturday pottery class. The door sheet shows who came, and somebody signed it twice.',
      task: 'Write <code>compare_roster(signed_up, attended)</code>. Both inputs are lists of IDs. Return a dictionary with three <strong>sorted lists</strong>: <code>"absent"</code> (signed up, did not come), <code>"walk_ins"</code> (came, not signed up), and <code>"present"</code> (both).',
      starter: String.raw`signed_up = ["M001", "M009", "M010", "M013"]
attended = ["M009", "M001", "M017", "M009", "M003"]

def compare_roster(signed_up, attended):
    """Compare two lists of IDs with set operations."""
    # turn each list into a set, then use -, -, and &
    return {"absent": [], "walk_ins": [], "present": []}

report = compare_roster(signed_up, attended)
for name, ids in report.items():
    print(f"{name}: {ids}")
`,
      expected: `absent: ['M010', 'M013']
walk_ins: ['M003', 'M017']
present: ['M001', 'M009']`,
      hint: 'Start with <code>signed_ids = set(signed_up)</code> and <code>attended_ids = set(attended)</code>. Subtract in both directions, use <code>&amp;</code> for the overlap, and wrap each result in <code>sorted()</code>.',
      solution: String.raw`signed_up = ["M001", "M009", "M010", "M013"]
attended = ["M009", "M001", "M017", "M009", "M003"]

def compare_roster(signed_up, attended):
    """Compare two lists of IDs with set operations."""
    signed_ids = set(signed_up)
    attended_ids = set(attended)
    return {
        "absent": sorted(signed_ids - attended_ids),
        "walk_ins": sorted(attended_ids - signed_ids),
        "present": sorted(signed_ids & attended_ids),
    }

report = compare_roster(signed_up, attended)
for name, ids in report.items():
    print(f"{name}: {ids}")
`,
      tests: String.raw`try:
    _r = compare_roster(["C", "A", "B", "D"], ["Z", "B", "Y", "B", "A"])
except TypeError as e:
    raise AssertionError(f"Python could not combine the two inputs ({e}). Lists do not support - or &, so convert each one with set() first.")
assert isinstance(_r, dict), "compare_roster should return a dictionary."
assert set(_r) == {"absent", "walk_ins", "present"}, f"The keys should be absent, walk_ins, and present. Yours are {list(_r)}."
assert not any(isinstance(v, set) for v in _r.values()), "A value is still a set. Wrap each one in sorted() so it becomes a list that JSON can save."
assert any(_r.values()), "All three lists are empty. Fill them in with -, -, and & on the two sets."
assert _r["absent"] != ["Y", "Z"], "absent and walk_ins are swapped. Absent means signed_up - attended."
assert sorted(_r["absent"]) == ["C", "D"], f"On test data, absent should be ['C', 'D'] but got {_r['absent']}."
assert sorted(_r["walk_ins"]) == ["Y", "Z"], f"On test data, walk_ins should be ['Y', 'Z'] but got {_r['walk_ins']}."
assert sorted(_r["present"]) == ["A", "B"], f"On test data, present should be ['A', 'B'] with no repeats, but got {_r['present']}."
assert _r == {"absent": ["C", "D"], "walk_ins": ["Y", "Z"], "present": ["A", "B"]}, "The IDs are right but not in order. Wrap each result in sorted()."
assert "absent: ['M010', 'M013']" in STDOUT and "walk_ins: ['M003', 'M017']" in STDOUT, "The function works. Keep the original lists and print loop so your output matches."
`,
    },
  }],
},

// ===================================================
// 08 RULES (Part B)
// ===================================================
{
  key: 'm8', label: 'RULES', part: 'B',
  briefing: 'Now put it together. A rule is a function that reads the data and returns a list of findings, every finding in the same shape. Write one and you can write ten.',
  quizTotal: 2,
  render: function () { return `
  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">One Rule, One Function, One Shape</div>
    <p>Every Part B rule returns a list of dictionaries with the same five fields. That is what lets one report function handle all of them. Here is a small rule that flags accounts with no department on file:</p>
    ${w5Code(`
def check_missing_department(users_dict):
    violations = []
    for user_id, user in users_dict.items():
        if not user.get('department'):
            violations.append({
                'user_id': user_id,
                'username': user['username'],
                'violation_type': 'missing_department',
                'severity': 'LOW',
                'details': 'No department on file'
            })
    return violations      # an empty list means nothing was found

all_violations = []
all_violations.extend(check_missing_department(users_dict))   # extend, not append`)}
    <p><strong>Everyday parallel:</strong> the roster auditor uses <code>member_id</code>, <code>name</code>, <code>issue_type</code>, <code>severity</code>, and <code>details</code>. Same shape, different names.</p>
  </div>

  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">The Three Required Rules</div>
    <div style="overflow-x:auto"><table>
      <thead><tr><th>Security Track</th><th>Everyday Track</th><th>Severity</th></tr></thead>
      <tbody>
        <tr><td>Disabled users who still have roles</td><td>Cancelled members still in a group</td><td>CRITICAL</td></tr>
        <tr><td>"admin" roles held outside IT and Security</td><td>"leader" groups held by someone not on the Staff or Coaching plan</td><td>HIGH</td></tr>
        <tr><td>Active users with no login for more than 90 days</td><td>Active members with no visit for more than 90 days</td><td>MEDIUM</td></tr>
      </tbody>
    </table></div>
    <p>You then add two or more rules of your own from an AI brainstorm, and explain in the README which suggestions you kept, changed, or rejected.</p>
  </div>

  <div class="panel">
    <div class="panel-accent red"></div>
    <div class="panel-title red">The Date That Is Not There</div>
    <p>Some accounts have never logged in, so <code>last_login</code> is missing. Check for that before you parse it.</p>
    ${w5Code(`
last_login = user.get('last_login')
if last_login is None:
    details = 'No login on record'        # flag it, do not parse it
else:
    login_date = datetime.strptime(last_login, '%Y-%m-%d')
    days = (datetime.now() - login_date).days`)}
  </div>

  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Rule Check</div>
    ${w5Quiz(8, 0, 'Your rule calls <code>datetime.strptime(None, "%Y-%m-%d")</code>. What happens?', [
      'It returns today\'s date', 'It raises a TypeError and the audit stops', 'It returns <code>None</code>', 'It returns January 1, 1970'], 1)}
    ${w5Quiz(8, 1, 'A rule returns a list of 3 violations and you call <code>all_violations.append(result)</code>. What is in <code>all_violations</code>?', [
      '3 dictionaries', 'Nothing, because append only accepts strings', 'The last violation only', 'One item, which is itself a list of 3'], 3)}
    <div id="m8-status" class="gate-status"></div>
  </div>`; },
  challenges: [{
    id: 'w5b4', title: 'Write a rule',
    security: {
      scenario: 'During the access review, someone asks about active accounts that hold no roles at all. They may be leftovers from an onboarding that never finished.',
      task: 'Write <code>check_active_without_roles(users_dict, roles_data)</code>. Build a set of the IDs that have roles, then return one violation for each <strong>active</strong> user who is not in it. Use type <code>active_without_roles</code>, severity <code>LOW</code>, and the details text shown in the output.',
      starter: String.raw`users_dict = {
    "U101": {"user_id": "U101", "username": "nkhan", "status": "active"},
    "U102": {"user_id": "U102", "username": "blopez", "status": "active"},
    "U103": {"user_id": "U103", "username": "cstone", "status": "disabled"},
    "U104": {"user_id": "U104", "username": "dvang", "status": "active"},
}
roles_data = [
    {"user_id": "U101", "role": "viewer"},
    {"user_id": "U101", "role": "editor"},
]

def check_active_without_roles(users_dict, roles_data):
    """Return a violation for each active user who holds no role."""
    violations = []
    # 1. build a set of user_ids that have roles
    # 2. loop over users_dict.items()
    # 3. append a dictionary with all five fields
    return violations

violations = check_active_without_roles(users_dict, roles_data)
for v in violations:
    print(f"[{v['severity']}] {v['username']} ({v['user_id']}): {v['details']}")
print(f"Violations found: {len(violations)}")
`,
      expected: `[LOW] blopez (U102): Active account has no roles assigned
[LOW] dvang (U104): Active account has no roles assigned
Violations found: 2`,
      hint: 'The set is <code>{r["user_id"] for r in roles_data}</code>. The test is <code>user["status"] == "active" and user_id not in users_with_roles</code>. Copy the five field names from the example rule above, and write <code>violation_type</code> as <code>"active_without_roles"</code>.',
      solution: String.raw`users_dict = {
    "U101": {"user_id": "U101", "username": "nkhan", "status": "active"},
    "U102": {"user_id": "U102", "username": "blopez", "status": "active"},
    "U103": {"user_id": "U103", "username": "cstone", "status": "disabled"},
    "U104": {"user_id": "U104", "username": "dvang", "status": "active"},
}
roles_data = [
    {"user_id": "U101", "role": "viewer"},
    {"user_id": "U101", "role": "editor"},
]

def check_active_without_roles(users_dict, roles_data):
    """Return a violation for each active user who holds no role."""
    violations = []
    users_with_roles = {r["user_id"] for r in roles_data}
    for user_id, user in users_dict.items():
        if user["status"] == "active" and user_id not in users_with_roles:
            violations.append({
                "user_id": user_id,
                "username": user["username"],
                "violation_type": "active_without_roles",
                "severity": "LOW",
                "details": "Active account has no roles assigned",
            })
    return violations

violations = check_active_without_roles(users_dict, roles_data)
for v in violations:
    print(f"[{v['severity']}] {v['username']} ({v['user_id']}): {v['details']}")
print(f"Violations found: {len(violations)}")
`,
      tests: String.raw`_u = {
    "X1": {"user_id": "X1", "username": "one", "status": "active"},
    "X2": {"user_id": "X2", "username": "two", "status": "disabled"},
    "X3": {"user_id": "X3", "username": "three", "status": "active"},
}
_r = check_active_without_roles(_u, [{"user_id": "X3", "role": "viewer"}])
assert _r is not None, "The function returned None. Return the violations list at the end, outside the loop."
assert isinstance(_r, list), "The function should return a list of violation dictionaries."
assert _r != [], "No violations found on test data that has one. Check active users who are not in the set of IDs with roles."
assert all(isinstance(v, dict) for v in _r), "Each violation should be a dictionary with five fields."
_keys = {"user_id", "username", "violation_type", "severity", "details"}
for v in _r:
    assert set(v) == _keys, f"Every violation needs exactly these fields: {', '.join(sorted(_keys))}. Yours has {', '.join(sorted(v))}."
_ids = [v["user_id"] for v in _r]
assert "X2" not in _ids, 'A disabled account was flagged. This rule only covers users whose status is "active".'
assert "X3" not in _ids, "A user who holds a role was flagged. Use: user_id not in users_with_roles."
assert _ids == ["X1"], f"Test data should flag only X1, but flagged {_ids}."
assert _r[0]["username"] == "one", "The username should come from the user record."
assert _r[0]["violation_type"] == "active_without_roles", "violation_type should be 'active_without_roles'."
assert _r[0]["severity"] == "LOW", "severity should be 'LOW', in capitals."
assert check_active_without_roles(_u, [{"user_id": "X1", "role": "a"}, {"user_id": "X3", "role": "b"}]) == [], "When every active user has a role, return an empty list."
assert "[LOW] blopez (U102): Active account has no roles assigned" in STDOUT and "Violations found: 2" in STDOUT, "The rule works. Match the details text in the expected output and keep the print lines."
`,
    },
    everyday: {
      scenario: 'Before spring registration, the front desk asks about active members who are in no groups at all. They are paying and may just need an invitation.',
      task: 'Write <code>check_active_without_groups(members_dict, signups_data)</code>. Build a set of the IDs that have sign-ups, then return one issue for each <strong>active</strong> member who is not in it. Use type <code>active_without_groups</code>, severity <code>LOW</code>, and the details text shown in the output.',
      starter: String.raw`members_dict = {
    "M101": {"member_id": "M101", "name": "Nadia K.", "status": "active"},
    "M102": {"member_id": "M102", "name": "Bruno L.", "status": "active"},
    "M103": {"member_id": "M103", "name": "Corey S.", "status": "cancelled"},
    "M104": {"member_id": "M104", "name": "Dao V.", "status": "active"},
}
signups_data = [
    {"member_id": "M101", "group": "choir"},
    {"member_id": "M101", "group": "book_club"},
]

def check_active_without_groups(members_dict, signups_data):
    """Return an issue for each active member who is in no group."""
    issues = []
    # 1. build a set of member_ids that have sign-ups
    # 2. loop over members_dict.items()
    # 3. append a dictionary with all five fields
    return issues

issues = check_active_without_groups(members_dict, signups_data)
for i in issues:
    print(f"[{i['severity']}] {i['name']} ({i['member_id']}): {i['details']}")
print(f"Issues found: {len(issues)}")
`,
      expected: `[LOW] Bruno L. (M102): Active member is not in any group
[LOW] Dao V. (M104): Active member is not in any group
Issues found: 2`,
      hint: 'The set is <code>{s["member_id"] for s in signups_data}</code>. The test is <code>member["status"] == "active" and member_id not in members_with_groups</code>. The five fields are <code>member_id</code>, <code>name</code>, <code>issue_type</code>, <code>severity</code>, and <code>details</code>.',
      solution: String.raw`members_dict = {
    "M101": {"member_id": "M101", "name": "Nadia K.", "status": "active"},
    "M102": {"member_id": "M102", "name": "Bruno L.", "status": "active"},
    "M103": {"member_id": "M103", "name": "Corey S.", "status": "cancelled"},
    "M104": {"member_id": "M104", "name": "Dao V.", "status": "active"},
}
signups_data = [
    {"member_id": "M101", "group": "choir"},
    {"member_id": "M101", "group": "book_club"},
]

def check_active_without_groups(members_dict, signups_data):
    """Return an issue for each active member who is in no group."""
    issues = []
    members_with_groups = {s["member_id"] for s in signups_data}
    for member_id, member in members_dict.items():
        if member["status"] == "active" and member_id not in members_with_groups:
            issues.append({
                "member_id": member_id,
                "name": member["name"],
                "issue_type": "active_without_groups",
                "severity": "LOW",
                "details": "Active member is not in any group",
            })
    return issues

issues = check_active_without_groups(members_dict, signups_data)
for i in issues:
    print(f"[{i['severity']}] {i['name']} ({i['member_id']}): {i['details']}")
print(f"Issues found: {len(issues)}")
`,
      tests: String.raw`_u = {
    "X1": {"member_id": "X1", "name": "one", "status": "active"},
    "X2": {"member_id": "X2", "name": "two", "status": "cancelled"},
    "X3": {"member_id": "X3", "name": "three", "status": "active"},
}
_r = check_active_without_groups(_u, [{"member_id": "X3", "group": "choir"}])
assert _r is not None, "The function returned None. Return the issues list at the end, outside the loop."
assert isinstance(_r, list), "The function should return a list of issue dictionaries."
assert _r != [], "No issues found on test data that has one. Check active members who are not in the set of IDs with sign-ups."
assert all(isinstance(v, dict) for v in _r), "Each issue should be a dictionary with five fields."
_keys = {"member_id", "name", "issue_type", "severity", "details"}
for v in _r:
    assert set(v) == _keys, f"Every issue needs exactly these fields: {', '.join(sorted(_keys))}. Yours has {', '.join(sorted(v))}."
_ids = [v["member_id"] for v in _r]
assert "X2" not in _ids, 'A cancelled member was flagged. This rule only covers members whose status is "active".'
assert "X3" not in _ids, "A member who is in a group was flagged. Use: member_id not in members_with_groups."
assert _ids == ["X1"], f"Test data should flag only X1, but flagged {_ids}."
assert _r[0]["name"] == "one", "The name should come from the member record."
assert _r[0]["issue_type"] == "active_without_groups", "issue_type should be 'active_without_groups'."
assert _r[0]["severity"] == "LOW", "severity should be 'LOW', in capitals."
assert check_active_without_groups(_u, [{"member_id": "X1", "group": "a"}, {"member_id": "X3", "group": "b"}]) == [], "When every active member is in a group, return an empty list."
assert "[LOW] Bruno L. (M102): Active member is not in any group" in STDOUT and "Issues found: 2" in STDOUT, "The rule works. Match the details text in the expected output and keep the print lines."
`,
    },
  }],
},

// ===================================================
// 09 FINAL CHECK (A + B)
// ===================================================
{
  key: 'm9', label: 'FINAL', part: 'A + B',
  briefing: 'Last stop. Four questions across both parts, then your checklist. Get it right here before you record your video.',
  quizTotal: 4,
  render: function () { return `
  <div class="panel">
    <div class="panel-accent amber"></div>
    <div class="panel-title amber">Final Check</div>
    ${w5Quiz(9, 0, 'High (25), 95 days old (30), staging or weekly (8), no tags. What are the score and level?', [
      '63, critical', '53, high', '63, high', '70, critical'], 2)}
    ${w5Quiz(9, 1, 'Your project output says 188 days for a record where the sample report says 187. The likely reason?', [
      'You ran it on February 9. The sample was made on February 8',
      '<code>strptime</code> rounds up to the next day',
      'The format string is wrong',
      'You forgot to cap the score at 100'], 0)}
    ${w5Quiz(9, 2, 'Why build <code>users_dict</code> (or <code>members_dict</code>) once, before you run any rules?', [
      'JSON files can only be opened once',
      'Dictionaries keep the violations sorted by severity',
      'Without it, sets do not work',
      'Every rule can then find a record by ID without looping through the whole list'], 3)}
    ${w5Quiz(9, 3, 'Your text report crashes on Windows when it writes <code>█</code> or <code>≥</code>. What is the fix?', [
      'Save the report as JSON instead',
      "Open the file with <code>encoding='utf-8'</code>",
      "Open the file in <code>'a'</code> mode",
      'Wrap the text in <code>str()</code>'], 1)}
    <div id="m9-status" class="gate-status"></div>
  </div>

  <div class="panel">
    <div class="panel-accent"></div>
    <div class="panel-title">What to Submit</div>
    <p>One PDF named <code style="overflow-wrap:anywhere">CVNP2646_W5_LASTNAME_FIRSTNAME.pdf</code> in the Week 5 assignment folder by <strong>Sunday, February 14, 2027, 11:59 pm Central</strong>. It contains:</p>
    <ul>
      <li>Your name and your track for each part</li>
      <li>Your GitHub repository link</li>
      <li>Your video link: one video, 3-6 minutes, covering both parts. Voice only is fine; showing your face is preferred, not required.</li>
      <li>One screenshot of each program running (two total)</li>
      <li>A short reflection, 3-5 sentences</li>
    </ul>
    <h3>In your repository, under week5/</h3>
    <div style="overflow-x:auto"><table>
      <thead><tr><th></th><th>Security Track</th><th>Everyday Track</th></tr></thead>
      <tbody>
        <tr><td><code>part_a/</code></td><td>patch_tracker.py, host_inventory.json, high_risk_report.json, patch_summary.txt</td><td>service_tracker.py, equipment_inventory.json, high_priority_report.json, service_summary.txt</td></tr>
        <tr><td><code>part_b/</code></td><td>permissions_auditor.py, users.json, roles.json, audit_report.json, audit_report.txt</td><td>roster_auditor.py, members.json, signups.json, roster_report.json, roster_report.txt</td></tr>
        <tr><td><code>README.md</code></td><td colspan="2">One README for both parts. It names your track and documents your AI use</td></tr>
      </tbody>
    </table></div>
    <p>Bonus (+3): <code>patch_report.html</code> or <code>service_report.html</code>, a color-coded table of all 20 records.</p>
  </div>

  <div class="panel">
    <div class="panel-accent blue"></div>
    <div class="panel-title blue">Before You Record</div>
    <ul>
      <li>Part A, on the provided file: 12 of 20 records score 50 or higher, split 8 critical, 4 high, 5 medium, 3 low.</li>
      <li>Part B, on the provided files: the three required rules find 10 records, split 5 CRITICAL, 3 HIGH, 2 MEDIUM. Your own rules add to that.</li>
      <li>Part A has at least 11 functions and Part B at least 10, each with a docstring.</li>
      <li>You can explain each scoring factor, how the dictionary join works, and why sets are faster than lists for membership.</li>
      <li>Quiz 5 covers both parts of this week: 20 questions, 10 from each, with a 30-minute limit once you start. It closes at the due time. You may retake it until then, and your highest score counts. Your lowest weekly quiz is dropped. It uses the Security Track names, so Everyday Track students should review the track key table in the Assignment Guide first.</li>
    </ul>
  </div>`; },
},

  ],
};
