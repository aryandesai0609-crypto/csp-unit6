CSP STUDY SITE - REBUILD KIT
============================
Live site: https://aryandesai0609-crypto.github.io/csp-unit6/
GitHub repo: https://github.com/aryandesai0609-crypto/csp-unit6

WHAT'S IN THIS FOLDER
---------------------
template.html  The whole website (design + all features). Has 3 placeholders that get filled in:
               __QDATA__ (questions), __LESSONS__ (Learn tab), __MISTAKES__ (Common Mistakes tab)
q1.js - q5.js  The 223 practice questions (you can add q6.js ... q9.js and they load automatically)
learn.js       The 11 Learn lessons
mistakes.js    The 24 Common Mistakes cards
build.js       Combines everything into index.html AND checks every answer key by running the code
index.html     The finished site (the exact file that's live right now)

OPTION A: JUST RE-PUBLISH THE SAME SITE (no coding)
---------------------------------------------------
1. Go to github.com and sign in (aryandesai0609-crypto).
2. Click + (top right) > New repository. Name it (e.g. csp-unit7), set it to Public, click Create repository.
3. On the new repo page, click "uploading an existing file", drag in index.html, then click Commit changes.
   (The file MUST be named index.html.)
4. Go to Settings > Pages (left sidebar). Under "Build and deployment": Source = Deploy from a branch,
   Branch = main, folder = / (root). Click Save.
5. Wait 1-2 minutes. The site will be at https://aryandesai0609-crypto.github.io/REPO-NAME/
   If you see a 404, wait a minute and refresh. Add ?v=1 to the end of the URL to skip old cached versions.

To UPDATE an existing site: open the repo > Add file > Upload files > drag in the new index.html >
Commit changes. It replaces the old one, and the live site updates in about 1 minute.

OPTION B: EDIT CONTENT AND REBUILD (for changes or a new unit)
--------------------------------------------------------------
One-time setup: install Node.js (LTS) from https://nodejs.org (click Next through the installer).

1. Unzip this kit into a folder (e.g. Documents\csp-site).
2. Edit the files (in Notepad or VS Code). Formats are below.
3. Open that folder, click the address bar, type  cmd  and press Enter. Then run:
       node build.js
4. It prints how many questions/lessons/traps were built and lists any answer key that looks wrong.
   "All checked answer keys are correct." means you're good.
   (Spacing-only warnings like "45" vs "4 5" are fine.)
5. Double-click index.html to test it locally, then upload it to GitHub (Option A, step 3 or "To UPDATE").

QUESTION FORMAT (q1.js - q9.js)
-------------------------------
Each file is:  Q.push( {question}, {question}, ... );

Code-output question (App Lab). The build RUNS the code and checks your answer:
{t:"lists", d:2, s:"js", out:1,
 c:`var a = [5, 10, 15];
console.log(a[1]);`,
 o:["10","5","15","undefined"], a:0,
 e:"Explanation shown after answering."}

AP pseudocode question. Add js: a JavaScript version so the build can check it.
Use G(list,i) to read, S(list,i,v) to set, INSERT/APPEND/REMOVE/LENGTH/DISPLAY like the AP sheet.
{t:"aplists", d:2, s:"ap", out:1,
 c:`list ← [8, 6, 4]
DISPLAY(list[1])`,
 js:`var list=[8,6,4]; DISPLAY(G(list,1));`,
 o:["8","6","Error","4"], a:0, e:"AP lists start at 1."}

Concept question (no code, not auto-checked):
{t:"concept", d:1, s:"txt", q:"A LIST is:", o:["An ordered collection of elements","..."], a:0, e:"..."}

Select-two question: add multi:1 and make a an array, e.g. a:[0,2]
Options that are code: add codeOpts:1 (write each option with \n for new lines)
"Which code works" auto-check: vo:{setup:`var list=[1,2];`, after:`console.log(list);`, expect:`[1,2,3]`}

Fields:
 t = topic: lists, aplists, while, for, repeat, trav, pattern, bugs, random, applab, concept, mixed
 d = difficulty 1-3 (stars)
 s = "js" (App Lab code), "ap" (AP pseudocode), "txt" (no code)
 q = prompt (optional for output questions, which get a default "What is displayed?")
 c = code shown in the question
 o = options (they get shuffled automatically, so don't write "A/B/C" in explanations)
 a = index of the correct option (0 = first option you wrote)
 e = explanation
 out:1 = output question (also enables type-the-output mode)
 nocheck:1 = skip the auto-check (use only when you verified it by hand, e.g. the answer is a count)

LESSON FORMAT (learn.js)
------------------------
Each lesson: {id, n, title, tag, topic, big, blocks:[...]}
Block types you can use:
 {type:"rules", items:["rule 1","rule 2"]}
 {type:"p", html:"any text/HTML"}
 {type:"code", lang:"js" or "ap", title:"optional", code:`...`}
 {type:"trace", title:"...", code:`App Lab code`, vars:["x","list","list[i]"], notes:{2:"note shown when line 3 runs"}}
     (the build automatically generates the step-by-step tracer; notes use 0-based line numbers)
 {type:"aptrace", title:"...", code:`AP code`, rows:[["step","state","note"], ...]}
 {type:"table", head:["col1","col2"], rows:[["a","b"]]}
 {type:"compare", left:{title,lang,code}, right:{title,lang,code}}
 {type:"warn", html:"...", mistake:"trapId"}     (links to a Common Mistakes card)
 {type:"check", q:"question", opts:["a","b","c","d"], a:0, e:"explanation"}
 {type:"listvis", title:"var x = [1,2]", items:[1,2], base:0}   (base 1 for AP)
 {type:"listlab"}   (the interactive List Lab)
 {type:"anatomy", code:`...`, parts:[["piece","what it does"]]}
 {type:"steps", items:[["Title","description"]]}

COMMON MISTAKES FORMAT (mistakes.js)
------------------------------------
{id:"swap", cat:"Lists", title:"...", think:"what people wrongly think", lang:"js",
 code:`...`, wrong:"answer people pick", right:"real answer", why:"...", rule:"...",
 qids:[3,4]}     <- question numbers (0 = first question across q1.js, q2.js, ...) for the Drill button

THINGS TO CHANGE FOR A NEW UNIT (in template.html)
--------------------------------------------------
 - <title> and the header "CSP Unit 6 Mastery"
 - const TOPICS = {...}  (topic names shown on the site; keys must match t: in questions)
 - Test date: search for  new Date(2026,11,1  (month is 0-based: 11 = December)
 - Home page text ("Unit 6: Lists, Loops & Traversals", "Where these questions come from")
 - VOCAB list and the flashcard DECKS (search "const VOCAB" and "const DECKS")
 - Sandbox examples (search "const SBEX")
 - quick('exam') sets how many questions per topic go into the Exam Simulation

NOTES
-----
 - Progress (stats, My Mistakes, flashcards) is saved in your browser (localStorage), per device/browser.
   A different URL (a new repo) starts with fresh progress.
 - The site is one self-contained file with no internet needed after it loads, so it also works offline
   if you double-click index.html.
 - Easiest way to make a new one: ask Aside "make a study site like csp-unit6 for unit X" and
   attach/mention this kit.


=== AP EDITION UPDATE (Nov 30) ===
New files: apl.js (AP pseudocode interpreter + robot grid + block renderer; build.js uses it to check AP answer keys by running the exact AP code shown), q6.js (AP robot grid + algorithms/flowcharts), q7.js (AP code tracing + data/simulation/testing).
New topics: aprobot, apalgo, aptrace, apdata. New tab: AP-Style Test (timer, flag/go back or LockDown no-back mode, AP Reference Sheet). Code Sandbox can run AP pseudocode with a robot grid.
Extra question fields (AP questions, ap:1, s:"ap"):
  grid:{r,c,bot:[row,col,"N|E|S|W"],goal:[row,col(,dir)],walls:[[r,c]],path:[[r,c],...]}  row 0 = top
  og:[[row,col,dir],...]  options drawn as robot end positions (use o:["(A)","(B)","(C)","(D)"], fixed:1)
  codeOpts:1 + grid  -> each option is run; correct = reaches the gray square
  <MISSING CODE> in c -> each option is substituted in and run
  cases:[{vars:{...},expect:"output"|"INFINITE"|"ERROR"}] -> correct = options that pass every case
  vars:{y:4} preset variables, fig:"<svg>" figure, pre:"shared passage", blk:1 show block view first, fixed:1 keep option order, nocheck:1 hand-checked
Run the build with: node build.js  (needs apl.js in the same folder)
