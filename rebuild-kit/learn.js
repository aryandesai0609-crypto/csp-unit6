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
