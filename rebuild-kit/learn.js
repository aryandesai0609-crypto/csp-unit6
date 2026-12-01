LESSONS = [
{id:"lists",n:1,title:"Lists: Index vs Element",tag:"Code Studio L1–L2",topic:"lists",
big:"A list stores many values under ONE name. Every value (element) sits at a numbered position (index). In App Lab, the first index is 0.",
blocks:[
{type:"rules",items:[
"<b>List</b> = an ordered collection of elements. <b>Element</b> = a value. <b>Index</b> = its position.",
"App Lab indexes start at <b>0</b>. The last index is <code>list.length - 1</code>.",
"<code>list.length</code> = HOW MANY elements there are (not the last index).",
"<code>list[i] = x</code> REPLACES a value. The length doesn't change.",
"Reading a missing index (like <code>list[list.length]</code>) gives <code>undefined</code> in App Lab."]},
{type:"listvis",title:"var scores = [90, 85, 72, 100];",items:[90,85,72,100],base:0},
{type:"table",head:["Code","Result","Why"],rows:[
["<code>scores[0]</code>","90","first element = index 0"],
["<code>scores.length</code>","4","4 elements"],
["<code>scores[scores.length - 1]</code>","100","last index = 4 - 1 = 3"],
["<code>scores[4]</code>","undefined","there is no index 4"],
["<code>scores[1] = 88</code>","[90, 88, 72, 100]","replaced; length still 4"]]},
{type:"trace",title:"Step through it",code:`var scores = [90, 85, 72];
var last = scores[scores.length - 1];
scores[1] = 88;
console.log(scores);
console.log(last + scores.length);`,vars:["scores","last","scores.length"],
notes:{1:"scores.length is 3, so this reads index 2",2:"replaces the 85; the length stays 3",4:"72 + 3 = 75 (both are numbers, so + ADDS)"}},
{type:"p",html:"<b>Data abstraction:</b> giving a collection of data one name (a list) without worrying about each individual value. It <b>manages complexity</b>: one list can replace 30 separate variables, a loop can process all of them, and the code works for ANY number of items."},
{type:"check",q:"var a = [7, 3, 9, 1]; What is a[a.length - 3]?",opts:["3","9","7","1"],a:0,e:"length is 4, and 4 − 3 = 1. a[1] = 3."},
{type:"check",q:"In [5, 0, 3], what is the element at index 1, and the index of the element 3?",opts:["0 and 2","5 and 3","0 and 3","5 and 2"],a:0,e:"Index = position, element = value. Index 1 holds 0, and the value 3 is at index 2."}
]},

{id:"change",n:2,title:"Changing Lists: append / insert / remove",tag:"Code Studio L2–L4",topic:"lists",
big:"Three functions change a list's SIZE. After insert or remove, every element after that spot shifts, so their indexes change.",
blocks:[
{type:"table",head:["Function","What it does","Example on [10, 20, 30]"],rows:[
["<code>appendItem(list, x)</code>","add x to the END (length +1)","appendItem(l, 99) → [10, 20, 30, 99]"],
["<code>insertItem(list, i, x)</code>","put x AT index i and shift the rest RIGHT (length +1)","insertItem(l, 1, 99) → [10, 99, 20, 30]"],
["<code>removeItem(list, i)</code>","delete index i and shift the rest LEFT (length −1)","removeItem(l, 1) → [10, 30]"]]},
{type:"listlab"},
{type:"trace",title:"Step through: redraw after EVERY line",code:`var nums = [4, 8, 15, 16];
removeItem(nums, 1);
insertItem(nums, 2, 42);
appendItem(nums, nums.length);
console.log(nums);`,vars:["nums","nums.length"],
notes:{1:"deletes the 8. 15 and 16 slide LEFT to indexes 1 and 2",2:"index 2 is now 16 (not 15!), so 42 goes before the 16",3:"the length is read RIGHT NOW (4), then 4 is appended"}},
{type:"warn",html:"<b>Two removes in a row at the same index delete two DIFFERENT original elements.</b> removeItem(a, 2) twice on [1,2,3,4,5] deletes the 3, then the 4 → [1,2,5].",mistake:"shift"},
{type:"warn",html:"<b>Swapping needs a temp variable.</b> <code>a[0] = a[2]; a[2] = a[0];</code> copies the same value into both spots. Correct: <code>var t = a[0]; a[0] = a[2]; a[2] = t;</code>",mistake:"swap"},
{type:"check",q:"a = [\"A\",\"B\",\"C\",\"D\"]; removeItem(a, 0); removeItem(a, 1); What is a?",opts:["[B, D]","[C, D]","[B, C]","[A, D]"],a:0,e:"After the first remove: [B, C, D]. Index 1 is now C, so removing it leaves [B, D]."},
{type:"check",q:"list = []; appendItem(list, list.length); appendItem(list, list.length); What is list?",opts:["[0, 1]","[1, 2]","[0, 0]","[1, 1]"],a:0,e:"The length is 0 at the first append, then 1 at the second."}
]},

{id:"ap",n:3,title:"AP Pseudocode Lists",tag:"AP Reference Sheet",topic:"aplists",
big:"The AP exam writes code in pseudocode. Same ideas, but lists START AT INDEX 1 and a bad index is an ERROR.",
blocks:[
{type:"listvis",title:"aList ← [90, 85, 72, 100]   (AP indexes)",items:[90,85,72,100],base:1},
{type:"table",head:["AP Pseudocode","Meaning","App Lab version"],rows:[
["<code>aList ← [1, 2, 3]</code>","make a list","<code>var aList = [1, 2, 3];</code>"],
["<code>aList[i]</code>","element at i (1 to LENGTH). Anything else is an <b>ERROR</b>","<code>aList[i - 1]</code>"],
["<code>LENGTH(aList)</code>","number of elements, which is also <b>the last index</b>","<code>aList.length</code>"],
["<code>APPEND(aList, x)</code>","add to the end","<code>appendItem</code>"],
["<code>INSERT(aList, i, x)</code>","put at i, shift right","<code>insertItem</code>"],
["<code>REMOVE(aList, i)</code>","delete at i, shift left","<code>removeItem</code>"],
["<code>aList ← bList</code>","aList gets a <b>COPY</b> of bList","(JS would share one list)"],
["<code>FOR EACH item IN aList</code>","item = each element in order (a COPY)","for loop + list[i]"],
["<code>DISPLAY(x)</code>","show x and a space","<code>console.log(x)</code>"],
["<code>a MOD b</code>","remainder","<code>a % b</code>"],
["<code>RANDOM(a, b)</code>","random integer from a to b, inclusive","<code>randomNumber(a, b)</code>"]]},
{type:"compare",left:{title:"App Lab",lang:"js",code:`var list = [8, 6, 4];
console.log(list[0]);            // 8
console.log(list[list.length]);  // undefined`},right:{title:"AP Pseudocode",lang:"ap",code:`list ← [8, 6, 4]
DISPLAY(list[1])             // 8
DISPLAY(list[LENGTH(list)])  // 4  (valid!)
DISPLAY(list[0])             // ERROR`}},
{type:"aptrace",title:"Trace it (AP)",code:`aList ← [10, 20, 30, 40]
INSERT(aList, 2, 5)
REMOVE(aList, LENGTH(aList))
DISPLAY(aList[2] + aList[3])`,rows:[["1","[10, 20, 30, 40]","LENGTH = 4"],["2","[10, 5, 20, 30, 40]","5 goes to the 2nd spot"],["3","[10, 5, 20, 30]","removes index 5 (the last one)"],["4","displays 25","aList[2] = 5, aList[3] = 20"]]},
{type:"warn",html:"<b>FOR EACH gives you a COPY.</b> <code>FOR EACH n IN nums { n ← n * 2 }</code> leaves nums unchanged. To change the list, use an index: <code>nums[i] ← nums[i] * 2</code>.",mistake:"foreach"},
{type:"warn",html:"<b>RETURN quits the whole procedure immediately.</b> A <code>RETURN(false)</code> in the ELSE inside a loop returns on the FIRST element. \"Not found\" goes AFTER the loop.",mistake:"return"},
{type:"check",q:"nums ← [1, 2, 3, 4]; REMOVE(nums, 1); REMOVE(nums, 1); DISPLAY(nums[1])",opts:["3","4","2","Error"],a:0,e:"Index 1 is the FIRST element in AP. [2,3,4], then [3,4], and nums[1] = 3."},
{type:"check",q:"aList ← [20, 40]; bList ← [10, 30]; aList ← bList; bList ← [5]; What is aList?",opts:["[10, 30]","[5]","[20, 40]","[10, 30, 5]"],a:0,e:"aList ← bList makes a COPY at that moment. Changing bList later doesn't affect aList."}
]},

{id:"while",n:4,title:"While Loops",tag:"Code Studio L5–L7",topic:"while",
big:"A while loop repeats its body as long as the condition is TRUE. The condition is checked only at the TOP, before each pass.",
blocks:[
{type:"anatomy",code:`while (x < 20) {
  x = x * 3;
}`,parts:[["condition","checked before EVERY pass. If it's false at the start, the body runs 0 times"],["body","runs once per pass"],["update","must eventually make the condition false, or you get an infinite loop"]]},
{type:"trace",title:"Step through: watch x overshoot 20",code:`var x = 1;
var steps = 0;
while (x < 20) {
  x = x * 3;
  steps++;
}
console.log(x + " after " + steps);`,vars:["x","steps","x < 20"],
notes:{2:"condition checked: is x < 20?",5:"the loop ended because x < 20 became false. Note x is 27, past 20"}},
{type:"rules",items:[
"Use while when you DON'T know how many repeats you need (roll until doubles, keep halving).",
"<b>Infinite loop</b> (Code.org definition): the ending condition will never evaluate to true.",
"The 5 ways to get an infinite loop: no update · the update sits inside an if that stops running · the update moves the wrong way · <code>!=</code> with a step that jumps over the target · looping to list.length while appending to that same list."]},
{type:"compare",left:{title:"Infinite: skips the target",lang:"js",code:`var c = 10;
while (c != 0) {
  c = c - 3;   // 10,7,4,1,-2,...
}`},right:{title:"Fixed",lang:"js",code:`var c = 10;
while (c > 0) {
  c = c - 3;   // stops at -2
}`}},
{type:"check",q:"var n = 1; var total = 0; while (total < 20) { total = total + n; n = n * 2; } What is n at the end?",opts:["32","16","31","64"],a:0,e:"total: 1, 3, 7, 15, 31 and n: 2, 4, 8, 16, 32. The question asks for n, not total."},
{type:"check",q:"var i = 5; while (i > 0) { i--; console.log(i); } What prints?",opts:["4 3 2 1 0","5 4 3 2 1","4 3 2 1","5 4 3 2 1 0"],a:0,e:"It decreases BEFORE printing. When i is 1 it becomes 0, prints 0, and then 0 > 0 is false."}
]},

{id:"for",n:5,title:"For Loops",tag:"Code Studio L6–L7",topic:"for",
big:"A for loop packs a counter, a condition, and an update into one line. It's perfect for counting and for walking through lists.",
blocks:[
{type:"anatomy",code:`for (var i = 0; i < 5; i++) {
  // body
}`,parts:[["var i = 0","runs ONCE at the start"],["i < 5","checked BEFORE every pass"],["i++","runs AFTER every pass, then the condition is checked again"]]},
{type:"trace",title:"Step through: count by 2s",code:`var total = 0;
for (var i = 1; i <= 7; i += 2) {
  total = total + i;
}
console.log(total + " " + i);`,vars:["i","total"],
notes:{1:"i = 1, 3, 5, 7 all pass i <= 7",3:"the loop ended when i became 9. With var, i still exists after the loop"}},
{type:"table",head:["Loop header","Values of i","Passes"],rows:[
["<code>for (var i = 0; i &lt; 5; i++)</code>","0 1 2 3 4","5"],
["<code>for (var i = 1; i &lt;= 5; i++)</code>","1 2 3 4 5","5"],
["<code>for (var i = 0; i &lt; 20; i += 3)</code>","0 3 6 9 12 15 18","7"],
["<code>for (var i = 10; i &gt; 0; i -= 3)</code>","10 7 4 1","4"],
["<code>for (var i = 1; i &lt; 50; i = i * 3)</code>","1 3 9 27","4"]]},
{type:"rules",items:[
"Count the passes by <b>writing out the values of i</b>. Don't guess.",
"<b>Nested loops</b>: the inner loop runs completely on EVERY outer pass. 3 × 4 = 12, unless the inner limit depends on i (then add them up: 1+2+3+4).",
"Never use the same variable (i) for both nested loops.",
"Changing i inside the body changes which values get visited."]},
{type:"trace",title:"Step through: nested loops",code:`var count = 0;
for (var i = 1; i <= 3; i++) {
  for (var j = 1; j <= i; j++) {
    count++;
  }
}
console.log(count);`,vars:["i","j","count"],notes:{2:"the inner limit depends on i: it runs 1, then 2, then 3 times",5:"1 + 2 + 3 = 6"}},
{type:"check",q:"for (var i = 0; i < 5; i++) { if (i == 2) { i = i + 2; } console.log(i); } What prints?",opts:["0 1 4","0 1 2 3 4","0 1 4 5","0 1 3 4"],a:0,e:"At i = 2 it jumps to 4 and prints 4. Then i++ makes 5, which ends the loop."},
{type:"check",q:"var s = \"\"; for (var i = 0; i < 4; i++) { if (i % 2 == 0) s = s + i; else s = i + s; } What is s?",opts:["\"3102\"","\"0123\"","\"1302\"","\"0213\""],a:0,e:"Even numbers go on the end and odd numbers on the front: 0 → 10 → 102 → 3102."}
]},

{id:"aploops",n:6,title:"AP Loops: REPEAT n TIMES & REPEAT UNTIL",tag:"Code Studio L7 AP levels",topic:"repeat",
big:"REPEAT n TIMES runs exactly n times. REPEAT UNTIL is the OPPOSITE of while: it stops when the condition becomes TRUE.",
blocks:[
{type:"compare",left:{title:"App Lab while",lang:"js",code:`// keeps going WHILE true
while (count < 3) {
  count++;
}`},right:{title:"AP REPEAT UNTIL",lang:"ap",code:`// keeps going UNTIL true
REPEAT UNTIL (count = 3)
{
   count ← count + 1
}`}},
{type:"rules",items:[
"Both check the condition FIRST. If REPEAT UNTIL's condition is already true, the body runs <b>0 times</b>.",
"To turn a while into REPEAT UNTIL, flip the condition: <code>while (x &lt; 10)</code> ≡ <code>REPEAT UNTIL (x ≥ 10)</code>.",
"REPEAT n TIMES has no counter variable. If you need an index, make one: <code>i ← 1</code> before and <code>i ← i + 1</code> inside."]},
{type:"aptrace",title:"Trace it (AP): the boundary trap",code:`count ← 10
REPEAT UNTIL (count < 4)
{
   count ← count - 3
   DISPLAY(count)
}`,rows:[["check","count = 10","10 < 4? no → run"],["pass 1","count = 7","DISPLAY 7"],["check","","7 < 4? no → run"],["pass 2","count = 4","DISPLAY 4"],["check","","4 < 4? NO → run again!"],["pass 3","count = 1","DISPLAY 1"],["check","","1 < 4? yes → stop"]]},
{type:"aptrace",title:"Trace it (AP): nested REPEAT",code:`x ← 0
REPEAT 3 TIMES
{
   REPEAT 4 TIMES
   {
      x ← x + 1
   }
   x ← x * 2
}`,rows:[["outer 1","(0 + 4) × 2","8"],["outer 2","(8 + 4) × 2","24"],["outer 3","(24 + 4) × 2","56"]]},
{type:"p",html:"<b>Robot questions:</b> track position AND direction separately. Write it down after every MOVE/ROTATE. ROTATE_LEFT only turns the robot, it doesn't move it."},
{type:"check",q:"n ← 5; REPEAT UNTIL (n > 3) { n ← n + 1 } DISPLAY(n)",opts:["5","6","4","Infinite loop"],a:0,e:"5 > 3 is already true, so the body never runs."},
{type:"check",q:"x ← 1; REPEAT UNTIL (x = 10) { x ← x + 2 } What happens?",opts:["Infinite loop","Displays 10","Displays 11","Never runs"],a:0,e:"x is always odd, so it never equals 10."}
]},

{id:"trav",n:7,title:"Traversals",tag:"Code Studio L9–L10",topic:"trav",
big:"A traversal is the process of accessing each item in a list one at a time. In App Lab, that's a for loop from 0 to length − 1.",
blocks:[
{type:"code",lang:"js",code:`for (var i = 0; i < list.length; i++) {
  // list[i] = the ELEMENT, i = the INDEX
}`},
{type:"rules",items:[
"<b>Complete traversal</b> visits every element. <b>Partial traversal</b> skips some (starts at 1, stops at length − 1, steps by 2, stops early).",
"<code>i &lt; list.length</code> and <code>i &lt;= list.length - 1</code> are the same. <code>i &lt;= list.length</code> goes one too far (undefined).",
"Ask yourself: does the code test <code>i</code> (the position) or <code>list[i]</code> (the value)?",
"AP version: <code>FOR EACH item IN list</code> visits every element first to last."]},
{type:"trace",title:"Step through: count hot days",code:`var temps = [68, 75, 81, 70];
var hot = 0;
for (var i = 0; i < temps.length; i++) {
  if (temps[i] > 72) {
    hot++;
  }
}
console.log(hot);`,vars:["i","temps[i]","hot"],notes:{2:"i is the index; temps[i] is the value being checked",3:"is the VALUE above 72?"}},
{type:"trace",title:"Step through: the removal bug (watch the 4 get skipped)",code:`var nums = [2, 4, 4, 5, 6];
for (var i = 0; i < nums.length; i++) {
  if (nums[i] % 2 == 0) {
    removeItem(nums, i);
  }
}
console.log(nums);`,vars:["i","nums","nums[i]"],notes:{3:"after removing, the next item slides INTO index i, but i++ moves past it"}},
{type:"warn",html:"<b>Removing while going forward skips items.</b> Fix: loop BACKWARD (<code>for (var i = list.length - 1; i &gt;= 0; i--)</code>) or only do <code>i++</code> when you didn't remove.",mistake:"removefwd"},
{type:"check",q:"for (var i = 0; i < nums.length; i++) { if (i % 2 == 0) appendItem(evens, nums[i]); } with nums = [1,2,3,4,5,6]. What is evens?",opts:["[1, 3, 5]","[2, 4, 6]","[0, 2, 4]","[1, 2, 3]"],a:0,e:"The test is on the INDEX i. Indexes 0, 2, 4 hold 1, 3, 5."},
{type:"check",q:"Which is a PARTIAL traversal?",opts:["for (var i = 1; i < list.length; i++)","for (var i = 0; i < list.length; i++)","for (var i = list.length - 1; i >= 0; i--)","FOR EACH x IN list"],a:0,e:"Starting at 1 skips index 0. Going backward still visits everything."}
]},

{id:"patterns",n:8,title:"Filter, Map, Reduce",tag:"Code Studio L10–L12",topic:"pattern",
big:"Almost every traversal question is one of 3 patterns. Spot the pattern, then check how it's set up.",
blocks:[
{type:"table",head:["Pattern","Goal","Result","Tell-tale code"],rows:[
["<b>Filter</b>","keep the items that pass a test","a NEW, maybe shorter list","<code>var out = [];</code> + <code>if (…) appendItem(out, …)</code>"],
["<b>Map</b>","change EVERY item","the same list, same length","<code>list[i] = list[i] * 2;</code>"],
["<b>Reduce</b>","combine everything into ONE value","a number or string","<code>sum = sum + list[i];</code>, count, min, max"]]},
{type:"code",lang:"js",title:"Reduce templates (memorize where each one STARTS)",code:`var sum = 0;           // sum starts at 0
var count = 0;         // count starts at 0
var max = list[0];     // min/max start at the FIRST ELEMENT
var best = 0;          // index of the max starts at index 0
for (var i = 0; i < list.length; i++) {
  sum = sum + list[i];
  if (list[i] > 80) { count++; }
  if (list[i] > max) { max = list[i]; }
  if (list[i] > list[best]) { best = i; }
}
var avg = sum / list.length;   // average AFTER the loop`},
{type:"trace",title:"Step through: filter with parallel lists",code:`var names = ["Ava", "Ben", "Cy"];
var ages = [17, 15, 18];
var adults = [];
for (var i = 0; i < ages.length; i++) {
  if (ages[i] >= 17) {
    appendItem(adults, names[i]);
  }
}
console.log(adults);`,vars:["i","ages[i]","names[i]","adults"],notes:{4:"test one list...",5:"...and add from the OTHER list at the SAME index"}},
{type:"warn",html:"<b>min = 0 or max = 0 is a bug.</b> For positive numbers nothing is less than 0, so the min stays 0. For all-negative lists, max stays 0. Start with <code>list[0]</code>.",mistake:"minzero"},
{type:"warn",html:"<b>Ties:</b> with <code>&gt;=</code> the LAST tie wins, and with <code>&gt;</code> the FIRST one wins. A find loop with no stop also ends on the LAST match.",mistake:"ties"},
{type:"warn",html:"<b>Averaging a filtered group?</b> Divide by the COUNT of items that passed, not list.length.",mistake:"accum"},
{type:"check",q:"var total = g[0]; for (var i = 0; i < g.length; i++) total += g[i]; with g = [90, 80, 85]. What is total / g.length?",opts:["115","85","86.25","255"],a:0,e:"g[0] gets counted twice: (90+90+80+85)/3 = 115. A sum must start at 0."},
{type:"check",q:"prices = [10, 25, 40]; for each i: prices[i] = prices[i] + prices[0]. Result?",opts:["[20, 45, 60]","[20, 35, 50]","[10, 35, 50]","[20, 45, 85]"],a:0,e:"prices[0] becomes 20 on the first pass, and the later passes add the NEW value, 20."}
]},

{id:"apps",n:9,title:"Building Apps: Data, Events & Index",tag:"L4, L8, L12, Hackathon",topic:"applab",
big:"The Make lessons and the Hackathon combine lists with events: a global list, an index variable, and an updateScreen() function.",
blocks:[
{type:"code",lang:"js",title:"The standard app pattern",code:`var list = ["a", "b", "c", "d"];   // GLOBAL: survives between clicks
var index = 0;

onEvent("next", "click", function() {
  index++;
  if (index >= list.length) { index = 0; }       // >= not >
  updateScreen();
});
onEvent("back", "click", function() {
  index--;
  if (index < 0) { index = list.length - 1; }    // wrap to the last item
  updateScreen();
});
function updateScreen() {
  setText("output", list[index]);
}`},
{type:"trace",title:"Step through: click back, back, next, next, next",code:`var list = ["a", "b", "c", "d"];
var index = 0;
function back() {
  index--;
  if (index < 0) { index = list.length - 1; }
}
function next() {
  index++;
  if (index >= list.length) { index = 0; }
}
back();
back();
next();
next();
next();
console.log(index + " " + list[index]);`,vars:["index","list[index]"],notes:{10:"back: -1 wraps to 3",13:"next: 4 wraps to 0"}},
{type:"rules",items:[
"<code>getColumn(\"Dogs\", \"Name\")</code> returns every value in that column, in row order. Columns from the same table are <b>parallel lists</b>.",
"<code>getText</code> returns a STRING, so <code>\"5\" + 10</code> → \"510\". Use <code>getNumber</code> for math.",
"Reset a filtered list at the START of each click (<code>filtered = [];</code>) or it piles up duplicates.",
"If a filter matches nothing, the list is empty and any random pick gives <code>undefined</code>. Check <code>filtered.length == 0</code> first.",
"Loops can control many elements: <code>setProperty(\"dot\" + i, \"background-color\", \"red\")</code> changes dot0, dot1, …",
"One-line wrap: <code>index = (index + 1) % list.length;</code>"]},
{type:"check",q:"index = 2 and reminders = [\"a\",\"b\",\"c\"]. Delete runs removeItem(reminders, index) and then shows reminders[index]. What shows?",opts:["undefined","\"c\"","\"b\"","Error"],a:0,e:"After the remove, only indexes 0 and 1 exist, so index 2 is undefined. Clamp the index after deleting."},
{type:"check",q:"fonts has 3 items and index = 0. Each click: index = (index + 1) % fonts.length. After 7 clicks?",opts:["1","7","0","2"],a:0,e:"7 % 3 = 1."}
]},

{id:"random",n:10,title:"Random & Simulations",tag:"Code Studio L6–L7",topic:"random",
big:"randomNumber(min, max) includes BOTH ends. Simulations repeat random events to estimate what's likely, but the results change every run.",
blocks:[
{type:"table",head:["Code","Possible values"],rows:[
["<code>randomNumber(1, 6)</code>","1 2 3 4 5 6"],
["<code>randomNumber(0, list.length - 1)</code>","every valid index ✓"],
["<code>randomNumber(1, list.length)</code>","never 0, and can be length → undefined ✗"],
["<code>randomNumber(1, 6) + randomNumber(1, 6)</code>","2 through 12"],
["<code>randomNumber(1, 10) &lt;= 3</code>","true about 30% of the time"]]},
{type:"code",lang:"js",title:"Classic simulation: roll until 3 doubles",code:`var rolls = 0;
var doubles = 0;
while (doubles < 3) {        // unknown number of repeats → while
  var d1 = randomNumber(1, 6);
  var d2 = randomNumber(1, 6);
  rolls++;
  if (d1 == d2) { doubles++; }
}
console.log(rolls);          // at least 3; different every run`},
{type:"rules",items:[
"\"Which value is IMPOSSIBLE?\" Find the smallest and largest possible outputs.",
"\"Which is ALWAYS true?\" Only things guaranteed by the code count (like the length), not likely results.",
"<code>while (x != 7) { x = randomNumber(1, 10); }</code> then <code>console.log(x)</code> always prints 7. The loop can only end once x is 7."]},
{type:"check",q:"var c = colors[randomNumber(1, colors.length)] with 3 colors. Which is true?",opts:["The first color is never picked, and c is sometimes undefined","Any color can be picked","It always errors","Only the last color can be picked"],a:0,e:"It gives 1, 2, or 3, so index 0 is never picked and index 3 doesn't exist."}
]},

{id:"strategy",n:11,title:"Test-Day Tracing Strategy",tag:"How to get 100%",topic:"mixed",
big:"Most wrong answers aren't from not knowing the material. They come from a tracing slip. Use the same process every time.",
blocks:[
{type:"steps",items:[
["Which world?","App Lab (starts at 0, a bad index = undefined) or AP (starts at 1, a bad index = ERROR)? Decide before reading anything else."],
["Make a trace table","One column per variable plus one for output. Add a new row every time something changes. Never do it in your head."],
["Redraw lists","After EVERY insert/remove, rewrite the list with index numbers under the boxes."],
["Check the boundaries","What's the first value of i? The last? &lt; or &lt;=? length or length − 1? Does REPEAT UNTIL run one more time?"],
["Find the braces","Is the print/update/reset INSIDE or OUTSIDE the loop or if?"],
["Read the output line","Is it printing the index or the value? n or total? the list or its length?"],
["Check the types","Does a string touch a +? Then it glues instead of adding."],
["For \"which code works\"","Test every option with a tiny list that includes the edge cases: first item, last item, a tie, negatives."],
["Infinite-loop check","Does every path through the loop move toward ending it?"],
["Sanity check","Plug your answer back in. Does it make sense? Is it one of the obvious traps?"]]}
]}
];


