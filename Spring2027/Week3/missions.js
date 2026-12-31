// Week 3 missions. The WEEK format is documented at the top of ../shared/engine.js.

// ===== MARKUP HELPERS (this week only) =====
// w3Code: escape a Python or log sample and add the syntax colors from style.css.
function w3Code(source) {
  const token = /(#.*$)|(f?"(?:[^"\\\n]|\\.)*"|f?'(?:[^'\\\n]|\\.)*')|\b(from|import|def|return|for|in|if|elif|else|not|and|or|is|None|True|False|with|as|try|except|continue|pass)\b|\b(\d+)\b/gm;
  const esc = function (s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); };
  let html = '', last = 0;
  source.trim().replace(token, function (m, cm, str, kw, num, offset, all) {
    html += esc(all.slice(last, offset)) + '<span class="' + (cm ? 'cm' : str ? 'str' : kw ? 'kw' : 'num') + '">' + esc(m) + '</span>';
    last = offset + m.length;
  });
  return '<div class="code-block"><button class="copy-btn" type="button" onclick="copyCode(this)">COPY</button><pre><code style="border:0; padding:0; background:none;">' + html + esc(source.trim().slice(last)) + '</code></pre></div>';
}
// w3Text: the same box without colors, for logs and program output.
function w3Text(text) {
  return '<div class="code-block"><pre><code style="border:0; padding:0; background:none;">' + text.trim().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</code></pre></div>';
}
// Tables scroll sideways inside their panel on a phone.
function w3Panel(title, color, body) {
  body = body.replace(/<table>/g, '<div style="overflow-x:auto;"><table>').replace(/<\/table>/g, '</table></div>');
  return '<div class="panel"><div class="panel-accent ' + color + '"></div><div class="panel-title ' + color + '">' + title + '</div>' + body + '</div>';
}
// w3Cards: cards = [[heading, html], ...]. Opening every card reveals the quiz panel.
function w3Cards(key, cards) {
  return '<p style="color:var(--text-dim); font-size:0.85em; margin-top:8px;">Click each card to mark it reviewed. The questions unlock after the last one.</p><div class="concept-grid">' +
    cards.map(function (c, i) {
      return '<div class="concept-card" style="min-width:0;" id="card-' + key + '-' + i + '" onclick="visitCard(\'' + key + '\', ' + i + ', ' + cards.length + ')"><h3>' + c[0] + '</h3>' + c[1] + '</div>';
    }).join('') + '</div><div id="card-' + key + '-status" style="color:var(--text-dim); font-size:0.8em; margin-top:8px; letter-spacing:1px;">0 / ' + cards.length + ' cards reviewed</div>';
}
// w3Quiz: questions = [[question, [options], index of the correct option], ...]. Pass key when cards gate the quiz.
function w3Quiz(mission, title, questions, key) {
  return '<div class="panel"' + (key ? ' id="' + key + '-question-panel" style="display:none"' : '') + '><div class="panel-accent amber"></div><div class="panel-title amber">' + title + '</div>' +
    questions.map(function (q, i) {
      return '<div class="quiz-question"><p><strong>Q' + (i + 1) + ':</strong> ' + q[0] + '</p><div class="quiz-options">' +
        q[1].map(function (o, j) { return '<button class="quiz-option" type="button" onclick="answerQuiz(' + mission + ', ' + i + ', this, ' + (j === q[2]) + ')">' + o + '</button>'; }).join('') +
        '</div></div>';
    }).join('') + '<div id="m' + mission + '-status" class="gate-status"></div></div>';
}

