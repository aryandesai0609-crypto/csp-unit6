MISTAKES = [
// ---------- LISTS ----------
{id:"index0",cat:"Lists",title:"Counting from 1 in App Lab",
think:"\"The 2nd item is list[2].\"",lang:"js",code:`var a = [5, 10, 15, 20];
console.log(a[a.length - 2]);`,
wrong:"10",right:"15",
why:"App Lab starts counting at 0. a.length - 2 = 2, and index 2 is the THIRD element, 15.",
rule:"In App Lab, the last index is always length − 1. Write the index numbers under the list before you answer.",
qids:[0,8,26,27,108,18]},

{id:"shift",cat:"Lists",title:"Forgetting things shift after insert/remove",
think:"\"removeItem(a, 1) then removeItem(a, 2) deletes the ORIGINAL items at 1 and 2.\"",lang:"js",code:`var a = [1, 2, 3, 4, 5];
removeItem(a, 1);
removeItem(a, 2);
console.log(a);`,
wrong:"[1, 4, 5]",right:"[1, 3, 5]",
why:"After the first remove the list is [1,3,4,5]. Index 2 is now the 4, so the second remove deletes the 4, not the 3.",
rule:"REDRAW the list (with index numbers) after EVERY insert/remove. Never apply two operations to the original list.",
qids:[5,7,9,16,17,20,42,30]},

{id:"lengthnow",cat:"Lists",title:"Reading .length at the wrong moment",
think:"\"length is the original size.\"",lang:"js",code:`var a = [3, 6, 9];
removeItem(a, a.length - 1);
appendItem(a, a.length);
console.log(a);`,
wrong:"[3, 6, 3]",right:"[3, 6, 2]",
why:"Each line reads the length as it is RIGHT THEN. After the remove the length is 2, so 2 is appended.",
rule:"Treat .length / LENGTH() like a variable that updates every time the list changes.",
qids:[6,15,24,25,43,35]},

{id:"swap",cat:"Lists",title:"Swapping without a temp variable",
think:"\"a[0] = a[2]; a[2] = a[0]; swaps them.\"",lang:"js",code:`var w = ["tree", "rock", "air"];
w[0] = w[2];
w[2] = w[0];
console.log(w);`,
wrong:"[\"air\", \"rock\", \"tree\"]",right:"[\"air\", \"rock\", \"air\"]",
why:"The first line destroys \"tree\" before it's saved anywhere. The second line copies \"air\" right back.",
rule:"A swap is always 3 lines: var t = a[x]; a[x] = a[y]; a[y] = t;",
qids:[3,4]},

{id:"bounds",cat:"Lists",title:"undefined vs ERROR for a bad index",
think:"\"Going past the end crashes App Lab.\" OR \"AP is the same as App Lab.\"",lang:"js",code:`var names = ["Mo", "Li", "Jo"];
console.log(names[names.length]);`,
wrong:"\"Jo\" or Error",right:"undefined",
why:"App Lab returns undefined for an index that doesn't exist. On the AP exam, an index below 1 or above LENGTH is an ERROR.",
rule:"App Lab: bad index → undefined (and undefined + a number = NaN). AP: bad index → ERROR.",
qids:[10,33,34,41,146,172]},

{id:"apindex",cat:"Lists",title:"Using App Lab indexing on AP pseudocode",
think:"\"aList[2] is the third element.\"",lang:"ap",code:`nums ← [1, 2, 3, 4]
REMOVE(nums, 1)
REMOVE(nums, 1)
DISPLAY(nums[1])`,
wrong:"4",right:"3",
why:"In AP, index 1 is the FIRST element. [2,3,4], then [3,4], so nums[1] = 3.",
rule:"See ← or DISPLAY? Switch to counting from 1. LENGTH(list) is the last valid index.",
qids:[29,30,32,39,47,215]},

{id:"foreach",cat:"Lists",title:"Thinking FOR EACH changes the list",
think:"\"n ← n * 2 doubles every element.\"",lang:"ap",code:`nums ← [1, 2, 3]
FOR EACH n IN nums
{
   n ← n * 2
}
DISPLAY(nums)`,
wrong:"[2, 4, 6]",right:"[1, 2, 3]",
why:"n is a separate variable that gets a COPY of each element. Changing n doesn't touch the list.",
rule:"To change elements you need an index: nums[i] ← nums[i] * 2.",
qids:[36]},

// ---------- LOOPS ----------
{id:"overshoot",cat:"Loops",title:"Expecting the loop to stop exactly at the limit",
think:"\"while (x < 20) ends with x at 20 or below.\"",lang:"js",code:`var x = 1;
while (x < 20) {
  x = x * 3;
}
console.log(x);`,
wrong:"9 or 20",right:"27",
why:"The condition is only checked at the TOP. x becomes 27 inside the body, and only then does the check fail.",
rule:"The final value is the FIRST value that fails the condition, and it can go way past the limit.",
qids:[56,60,62,67]},

{id:"boundary",cat:"Loops",title:"< vs <= (off-by-one)",
think:"\"< 10 and <= 10 are basically the same.\"",lang:"js",code:`var list = [2, 4, 6];
var sum = 0;
for (var i = 0; i <= list.length; i++) {
  sum = sum + list[i];
}
console.log(sum);`,
wrong:"12",right:"NaN",
why:"<= lets i reach 3, and list[3] is undefined. 12 + undefined = NaN.",
rule:"For lists use i < list.length. For any loop, write out the FIRST and LAST value of i.",
qids:[73,75,102,109,153,156,146]},

{id:"until",cat:"Loops",title:"Treating REPEAT UNTIL like while",
think:"\"REPEAT UNTIL (count < 4) keeps going while count < 4.\"",lang:"ap",code:`count ← 10
REPEAT UNTIL (count < 4)
{
   count ← count - 3
   DISPLAY(count)
}`,
wrong:"7 4",right:"7 4 1",
why:"REPEAT UNTIL stops when the condition is TRUE. 4 < 4 is false, so it runs again and prints 1.",
rule:"REPEAT UNTIL = keep going while the condition is FALSE. It checks FIRST, so it can run 0 times.",
qids:[93,94,98,105,107,40]},

{id:"infinite",cat:"Loops",title:"Missing an infinite loop",
think:"\"It counts down to 0, so it stops.\"",lang:"js",code:`var c = 10;
while (c != 0) {
  c = c - 3;
}`,
wrong:"0",right:"Infinite loop",
why:"10, 7, 4, 1, -2, … jumps over 0, so c != 0 is never false.",
rule:"Check that EVERY path moves toward ending: an update exists, it's not stuck inside an if, it moves the right way, != can't be skipped, and the list isn't growing.",
qids:[58,66,72,92,97,157]},

{id:"printinside",cat:"Loops",title:"Not noticing the print is INSIDE the loop",
think:"\"It prints the final answer once.\"",lang:"js",code:`var list = [6, 3, 9];
var sum = 0;
for (var i = 0; i < list.length; i++) {
  sum = sum + list[i];
  console.log(sum / list.length);
}`,
wrong:"6",right:"2 3 6",
why:"console.log is inside the braces, so it runs every pass and prints a partial result each time.",
rule:"Match every { with its }. Anything between them repeats.",
qids:[61,81,114,151]},

{id:"changei",cat:"Loops",title:"Ignoring changes to i inside the loop",
think:"\"A for loop always visits 0, 1, 2, 3, 4.\"",lang:"js",code:`for (var i = 0; i < 5; i++) {
  if (i == 2) {
    i = i + 2;
  }
  console.log(i);
}`,
wrong:"0 1 2 3 4",right:"0 1 4",
why:"At i = 2 the body jumps i to 4. It prints 4, then i++ makes 5, which ends the loop.",
rule:"If the body changes i (or the inner loop reuses i), trace i by hand. Never assume the normal pattern.",
qids:[80,87,88,84]},

{id:"nested",cat:"Loops",title:"Miscounting nested loops",
think:"\"Outer 3, inner 4 → 7.\" Or forgetting the inner limit depends on i.",lang:"js",code:`var count = 0;
for (var i = 1; i <= 4; i++) {
  for (var j = 1; j <= i; j++) {
    count++;
  }
}
console.log(count);`,
wrong:"16",right:"10",
why:"The inner loop runs i times: 1 + 2 + 3 + 4 = 10. It would be 4 × 4 = 16 only if the inner loop ran 4 times every pass.",
rule:"A fixed inner loop MULTIPLIES. An inner loop that depends on i means you ADD up each pass.",
qids:[77,78,89,96,99,90]},

// ---------- TRAVERSALS ----------
{id:"removefwd",cat:"Traversals",title:"Removing items while looping forward",
think:"\"This removes every even number.\"",lang:"js",code:`var nums = [2, 4, 4, 5, 6];
for (var i = 0; i < nums.length; i++) {
  if (nums[i] % 2 == 0) {
    removeItem(nums, i);
  }
}
console.log(nums);`,
wrong:"[5]",right:"[4, 5]",
why:"After a removal, the next item slides into spot i, but i++ moves past it, so one 4 is never checked.",
rule:"Remove while going BACKWARD, or only do i++ when you didn't remove.",
qids:[110,111,44,195,133,202]},

{id:"minzero",cat:"Traversals",title:"Starting min/max at 0",
think:"\"min = 0 is a fine starting point.\"",lang:"js",code:`var list = [5, 3, 9];
var min = 0;
for (var i = 0; i < list.length; i++) {
  if (list[i] < min) { min = list[i]; }
}
console.log(min);`,
wrong:"3",right:"0",
why:"No positive number is < 0, so min never changes. max = 0 breaks the same way for all-negative lists.",
rule:"min/max start at list[0] (AP: list[1]). Sum/count start at 0.",
qids:[112,113,49,54]},

{id:"accum",cat:"Traversals",title:"Accumulator mistakes (reset, double-count, wrong divisor)",
think:"\"var count = 0 inside the loop is fine.\" / \"c + 1 adds one.\"",lang:"js",code:`var list = [5, 8, 9, 2];
for (var i = 0; i < list.length; i++) {
  var count = 0;
  if (list[i] > 4) { count++; }
}
console.log(count);`,
wrong:"3",right:"0",
why:"count resets every pass. On the last pass, 2 > 4 is false, so count = 0. Also: c + 1 alone changes nothing, total = g[0] counts g[0] twice, and a filtered average divides by count, not length.",
rule:"Set up accumulators BEFORE the loop, always ASSIGN (c = c + 1), and divide by the right count.",
qids:[123,147,148,209,210]},

{id:"ties",cat:"Traversals",title:"Ties and \"last match\" in find loops",
think:"\"best index = the first max.\"",lang:"js",code:`var a = [4, 9, 2, 9, 1];
var best = 0;
for (var i = 1; i < a.length; i++) {
  if (a[i] >= a[best]) { best = i; }
}
console.log(best);`,
wrong:"1",right:"3",
why:">= lets a tie take over, so it ends on the LAST 9. A find loop that never stops early also keeps the last match.",
rule:"> keeps the FIRST tie, and >= keeps the LAST. With no stop, a find loop returns the LAST match.",
qids:[119,120,130,46,217]},

{id:"ivalue",cat:"Traversals",title:"Confusing the index (i) with the value (list[i])",
think:"\"if (i % 2 == 0) keeps the even numbers.\"",lang:"js",code:`var nums = [1, 2, 3, 4, 5, 6];
var evens = [];
for (var i = 0; i < nums.length; i++) {
  if (i % 2 == 0) { appendItem(evens, nums[i]); }
}
console.log(evens);`,
wrong:"[2, 4, 6]",right:"[1, 3, 5]",
why:"The test uses i (the position). Even POSITIONS 0, 2, 4 hold the values 1, 3, 5.",
rule:"Underline every i and every list[i]. Ask: position or value? Also check what gets APPENDED or PRINTED.",
qids:[135,137,64,176,214]},

{id:"liveupdate",cat:"Traversals",title:"Forgetting values change during the loop",
think:"\"prices[0] is still 10 on every pass.\"",lang:"js",code:`var prices = [10, 25, 40];
for (var i = 0; i < prices.length; i++) {
  prices[i] = prices[i] + prices[0];
}
console.log(prices);`,
wrong:"[20, 35, 50]",right:"[20, 45, 60]",
why:"The first pass changes prices[0] to 20. Every later pass uses the NEW value.",
rule:"When a loop reads AND writes the same list, update your drawing of the list after every pass.",
qids:[116,127,12,136]},

{id:"return",cat:"Traversals",title:"Returning (or resetting) too early",
think:"\"IF found RETURN true ELSE RETURN false checks every element.\"",lang:"ap",code:`PROCEDURE contains(aList, t)
{
   FOR EACH x IN aList
   {
      IF (x = t) { RETURN(true) }
      ELSE { RETURN(false) }
   }
}
DISPLAY(contains([3, 6, 9], 6))`,
wrong:"true",right:"false",
why:"RETURN ends the procedure on the FIRST element. 3 ≠ 6, so it returns false right away. In App Lab, an else that sets found = false undoes an earlier find in the same way.",
rule:"A \"not found\" result goes AFTER the loop. Don't let an else overwrite a find.",
qids:[48,47,218]},

// ---------- APP LAB ----------
{id:"strings",cat:"App Lab",title:"+ glues strings instead of adding",
think:"\"\"Top: \" + 90 + 85 shows Top: 175.\"",lang:"js",code:`var scores = [90, 85];
console.log("Top: " + scores[0] + scores[1]);`,
wrong:"Top: 175",right:"Top: 9085",
why:"+ works left to right. Once a string is involved, every + after it glues. getText also returns strings: 10 + 20 + \"5\" = \"305\".",
rule:"Look for quotes and getText. Use parentheses to add first, and getNumber for numeric input.",
qids:[11,14,83,134,155,168]},

{id:"random",cat:"App Lab",title:"randomNumber range errors",
think:"\"randomNumber(1, list.length) picks any element.\"",lang:"js",code:`var colors = ["red", "blue", "green"];
var c = colors[randomNumber(1, colors.length)];`,
wrong:"Any color",right:"Never \"red\", and sometimes undefined",
why:"randomNumber includes BOTH ends: 1, 2, or 3. Index 0 is never chosen, and index 3 doesn't exist.",
rule:"Random element = list[randomNumber(0, list.length - 1)]. For \"impossible value\" questions, find the min and max possible.",
qids:[158,159,160,165,166]},

{id:"wrap",cat:"App Lab",title:"Index wrap-around bugs",
think:"\"if (index > list.length) index = 0; wraps correctly.\"",lang:"js",code:`onEvent("next", "click", function() {
  index++;
  if (index > list.length) { index = 0; }
  setText("display", list[index]);
});`,
wrong:"It works",right:"Shows undefined when index == length",
why:"When index equals list.length, > is false, so it doesn't wrap and list[length] is undefined.",
rule:"Wrap with index >= list.length (or % list.length). After a delete, clamp the index to length − 1.",
qids:[149,150,170,172,152]}
];