LESSONS.push(
{id:"aprobot",n:12,title:"AP: Robot Grid Questions",tag:"AP exam · 7 of the 37 review questions",topic:"aprobot",
big:"The AP robot is a triangle on a grid. The point of the triangle is the way it faces. Every command is RELATIVE to the robot, not to your screen.",
blocks:[
{type:"rules",items:[
"<code>MOVE_FORWARD()</code> moves exactly ONE square in the direction the robot is facing.",
"<code>ROTATE_LEFT()</code> / <code>ROTATE_RIGHT()</code> turn the robot 90° <b>in place</b>. It doesn't move. Left/right is from the ROBOT's point of view: a robot facing down that turns left ends up facing the screen's right.",
"If a move would go off the grid or into a black square, the robot stays put and <b>the program stops</b>. So an option that ever bumps a wall is wrong, even if the rest looks right.",
"<code>CAN_MOVE(left)</code> asks: is the square to the robot's left open? It doesn't move or turn the robot.",
"On \"which code gets to the gray square\" questions, it only matters where the robot ENDS (and its facing, if the question says so)."]},
{type:"apdemo",title:"Staircase: trace one pass, then multiply",grid:{r:5,c:5,bot:[4,0,"E"],goal:[1,3]},code:`REPEAT 3 TIMES
{
  MOVE_FORWARD()
  ROTATE_LEFT()
  MOVE_FORWARD()
  ROTATE_RIGHT()
}`,blk:1,note:"One pass = right 1, up 1, and the robot is back to facing right. 3 passes = right 3, up 3. Hit Run to watch it."},
{type:"steps",items:[
["Write the state","Keep a tiny note like (row 4, col 0, →). Update it after EVERY line. Never do turns in your head."],
["One pass first","For REPEAT n TIMES, trace ONE pass and write the net change (like +1 right, +1 up, same facing). Then multiply."],
["Watch the facing at the end of a pass","If a pass ends facing a different way, the next pass goes a different direction. Square paths come from 4 passes of MOVE + ROTATE."],
["Kill options fast","Check where the first move or turn goes. Most wrong options bump a wall or turn the wrong way right away."],
["Select-two robot questions","Two different-looking codes can BOTH work, like nested REPEATs vs one long loop. Test every option."]]},
{type:"warn",html:"Robot facing <b>down</b> (▼) + <code>ROTATE_LEFT()</code> = facing <b>right</b> on your screen. Turn your head (or the paper) so you're looking the way the robot faces."},
{type:"apdemo",title:"Walls stop the program",grid:{r:3,c:5,bot:[2,0,"N"],goal:[0,4],walls:[[1,1],[1,2],[1,3]]},code:`MOVE_FORWARD()
MOVE_FORWARD()
ROTATE_RIGHT()
REPEAT 4 TIMES
{
  MOVE_FORWARD()
}`,note:"The top row is open, so this works. Change the first line to ROTATE_RIGHT() and run it again: the robot hits a black square, and the program STOPS."},
{type:"check",q:"Robot facing up (N). ROTATE_RIGHT() ROTATE_RIGHT() ROTATE_LEFT(). Which way does it face?",opts:["Right (E)","Left (W)","Down (S)","Up (N)"],a:0,e:"Right, right = facing down. Then left from down = facing right (E)."},
{type:"check",q:"Facing right. REPEAT 4 TIMES { MOVE_FORWARD() ROTATE_RIGHT() } Where does the robot end?",opts:["Back on its starting square, facing right","One square right of the start","Two squares down","It hits a wall no matter what"],a:0,e:"Four sides of a 1×1 square bring it back home, and four right turns = 360°."}
]},

{id:"apblocks",n:13,title:"AP: Reading Text & Block Code",tag:"AP exam · Reference Sheet",topic:"aptrace",
big:"The AP exam shows code in TEXT form (← and braces) and in BLOCK form (gray rounded boxes). They mean the same thing. Learn the few rules that are different from App Lab.",
blocks:[
{type:"rules",items:[
"<b>Lists start at index 1.</b> <code>list[LENGTH(list)]</code> is the last element. An index of 0 or LENGTH + 1 is an <b>ERROR</b> and the program stops.",
"<code>aList ← bList</code> gives aList a <b>COPY</b>. Changing bList afterward does NOT change aList. (App Lab is different, but on the AP exam always use the copy rule.)",
"<code>REPEAT UNTIL (condition)</code> checks BEFORE each pass and stops as soon as the condition is <b>true</b>. If it never becomes true, it's an infinite loop.",
"<code>DISPLAY(x)</code> shows x followed by a space, so DISPLAYs inside a loop print on one line: <code>1 3 5</code>.",
"<code>FOR EACH item IN list</code>: item is a COPY of each element, first to last. Changing item doesn't change the list.",
"Blocks: a gray box with a header (REPEAT, IF, FOR EACH) holds a white box of statements. The small boxes are arguments, like <code>DISPLAY [x]</code>."]},
{type:"apdemo",title:"Same code, block form (click Text/Block to switch)",blk:1,code:`yourList ← [4, 8]
myList ← [1, 2, 3]
yourList ← myList
APPEND(myList, 9)
DISPLAY(yourList)
DISPLAY(myList)`,note:"yourList got a COPY of [1, 2, 3], so APPEND to myList doesn't touch it. Output: [1, 2, 3] [1, 2, 3, 9]."},
{type:"table",head:["","App Lab (JavaScript)","AP pseudocode"],rows:[
["First index","0","<b>1</b>"],["Bad index","undefined, keeps going","<b>ERROR</b>, the program stops"],["Assign a list","<code>a = b</code> (same list)","<code>a ← b</code> (<b>copy</b>)"],["Loop with a condition","while: runs while TRUE","REPEAT UNTIL: runs until TRUE"],["Add to the end","appendItem(l, v)","APPEND(l, v)"],["Insert / remove","insertItem / removeItem","INSERT(l, i, v) / REMOVE(l, i)"],["Remainder","%","MOD"],["Random","randomNumber(a, b)","RANDOM(a, b)"]]},
{type:"apdemo",title:"Nested REPEAT = multiply",blk:1,code:`result ← 0
REPEAT 4 TIMES
{
  REPEAT 3 TIMES
  {
    result ← result + 2
  }
}
DISPLAY(result)`,note:"The inner loop adds 2 three times (+6) on each of 4 outer passes, so 4 × 3 × 2 = 24. With REPEAT y TIMES inside REPEAT 3 TIMES adding 1, the answer is 3y."},
{type:"check",q:"list ← [7, 2, 9]  INSERT(list, 3, 5)  REMOVE(list, 1)  DISPLAY(list)",opts:["[2, 5, 9]","[7, 2, 5]","[2, 9, 5]","Error"],a:0,e:"INSERT at 3 → [7, 2, 5, 9]. REMOVE index 1 (the FIRST element) → [2, 5, 9]."},
{type:"check",q:"x ← 1  REPEAT UNTIL (x > 20) { x ← x * 3 }  DISPLAY(x)",opts:["27","9","20","81"],a:0,e:"1 → 3 → 9 → 27. Each time it checks first: 3 > 20? no. 9? no. 27 > 20? yes, so it stops and shows 27."}
]},

{id:"apalgo",n:14,title:"AP: Algorithms as Steps & Flowcharts",tag:"AP exam · algorithm questions",topic:"apalgo",
big:"Lots of AP questions have no code at all. They give you an algorithm as numbered steps or a flowchart and ask if it works. Treat it like code: run it on a tiny example.",
blocks:[
{type:"rules",items:[
"<b>Run it on a tiny example.</b> Make up a 2-4 item list and follow the steps EXACTLY as written, especially \"repeat steps 2 and 3 until …\".",
"<b>Starting values break algorithms.</b> Setting max to −1 (or 0) fails when every value is smaller than that. Starting from the FIRST element always works.",
"<b>Two algorithms can both be right.</b> Different approaches (one card passed around vs pairs adding up) can give the same answer. Don't assume one must be wrong.",
"<b>Stopping conditions:</b> if the variable can skip past the stop value (like going 1, 3, 5, 7 when it needs to equal 6), the loop never ends.",
"<b>Flowcharts:</b> oval = start/end, rectangle = a step, diamond = a yes/no decision (follow the true or false arrow), parallelogram = display."]},
{type:"fig",title:"Flowchart: what is displayed?",svg:`<svg xmlns="http://www.w3.org/2000/svg" width="430" height="400" viewBox="0 0 430 400" font-family="Courier New, monospace" font-size="14"><defs><marker id="fa" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#111"/></marker></defs><g stroke="#111" stroke-width="1.6" fill="#fff"><ellipse cx="120" cy="28" rx="52" ry="20"/><rect x="50" y="72" width="140" height="44"/><polygon points="120,150 190,195 120,240 50,195"/><rect x="50" y="280" width="140" height="44"/><polygon points="250,172 390,172 370,218 230,218"/><ellipse cx="310" cy="300" rx="52" ry="20"/></g><g stroke="#111" stroke-width="1.6" fill="none" marker-end="url(#fa)"><line x1="120" y1="48" x2="120" y2="70"/><line x1="120" y1="116" x2="120" y2="148"/><line x1="120" y1="240" x2="120" y2="278"/><polyline points="120,324 120,350 20,350 20,195 48,195"/><line x1="190" y1="195" x2="238" y2="195"/><line x1="310" y1="218" x2="310" y2="278"/></g><g fill="#111" text-anchor="middle"><text x="120" y="33">Start</text><text x="120" y="99">n ← 10</text><text x="120" y="200">n &gt; 1</text><text x="120" y="307">n ← n - 3</text><text x="310" y="200">DISPLAY(n)</text><text x="310" y="305">End</text><text x="134" y="262" font-size="12">true</text><text x="212" y="186" font-size="12">false</text></g></svg>`,html:"Trace it: n = 10 → 10 > 1 true → 7 → true → 4 → true → 1 → 1 > 1 false → DISPLAY 1. It displays ONLY when the diamond is false, so it shows one number, <b>1</b>, not a list."},
{type:"apdemo",title:"Why max ← -1 is a trap",code:`list ← [-8, -3, -12]
max ← -1
FOR EACH v IN list
{
  IF (v > max)
  {
    max ← v
  }
}
DISPLAY(max)`,note:"Shows -1, which isn't even in the list. Starting with max ← list[1] fixes it for every list."},
{type:"apdemo",title:"Skipping the stop value → infinite loop",code:`j ← 2
REPEAT UNTIL (j = 9)
{
  j ← j + 2
}
DISPLAY(j)`,note:"j goes 2, 4, 6, 8, 10… and never equals 9. A condition like j ≥ 9 or j > 9 would stop it."},
{type:"check",q:"Algorithm: set count to 0 and position to 1. If the item at position is negative, add 1 to count. ??? Display count. Which middle steps make it count ALL the negatives in a list of n items?",opts:["Increase position by 1, then repeat the previous two steps until position > n","Repeat the check until count > n, then increase position by 1","Increase count by 1, then repeat until position = n","Repeat the check until position > n, then increase position by 1"],a:0,e:"You must move to the next position AND loop until you've passed the last one (position > n). The others either never move position inside the loop or stop on the wrong variable."}
]},

{id:"aptypes",n:15,title:"AP: I/II/III, Select Two, Test Cases & Data",tag:"AP exam · question formats",topic:"apdata",
big:"AP questions have special formats. Each one has a reliable method, and using it keeps you from losing points you already know.",
blocks:[
{type:"steps",items:[
["I / II / III","Mark each statement true or false ON ITS OWN, then find the option that matches your marks exactly. If I is false, cross out every option with I in it."],
["Select two","Exactly two answers are right, and you only get credit for BOTH. Judge each option as true/false separately, and don't stop after finding one."],
["\"Is the conclusion correct?\" (one test case)","One passing test NEVER proves a program is correct. Look for an input that breaks it. Example: sum ← numList[1] then adding every value counts the first element twice, but if the first value is 0 the test still passes."],
["\"Which data is needed?\"","Ask: could the app do its job without it? \"Not provided by the user\" means it has to come from somewhere else (a database, GPS, the restaurant's info)."],
["Data types","Yes/no → <b>Boolean</b>. Something you count or do math on → <b>number</b>. Text, names, IDs with leading zeros → <b>string</b>. Many values → <b>list</b>."],
["Simulations","Benefits: safe, cheap, fast, and they can model things that are impractical to test for real. They are NOT guaranteed more accurate, and with randomness they don't always give the same output."],
["Lists & names (managing complexity)","A list lets ONE piece of code handle every element and any number of items. Good variable names make code easier for PEOPLE to read and change. They don't make it run faster or store more."]]},
{type:"apdemo",title:"One test isn't proof",code:`numList ← [0, 2, 5]
sum ← numList[1]
FOR EACH value IN numList
{
  sum ← sum + value
}
DISPLAY(sum)`,note:"Shows 7, the right sum, but only because numList[1] is 0. Change the first value to 4 and it adds 4 twice."},
{type:"check",q:"Which data type is best for a variable that stores whether a user has turned on dark mode?",opts:["Boolean","number","string","list"],a:0,e:"On/off is exactly two values: true or false."},
{type:"check",q:"Which TWO are benefits of well-named variables? (pick the pair)",opts:["Easier for people to read; easier to change later","Runs faster; uses less memory","Easier to read; runs faster","Uses less memory; easier to change later"],a:0,e:"Names help humans. The computer doesn't care what a variable is called."}
]}
);