const WEEK = {
  number: 3,
  operation: 'OPERATION: SORT AND SCAN',
  opens: 'MON JAN 25, 2027',
  due: 'SUN JAN 31, 2027, 11:59 PM CENTRAL',
  completeText: 'OPERATION SORT AND SCAN COMPLETE. You can sort a folder without losing a file, and you can turn raw log lines into a ranked report. Now build both tools in your week3 folder. Everything is due Sunday, January 31 at 11:59 pm Central.',

  missions: [

    // ===================================================
    // MISSION 00: ORIENTATION
    // ===================================================
    {
      key: 'ORIENT', label: 'ORIENT', part: 'A + B', quizTotal: 3,
      briefing: 'OPERATIVE: two tools this week. Part A sorts a messy folder and never loses a file. Part B reads a log and tells you what matters. Parse first, count second, report third. Good luck.',
      render: function () {
        return w3Panel('Week 3: Two Tools, One Pattern', '', `
          <p>This week you build two command-line tools. They look different, but the shape is the same: read something messy, turn it into structured data, and write a report a person can use.</p>
          <table>
            <tr><th></th><th>Part A: Smart Organizer</th><th>Part B: Log Scanner</th></tr>
            <tr><td>Reads</td><td>A folder full of mixed files</td><td>A log file, one event per line</td></tr>
            <tr><td>Decides</td><td>Which category each file belongs in</td><td>Which events matter, and who shows up most</td></tr>
            <tr><td>Writes</td><td><code>organization_report</code> .json and .txt</td><td>A JSON report and a text report</td></tr>
            <tr><td>Security Track</td><td>An analyst's downloads folder<br><code>organizer.py</code></td><td>A login log from a server under attack<br><code>auth_scanner.py</code></td></tr>
            <tr><td>Everyday Track</td><td>A youth hockey club's shared folder<br><code>organizer.py</code></td><td>A bus arrival log from a snowy morning<br><code>bus_scanner.py</code></td></tr>
            <tr><td>Points</td><td>30</td><td>35</td></tr>
          </table>
          <p>Use the switch at the top of the page to pick your challenge track. Both tracks practice the same Python, and you can change any time.</p>`) +
        w3Panel('Plan by Day', 'blue', `
          <table>
            <tr><th>When</th><th>What</th></tr>
            <tr><td>Mon-Tue</td><td>Missions 01-04 and the W3A lab. Write and test the Part A functions.</td></tr>
            <tr><td>Wed</td><td>Finish the Part A reports and commit.</td></tr>
            <tr><td>Thu-Fri</td><td>Missions 05-07 and the W3B lab. Write and test the Part B functions.</td></tr>
            <tr><td>Sat</td><td>Finish the Part B reports. Write one README for both parts.</td></tr>
            <tr><td>Sun Jan 31</td><td>Mission 08, video, quiz, PDF. Due 11:59 pm Central.</td></tr>
          </table>
          <p>The missions take about 90 minutes in total. Your progress is saved in this browser, so you can stop after any mission.</p>`) +
        w3Panel('The Three Building Blocks', '', w3Cards('ORIENT', [
          ['pathlib + shutil', '<p><code>pathlib</code> turns a file path into an object with properties such as <code>.name</code> and <code>.suffix</code>. <code>shutil</code> moves and copies the files themselves.</p>'],
          ['split()', '<p>One string method does most of the parsing. Split on spaces to get the parts of a line, then split each part on <code>=</code> to get a key and a value.</p>'],
          ['Counter', '<p><code>collections.Counter</code> counts how often each value appears. <code>.most_common(5)</code> hands you the top 5, already ranked.</p>'],
        ])) +
        w3Quiz(0, 'Orientation Check: 3 Questions', [
          ['When are both parts of the assignment due?', ['Part A on Wednesday, Part B on Sunday', 'Friday, January 29', 'Both on Sunday, January 31, 11:59 pm Central', 'Monday, February 1'], 2],
          ['Where does your organizer go in your repository?', ['<code>week3/part_a/organizer.py</code>', '<code>week3/organizer.py</code>', '<code>part_a/week3/organizer.py</code>', '<code>week3/part_b/organizer.py</code>'], 0],
          ['You choose the Security Track for Part A. What about Part B?', ['It must be Security too', 'It must be Everyday, so you practice both', 'You may pick either track', 'You need permission to switch'], 2],
        ], 'ORIENT');
      },
    },

    // ===================================================
    // MISSION 01: PATHLIB (PART A)
    // ===================================================
    {
      key: 'PATHLIB', label: 'PATHLIB', part: 'A', quizTotal: 3,
      briefing: 'Orientation confirmed. Mission 01 is pathlib. Paths are objects with properties: name, stem, suffix, parent. Treat them like data, not raw strings.',
      render: function () {
        return w3Panel('pathlib: Object-Oriented File Paths', 'blue', `
          <p>pathlib replaces string-based path manipulation with proper objects. Instead of splitting strings on slashes, you ask the path for the piece you need.</p>`) +
        w3Panel('Review All Four Components', '', w3Cards('PATHLIB', [
          ['.name and .parent', w3Code(`
from pathlib import Path

p = Path("/logs/auth.log")
print(p.name)    # auth.log
print(p.parent)  # /logs`)],
          ['.stem and .suffix', w3Code(`
print(p.stem)    # auth
print(p.suffix)  # .log`) + '<p style="font-size:0.85em;">The suffix keeps its dot and its upper or lower case. A file with no extension has an empty suffix.</p>'],
          ['.exists() and .is_dir()', w3Code(`
p.exists()   # True or False
p.is_file()  # a file?
p.is_dir()   # a folder?`) + '<p style="font-size:0.85em;">Your organizer moves files and skips folders, so it needs this check.</p>'],
          ['.iterdir()', w3Code(`
folder = Path("downloads")
for item in folder.iterdir():
    if item.is_file():
        print(item.name)`) + '<p style="font-size:0.85em;">When you move files inside the loop, use <code>sorted(folder.iterdir())</code>. It makes the full list first.</p>'],
        ]) + '<p style="margin-top:10px;"><strong>Everyday Track:</strong> the same calls work on <code>Path("test_club/TRYOUT_FLYER.PDF")</code>. Its stem is <code>TRYOUT_FLYER</code> and its suffix is <code>.PDF</code>.</p>') +
        w3Quiz(1, 'pathlib Check: 3 Questions', [
          ['A Path object points to <code>/data/evidence/capture.pcap</code>. What does <code>.stem</code> return?', ['capture.pcap', '.pcap', '/data/evidence', 'capture'], 3],
          ['What is <code>Path("jersey_orders.tar.gz").suffix</code>?', ['<code>".tar.gz"</code>', '<code>".gz"</code>', '<code>"gz"</code>', '<code>".tar"</code>'], 1],
          ['What is <code>Path("README").suffix</code>?', ['An empty string', '<code>None</code>', '<code>"README"</code>', 'It raises an error'], 0],
        ], 'PATHLIB');
      },
      challenges: [{
        id: 'w3a1', title: 'Read the Extension',
        security: {
          scenario: 'You have four evidence files from an incident. Before you can sort them, you need a clean extension for each one.',
          task: 'Finish <code>get_extension(filename)</code>. Return the extension in lowercase with no dot. Return an empty string when there is none.',
          hint: 'Start with <code>Path(filename).suffix</code>, which gives <code>".DMP"</code>. Then use <code>.lower()</code> and <code>.lstrip(".")</code>. A file with no extension already gives you an empty string.',
          starter: String.raw`from pathlib import Path

def get_extension(filename):
    """Return the lowercase extension without the dot, or "" if there is none."""
    # Your code here
    return "?"

for name in ["MEMORY.DMP", "auth.log", "disk_image.tar.gz", "README"]:
    print(f"{name} -> '{get_extension(name)}'")
`,
          solution: String.raw`from pathlib import Path

def get_extension(filename):
    """Return the lowercase extension without the dot, or "" if there is none."""
    return Path(filename).suffix.lower().lstrip(".")

for name in ["MEMORY.DMP", "auth.log", "disk_image.tar.gz", "README"]:
    print(f"{name} -> '{get_extension(name)}'")
`,
          expected: `MEMORY.DMP -> 'dmp'
auth.log -> 'log'
disk_image.tar.gz -> 'gz'
README -> ''`,
          tests: String.raw`assert "get_extension" in globals(), "Keep the function name get_extension."
r = get_extension("report.pdf")
assert r is not None, "Your function returns nothing. Did you use print() where you need return?"
assert not str(r).startswith("."), "Remove the dot. pathlib gives '.pdf', and you want 'pdf'."
assert r == "pdf", f"get_extension('report.pdf') should be 'pdf', but it returned {r!r}."
r = get_extension("INVOICE.PDF")
assert r == "pdf", f"INVOICE.PDF should give 'pdf' in lowercase, but it returned {r!r}."
r = get_extension("logs.tar.gz")
assert r == "gz", f"With several dots, only the last part counts. logs.tar.gz should give 'gz', not {r!r}."
r = get_extension("noextension")
assert r == "", f"A name with no dot should give an empty string, but it returned {r!r}."
`,
        },
        everyday: {
          scenario: 'You have four files from the hockey club\'s shared folder. Before you can sort them, you need a clean extension for each one.',
          task: 'Finish <code>get_extension(filename)</code>. Return the extension in lowercase with no dot. Return an empty string when there is none.',
          hint: 'Start with <code>Path(filename).suffix</code>, which gives <code>".PNG"</code>. Then use <code>.lower()</code> and <code>.lstrip(".")</code>. A file with no extension already gives you an empty string.',
          starter: String.raw`from pathlib import Path

def get_extension(filename):
    """Return the lowercase extension without the dot, or "" if there is none."""
    # Your code here
    return "?"

for name in ["GOALIE.PNG", "roster.txt", "jersey_orders.tar.gz", "sponsors"]:
    print(f"{name} -> '{get_extension(name)}'")
`,
          solution: String.raw`from pathlib import Path

def get_extension(filename):
    """Return the lowercase extension without the dot, or "" if there is none."""
    return Path(filename).suffix.lower().lstrip(".")

for name in ["GOALIE.PNG", "roster.txt", "jersey_orders.tar.gz", "sponsors"]:
    print(f"{name} -> '{get_extension(name)}'")
`,
          expected: `GOALIE.PNG -> 'png'
roster.txt -> 'txt'
jersey_orders.tar.gz -> 'gz'
sponsors -> ''`,
          tests: String.raw`assert "get_extension" in globals(), "Keep the function name get_extension."
r = get_extension("season_schedule.pdf")
assert r is not None, "Your function returns nothing. Did you use print() where you need return?"
assert not str(r).startswith("."), "Remove the dot. pathlib gives '.pdf', and you want 'pdf'."
assert r == "pdf", f"get_extension('season_schedule.pdf') should be 'pdf', but it returned {r!r}."
r = get_extension("TRYOUT_FLYER.PDF")
assert r == "pdf", f"TRYOUT_FLYER.PDF should give 'pdf' in lowercase, but it returned {r!r}."
r = get_extension("old_photos.tar.gz")
assert r == "gz", f"With several dots, only the last part counts. old_photos.tar.gz should give 'gz', not {r!r}."
r = get_extension("volunteers")
assert r == "", f"A name with no dot should give an empty string, but it returned {r!r}."
`,
        },
      }],
    },

    // ===================================================
    // MISSION 02: SORTING RULES (PART A)
    // ===================================================
    {
      key: 'RULES', label: 'RULES', part: 'A', quizTotal: 2,
      briefing: 'pathlib confirmed. Mission 02 is the sorting rule. Keep the categories in a dictionary and keep the logic short. Then repair a function that somebody shipped without testing.',
      render: function () {
        return w3Panel('Put the Rules in Data, Not in Code', 'blue', `
          <p>You could write one <code>elif</code> for every category. It works, but each new file type means editing the logic. A dictionary keeps the rules in one place, and the function never changes.</p>` +
          w3Code(`
CATEGORIES = {
    "documents": ["pdf", "docx", "txt"],
    "images": ["jpg", "png", "gif"],
}

ext = "png"
for category, extensions in CATEGORIES.items():
    if ext in extensions:
        print(category)  # images`) + `
          <p>Your assignment has seven categories: documents, images, archives, executables, videos, audio, and <code>other</code>. The last one is the answer when nothing matches, including files with no extension.</p>`) +
        w3Panel('Return Early, but Not Too Early', '', `
          <p>A <code>return</code> ends the function at once. Inside a loop, that is what you want when you find a match. It is not what you want when the first category fails to match, because the rest have not been checked yet.</p>` +
          w3Code(`
for category, extensions in CATEGORIES.items():
    if ext in extensions:
        return category   # found it, stop here
return "other"            # after the loop: every category was checked`) + `
          <div class="hint-box"><strong>Watch the indentation.</strong> The last <code>return</code> lines up with <code>for</code>, not with <code>if</code>.</div>`) +
        w3Quiz(2, 'Rules Check: 2 Questions', [
          ['A file is named <code>zip</code>, with no dot. What does <code>"zip".split(".")[-1]</code> return?', ['An empty string', '<code>"zip"</code>, so the file would be sorted as an archive by mistake', 'It raises an IndexError', '<code>None</code>'], 1],
          ['The club starts saving <code>.heic</code> photos. With the dictionary design, what do you change?', ['The loop inside the function', 'Add an <code>elif</code> for heic', 'Rename the photos', 'Add <code>"heic"</code> to the images list'], 3],
        ]);
      },
      challenges: [{
        id: 'w3a2', title: 'Fix the Broken Sorter',
        security: {
          scenario: 'A teammate wrote <code>categorize_file()</code> for the evidence folder. It worked on the one file they tried. On the real folder it sorts files into the wrong place and then crashes.',
          task: 'Run it and read the error. Find and fix the <strong>three bugs</strong> in the function. Leave the dictionary and the test loop alone.',
          hint: 'Look at three things. Which piece of <code>archive.tar.gz</code> is number <code>[1]</code>, and is there a <code>[1]</code> in <code>README</code>? Does <code>"PDF"</code> equal <code>"pdf"</code>? And when does <code>return "other"</code> run: after all the categories, or after the first one?',
          starter: String.raw`CATEGORIES = {
    "documents": ["pdf", "docx", "txt"],
    "images": ["jpg", "png", "svg"],
    "archives": ["zip", "tar", "gz"],
    "executables": ["exe", "msi", "sh"],
}

# This function has three bugs. Find and fix them.
def categorize_file(filename):
    ext = filename.split(".")[1]
    for category, extensions in CATEGORIES.items():
        if ext in extensions:
            return category
        else:
            return "other"

for name in ["report.pdf", "UPPERCASE.PDF", "screenshot.PNG",
             "evidence.v2.zip", "installer.exe", "README"]:
    print(f"{name} -> {categorize_file(name)}")
`,
          solution: String.raw`from pathlib import Path

CATEGORIES = {
    "documents": ["pdf", "docx", "txt"],
    "images": ["jpg", "png", "svg"],
    "archives": ["zip", "tar", "gz"],
    "executables": ["exe", "msi", "sh"],
}

def categorize_file(filename):
    # Fixes 1 and 2: take the last extension (or none), in lowercase
    ext = Path(filename).suffix.lower().lstrip(".")
    for category, extensions in CATEGORIES.items():
        if ext in extensions:
            return category
    # Fix 3: only give up after every category was checked
    return "other"

for name in ["report.pdf", "UPPERCASE.PDF", "screenshot.PNG",
             "evidence.v2.zip", "installer.exe", "README"]:
    print(f"{name} -> {categorize_file(name)}")
`,
          expected: `report.pdf -> documents
UPPERCASE.PDF -> documents
screenshot.PNG -> images
evidence.v2.zip -> archives
installer.exe -> executables
README -> other`,
          tests: String.raw`assert "categorize_file" in globals(), "Keep the function name categorize_file."
def _try(name):
    try:
        return categorize_file(name)
    except IndexError:
        raise AssertionError(f"{name} still crashes. A name with no dot has no piece number [1].")
assert _try("notes.txt") == "documents", f"notes.txt should be documents, not {_try('notes.txt')!r}."
r = _try("setup.msi")
assert r != "other", "setup.msi comes back as 'other'. Your loop gives up after the first category. Move return \"other\" below the loop."
assert r == "executables", f"setup.msi should be executables, not {r!r}."
r = _try("DIAGRAM.SVG")
assert r == "images", f"DIAGRAM.SVG should be images, but you returned {r!r}. Make the extension lowercase."
r = _try("logs.2026.zip")
assert r == "archives", f"logs.2026.zip should be archives, but you returned {r!r}. Use the last piece of the name, not the second."
r = _try("noextension")
assert r == "other", f"A file with no extension should be 'other', not {r!r}."
r = _try("weird.FILE")
assert r == "other", f"An unknown extension should be 'other', not {r!r}."
`,
        },
        everyday: {
          scenario: 'Last year\'s club secretary wrote <code>categorize_file()</code> for the shared folder. It worked on the one file they tried. On the real folder it sorts files into the wrong place and then crashes.',
          task: 'Run it and read the error. Find and fix the <strong>three bugs</strong> in the function. Leave the dictionary and the test loop alone.',
          hint: 'Look at three things. Which piece of <code>roster.final.zip</code> is number <code>[1]</code>, and is there a <code>[1]</code> in <code>sponsors</code>? Does <code>"PDF"</code> equal <code>"pdf"</code>? And when does <code>return "other"</code> run: after all the categories, or after the first one?',
          starter: String.raw`CATEGORIES = {
    "documents": ["pdf", "docx", "txt"],
    "images": ["jpg", "png", "svg"],
    "archives": ["zip", "tar", "gz"],
    "audio": ["mp3", "wav", "ogg"],
}

# This function has three bugs. Find and fix them.
def categorize_file(filename):
    ext = filename.split(".")[1]
    for category, extensions in CATEGORIES.items():
        if ext in extensions:
            return category
        else:
            return "other"

for name in ["season_schedule.pdf", "TRYOUT_FLYER.PDF", "GOALIE.PNG",
             "roster.final.zip", "warmup_song.mp3", "sponsors"]:
    print(f"{name} -> {categorize_file(name)}")
`,
          solution: String.raw`from pathlib import Path

CATEGORIES = {
    "documents": ["pdf", "docx", "txt"],
    "images": ["jpg", "png", "svg"],
    "archives": ["zip", "tar", "gz"],
    "audio": ["mp3", "wav", "ogg"],
}

def categorize_file(filename):
    # Fixes 1 and 2: take the last extension (or none), in lowercase
    ext = Path(filename).suffix.lower().lstrip(".")
    for category, extensions in CATEGORIES.items():
        if ext in extensions:
            return category
    # Fix 3: only give up after every category was checked
    return "other"

for name in ["season_schedule.pdf", "TRYOUT_FLYER.PDF", "GOALIE.PNG",
             "roster.final.zip", "warmup_song.mp3", "sponsors"]:
    print(f"{name} -> {categorize_file(name)}")
`,
          expected: `season_schedule.pdf -> documents
TRYOUT_FLYER.PDF -> documents
GOALIE.PNG -> images
roster.final.zip -> archives
warmup_song.mp3 -> audio
sponsors -> other`,
          tests: String.raw`assert "categorize_file" in globals(), "Keep the function name categorize_file."
def _try(name):
    try:
        return categorize_file(name)
    except IndexError:
        raise AssertionError(f"{name} still crashes. A name with no dot has no piece number [1].")
assert _try("roster.txt") == "documents", f"roster.txt should be documents, not {_try('roster.txt')!r}."
r = _try("anthem.wav")
assert r != "other", "anthem.wav comes back as 'other'. Your loop gives up after the first category. Move return \"other\" below the loop."
assert r == "audio", f"anthem.wav should be audio, not {r!r}."
r = _try("CLUB_LOGO.SVG")
assert r == "images", f"CLUB_LOGO.SVG should be images, but you returned {r!r}. Make the extension lowercase."
r = _try("photos.2026.zip")
assert r == "archives", f"photos.2026.zip should be archives, but you returned {r!r}. Use the last piece of the name, not the second."
r = _try("volunteers")
assert r == "other", f"A file with no extension should be 'other', not {r!r}."
r = _try("tournament.BRACKET")
assert r == "other", f"An unknown extension should be 'other', not {r!r}."
`,
        },
      }],
    },

    // ===================================================
    // MISSION 03: SAFE MOVES (PART A)
    // ===================================================
    {
      key: 'SHUTIL', label: 'MOVE', part: 'A', quizTotal: 3,
      briefing: 'Rules confirmed. Mission 03 moves real files. A move can silently replace a file that already has that name, so check before you move. Never overwrite evidence.',
      render: function () {
        return w3Panel('shutil: High-Level File Operations', 'blue', `
          <p>shutil copies, moves, and archives files. Your organizer needs <code>move()</code>. The other three are worth knowing, because one of them matters a lot when files are evidence.</p>`) +
        w3Panel('Review All Four Components', '', w3Cards('SHUTIL', [
          ['shutil.move()', '<p>Moves or renames a file. This is the one your organizer uses.</p>' + w3Code(`
import shutil
shutil.move("notes.txt", "documents/notes.txt")`)],
          ['shutil.copy()', '<p>Copies the content and permissions. The copy gets a <strong>new</strong> modified time.</p>' + w3Code(`
shutil.copy("auth.log", "backup/")`)],
          ['shutil.copy2()', '<p>Does what <code>copy()</code> does and also tries to keep the original modified time. <strong>Use it for evidence</strong>, or for photos you want to keep in date order.</p>' + w3Code(`
shutil.copy2("capture.pcap", "backup/")`)],
          ['shutil.make_archive()', '<p>Packs a folder into a zip or tar file. It adds the extension for you.</p>' + w3Code(`
shutil.make_archive("case_backup", "zip", "evidence/")
# creates case_backup.zip`)],
        ])) +
        w3Panel('The Safe Move', 'red', `
          <p>Before each move, your organizer has two jobs: make sure the category folder exists, and make sure the name is free.</p>` +
          w3Code(`
folder.mkdir(exist_ok=True)         # no error if it is already there
destination = folder / source.name  # the / operator joins paths`) + `
          <p>When you give <code>shutil.move()</code> a full destination path and a file is already there, that file can be replaced without any warning. Your test folder has this trap on purpose: <code>notes.txt</code> (Security) or <code>roster.txt</code> (Everyday) already exists in <code>documents/</code>. Skip it and record a warning.</p>
          <p style="margin-top:12px;">Some moves fail for reasons you cannot check first, such as a locked file. Catch the error, record it, and go on to the next file:</p>` +
          w3Code(`
try:
    shutil.move(str(source), str(destination))
except OSError as error:   # PermissionError is a kind of OSError
    errors.append(f"{source.name}: {error}")`)) +
        w3Quiz(3, 'Safe Move Check: 3 Questions', [
          ['You need a copy of an evidence file that keeps its original modified time. Which function do you use?', ['<code>shutil.copy()</code>', '<code>shutil.move()</code>', '<code>shutil.copy2()</code>', '<code>shutil.make_archive()</code>'], 2],
          ['What does <code>exist_ok=True</code> do in <code>mkdir()</code>?', ['Avoids an error when the folder already exists', 'Empties the folder if it already exists', 'Checks that the disk has room', 'Allows files to be overwritten'], 0],
          ['One file out of 200 is locked, and moving it raises PermissionError. What should the organizer do?', ['Stop, so nothing else goes wrong', 'Ignore it and say nothing', 'Delete the locked file', 'Record the error and carry on with the other files'], 3],
        ], 'SHUTIL');
      },
      challenges: [{
        id: 'w3a3', title: 'Move Without Overwriting',
        security: {
          scenario: 'The case folder has an old <code>notes.txt</code> already filed under <code>documents</code>, and a new one waiting outside. Losing the old one would mean losing evidence. (These are real files, on a small disk inside your browser.)',
          task: 'Finish <code>safe_move(source, folder)</code>. Create the folder if needed. If the name is already taken, leave both files alone and return <code>"skipped"</code>. Otherwise move the file and return <code>"moved"</code>.',
          hint: 'Four steps: <code>folder.mkdir(exist_ok=True)</code>, then <code>destination = folder / source.name</code>, then <code>if destination.exists():</code> return <code>"skipped"</code>, then <code>shutil.move(str(source), str(destination))</code> and return <code>"moved"</code>.',
          starter: String.raw`from pathlib import Path
import shutil

# --- Setup: a small practice folder. Leave this part alone. ---
base = Path("practice_case")
shutil.rmtree(base, ignore_errors=True)
(base / "documents").mkdir(parents=True)
(base / "documents" / "notes.txt").write_text("OLD notes")
(base / "notes.txt").write_text("NEW notes")
(base / "report.pdf").write_text("report")
(base / "photo.jpg").write_text("photo")

def safe_move(source, folder):
    """Move source into folder. Return "moved", or "skipped" if the name is taken."""
    # 1. Create the folder if it is not there
    # 2. Build the destination path
    # 3. Is the destination already there? Return "skipped"
    # 4. Move the file and return "moved"

print("notes.txt:", safe_move(base / "notes.txt", base / "documents"))
print("report.pdf:", safe_move(base / "report.pdf", base / "documents"))
print("photo.jpg:", safe_move(base / "photo.jpg", base / "images"))
print("In documents:", (base / "documents" / "notes.txt").read_text())
`,
          solution: String.raw`from pathlib import Path
import shutil

# --- Setup: a small practice folder. Leave this part alone. ---
base = Path("practice_case")
shutil.rmtree(base, ignore_errors=True)
(base / "documents").mkdir(parents=True)
(base / "documents" / "notes.txt").write_text("OLD notes")
(base / "notes.txt").write_text("NEW notes")
(base / "report.pdf").write_text("report")
(base / "photo.jpg").write_text("photo")

def safe_move(source, folder):
    """Move source into folder. Return "moved", or "skipped" if the name is taken."""
    folder.mkdir(exist_ok=True)
    destination = folder / source.name
    if destination.exists():
        return "skipped"
    shutil.move(str(source), str(destination))
    return "moved"

print("notes.txt:", safe_move(base / "notes.txt", base / "documents"))
print("report.pdf:", safe_move(base / "report.pdf", base / "documents"))
print("photo.jpg:", safe_move(base / "photo.jpg", base / "images"))
print("In documents:", (base / "documents" / "notes.txt").read_text())
`,
          expected: `notes.txt: skipped
report.pdf: moved
photo.jpg: moved
In documents: OLD notes`,
          tests: String.raw`from pathlib import Path as _P
import shutil as _sh
_b = _P("check_a3")
_sh.rmtree(_b, ignore_errors=True)
_b.mkdir()
(_b / "setup.exe").write_text("first")
r = safe_move(_b / "setup.exe", _b / "executables")
assert r is not None, "safe_move() returns nothing yet. Return \"moved\" or \"skipped\"."
assert (_b / "executables").is_dir(), "The folder was not created. Call folder.mkdir(exist_ok=True) first."
assert (_b / "executables" / "setup.exe").exists(), "You returned a result, but the file is not in the folder. Did you call shutil.move()?"
assert not (_b / "setup.exe").exists(), "The original is still there. Use shutil.move(), not a copy."
assert r == "moved", f"After a successful move, return \"moved\". You returned {r!r}."
(_b / "setup.exe").write_text("second")
r = safe_move(_b / "setup.exe", _b / "executables")
assert (_b / "executables" / "setup.exe").read_text() == "first", "You overwrote a file that was already there. Check destination.exists() before you move."
assert (_b / "setup.exe").exists(), "When the name is taken, leave the original file where it is."
assert r == "skipped", f"When the name is taken, return \"skipped\". You returned {r!r}."
`,
        },
        everyday: {
          scenario: 'The club folder has an old <code>roster.txt</code> already filed under <code>documents</code>, and a new one waiting outside. Nobody has checked which one is right, so neither may be lost. (These are real files, on a small disk inside your browser.)',
          task: 'Finish <code>safe_move(source, folder)</code>. Create the folder if needed. If the name is already taken, leave both files alone and return <code>"skipped"</code>. Otherwise move the file and return <code>"moved"</code>.',
          hint: 'Four steps: <code>folder.mkdir(exist_ok=True)</code>, then <code>destination = folder / source.name</code>, then <code>if destination.exists():</code> return <code>"skipped"</code>, then <code>shutil.move(str(source), str(destination))</code> and return <code>"moved"</code>.',
          starter: String.raw`from pathlib import Path
import shutil

# --- Setup: a small practice folder. Leave this part alone. ---
base = Path("practice_club")
shutil.rmtree(base, ignore_errors=True)
(base / "documents").mkdir(parents=True)
(base / "documents" / "roster.txt").write_text("OLD roster")
(base / "roster.txt").write_text("NEW roster")
(base / "season_schedule.pdf").write_text("schedule")
(base / "team_photo.jpg").write_text("photo")

def safe_move(source, folder):
    """Move source into folder. Return "moved", or "skipped" if the name is taken."""
    # 1. Create the folder if it is not there
    # 2. Build the destination path
    # 3. Is the destination already there? Return "skipped"
    # 4. Move the file and return "moved"

print("roster.txt:", safe_move(base / "roster.txt", base / "documents"))
print("season_schedule.pdf:", safe_move(base / "season_schedule.pdf", base / "documents"))
print("team_photo.jpg:", safe_move(base / "team_photo.jpg", base / "images"))
print("In documents:", (base / "documents" / "roster.txt").read_text())
`,
          solution: String.raw`from pathlib import Path
import shutil

# --- Setup: a small practice folder. Leave this part alone. ---
base = Path("practice_club")
shutil.rmtree(base, ignore_errors=True)
(base / "documents").mkdir(parents=True)
(base / "documents" / "roster.txt").write_text("OLD roster")
(base / "roster.txt").write_text("NEW roster")
(base / "season_schedule.pdf").write_text("schedule")
(base / "team_photo.jpg").write_text("photo")

def safe_move(source, folder):
    """Move source into folder. Return "moved", or "skipped" if the name is taken."""
    folder.mkdir(exist_ok=True)
    destination = folder / source.name
    if destination.exists():
        return "skipped"
    shutil.move(str(source), str(destination))
    return "moved"

print("roster.txt:", safe_move(base / "roster.txt", base / "documents"))
print("season_schedule.pdf:", safe_move(base / "season_schedule.pdf", base / "documents"))
print("team_photo.jpg:", safe_move(base / "team_photo.jpg", base / "images"))
print("In documents:", (base / "documents" / "roster.txt").read_text())
`,
          expected: `roster.txt: skipped
season_schedule.pdf: moved
team_photo.jpg: moved
In documents: OLD roster`,
          tests: String.raw`from pathlib import Path as _P
import shutil as _sh
_b = _P("check_a3")
_sh.rmtree(_b, ignore_errors=True)
_b.mkdir()
(_b / "warmup_song.mp3").write_text("first")
r = safe_move(_b / "warmup_song.mp3", _b / "audio")
assert r is not None, "safe_move() returns nothing yet. Return \"moved\" or \"skipped\"."
assert (_b / "audio").is_dir(), "The folder was not created. Call folder.mkdir(exist_ok=True) first."
assert (_b / "audio" / "warmup_song.mp3").exists(), "You returned a result, but the file is not in the folder. Did you call shutil.move()?"
assert not (_b / "warmup_song.mp3").exists(), "The original is still there. Use shutil.move(), not a copy."
assert r == "moved", f"After a successful move, return \"moved\". You returned {r!r}."
(_b / "warmup_song.mp3").write_text("second")
r = safe_move(_b / "warmup_song.mp3", _b / "audio")
assert (_b / "audio" / "warmup_song.mp3").read_text() == "first", "You overwrote a file that was already there. Check destination.exists() before you move."
assert (_b / "warmup_song.mp3").exists(), "When the name is taken, leave the original file where it is."
assert r == "skipped", f"When the name is taken, return \"skipped\". You returned {r!r}."
`,
        },
      }],
    },

    // ===================================================
    // MISSION 04: TWO REPORTS (PART A)
    // ===================================================
    {
      key: 'REPORTS', label: 'REPORTS', part: 'A', quizTotal: 2,
      briefing: 'Safe moves confirmed. Mission 04 is reporting. Programs read JSON. People read text. Same numbers, two formats, and no crash when the folder is empty.',
      render: function () {
        return w3Panel('One Set of Numbers, Two Reports', 'blue', `
          <p>Your organizer collects its results in one dictionary, then hands that dictionary to two functions. One writes JSON for programs. One writes text for people. Neither one counts anything, so the two reports cannot disagree.</p>` +
          w3Code(`
import json
from datetime import datetime

report = {
    "timestamp": datetime.now().isoformat(),
    "source_directory": "test_downloads",
    "total_files": 18,
    "categories": {"documents": 2, "images": 3},
    "warnings": ["Skipped directory: old_stuff"],
}
with open("organization_report.json", "w") as f:
    json.dump(report, f, indent=4)`) + `
          <p>Let <code>json.dump()</code> do the writing. JSON built by hand breaks on the first missing comma. The Part A and Part B reports in both tracks work this way; only the names and numbers change.</p>`) +
        w3Panel('f-string Formatting for the Text Report', '', `
          <table>
            <tr><th>Write this</th><th>Get this</th><th>Use it for</th></tr>
            <tr><td><code>f"{11.111:.1f}%"</code></td><td>11.1%</td><td>One decimal place</td></tr>
            <tr><td><code>f"{'IMAGES:':13}|"</code></td><td><code style="white-space:pre;">IMAGES:      |</code></td><td>Pad text to 13 characters</td></tr>
            <tr><td><code>f"{3:3}|"</code></td><td><code style="white-space:pre;">  3|</code></td><td>Line up numbers on the right</td></tr>
            <tr><td><code>f"{15247:,}"</code></td><td>15,247</td><td>Thousands separators</td></tr>
            <tr><td><code>"=" * 60</code></td><td>====...</td><td>Divider lines</td></tr>
          </table>
          <div class="danger-box"><strong>Empty folder:</strong> a percentage divides by the total. If the total is 0, Python raises ZeroDivisionError and there is no report at all. Check for 0 first.</div>`) +
        w3Quiz(4, 'Reports Check: 2 Questions', [
          ['Your test folder has 18 files. 17 are moved and 1 is skipped because the name is taken. When do you add 1 to a category count?', ['Before the move, for every file', 'After the move succeeds', 'Once per category folder created', 'When the report is written'], 1],
          ['Which line prints 5.5556 as <code>5.6%</code>?', ['<code>print(f"{5.5556:.1f}%")</code>', '<code>print(f"{5.5556:1}%")</code>', '<code>print(f"{5.5556:,}%")</code>', '<code>print("5.5556%.1f")</code>'], 0],
        ]);
      },
      challenges: [{
        id: 'w3a4', title: 'Report Lines That Add Up',
        security: {
          scenario: 'The sorted evidence folder needs a category breakdown for the shift report. Some nights the folder is empty, and the report still has to run.',
          task: 'Finish <code>category_line(name, count, total)</code>. It returns one line of text: the name in capitals with a colon, padded to 13 characters; the count, 3 wide; the word <code>files</code>; and the percentage with one decimal place. When <code>total</code> is 0, use 0.0%.',
          hint: 'Work out the percentage first: <code>percent = count / total * 100 if total else 0</code>. Then make the label: <code>label = name.upper() + ":"</code>. The f-string is <code>f"{label:13}{count:3} files ({percent:.1f}%)"</code>.',
          starter: String.raw`import json

counts = {"documents": 2, "images": 3, "executables": 1}
total_files = 8   # 6 moved, 2 skipped

def category_line(name, count, total):
    """Return one line of the category breakdown."""
    # Your code here
    return ""

print("CATEGORY BREAKDOWN")
for name, count in counts.items():
    print(category_line(name, count, total_files))

print()
print(json.dumps({"total_files": total_files, "categories": counts}, indent=4))
`,
          solution: String.raw`import json

counts = {"documents": 2, "images": 3, "executables": 1}
total_files = 8   # 6 moved, 2 skipped

def category_line(name, count, total):
    """Return one line of the category breakdown."""
    percent = count / total * 100 if total else 0
    label = name.upper() + ":"
    return f"{label:13}{count:3} files ({percent:.1f}%)"

print("CATEGORY BREAKDOWN")
for name, count in counts.items():
    print(category_line(name, count, total_files))

print()
print(json.dumps({"total_files": total_files, "categories": counts}, indent=4))
`,
          expected: `CATEGORY BREAKDOWN
DOCUMENTS:     2 files (25.0%)
IMAGES:        3 files (37.5%)
EXECUTABLES:   1 files (12.5%)

{
    "total_files": 8,
    "categories": {
        "documents": 2,
        "images": 3,
        "executables": 1
    }
}`,
          tests: String.raw`r = category_line("archives", 3, 18)
assert isinstance(r, str), "category_line() should return a string. Did you print the line where you need return?"
assert r, "category_line() returns an empty string. Build the line and return it."
assert "ARCHIVES:" in r, f"The name should be in capitals with a colon: ARCHIVES:. You returned {r!r}."
assert "16.7%" in r, f"3 of 18 files is 16.7%, with one decimal place. You returned {r!r}."
try:
    z = category_line("images", 0, 0)
except ZeroDivisionError:
    raise AssertionError("An empty folder crashes your report. Check for a total of 0 before you divide.")
assert "0.0%" in z, f"With a total of 0, show 0.0%. You returned {z!r}."
assert r == "ARCHIVES:      3 files (16.7%)", f"The numbers are right, but the spacing is not. Pad the label to 13 and the count to 3. You returned {r!r}."
r = category_line("other", 12, 48)
assert r == "OTHER:        12 files (25.0%)", f"A two-digit count should still line up. You returned {r!r}."
`,
        },
        everyday: {
          scenario: 'The hockey club board wants a category breakdown of the shared folder at each meeting. In the off-season the folder can be empty, and the report still has to run.',
          task: 'Finish <code>category_line(name, count, total)</code>. It returns one line of text: the name in capitals with a colon, padded to 13 characters; the count, 3 wide; the word <code>files</code>; and the percentage with one decimal place. When <code>total</code> is 0, use 0.0%.',
          hint: 'Work out the percentage first: <code>percent = count / total * 100 if total else 0</code>. Then make the label: <code>label = name.upper() + ":"</code>. The f-string is <code>f"{label:13}{count:3} files ({percent:.1f}%)"</code>.',
          starter: String.raw`import json

counts = {"images": 9, "videos": 4, "audio": 2}
total_files = 16   # 15 moved, 1 skipped

def category_line(name, count, total):
    """Return one line of the category breakdown."""
    # Your code here
    return ""

print("CATEGORY BREAKDOWN")
for name, count in counts.items():
    print(category_line(name, count, total_files))

print()
print(json.dumps({"total_files": total_files, "categories": counts}, indent=4))
`,
          solution: String.raw`import json

counts = {"images": 9, "videos": 4, "audio": 2}
total_files = 16   # 15 moved, 1 skipped

def category_line(name, count, total):
    """Return one line of the category breakdown."""
    percent = count / total * 100 if total else 0
    label = name.upper() + ":"
    return f"{label:13}{count:3} files ({percent:.1f}%)"

print("CATEGORY BREAKDOWN")
for name, count in counts.items():
    print(category_line(name, count, total_files))

print()
print(json.dumps({"total_files": total_files, "categories": counts}, indent=4))
`,
          expected: `CATEGORY BREAKDOWN
IMAGES:        9 files (56.2%)
VIDEOS:        4 files (25.0%)
AUDIO:         2 files (12.5%)

{
    "total_files": 16,
    "categories": {
        "images": 9,
        "videos": 4,
        "audio": 2
    }
}`,
          tests: String.raw`r = category_line("documents", 5, 18)
assert isinstance(r, str), "category_line() should return a string. Did you print the line where you need return?"
assert r, "category_line() returns an empty string. Build the line and return it."
assert "DOCUMENTS:" in r, f"The name should be in capitals with a colon: DOCUMENTS:. You returned {r!r}."
assert "27.8%" in r, f"5 of 18 files is 27.8%, with one decimal place. You returned {r!r}."
try:
    z = category_line("images", 0, 0)
except ZeroDivisionError:
    raise AssertionError("An empty folder crashes your report. Check for a total of 0 before you divide.")
assert "0.0%" in z, f"With a total of 0, show 0.0%. You returned {z!r}."
assert r == "DOCUMENTS:     5 files (27.8%)", f"The numbers are right, but the spacing is not. Pad the label to 13 and the count to 3. You returned {r!r}."
r = category_line("other", 12, 48)
assert r == "OTHER:        12 files (25.0%)", f"A two-digit count should still line up. You returned {r!r}."
`,
        },
      }],
    },

    // ===================================================
    // MISSION 05: PARSE A LINE (PART B)
    // ===================================================
    {
      key: 'PARSER', label: 'PARSER', part: 'B', quizTotal: 3,
      briefing: 'Part A confirmed. Commit your organizer. Part B starts here. Know the structure of a log line before you parse it, then write parse_log_line(), the core of your scanner.',
      render: function () {
        return w3Panel('Reading a Log Line', 'blue', `
          <p>A log is a text file with one event per line. The consistent format is what makes machine parsing possible: write one parser, and it handles every line in the file. Both tracks use the same shape, a date and a time followed by <code>key=value</code> pairs.</p>` +
          w3Text(`
Security   2026-11-25 08:30:12 event=LOGIN status=FAIL user=admin ip=198.51.100.45 method=SSH
Everyday   2026-12-08 07:30:12 event=ARRIVAL status=LATE route=12 stop=Hill_Rd method=GPS`) + `
          <table>
            <tr><th>Field</th><th>Security Track</th><th>Everyday Track</th></tr>
            <tr><td><code>status</code></td><td>SUCCESS or FAIL</td><td>ONTIME or LATE</td></tr>
            <tr><td>First field to count</td><td><code>user</code>: the account being targeted</td><td><code>route</code>: the bus route</td></tr>
            <tr><td>Second field to count</td><td><code>ip</code>: where the attempt came from</td><td><code>stop</code>: where the bus arrived</td></tr>
          </table>
          <p style="color:var(--text-dim); font-size:0.85em;">Real servers often use other layouts. On many Linux systems, SSH logins are in <code>/var/log/auth.log</code> with lines such as "Failed password for admin from 198.51.100.45". The parsing idea is the same.</p>`) +
        w3Panel('parse_log_line(): The Core Function', '', `
          <p>A log parser is a translation layer. Raw text goes in, structured data comes out. This function does exactly one thing: it takes a single line and returns a dictionary. It knows nothing about files, counting, or reports. That makes it easy to test, because you can call it with a string and look at the result.</p>` +
          w3Cards('PARSER', [
            ['1. Split on spaces', w3Code(`
parts = line.split()
# ["2026-11-25", "08:30:12",
#  "event=LOGIN", "status=FAIL", ...]`) + '<p style="font-size:0.85em;">With no argument, <code>split()</code> splits on any run of spaces and drops the newline at the end.</p>'],
            ['2. Rebuild the timestamp', w3Code(`
timestamp = parts[0] + " " + parts[1]
# "2026-11-25 08:30:12"`) + '<p style="font-size:0.85em;">The timestamp has a space in it, so <code>split()</code> cut it in two. Put it back together.</p>'],
            ['3. Slice off the pairs', w3Code(`
pairs = parts[2:]
# ["event=LOGIN", "status=FAIL", ...]`) + '<p style="font-size:0.85em;"><code>[2:]</code> means from position 2 to the end.</p>'],
            ['4. Split each pair', w3Code(`
for pair in pairs:
    key, value = pair.split("=", 1)
    data[key] = value`) + '<p style="font-size:0.85em;">The <code>1</code> means split only once, so a value with its own <code>=</code> stays whole.</p>'],
          ])) +
        w3Quiz(5, 'Parser Check: 3 Questions', [
          ['Why does the parser join <code>parts[0]</code> and <code>parts[1]</code>?', ['The first two pairs belong together', 'The date and the time were separated by the split', 'Dictionary keys need two words', 'It removes the newline'], 1],
          ['What does <code>"stop=Hill_Rd".split("=", 1)</code> return?', ['<code>{"stop": "Hill_Rd"}</code>', '<code>"Hill_Rd"</code>', '<code>("stop=", "Hill_Rd")</code>', '<code>["stop", "Hill_Rd"]</code>'], 3],
          ['Why should <code>parse_log_line()</code> not open the log file itself?', ['With one job, it can be tested with a plain string', 'Functions cannot open files', 'It would use too much memory', 'JSON requires it'], 0],
        ], 'PARSER');
      },
      challenges: [{
        id: 'w3b1', title: 'From Text to Dictionary',
        security: {
          scenario: 'You have one line from an authentication server. Turn it into data you can count.',
          task: 'Finish <code>parse_log_line(line)</code>. Return a dictionary with a <code>timestamp</code> key plus one key for every <code>key=value</code> pair on the line.',
          hint: 'Follow the four cards above. Make the dictionary first, <code>data = {"timestamp": parts[0] + " " + parts[1]}</code>, then loop over <code>parts[2:]</code> and add each pair. Return <code>data</code> after the loop.',
          starter: String.raw`def parse_log_line(line):
    """Turn one log line into a dictionary."""
    parts = line.split()
    data = {}
    # 1. Add the timestamp (the first two parts)
    # 2. Loop over the other parts, split each on "=", and add it to data
    return data

line = "2026-11-25 08:30:12 event=LOGIN status=FAIL user=admin ip=198.51.100.45 method=SSH"
for key, value in parse_log_line(line).items():
    print(f"{key}: {value}")
`,
          solution: String.raw`def parse_log_line(line):
    """Turn one log line into a dictionary."""
    parts = line.split()
    data = {"timestamp": parts[0] + " " + parts[1]}
    for pair in parts[2:]:
        key, value = pair.split("=", 1)
        data[key] = value
    return data

line = "2026-11-25 08:30:12 event=LOGIN status=FAIL user=admin ip=198.51.100.45 method=SSH"
for key, value in parse_log_line(line).items():
    print(f"{key}: {value}")
`,
          expected: `timestamp: 2026-11-25 08:30:12
event: LOGIN
status: FAIL
user: admin
ip: 198.51.100.45
method: SSH`,
          tests: String.raw`r = parse_log_line("2026-11-25 08:42:30 event=LOGIN status=SUCCESS user=alice ip=192.168.1.100 method=WEB port=443\n")
assert isinstance(r, dict), "parse_log_line() should return a dictionary. Check your return line."
assert r, "Your dictionary is still empty."
assert "timestamp" in r, "Add a timestamp key."
assert r["timestamp"] == "2026-11-25 08:42:30", f"The timestamp needs the date, a space, and the time. You have {r['timestamp']!r}."
assert "user" in r, "The pairs are missing. Loop over parts[2:] and split each one on '='."
assert r["user"] == "alice", f"user should be 'alice' for this line, but you have {r['user']!r}. Read the value from the line."
assert "port" in r, "This line has an extra pair, port=443, and it was lost. Loop over every pair, and return after the loop."
assert r == {"timestamp": "2026-11-25 08:42:30", "event": "LOGIN", "status": "SUCCESS", "user": "alice", "ip": "192.168.1.100", "method": "WEB", "port": "443"}, f"Close. Check the keys and values: {r}"
`,
        },
        everyday: {
          scenario: 'You have one line from the city transit arrival log. Turn it into data you can count.',
          task: 'Finish <code>parse_log_line(line)</code>. Return a dictionary with a <code>timestamp</code> key plus one key for every <code>key=value</code> pair on the line.',
          hint: 'Follow the four cards above. Make the dictionary first, <code>data = {"timestamp": parts[0] + " " + parts[1]}</code>, then loop over <code>parts[2:]</code> and add each pair. Return <code>data</code> after the loop.',
          starter: String.raw`def parse_log_line(line):
    """Turn one log line into a dictionary."""
    parts = line.split()
    data = {}
    # 1. Add the timestamp (the first two parts)
    # 2. Loop over the other parts, split each on "=", and add it to data
    return data

line = "2026-12-08 07:30:12 event=ARRIVAL status=LATE route=12 stop=Hill_Rd method=GPS"
for key, value in parse_log_line(line).items():
    print(f"{key}: {value}")
`,
          solution: String.raw`def parse_log_line(line):
    """Turn one log line into a dictionary."""
    parts = line.split()
    data = {"timestamp": parts[0] + " " + parts[1]}
    for pair in parts[2:]:
        key, value = pair.split("=", 1)
        data[key] = value
    return data

line = "2026-12-08 07:30:12 event=ARRIVAL status=LATE route=12 stop=Hill_Rd method=GPS"
for key, value in parse_log_line(line).items():
    print(f"{key}: {value}")
`,
          expected: `timestamp: 2026-12-08 07:30:12
event: ARRIVAL
status: LATE
route: 12
stop: Hill_Rd
method: GPS`,
          tests: String.raw`r = parse_log_line("2026-12-08 08:22:30 event=ARRIVAL status=ONTIME route=5 stop=Library method=DRIVER riders=14\n")
assert isinstance(r, dict), "parse_log_line() should return a dictionary. Check your return line."
assert r, "Your dictionary is still empty."
assert "timestamp" in r, "Add a timestamp key."
assert r["timestamp"] == "2026-12-08 08:22:30", f"The timestamp needs the date, a space, and the time. You have {r['timestamp']!r}."
assert "route" in r, "The pairs are missing. Loop over parts[2:] and split each one on '='."
assert r["route"] == "5", f"route should be '5' for this line, but you have {r['route']!r}. Read the value from the line and keep it as text."
assert "riders" in r, "This line has an extra pair, riders=14, and it was lost. Loop over every pair, and return after the loop."
assert r == {"timestamp": "2026-12-08 08:22:30", "event": "ARRIVAL", "status": "ONTIME", "route": "5", "stop": "Library", "method": "DRIVER", "riders": "14"}, f"Close. Check the keys and values: {r}"
`,
        },
      }],
    },

    // ===================================================
    // MISSION 06: BAD LINES (PART B)
    // ===================================================
    {
      key: 'BADLINES', label: 'BAD LINES', part: 'B', quizTotal: 3,
      briefing: 'Parser confirmed. Real logs are damaged: missing times, missing values, blank lines. A scanner that crashes on line 8 never sees line 9. Mission 06 makes yours survive.',
      render: function () {
        return w3Panel('Your Parser Works. Real Logs Do Not.', 'red', `
          <p>Logs get cut off, merged, and edited. The test log for your assignment has damaged lines on purpose. Decide what to do with each kind before you write the code.</p>
          <table>
            <tr><th>Problem</th><th>Security example</th><th>Everyday example</th><th>What to do</th></tr>
            <tr><td>Empty line</td><td></td><td></td><td>Skip it</td></tr>
            <tr><td>Pair with no <code>=</code></td><td><code>status</code></td><td><code>status</code></td><td>Skip that pair, keep the rest</td></tr>
            <tr><td>Empty or missing status</td><td><code>status= user=admin</code></td><td><code>status= route=12</code></td><td>Count a parse error</td></tr>
            <tr><td>Missing name</td><td>no <code>user</code> or <code>ip</code></td><td>no <code>route</code> or <code>stop</code></td><td>Use <code>UNKNOWN</code></td></tr>
            <tr><td>No timestamp</td><td>starts at <code>event=LOGIN</code></td><td>starts at <code>event=ARRIVAL</code></td><td>Warn, count a parse error</td></tr>
          </table>`) +
        w3Panel('Return None, Then Let the Caller Decide', '', `
          <p>Returning <code>None</code> for a line you cannot use is a design choice. The parser says "I got nothing from this one," and the loop decides whether to count it, print it, or move on.</p>` +
          w3Code(`
for number, line in enumerate(log_file, start=1):
    if not line.strip():
        continue                 # blank line, nothing to do
    data = parse_log_line(line)
    if data is None:
        print(f"Warning: line {number} skipped")
        parse_errors += 1
        continue
    # from here on, data is safe to use`) + `
          <p><code>enumerate()</code> adds a counter to any loop. With <code>start=1</code> the numbers match the line numbers in your editor, so a warning points straight at the bad line.</p>
          <p style="margin-top:12px;"><code>data.get("user", "UNKNOWN")</code> or <code>data.get("route", "UNKNOWN")</code> reads a key that may be missing. Square brackets would raise a KeyError. If the key is there but empty, as in <code>user=</code>, write <code>data.get("user") or "UNKNOWN"</code>.</p>`) +
        w3Panel('The Line With No Time', 'blue', `
          <p>Line 9 of both test logs has a date but no time:</p>` +
          w3Text(`
2026-11-25 event=LOGIN status=FAIL user=admin ip=198.51.100.45
2026-12-08 event=ARRIVAL status=LATE route=12 stop=Hill_Rd`) + `
          <p>A simple parser takes <code>event=...</code> as the time and still finds the status, so it counts the event. That gives 17 events and 3 parse errors. A stricter parser that checks for a real time gives 16 events and 4 parse errors. Both are accepted in the assignment. Say in your README which one you chose.</p>`) +
        w3Quiz(6, 'Bad Lines Check: 3 Questions', [
          ['What does <code>enumerate(lines, start=1)</code> give for the first line?', ['<code>(0, first_line)</code>', '<code>(first_line, 1)</code>', '<code>(1, first_line)</code>', 'Only the number 1'], 2],
          ['A line has <code>status route=12</code>, so <code>status</code> has no <code>=</code>. What happens at <code>key, value = pair.split("=")</code>?', ['<code>value</code> becomes an empty string', 'Python raises a ValueError, because there is only one piece to unpack', 'Python raises a KeyError', 'The pair is skipped automatically'], 1],
          ['Why put the number of parse errors in both reports?', ['Readers can judge how complete the numbers are', 'JSON needs at least five keys', 'It makes the failure rate higher', 'So the program can fix the lines later'], 0],
        ]);
      },
      challenges: [{
        id: 'w3b2', title: 'Fix the Fragile Parser',
        security: {
          scenario: 'This parser handles clean lines from the authentication server. It crashes on the first damaged one, and the rest of the attack goes unseen.',
          task: 'Repair <code>parse_log_line()</code>. (1) Return <code>None</code> for a line with fewer than two parts. (2) Skip any pair with no <code>=</code>. (3) Return <code>None</code> when the status is missing or empty. (4) When there is no <code>user</code>, set it to <code>"UNKNOWN"</code>. Leave the loop at the bottom alone.',
          hint: 'Add <code>if len(parts) &lt; 2: return None</code> before you touch <code>parts[0]</code>. In the loop, <code>if "=" not in pair: continue</code>. After the loop, <code>if not data.get("status"): return None</code> covers both missing and empty. Then <code>data.setdefault("user", "UNKNOWN")</code>.',
          starter: String.raw`# This parser only survives perfect lines. Repair it.
def parse_log_line(line):
    parts = line.split()
    data = {"timestamp": parts[0] + " " + parts[1]}
    for pair in parts[2:]:
        key, value = pair.split("=")
        data[key] = value
    return data

lines = [
    "2026-11-25 08:30:12 event=LOGIN status=FAIL user=admin ip=198.51.100.45",
    "2026-11-25 08:35:10 event=LOGIN status user=admin ip=198.51.100.45",
    "2026-11-25 08:56:00 event=LOGIN status= user=admin ip=198.51.100.45",
    "2026-11-25",
    "2026-11-25 08:57:00 event=LOGIN SSH status=FAIL ip=203.0.113.89",
]

for number, line in enumerate(lines, start=1):
    data = parse_log_line(line)
    if data is None:
        print(f"Line {number}: parse error")
    else:
        print(f"Line {number}: {data['status']} {data['user']}")
`,
          solution: String.raw`def parse_log_line(line):
    parts = line.split()
    if len(parts) < 2:
        return None              # no room for a date and a time
    data = {"timestamp": parts[0] + " " + parts[1]}
    for pair in parts[2:]:
        if "=" not in pair:
            continue             # skip this pair, keep the rest
        key, value = pair.split("=", 1)
        data[key] = value
    if not data.get("status"):
        return None              # missing or empty: cannot be counted
    data.setdefault("user", "UNKNOWN")
    return data

lines = [
    "2026-11-25 08:30:12 event=LOGIN status=FAIL user=admin ip=198.51.100.45",
    "2026-11-25 08:35:10 event=LOGIN status user=admin ip=198.51.100.45",
    "2026-11-25 08:56:00 event=LOGIN status= user=admin ip=198.51.100.45",
    "2026-11-25",
    "2026-11-25 08:57:00 event=LOGIN SSH status=FAIL ip=203.0.113.89",
]

for number, line in enumerate(lines, start=1):
    data = parse_log_line(line)
    if data is None:
        print(f"Line {number}: parse error")
    else:
        print(f"Line {number}: {data['status']} {data['user']}")
`,
          expected: `Line 1: FAIL admin
Line 2: parse error
Line 3: parse error
Line 4: parse error
Line 5: FAIL UNKNOWN`,
          tests: String.raw`def _try(text, why):
    try:
        return parse_log_line(text)
    except (IndexError, ValueError, KeyError) as e:
        raise AssertionError(f"{why} still crashes with {type(e).__name__}.")
assert _try("", "An empty line") is None, "An empty line should return None."
assert _try("corrupted", "A line with one word") is None, "A line with fewer than two parts should return None."
r = _try("2026-11-25 09:00:00 event=LOGIN junk status=SUCCESS user=bob ip=10.0.1.7", "A pair with no '='")
assert r is not None, "A pair with no '=' should be skipped, not the whole line. Use continue, not return."
assert r.get("user") == "bob" and r.get("ip") == "10.0.1.7", "The pairs after the bad one were lost. Use continue, not break."
assert _try("2026-11-25 09:00:00 event=LOGIN user=bob", "A line with no status") is None, "A line with no status should return None."
assert _try("2026-11-25 09:00:00 event=LOGIN status= user=bob", "An empty status") is None, "An empty status should return None too. Test the value, not only whether the key is there."
r = _try("2026-11-25 09:00:00 event=LOGIN status=FAIL ip=192.0.2.15", "A line with no user")
assert r is not None, "A missing user should not throw away the line. Use UNKNOWN."
assert r.get("user") == "UNKNOWN", f"A missing user should become 'UNKNOWN'. You have {r.get('user')!r}."
`,
        },
        everyday: {
          scenario: 'This parser handles clean lines from the bus arrival log. It crashes on the first damaged one, and the rest of the snowy morning goes uncounted.',
          task: 'Repair <code>parse_log_line()</code>. (1) Return <code>None</code> for a line with fewer than two parts. (2) Skip any pair with no <code>=</code>. (3) Return <code>None</code> when the status is missing or empty. (4) When there is no <code>route</code>, set it to <code>"UNKNOWN"</code>. Leave the loop at the bottom alone.',
          hint: 'Add <code>if len(parts) &lt; 2: return None</code> before you touch <code>parts[0]</code>. In the loop, <code>if "=" not in pair: continue</code>. After the loop, <code>if not data.get("status"): return None</code> covers both missing and empty. Then <code>data.setdefault("route", "UNKNOWN")</code>.',
          starter: String.raw`# This parser only survives perfect lines. Repair it.
def parse_log_line(line):
    parts = line.split()
    data = {"timestamp": parts[0] + " " + parts[1]}
    for pair in parts[2:]:
        key, value = pair.split("=")
        data[key] = value
    return data

lines = [
    "2026-12-08 07:30:12 event=ARRIVAL status=LATE route=12 stop=Hill_Rd",
    "2026-12-08 07:58:10 event=ARRIVAL status route=12 stop=Hill_Rd",
    "2026-12-08 09:16:00 event=ARRIVAL status= route=12 stop=Hill_Rd",
    "2026-12-08",
    "2026-12-08 09:20:00 event=ARRIVAL GPS status=LATE stop=College",
]

for number, line in enumerate(lines, start=1):
    data = parse_log_line(line)
    if data is None:
        print(f"Line {number}: parse error")
    else:
        print(f"Line {number}: {data['status']} {data['route']}")
`,
          solution: String.raw`def parse_log_line(line):
    parts = line.split()
    if len(parts) < 2:
        return None              # no room for a date and a time
    data = {"timestamp": parts[0] + " " + parts[1]}
    for pair in parts[2:]:
        if "=" not in pair:
            continue             # skip this pair, keep the rest
        key, value = pair.split("=", 1)
        data[key] = value
    if not data.get("status"):
        return None              # missing or empty: cannot be counted
    data.setdefault("route", "UNKNOWN")
    return data

lines = [
    "2026-12-08 07:30:12 event=ARRIVAL status=LATE route=12 stop=Hill_Rd",
    "2026-12-08 07:58:10 event=ARRIVAL status route=12 stop=Hill_Rd",
    "2026-12-08 09:16:00 event=ARRIVAL status= route=12 stop=Hill_Rd",
    "2026-12-08",
    "2026-12-08 09:20:00 event=ARRIVAL GPS status=LATE stop=College",
]

for number, line in enumerate(lines, start=1):
    data = parse_log_line(line)
    if data is None:
        print(f"Line {number}: parse error")
    else:
        print(f"Line {number}: {data['status']} {data['route']}")
`,
          expected: `Line 1: LATE 12
Line 2: parse error
Line 3: parse error
Line 4: parse error
Line 5: LATE UNKNOWN`,
          tests: String.raw`def _try(text, why):
    try:
        return parse_log_line(text)
    except (IndexError, ValueError, KeyError) as e:
        raise AssertionError(f"{why} still crashes with {type(e).__name__}.")
assert _try("", "An empty line") is None, "An empty line should return None."
assert _try("corrupted", "A line with one word") is None, "A line with fewer than two parts should return None."
r = _try("2026-12-08 09:30:00 event=ARRIVAL junk status=ONTIME route=5 stop=Library", "A pair with no '='")
assert r is not None, "A pair with no '=' should be skipped, not the whole line. Use continue, not return."
assert r.get("route") == "5" and r.get("stop") == "Library", "The pairs after the bad one were lost. Use continue, not break."
assert _try("2026-12-08 09:30:00 event=ARRIVAL route=5", "A line with no status") is None, "A line with no status should return None."
assert _try("2026-12-08 09:30:00 event=ARRIVAL status= route=5", "An empty status") is None, "An empty status should return None too. Test the value, not only whether the key is there."
r = _try("2026-12-08 09:30:00 event=ARRIVAL status=LATE stop=Mall", "A line with no route")
assert r is not None, "A missing route should not throw away the line. Use UNKNOWN."
assert r.get("route") == "UNKNOWN", f"A missing route should become 'UNKNOWN'. You have {r.get('route')!r}."
`,
        },
      }],
    },

    // ===================================================
    // MISSION 07: COUNTER (PART B)
    // ===================================================
    {
      key: 'COUNTER', label: 'COUNTER', part: 'B', quizTotal: 3,
      briefing: 'Your parser survives. Mission 07 is Counter: frequency analysis in one line. Who shows up most, and what does the pattern mean?',
      render: function () {
        return w3Panel('collections.Counter: Frequency Analysis', 'blue', `
          <p>Which addresses fail most often? Which accounts are being targeted? Which bus routes run late? The answer is always the same operation: count occurrences and sort by frequency. <code>collections.Counter</code> exists for exactly this. It is a dictionary that already knows how to count.</p>`) +
        w3Panel('Review All Four Components', '', w3Cards('COUNTER', [
          ['Counter basics', w3Code(`
from collections import Counter
users = ["admin", "root", "admin", "admin"]
c = Counter(users)
print(c["admin"])  # 3
print(c["bob"])    # 0, not a KeyError`) + '<p style="font-size:0.85em;">Everyday: <code>Counter(["12", "8", "12"])</code> counts routes in the same way.</p>'],
          ['Count as you go', w3Code(`
by_user = Counter()
for event in events:
    if event["status"] == "FAIL":
        by_user[event["user"]] += 1`) + '<p style="font-size:0.85em;">No need to check whether the key exists first. Everyday: test for <code>"LATE"</code> and count <code>event["route"]</code>.</p>'],
          ['most_common()', w3Code(`
c.most_common(2)
# [("admin", 3), ("root", 1)]`) + '<p style="font-size:0.85em;">You get a <strong>list of tuples</strong>, highest count first. If two counts are equal, the one seen first comes first.</p>'],
          ['Print a ranking', w3Code(`
top = c.most_common(5)
for i, (name, count) in enumerate(top, start=1):
    print(f"{i}. {name:18}{count}")`) + '<p style="font-size:0.85em;"><code>enumerate()</code> gives you the rank, and the tuple unpacks into a name and a count.</p>'],
        ])) +
        w3Panel('What the Counts Tell You', 'red', `
          <p>Counting is only half the job. The shape of the counts tells you what is going on, so your report needs both lists.</p>
          <table>
            <tr><th>Pattern</th><th>Security Track</th><th>Everyday Track</th></tr>
            <tr><td>A few, spread out</td><td>Normal noise: people mistype passwords</td><td>Normal day: a bus here and there runs late</td></tr>
            <tr><td>One source, one target</td><td>One IP against one account: a targeted brute force attack</td><td>One route at one stop: look at that stop, such as an unplowed hill</td></tr>
            <tr><td>One source, many targets</td><td>One IP against many accounts: scanning or password spraying</td><td>One stop, many routes: the problem is the stop, not the buses</td></tr>
            <tr><td>High overall rate</td><td>Far above the normal 2-5% failures</td><td>Far above the normal 10% late</td></tr>
          </table>`) +
        w3Quiz(7, 'Counter Check: 3 Questions', [
          ['You have <code>Counter({"10.0.0.1": 5, "192.168.1.1": 3})</code>. What does <code>.most_common(1)</code> return?', ['<code>{"10.0.0.1": 5}</code>', '<code>("10.0.0.1", 5)</code>', '<code>[("10.0.0.1", 5)]</code>', '<code>5</code>'], 2],
          ['A log has 20 usable events and 15 of them are bad (FAIL or LATE). What rate goes in the report?', ['75.0%', '15.0%', '25.0%', '133.3%'], 0],
          ['Your list of top names includes someone who never failed (or a route that was never late). What is the most likely cause?', ['<code>most_common()</code> sorted the wrong way', 'Counter counts everything twice', 'The log file is empty', 'You counted every event and forgot to filter by status'], 3],
        ], 'COUNTER');
      },
      challenges: [{
        id: 'w3b3', title: 'Rank the Top Results',
        security: {
          scenario: 'The log is parsed. Your manager has two questions: how bad is it, and which accounts are being targeted?',
          task: 'Finish two functions. <code>failure_rate(events)</code> returns the percentage of events with status FAIL, rounded to one decimal place, or <code>0.0</code> for an empty list. <code>top_failures(events, field, n)</code> counts only FAIL events by the given field and returns the top <code>n</code> as a list of tuples.',
          hint: 'For the rate, count the FAIL events, then <code>round(failed / len(events) * 100, 1)</code>, and check for an empty list first. For the ranking, start with <code>counts = Counter()</code>, loop over the events, and when the status is FAIL do <code>counts[event.get(field, "UNKNOWN")] += 1</code>. Return <code>counts.most_common(n)</code>.',
          starter: String.raw`from collections import Counter

events = [
    {"status": "SUCCESS", "user": "jsmith", "ip": "10.0.1.50"},
    {"status": "FAIL", "user": "admin", "ip": "198.51.100.45"},
    {"status": "FAIL", "user": "root", "ip": "198.51.100.45"},
    {"status": "FAIL", "user": "admin", "ip": "198.51.100.45"},
    {"status": "SUCCESS", "user": "alice", "ip": "192.168.1.100"},
    {"status": "FAIL", "user": "admin", "ip": "203.0.113.89"},
    {"status": "FAIL", "user": "test", "ip": "198.51.100.45"},
]

def failure_rate(events):
    """Return the percentage of FAIL events, to one decimal place."""
    # Your code here

def top_failures(events, field, n):
    """Count FAIL events by field. Return the top n as (value, count) tuples."""
    # Your code here
    return []

print(f"Failure rate: {failure_rate(events)}%")
print("Top accounts:")
for i, (name, count) in enumerate(top_failures(events, "user", 2), start=1):
    print(f"{i}. {name:18}{count}")
print("Top sources:")
for i, (name, count) in enumerate(top_failures(events, "ip", 2), start=1):
    print(f"{i}. {name:18}{count}")
`,
          solution: String.raw`from collections import Counter

events = [
    {"status": "SUCCESS", "user": "jsmith", "ip": "10.0.1.50"},
    {"status": "FAIL", "user": "admin", "ip": "198.51.100.45"},
    {"status": "FAIL", "user": "root", "ip": "198.51.100.45"},
    {"status": "FAIL", "user": "admin", "ip": "198.51.100.45"},
    {"status": "SUCCESS", "user": "alice", "ip": "192.168.1.100"},
    {"status": "FAIL", "user": "admin", "ip": "203.0.113.89"},
    {"status": "FAIL", "user": "test", "ip": "198.51.100.45"},
]

def failure_rate(events):
    """Return the percentage of FAIL events, to one decimal place."""
    if not events:
        return 0.0
    failed = 0
    for event in events:
        if event["status"] == "FAIL":
            failed += 1
    return round(failed / len(events) * 100, 1)

def top_failures(events, field, n):
    """Count FAIL events by field. Return the top n as (value, count) tuples."""
    counts = Counter()
    for event in events:
        if event["status"] == "FAIL":
            counts[event.get(field, "UNKNOWN")] += 1
    return counts.most_common(n)

print(f"Failure rate: {failure_rate(events)}%")
print("Top accounts:")
for i, (name, count) in enumerate(top_failures(events, "user", 2), start=1):
    print(f"{i}. {name:18}{count}")
print("Top sources:")
for i, (name, count) in enumerate(top_failures(events, "ip", 2), start=1):
    print(f"{i}. {name:18}{count}")
`,
          expected: `Failure rate: 71.4%
Top accounts:
1. admin             3
2. root              1
Top sources:
1. 198.51.100.45     4
2. 203.0.113.89      1`,
          tests: String.raw`_ev = [{"status": "FAIL", "user": "guest", "ip": "192.0.2.15"}, {"status": "SUCCESS", "user": "bob", "ip": "10.0.1.7"},
       {"status": "SUCCESS", "user": "bob", "ip": "10.0.1.7"}, {"status": "FAIL", "user": "root", "ip": "192.0.2.15"},
       {"status": "FAIL", "user": "root"}, {"status": "SUCCESS", "user": "bob", "ip": "10.0.1.7"}]
r = failure_rate(_ev)
assert r is not None, "failure_rate() returns nothing yet."
assert r != 0.5, "Multiply by 100 to turn the fraction into a percentage."
assert r == 50.0, f"3 of 6 events failed, so the rate is 50.0. You returned {r!r}."
r = failure_rate(_ev[:3])
assert r == 33.3, f"1 of 3 events failed. Round to one decimal place: 33.3. You returned {r!r}."
try:
    r = failure_rate([])
except ZeroDivisionError:
    raise AssertionError("An empty log crashes failure_rate(). Return 0.0 when there are no events.")
assert r == 0, f"An empty log should give 0.0. You returned {r!r}."
r = top_failures(_ev, "user", 5)
assert isinstance(r, list), "top_failures() should return the list from most_common(n)."
assert r, "top_failures() returns an empty list. Build a Counter and return counts.most_common(n)."
assert "bob" not in dict(r), "bob never failed, but bob is in your list. Count only events with status FAIL."
assert r == [("root", 2), ("guest", 1)], f"Expected [('root', 2), ('guest', 1)], but you returned {r}."
assert len(top_failures(_ev, "user", 1)) == 1, "Asking for the top 1 should return one result. Pass n to most_common()."
try:
    r = top_failures(_ev, "ip", 5)
except KeyError:
    raise AssertionError("One event has no ip, and your function crashes. Use event.get(field, 'UNKNOWN').")
assert dict(r) == {"192.0.2.15": 2, "UNKNOWN": 1}, f"Count by the field you are given, and use UNKNOWN when it is missing. You returned {r}."
`,
        },
        everyday: {
          scenario: 'The log is parsed. The transit manager has two questions: how bad was the morning, and which routes ran late most often?',
          task: 'Finish two functions. <code>late_rate(events)</code> returns the percentage of events with status LATE, rounded to one decimal place, or <code>0.0</code> for an empty list. <code>top_late(events, field, n)</code> counts only LATE events by the given field and returns the top <code>n</code> as a list of tuples.',
          hint: 'For the rate, count the LATE events, then <code>round(late / len(events) * 100, 1)</code>, and check for an empty list first. For the ranking, start with <code>counts = Counter()</code>, loop over the events, and when the status is LATE do <code>counts[event.get(field, "UNKNOWN")] += 1</code>. Return <code>counts.most_common(n)</code>.',
          starter: String.raw`from collections import Counter

events = [
    {"status": "ONTIME", "route": "5", "stop": "Library"},
    {"status": "LATE", "route": "12", "stop": "Hill_Rd"},
    {"status": "LATE", "route": "8", "stop": "Hill_Rd"},
    {"status": "LATE", "route": "12", "stop": "Hill_Rd"},
    {"status": "ONTIME", "route": "5", "stop": "Clinic"},
    {"status": "LATE", "route": "12", "stop": "College"},
    {"status": "LATE", "route": "21", "stop": "Hill_Rd"},
]

def late_rate(events):
    """Return the percentage of LATE events, to one decimal place."""
    # Your code here

def top_late(events, field, n):
    """Count LATE events by field. Return the top n as (value, count) tuples."""
    # Your code here
    return []

print(f"Late rate: {late_rate(events)}%")
print("Top routes:")
for i, (name, count) in enumerate(top_late(events, "route", 2), start=1):
    print(f"{i}. {name:18}{count}")
print("Top stops:")
for i, (name, count) in enumerate(top_late(events, "stop", 2), start=1):
    print(f"{i}. {name:18}{count}")
`,
          solution: String.raw`from collections import Counter

events = [
    {"status": "ONTIME", "route": "5", "stop": "Library"},
    {"status": "LATE", "route": "12", "stop": "Hill_Rd"},
    {"status": "LATE", "route": "8", "stop": "Hill_Rd"},
    {"status": "LATE", "route": "12", "stop": "Hill_Rd"},
    {"status": "ONTIME", "route": "5", "stop": "Clinic"},
    {"status": "LATE", "route": "12", "stop": "College"},
    {"status": "LATE", "route": "21", "stop": "Hill_Rd"},
]

def late_rate(events):
    """Return the percentage of LATE events, to one decimal place."""
    if not events:
        return 0.0
    late = 0
    for event in events:
        if event["status"] == "LATE":
            late += 1
    return round(late / len(events) * 100, 1)

def top_late(events, field, n):
    """Count LATE events by field. Return the top n as (value, count) tuples."""
    counts = Counter()
    for event in events:
        if event["status"] == "LATE":
            counts[event.get(field, "UNKNOWN")] += 1
    return counts.most_common(n)

print(f"Late rate: {late_rate(events)}%")
print("Top routes:")
for i, (name, count) in enumerate(top_late(events, "route", 2), start=1):
    print(f"{i}. {name:18}{count}")
print("Top stops:")
for i, (name, count) in enumerate(top_late(events, "stop", 2), start=1):
    print(f"{i}. {name:18}{count}")
`,
          expected: `Late rate: 71.4%
Top routes:
1. 12                3
2. 8                 1
Top stops:
1. Hill_Rd           4
2. College           1`,
          tests: String.raw`_ev = [{"status": "LATE", "route": "3", "stop": "Clinic"}, {"status": "ONTIME", "route": "5", "stop": "Library"},
       {"status": "ONTIME", "route": "5", "stop": "Library"}, {"status": "LATE", "route": "8", "stop": "Clinic"},
       {"status": "LATE", "route": "8"}, {"status": "ONTIME", "route": "5", "stop": "Library"}]
r = late_rate(_ev)
assert r is not None, "late_rate() returns nothing yet."
assert r != 0.5, "Multiply by 100 to turn the fraction into a percentage."
assert r == 50.0, f"3 of 6 buses were late, so the rate is 50.0. You returned {r!r}."
r = late_rate(_ev[:3])
assert r == 33.3, f"1 of 3 buses was late. Round to one decimal place: 33.3. You returned {r!r}."
try:
    r = late_rate([])
except ZeroDivisionError:
    raise AssertionError("An empty log crashes late_rate(). Return 0.0 when there are no events.")
assert r == 0, f"An empty log should give 0.0. You returned {r!r}."
r = top_late(_ev, "route", 5)
assert isinstance(r, list), "top_late() should return the list from most_common(n)."
assert r, "top_late() returns an empty list. Build a Counter and return counts.most_common(n)."
assert "5" not in dict(r), "Route 5 was never late, but it is in your list. Count only events with status LATE."
assert r == [("8", 2), ("3", 1)], f"Expected [('8', 2), ('3', 1)], but you returned {r}."
assert len(top_late(_ev, "route", 1)) == 1, "Asking for the top 1 should return one result. Pass n to most_common()."
try:
    r = top_late(_ev, "stop", 5)
except KeyError:
    raise AssertionError("One event has no stop, and your function crashes. Use event.get(field, 'UNKNOWN').")
assert dict(r) == {"Clinic": 2, "UNKNOWN": 1}, f"Count by the field you are given, and use UNKNOWN when it is missing. You returned {r}."
`,
        },
      }],
    },

    // ===================================================
    // MISSION 08: FINAL CHECK
    // ===================================================
    {
      key: 'FINAL', label: 'FINAL', part: 'A + B', quizTotal: 4,
      briefing: 'Counter confirmed. Final mission: four questions, then the submission checklist. Every item is a file or a link, not a plan.',
      render: function () {
        const item = function (t) { return '<li style="margin:6px 0 6px 20px;">' + t + '</li>'; };
        return w3Panel('Week 3 Debrief', '', `
          <p>The most important thing you practiced this week is not Python syntax. It is separating concerns: the parser knows nothing about files, the counter knows nothing about the log format, and the report knows nothing about how the data was collected. Each piece can be tested on its own and replaced on its own.</p>`) +
        w3Quiz(8, 'Final Check: 4 Questions', [
          ['Part A: your organizer finds <code>notes.txt</code> (or <code>roster.txt</code>) already in <code>documents/</code>. What should it do?', ['Replace the old file, because the new one is newer', 'Stop and exit', 'Leave both files alone and record a warning', 'Delete the new file'], 2],
          ['Part A: which file ends up in the <code>other</code> category?', ['<code>UPPERCASE.PDF</code>', '<code>README</code>', '<code>archive.tar.gz</code>', '<code>setup.msi</code>'], 1],
          ['Part B: which code reads the timestamp correctly after <code>parts = line.split()</code>?', ['<code>parts[0] + " " + parts[1]</code>', '<code>parts[0]</code>', '<code>parts["timestamp"]</code>', '<code>parts[2:]</code>'], 0],
          ['Part B: on the 20-line test log, your scanner reports 17 events, 13 bad ones (FAIL or LATE), and 3 parse errors. What rate goes in the report?', ['65.0%', '86.7%', '23.5%', '76.5%'], 3],
        ]) +
        w3Panel('What to Submit by Sunday, January 31, 11:59 pm Central', 'blue', `
          <p><strong>In your GitHub <code>week3/</code> folder</strong></p><ul>` +
          item('<code>README.md</code>: one page covering both parts, naming your track for each') +
          item('<code>part_a/</code>: <code>organizer.py</code>, <code>organization_report.json</code>, <code>organization_report.txt</code>. Make a fresh test folder before each run.') +
          item('<code>part_b/</code>, Security Track: <code>auth_scanner.py</code>, <code>auth_test.log</code>, <code>incident_report.json</code>, <code>incident_report.txt</code>') +
          item('<code>part_b/</code>, Everyday Track: <code>bus_scanner.py</code>, <code>bus_test.log</code>, <code>service_report.json</code>, <code>service_report.txt</code>') + `
          </ul><p style="margin-top:12px;"><strong>Before you commit</strong></p><ul>` +
          item('Part A counts on the test folder: 18 files, 17 organized, 2 warnings. Do not warn about your own category folders, such as <code>documents</code>.') +
          item('Part B counts on the 20-line log: 17 events, 13 bad, 3 parse errors, 76.5% (or 16, 12, 4, and 75.0% if you check for a real time)') +
          item('Neither tool crashes on the bad data, and both JSON files load with <code>json.load()</code>') +
          item('Functions have docstrings, and you can explain every line') + `
          </ul><p style="margin-top:12px;"><strong>In Brightspace</strong></p><ul>` +
          item('<code>CVNP2646_W3_LASTNAME_FIRSTNAME.pdf</code> with your name, GitHub link, video link, track for each part, and a 3-4 sentence reflection') +
          item('One video, 3-6 minutes, covering both parts. Voice only is fine. Check that the link opens for someone else.') +
          item('Quiz 3: 20 questions, 30-minute limit once you start. It closes at the due time. You may retake it until then, and your highest score counts. Your lowest weekly quiz is dropped. Questions use the Security Track names.') + '</ul>');
      },
    },
  ],
};