MISTAKES.push(
{id:"apcopy",cat:"AP Pseudocode",title:"AP list assignment makes a COPY",
think:"\"yourList ← myList makes them the same list, so changing one changes the other.\"",lang:"ap",code:`yourList ← [5, 6]
myList ← [1, 2]
yourList ← myList
APPEND(myList, 3)
DISPLAY(yourList)`,
wrong:"[1, 2, 3]",right:"[1, 2]",
why:"The AP Reference Sheet says aList ← bList assigns a COPY. After the copy, the two lists are separate.",
rule:"On the AP exam, ← always copies. Only App Lab's = shares a list.",
qfind:{t:["aptrace","apalgo","apdata"],re:"copy"}},

{id:"aprotate",cat:"AP Robot",title:"Turning relative to the screen instead of the robot",
think:"\"ROTATE_LEFT always points the robot toward the left side of the screen.\"",lang:"ap",code:`// robot starts facing DOWN
ROTATE_LEFT()
MOVE_FORWARD()`,
wrong:"moves one square left",right:"moves one square RIGHT",
why:"Left is from the robot's view. A robot facing down that turns left now faces the screen's right side.",
rule:"Write the facing (↑ → ↓ ←) after every turn. Rotate the paper if you need to.",
qfind:{t:["aprobot"],re:"ROTATE"}},

{id:"apwall",cat:"AP Robot",title:"Forgetting that a bad move stops the program",
think:"\"It hits the wall, then the rest of the code still runs.\"",lang:"ap",code:`// 3x3 grid, robot bottom-left facing up
REPEAT 3 TIMES
{
  MOVE_FORWARD()
}
ROTATE_RIGHT()
MOVE_FORWARD()`,
wrong:"ends in the top row, one square right",right:"the program stops at the top edge",
why:"From the bottom row there are only 2 moves up. The 3rd MOVE_FORWARD would leave the grid, so the robot stays and the program terminates.",
rule:"Count squares BEFORE you move. A plan that touches a black square or the edge is wrong.",
qfind:{t:["aprobot"],re:"wall|black|edge|off the grid|terminat"}},

{id:"apuntil",cat:"AP Pseudocode",title:"REPEAT UNTIL that skips its stop value",
think:"\"j counts up, so it eventually hits 6.\"",lang:"ap",code:`j ← 1
REPEAT UNTIL (j = 6)
{
  j ← j + 2
}`,
wrong:"stops when j = 7",right:"infinite loop",
why:"j goes 1, 3, 5, 7, 9… and is never exactly 6, so the condition never becomes true.",
rule:"For = stop conditions, list the values the variable actually takes. Is the stop value in that list?",
qfind:{t:["apalgo","aptrace"],re:"infinite"}},

{id:"apuntilcheck",cat:"AP Pseudocode",title:"Treating REPEAT UNTIL like while",
think:"\"REPEAT UNTIL (x > 5) keeps going while x > 5.\"",lang:"ap",code:`x ← 0
result ← 0
REPEAT UNTIL (x > 3)
{
  result ← result + x
  x ← x + 1
}
DISPLAY(result)`,
wrong:"0 (the loop never runs)",right:"6",
why:"REPEAT UNTIL runs while the condition is FALSE and stops when it's TRUE. It adds 0+1+2+3 = 6, then x is 4 and it stops.",
rule:"Read REPEAT UNTIL (c) as \"keep going while NOT c.\" It checks before each pass.",
qfind:{t:["apalgo","aptrace"],re:"REPEAT UNTIL"}},

{id:"apmaxinit",cat:"AP Algorithms",title:"Starting max at -1 or 0",
think:"\"Set max to -1 so any number beats it.\"",lang:"ap",code:`list ← [-5, -9, -2]
max ← -1
FOR EACH v IN list
{
  IF (v > max)
  {
    max ← v
  }
}
DISPLAY(max)`,
wrong:"-2",right:"-1",
why:"No value is bigger than -1, so max never changes. The answer isn't even in the list.",
rule:"Start max/min at the FIRST element of the list. Then it works for every list.",
qfind:{t:["apalgo","aptrace"],re:"max|largest|min|smallest"}},

{id:"aptestcase",cat:"AP Algorithms",title:"Trusting one passing test case",
think:"\"It gave the right answer for my test, so it works.\"",lang:"ap",code:`numList ← [0, 3, 4]
sum ← numList[1]
FOR EACH value IN numList
{
  sum ← sum + value
}
DISPLAY(sum)`,
wrong:"the program works",right:"one test isn't enough",
why:"It displays 7 (right) only because the first value is 0. With [2, 3, 4] it shows 11 instead of 9.",
rule:"One test can show a bug, but it can't prove there isn't one. Try to break it: the first value, the last value, negatives, a tie.",
qfind:{t:["apalgo","apdata","aptrace"],re:"test case|conclusion|tested"}},

{id:"apnested",cat:"AP Algorithms",title:"Adding instead of multiplying nested loops",
think:"\"REPEAT 3 TIMES around REPEAT y TIMES runs y + 3 times.\"",lang:"ap",code:`result ← 0
REPEAT 3 TIMES
{
  REPEAT 4 TIMES
  {
    result ← result + 1
  }
}
DISPLAY(result)`,
wrong:"7",right:"12",
why:"The inner loop runs completely (4 times) on each of the 3 outer passes: 3 × 4 = 12.",
rule:"Nested loops multiply. If the inner count changes each pass, add up the passes one by one.",
qfind:{t:["apalgo","aptrace","aprobot"],re:"REPEAT \\w+ TIMES[\\s\\S]*REPEAT \\w+ TIMES"}},

{id:"aproman",cat:"AP Question Types",title:"Rushing I / II / III questions",
think:"\"I and II look right, so I'll pick 'I and II only' without checking III.\"",lang:"ap",code:`// Which data is needed?
// I.   each member's allergies   ✓ needed
// II.  the organizer's location  ✓ needed
// III. everyone's contact lists  ✗ not needed`,
wrong:"I, II, and III",right:"I and II only",
why:"Judge every statement on its own. III sounds related but the app doesn't need it to do its job.",
rule:"Mark T/F next to each Roman numeral first, THEN match it to an option.",
qfind:{t:["apdata","apalgo","aptrace","aprobot"],re:"\\bII\\b"}},

{id:"apselect2",cat:"AP Question Types",title:"Stopping after the first right answer in Select Two",
think:"\"Found one that works, now pick the one that looks most similar.\"",lang:"ap",code:`// Select TWO answers.
// Both must be right to earn the point.
// Judge each option alone:
//   works?  yes / no / yes / no`,
wrong:"pick 2 that look alike",right:"test every option separately",
why:"The two right answers often look DIFFERENT, like a nested loop and one long loop. There's no partial credit.",
rule:"Treat a Select Two question like 4 true/false questions.",
qfind:{multi:1,t:["aprobot","apalgo","aptrace","apdata"]}}
);