LESSONS.push(
{id:"outerr",n:16,title:"Output Format & Errors",tag:"Test favorite · 2 answers that look the same",topic:"output",
big:"Test questions love two answers with the SAME values: one on a single line, one line after line. Or undefined vs NaN vs an error. Know exactly what App Lab shows.",
blocks:[
{type:"rules",items:[
"Every <code>console.log</code> call prints on its <b>own line</b>. A console.log inside a loop that runs 3 times = 3 lines.",
"To get everything on ONE line, build a string first (<code>s = s + x + \" \"</code>) and console.log it ONCE after the loop. Look for a trailing space or comma.",
"<code>setText</code> REPLACES what's on screen. setText inside a loop shows only the LAST value. To show all of them, add on: <code>text = text + x + \"\\n\"</code>, then setText once.",
"<code>\"\\n\"</code> = a new line inside one string. <code>\" \"</code> or <code>\", \"</code> keep it on one line.",
"<code>\"Total: \" + list</code> shows <code>Total: 1,2,3</code> (commas, no spaces). <code>console.log(list)</code> shows the list itself."]},
{type:"compare",left:{title:"Line after line",code:`var nums = [4, 8, 15];
for (var i = 0; i < nums.length; i++) {
  console.log(nums[i]);
}`},right:{title:"All on one line",code:`var nums = [4, 8, 15];
var s = "";
for (var i = 0; i < nums.length; i++) {
  s = s + nums[i] + " ";
}
console.log(s);`}},
{type:"table",head:["Left prints","Right prints"],rows:[["<code style='white-space:pre'>4\n8\n15</code>","<code>4 8 15 </code> (one line, with a space at the end)"]]},
{type:"table",head:["Situation","What App Lab does"],rows:[
["<code>list[list.length]</code> or any index that doesn't exist","<b>undefined</b>. No error, the program keeps running"],
["<code>undefined + 5</code>, or a sum loop with <code>i &lt;= list.length</code>","<b>NaN</b> (Not a Number). No error"],
["A misspelled variable or function (<code>totl</code>, <code>consol.log</code>)","<b>ERROR</b>: \"totl is not defined\". The program STOPS, but lines that already ran stay printed"],
["<code>getText(\"age\") + 1</code> when the box has 5","<b>\"51\"</b>: getText gives a string. Use getNumber"],
["setText / onEvent with an ID that doesn't exist","A <b>warning</b> in the console; the code keeps running"],
["A variable made with var inside one onEvent, used in another","<b>ERROR</b>: it's local to the first function. Make it global (outside every function)"],
["while loop whose condition never becomes false","<b>Infinite loop</b>: the app freezes, and nothing after the loop runs"]]},
{type:"warn",html:"undefined vs NaN: <b>undefined</b> = you READ something that isn't there. <b>NaN</b> = you did MATH with something that isn't a number (often an undefined)."},
{type:"trace",title:"Watch the NaN appear",code:`var a = [2, 4, 6];
var sum = 0;
for (var i = 0; i <= a.length; i++) {
  sum = sum + a[i];
}
console.log(sum);`,vars:["i","a[i]","sum"],notes:{2:"<= means i reaches 3, but a[3] doesn't exist",3:"When i = 3: 12 + undefined = NaN"}},
{type:"check",q:"var s = \"\"; for (var i = 1; i <= 3; i++) { s = s + i + \",\"; } console.log(s);",opts:["1,2,3,","1,2,3","1, 2, and 3 each on its own line","123"],a:0,e:"One console.log after the loop = one line. A comma is added after EVERY number, including the last one."},
{type:"check",q:"for (var i = 0; i < 3; i++) { setText(\"out\", i); }   What does out show?",opts:["2","0 1 2","3","012"],a:0,e:"setText replaces the text each pass, so only the last value (2) is left."}
]}
);