MISTAKES.push(
{id:"lineformat",cat:"Output & Errors",title:"Same line vs line after line",
think:"\"It prints 1 2 3 either way.\"",lang:"js",code:`var s = "";
for (var i = 1; i <= 3; i++) {
  s = s + i + " ";
}
console.log(s);`,
wrong:"1 / 2 / 3 on separate lines",right:"1 2 3  (one line, trailing space)",
why:"console.log runs ONCE, after the loop, so everything is on one line. Put console.log inside the loop and you get 3 lines instead.",
rule:"Count how many times console.log RUNS. That's how many lines you get.",
qfind:{t:["output"],re:"console\\.log"}},
{id:"settextover",cat:"Output & Errors",title:"setText in a loop only keeps the last value",
think:"\"setText inside the loop shows every item.\"",lang:"js",code:`var pets = ["cat", "dog", "fish"];
for (var i = 0; i < pets.length; i++) {
  setText("out", pets[i]);
}`,
wrong:"cat dog fish",right:"fish",
why:"Each setText REPLACES the text, so after the loop only the last value is left on screen.",
rule:"To show everything, build a string (text = text + x + \"\\n\") and setText once.",
qfind:{t:["output","applab","errors"],re:"setText"}},
{id:"undefnan",cat:"Output & Errors",title:"undefined vs NaN vs an error",
think:"\"A bad index crashes the program.\"",lang:"js",code:`var a = [3, 6, 9];
var sum = 0;
for (var i = 0; i <= a.length; i++) {
  sum = sum + a[i];
}
console.log(sum);`,
wrong:"an error",right:"NaN",
why:"a[3] is undefined (App Lab doesn't crash on a bad index). 18 + undefined = NaN.",
rule:"Reading a missing index → undefined. Doing math with undefined → NaN. A misspelled name → ERROR, and the program stops.",
qfind:{t:["errors","output","bugs"],re:"NaN|undefined"}},
{id:"localvar",cat:"Output & Errors",title:"Variables made inside onEvent are local",
think:"\"I made count in the first button, so the second button can use it.\"",lang:"js",code:`onEvent("start", "click", function() {
  var count = 0;
});
onEvent("add", "click", function() {
  count = count + 1;
  console.log(count);
});`,
wrong:"1",right:"an error: count is not defined",
why:"count only exists inside the first function. Declare it at the top of the program (global) so every event can use it.",
rule:"Anything that has to last between clicks (an index, score, or list) goes OUTSIDE every function.",
qfind:{t:["errors","applab","bugs"],re:"onEvent"}}
);