LESSONS.push(
{id:"minus",n:17,title:"Minus Math: i--, length - 1, length - i",tag:"The minus signs that trip everyone",topic:"minus",
big:"Every minus in a list question answers one question: which box does this point to? Turn the math into a box number first, then read what's in the box.",
blocks:[
{type:"rules",items:[
"<b>list.length</b> = HOW MANY boxes. App Lab numbers boxes from 0, so the last box is <b>list.length - 1</b>. (In AP, boxes start at 1, so the last one is just <code>LENGTH(list)</code>.)",
"<b>list.length - 2</b> = second-to-last, <b>list.length - 3</b> = third-from-last. Each extra 1 you subtract moves one box LEFT from the end.",
"<b>i--</b> means i = i - 1. A loop with i-- walks BACKWARD: start at <code>list.length - 1</code> (the last box) and keep going while <code>i &gt;= 0</code> so box 0 still gets visited.",
"<b>list.length - i</b> changes as i changes: a bigger i means a box further to the LEFT. If i starts at 0, the first box it asks for is list.length, which doesn't exist (undefined).",
"<b>list.length - 1 - i</b> is the MIRROR of i: i = 0 is the last box, i = 1 is second-to-last … i = length - 1 is box 0. It's how you reverse a list.",
"Always do the math with the real numbers: with 5 items and i = 2, <code>5 - 1 - 2 = 2</code> → <code>list[2]</code>."]},
{type:"minuslab"},
{type:"table",head:["Expression (5 items: a b c d e)","Math","Box","Element"],rows:[
["<code>list[list.length - 1]</code>","5 - 1","4","e (last)"],
["<code>list[list.length - 2]</code>","5 - 2","3","d"],
["<code>list[list.length]</code>","5","5","undefined (no box 5)"],
["<code>list[list.length - i]</code>, i = 2","5 - 2","3","d"],
["<code>list[list.length - 1 - i]</code>, i = 0","5 - 1 - 0","4","e"],
["<code>list[list.length - 1 - i]</code>, i = 4","5 - 1 - 4","0","a"]]},
{type:"trace",title:"Step through a backward loop",code:`var list = [4, 8, 15, 16];
for (var i = list.length - 1; i >= 0; i--) {
  console.log(list[i]);
}
console.log(i);`,vars:["i","list[i]"],notes:{1:"Starts at 4 - 1 = 3, the LAST box. i-- goes 3, 2, 1, 0.",3:"After i = 0, i-- makes it -1. Is -1 >= 0? No, so the loop stops and i stays -1."}},
{type:"compare",left:{title:"Reverse into a new list (mirror)",code:`var a = [1, 2, 3, 4];
var r = [];
for (var i = 0; i < a.length; i++) {
  appendItem(r, a[a.length - 1 - i]);
}
console.log(r);   // [4, 3, 2, 1]`},right:{title:"Same result, backward loop",code:`var a = [1, 2, 3, 4];
var r = [];
for (var i = a.length - 1; i >= 0; i--) {
  appendItem(r, a[i]);
}
console.log(r);   // [4, 3, 2, 1]`}},
{type:"warn",html:"The 3 traps: <b>(1)</b> starting a backward loop at <code>i = list.length</code> → the first value is undefined. <b>(2)</b> stopping with <code>i &gt; 0</code> → box 0 is skipped. <b>(3)</b> using <code>list.length - i</code> with i starting at 0 → undefined first, and box 0 never gets reached."},
{type:"check",q:"var a = [3, 6, 9, 12, 15]; console.log(a[a.length - 2]);",opts:["12","9","15","undefined"],a:0,e:"length is 5. 5 - 2 = 3. a[3] = 12."},
{type:"check",q:"for (var i = 5; i > 0; i--) { } console.log(i);",opts:["0","1","-1","5"],a:0,e:"The passes are i = 5, 4, 3, 2, 1. Then i-- makes it 0, the check 0 > 0 is false, so the loop stops with i = 0."},
{type:"check",q:"var a = [7, 8, 9]; for (var i = 0; i < a.length; i++) { console.log(a[a.length - 1 - i]); }  How many lines, and what's first?",opts:["3 lines, first is 9","3 lines, first is undefined","2 lines, first is 9","3 lines, first is 7"],a:0,e:"i = 0: 3 - 1 - 0 = 2 → a[2] = 9. Then 8, then 7. The loop runs 3 times, so 3 lines."},
{type:"check",q:"AP: list ← [2, 4, 6, 8]   DISPLAY(list[LENGTH(list) - 1])",opts:["6","8","4","Error"],a:0,e:"AP starts at 1, so the last box is list[4] = 8. LENGTH - 1 = 3 → list[3] = 6 (the second-to-last in AP)."}
]},

{id:"cram",n:18,title:"⚡ Last-Minute Cram",tag:"Read this right before the test (10 min)",topic:"mixed",
big:"Everything that cost you points, in one place. Read each rule, then answer the quick check under it without scrolling down.",
blocks:[
{type:"steps",items:[
["Read the last line of the question first","What does it ask for: the console output, the list, the value of i, or which code works?"],
["Which language?","App Lab: boxes start at 0, and a bad box gives undefined. AP: boxes start at 1, a bad box is an ERROR, and ← copies a list."],
["Work it out BEFORE you look at the choices","The wrong answers are written to look exactly like a common mistake."],
["Find the near-twin","There's always an answer that's off by one thing. Name the difference, then check only that."]]},
{type:"rules",items:[
"<b>Loops (first / last / exit):</b> <code>for (i = 0; i &lt; 3; i++)</code> → runs 0, 1, 2. After the loop, i = <b>3</b>. <code>i &lt;= 3</code> runs one extra time.",
"<b>Nested loops:</b> the inside line runs (outer passes × inner passes). If the inner loop uses i, add the passes up one by one. Then check what EACH run adds (+1 or +j).",
"<b>Every change needs =:</b> <code>c + 1;</code> and <code>total - 2;</code> change NOTHING. Read the whole line: <code>appendItem(b, a[i] - 2)</code> adds a[i] - 2.",
"<b>max / min:</b> starting at 0 is a trap. Can any value actually beat it? Starting at <code>list[0]</code> always works.",
"<b>insert / remove:</b> everything after that spot shifts. Inserting at 0 every time builds the list BACKWARD.",
"<b>Minus math:</b> last = <code>length - 1</code>. Backward loop: <code>i = length - 1; i &gt;= 0; i--</code>. Mirror: <code>length - 1 - i</code>.",
"<b>Output:</b> each console.log = its own line. setText in a loop shows only the LAST value. <code>\"Pets: \" + list</code> → <code>Pets: cat,dog,fish</code> (no brackets, no spaces). AP DISPLAY stays on one line.",
"<b>Nothing vs garbage vs crash:</b> missing box = undefined; math with undefined = NaN; a misspelled name = ERROR (the program stops, but earlier output stays).",
"<b>REPEAT UNTIL:</b> checks before each pass and STOPS when the condition is true. For true/false toggles, make a column for each variable and check after every pass. It's usually 2-4 passes.",
"<b>Robot (there's 1 on the test):</b> simplify the turns first. 3 rights = 1 left. Right + left = nothing. Left/right is from the ROBOT's view.",
"<b>Which test reveals the bug:</b> first say what the bug is. The test must give a DIFFERENT answer than correct code would."]},
{type:"check",q:"for (var i = 0; i < 4; i++) { }  console.log(i);",opts:["4","3","5","undefined"],a:0,e:"It stops when 4 < 4 is false, so i is 4."},
{type:"check",q:"var x = 0; for (var i = 1; i <= 3; i++) { for (var j = 0; j < i; j++) { x = x + 1; } }  x = ?",opts:["6","9","3","4"],a:0,e:"The inner loop runs 1, then 2, then 3 times. 1 + 2 + 3 = 6."},
{type:"check",q:"var c = 5; for (var i = 0; i < 3; i++) { c + 1; }  console.log(c);",opts:["5","8","6","3"],a:0,e:"c + 1 never gets saved anywhere, so c is still 5."},
{type:"check",q:"var a = [3, 8, 1]; var min = 0; for (var i = 0; i < a.length; i++) { if (a[i] < min) { min = a[i]; } }  min = ?",opts:["0","1","3","8"],a:0,e:"None of 3, 8, 1 is less than 0, so min never changes. Starting at a[0] would give 1."},
{type:"check",q:"var s = []; for (var i = 1; i <= 3; i++) { insertItem(s, 0, i); }  s = ?",opts:["[3, 2, 1]","[1, 2, 3]","[0, 1, 2, 3]","[1, 3, 2]"],a:0,e:"Each insert goes to the FRONT and pushes the older items right."},
{type:"check",q:"var p = [\"cat\"]; appendItem(p, \"dog\"); console.log(\"Pets: \" + p);",opts:["Pets: cat,dog","Pets: [cat, dog]","Pets: cat, dog","Pets: catdog"],a:0,e:"A list glued to a string shows its items with commas, and no brackets or spaces."},
{type:"check",q:"AP: a ← false, b ← false, n ← 0. REPEAT UNTIL (a AND b) { IF (a) { b ← true }   a ← NOT a   n ← n + 1 }  DISPLAY(n)",opts:["3","2","4","Infinite loop"],a:0,e:"Pass 1: a is false, so the IF is skipped; a becomes true; n = 1 (true AND false = false, keep going). Pass 2: a is true, so b = true; a becomes false; n = 2 (false AND true = false, keep going). Pass 3: IF skipped; a becomes true; n = 3. Now true AND true, so it stops. n = 3."},
{type:"check",q:"Robot facing UP. ROTATE_RIGHT() ROTATE_RIGHT() ROTATE_RIGHT() MOVE_FORWARD()  Where does it move?",opts:["one square left","one square right","one square down","one square up"],a:0,e:"3 rights = 1 left. From facing up, a left turn faces left, then it moves one square left."}
]}
);
