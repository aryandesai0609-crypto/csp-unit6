// PART 4: Random & simulation, App Lab UI/data, concepts & vocab, mixed AP-style
Q.push(
{t:"random",d:3,s:"js",q:"Which statement about this code is TRUE?",c:`var colors = ["red", "blue", "green"];
var c = colors[randomNumber(1, colors.length)];
console.log(c);`,o:["\"red\" can never be picked, and sometimes c is undefined","Any of the three colors can be picked","Only \"green\" can be picked","It always crashes"],a:0,
e:"randomNumber(1, 3) gives 1, 2, or 3 (both ends included). Index 0 (red) is never picked, and index 3 doesn't exist, so it gives undefined. Correct version: randomNumber(0, colors.length - 1)."},

{t:"random",d:2,s:"txt",q:"Which expression ALWAYS gives a random ELEMENT from list (with every element possible)?",
o:["list[randomNumber(0, list.length - 1)]","list[randomNumber(0, list.length)]","list[randomNumber(1, list.length)]","randomNumber(0, list.length - 1)"],a:0,
e:"randomNumber includes both ends. The valid indexes are 0 to length - 1. The last option gives a random INDEX, not an element."},

{t:"random",d:2,s:"txt",q:"<code>var r = randomNumber(1, 6) + randomNumber(1, 6);</code> Which value can NEVER be stored in r?",
o:["1","2","7","12"],a:0,
e:"The smallest possible sum is 1 + 1 = 2 and the largest is 6 + 6 = 12. 1 is impossible."},

{t:"random",d:2,s:"js",q:"Which statement about the value displayed is TRUE?",c:`var heads = 0;
for (var i = 0; i < 100; i++) {
  if (randomNumber(0, 1) == 0) {
    heads++;
  }
}
console.log(heads);`,o:["It can be any whole number from 0 to 100, but is most likely close to 50","It is always exactly 50","It is always between 40 and 60","It is always 100"],a:0,
e:"Every flip is random, so any total from 0 to 100 is POSSIBLE. Simulations give results that are likely but never guaranteed."},

{t:"random",d:3,s:"js",q:"Which statement about this program is TRUE?",c:`var rolls = 0;
var doubles = 0;
while (doubles < 3) {
  var d1 = randomNumber(1, 6);
  var d2 = randomNumber(1, 6);
  rolls++;
  if (d1 == d2) {
    doubles++;
  }
}
console.log(rolls);`,o:["It displays at least 3, and the number changes from run to run","It always displays 3","It always displays 18","It is always an infinite loop"],a:0,
e:"You need at least 3 rolls to get 3 doubles. The exact count is random each run. It COULD take a long time, but it ends with probability 1. This is the \"Looking for Doubles\" while-loop pattern."},

{t:"random",d:2,s:"js",q:"What is displayed?",c:`var x = randomNumber(1, 10);
while (x != 7) {
  x = randomNumber(1, 10);
}
console.log(x);`,o:["Always 7","A random number from 1 to 10","The number of tries it took","Nothing; it's always an infinite loop"],a:0,
e:"The loop can only end when x == 7, so whatever gets printed after it is always 7. Read what's actually printed: x, not a counter."},

{t:"random",d:2,s:"ap",q:"Which of these values can NOT be displayed?",c:`count ← 0
REPEAT 10 TIMES
{
   IF (RANDOM(1, 4) = 1)
   {
      count ← count + 1
   }
}
DISPLAY(count)`,o:["11","0","10","3"],a:0,
e:"count only goes up inside a loop that runs 10 times, so it can be 0 to 10. Even 0 and 10 are possible, just unlikely."},

{t:"random",d:2,s:"txt",q:"Which condition is true about 30% of the time?",
o:["randomNumber(1, 10) <= 3","randomNumber(1, 10) < 3","randomNumber(0, 10) <= 3","randomNumber(1, 3) == 1"],a:0,
e:"1 to 10 is 10 equally likely values, and 1, 2, 3 are 3 of them, so 3/10 = 30%. < 3 is only 20%. 0 to 10 is 11 values (4/11 ≈ 36%). 1 to 3 gives 1/3 ≈ 33%."},

{t:"random",d:3,s:"txt",q:"randomNumber(min, max) in App Lab returns:",
o:["A random whole number from min to max, including both min and max","A random decimal between min and max","A random whole number from min up to but NOT including max","A random element from a list"],a:0,
e:"Both ends are included. That's why picking an index needs randomNumber(0, list.length - 1)."},

{t:"random",d:3,s:"js",q:"Which statement about the final list is ALWAYS true?",c:`var picks = [];
for (var i = 0; i < 5; i++) {
  appendItem(picks, randomNumber(1, 3) * 2);
}`,o:["picks has 5 elements, and each one is 2, 4, or 6","picks has 5 elements that are all different","picks has 3 elements","Each element is a whole number from 1 to 6"],a:0,
e:"The loop always runs 5 times, so there are 5 elements. Each one is 1, 2, or 3 times 2. Values can repeat, and 1, 3, and 5 are impossible."},

// ===== APP LAB UI + DATA =====
{t:"applab",d:2,s:"js",q:"What text appears in the label?",c:`var items = ["milk", "eggs"];
var out = "";
for (var i = 0; i < items.length; i++) {
  out = out + items[i] + ", ";
}
setText("label", out);`,o:["milk, eggs, ","milk, eggs","milkeggs","milk eggs"],a:0,
vo:{custom:`var items=["milk","eggs"]; var out=""; for(var i=0;i<items.length;i++){ out=out+items[i]+", ";} console.log(JSON.stringify(out));`,expect:`"milk, eggs, "`},
e:"\", \" is added after EVERY item, including the last one, so there's a trailing comma and space."},

{t:"applab",d:2,s:"js",q:"Which element IDs get their background color changed?",c:`for (var i = 0; i < 5; i++) {
  setProperty("dot" + i, "background-color", "red");
}`,o:["dot0, dot1, dot2, dot3, dot4","dot1, dot2, dot3, dot4, dot5","dot5 only","\"dot\" + i (one element with that exact name)"],a:0,
e:"\"dot\" + i builds a different ID string on each pass: \"dot0\" through \"dot4\". This is how the Lock Screen Maker and Font Tester apps use loops to change many screen elements."},

{t:"applab",d:3,s:"js",q:"fonts = [\"Arial\", \"Georgia\", \"Verdana\"] and index = 0. The user clicks the button 7 times. Which font is shown?",c:`onEvent("btn", "click", function() {
  index = (index + 1) % fonts.length;
  setProperty("text", "font-family", fonts[index]);
});`,o:["Georgia","Arial","Verdana","undefined"],a:0,
e:"% fonts.length wraps around 0, 1, 2, 0, ... After 7 clicks, index = 7 % 3 = 1, which is Georgia. Using % is a one-line way to wrap an index."},

{t:"applab",d:2,s:"txt",q:"names = getColumn(\"Dogs\", \"Name\") and sizes = getColumn(\"Dogs\", \"Size\"). Which is TRUE?",
o:["names[i] and sizes[i] describe the same dog (the same row)","The two lists can be different lengths","getColumn returns one random value from the column","getColumn sorts the values alphabetically"],a:0,
e:"getColumn returns EVERY value in that column, in row order. Columns from the same table are parallel lists with the same length."},

{t:"applab",d:3,s:"js",q:"reminders = [\"a\", \"b\", \"c\"] and index = 2. The user clicks delete. What does the screen show?",c:`onEvent("delete", "click", function() {
  removeItem(reminders, index);
  setText("output", reminders[index]);
});`,o:["undefined","\"c\"","\"b\"","An error stops the app"],a:0,
vo:{custom:`var reminders=["a","b","c"]; var index=2; removeItem(reminders,index); console.log(reminders[index]);`,expect:"undefined"},
e:"After the remove, reminders = [\"a\",\"b\"], so index 2 doesn't exist. Fix: if (index >= reminders.length) { index = reminders.length - 1; } before updating the screen."},

{t:"applab",d:3,s:"txt",q:"In a Random Forecaster-style app, the code filters a dataset by the user's city and then picks a random forecast with filtered[randomNumber(0, filtered.length - 1)]. Sometimes it shows \"undefined\". Most likely cause?",
o:["No rows matched the filter, so filtered is empty and there's no valid index","randomNumber can return decimals","getColumn only returns the first 10 rows","appendItem fails if the list has text"],a:0,
e:"If the filter matches nothing, the length is 0 and randomNumber(0, -1) can't give a valid index, so you get undefined. Good apps check if (filtered.length == 0) first."},

{t:"applab",d:2,s:"js",q:"After the button is clicked 3 times, what is in clicks?",c:`var clicks = [];
onEvent("btn", "click", function() {
  appendItem(clicks, clicks.length * 2);
});`,o:["[0, 2, 4]","[2, 4, 6]","[0, 0, 0]","[1, 2, 3]"],a:0,
vo:{custom:`var clicks=[]; function f(){ appendItem(clicks, clicks.length*2);} f();f();f(); console.log(clicks);`,expect:"[0,2,4]"},
e:"The length is 0, 1, 2 at each click, so it adds 0, 2, 4."},

{t:"applab",d:2,s:"txt",q:"Why do App Lab apps in this unit usually declare lists like <code>var reminders = [];</code> OUTSIDE (above) the onEvent functions?",
o:["So the list keeps its items between clicks (global variable)","Because lists can't be created inside functions","So the list is erased on every click","So the list becomes a constant"],a:0,
e:"A variable created inside an event function is made fresh on every click and disappears after. Lists that need to remember data must be global."},

{t:"applab",d:3,s:"js",q:"A Mile Tracker stores miles = [3, 5, 2] and days = [\"Mon\", \"Tue\", \"Wed\"]. What text is shown?",c:`var best = 0;
for (var i = 1; i < miles.length; i++) {
  if (miles[i] > miles[best]) {
    best = i;
  }
}
setText("out", days[best] + ": " + miles[best]);`,o:["Tue: 5","Mon: 3","1: 5","Tue: 1"],a:0,
vo:{custom:`var miles=[3,5,2]; var days=["Mon","Tue","Wed"]; var best=0; for(var i=1;i<miles.length;i++){ if(miles[i]>miles[best]) best=i;} console.log(days[best]+": "+miles[best]);`,expect:"Tue: 5"},
e:"best stores the INDEX of the max (1). That one index is used in BOTH parallel lists."},

{t:"applab",d:2,s:"txt",q:"In the App Lab Data tab, what does a dataset's column represent once you call getColumn on it?",
o:["A list of every value in that column, in row order","A single number: the column's total","A string of the column's name","A table you must loop through with two indexes"],a:0,
e:"getColumn(table, column) gives you an ordinary list, so you can use .length, [i], and traversals on it."},

// ===== CONCEPTS & VOCAB =====
{t:"concept",d:2,s:"txt",q:"In which situation would data abstraction (a list) be MOST helpful?",
o:["A program stores 30 student names in 30 separate variables: student1, student2, ...","A program uses a function to repeat drawing code","A program uses a loop to count to 10","A program has one variable for a user's age"],a:0,
e:"Data abstraction means giving a COLLECTION of data one name (a list), without worrying about each individual value. 30 separate variables is exactly the complexity a list removes."},

{t:"concept",d:3,s:"txt",q:"A programmer replaces 50 separate score variables with one list called scores. Which is NOT a benefit?",
o:["The program is guaranteed to run faster and use less memory","Code can handle any number of scores without being rewritten","A loop can process every score with a few lines","The program is easier to read and update"],a:0,
e:"Lists help MANAGE COMPLEXITY (readability, flexibility, fewer lines). They do NOT guarantee speed or memory savings. Watch out for options that promise too much."},

{t:"concept",d:1,s:"txt",q:"Code.org definition: an INFINITE LOOP occurs when...",
o:["the ending condition will never evaluate to true","a loop runs more than 1,000 times","a loop is inside another loop","a list has no length limit"],a:0,
e:"That's the vocab definition from Lesson 5. A loop that runs a million times but eventually stops is NOT infinite."},

{t:"concept",d:1,s:"txt",q:"ITERATION is best described as:",
o:["A repetitive portion of an algorithm that repeats a specified number of times or until a condition is met","Making a decision with if/else","Accessing a list element by its index","Storing data in a list"],a:0,
e:"Iteration = repetition (loops). Selection = if/else. Sequencing = steps in order. These are the 3 building blocks of algorithms."},

{t:"concept",d:2,s:"txt",q:"Which describes a TRAVERSAL?",
o:["Accessing each item in a list one at a time","Adding an item to the end of a list","Repeating code until a condition is true","Giving a collection of data a single name"],a:0,
e:"A traversal is the process of accessing each item in a list one at a time. A COMPLETE traversal visits every element. A PARTIAL traversal visits only some (like starting at index 1 or stopping early)."},

{t:"concept",d:2,s:"txt",q:"In App Lab, an INDEX is ___ and an ELEMENT is ___.",
o:["a number for a position (starting at 0); a value stored in the list","a value stored in the list; a number for a position","the list's length; the last value","a variable name; a list name"],a:0,
e:"Index = position number. Element = the value at that position. Don't mix them up: questions love asking \"display the INDEX of the max\" vs \"the max value\"."},

{t:"concept",d:2,s:"txt",q:"A LIST is:",
o:["An ordered collection of elements","An unordered set of values with no duplicates","A loop that visits every value","A single value with many names"],a:0,
e:"Order matters (each element has an index), and duplicates are allowed."},

{t:"concept",d:3,s:"txt",multi:1,q:"Which TWO statements about App Lab versus the AP exam's pseudocode are TRUE? (Select two.)",
o:["App Lab lists start at index 0; AP lists start at index 1","Accessing an invalid index is an error on the AP exam, but gives undefined in App Lab","Both App Lab and AP lists start at index 1","AP's REPEAT UNTIL works exactly like App Lab's while"],a:[0,1],
e:"This is the #1 thing to keep straight. REPEAT UNTIL is the OPPOSITE of while: it stops when the condition is TRUE."},

{t:"concept",d:2,s:"txt",q:"Which is a reason to use a loop instead of a function in a program?",
o:["You need the SAME code to run many times in a row, possibly a different number of times each run","You need to give a group of code a name to call it from different places","You need to respond to a button click","You need to store many values"],a:0,
e:"Loops repeat code back-to-back. Functions package code to REUSE from different places. They're often used together, like calling a function inside a loop."},

{t:"concept",d:3,s:"txt",q:"Which is a PARTIAL traversal?",
o:["for (var i = 0; i < list.length; i += 2)","for (var i = 0; i < list.length; i++)","for (var i = list.length - 1; i >= 0; i--)","FOR EACH item IN list"],a:0,
e:"Stepping by 2 only visits every OTHER element. Going backward still visits everything, so it's still a complete traversal."},

{t:"concept",d:2,s:"txt",q:"Which statement about for loops is TRUE?",
o:["A for loop combines a counter variable, a condition, and an update in one line","A for loop's body always runs at least once","A for loop can't count backward","A for loop can only be used with lists"],a:0,
e:"for (initialize; condition; update). The condition is checked first, so the body might run 0 times. It can count by any step, in either direction."},

{t:"concept",d:3,s:"txt",q:"Why is <code>i < list.length</code> the standard condition for a traversal in App Lab?",
o:["The last valid index is list.length - 1, so i must stay below list.length","Because list.length is the last index","Because i starts at 1","To avoid infinite loops in general"],a:0,
e:"Indexes go from 0 to length - 1. i < length stops at exactly the right spot."},

{t:"concept",d:2,s:"txt",q:"Which is an example of SIMULATION using lists and loops?",
o:["Rolling virtual dice 1,000 times and storing results in a list to estimate probabilities","Sorting a list of names alphabetically","Displaying every item in a to-do list","Storing a password"],a:0,
e:"Simulations use randomness plus repetition to model real-world events. Results are estimates that can change from run to run."},

{t:"concept",d:3,s:"txt",q:"A loop runs through a list of n elements once, doing a constant amount of work for each. If the list doubles in size, about how much longer does the loop take?",
o:["About twice as long","About the same time","About four times as long","Exactly n² times longer"],a:0,
e:"One pass through a list grows linearly with its size. (This leads into the next unit, Algorithms and efficiency.)"},

{t:"concept",d:2,s:"txt",q:"Which list operation INCREASES the length by exactly 1?",
o:["insertItem(list, 0, x)","list[0] = x","removeItem(list, 0)","list[list.length - 1] = x"],a:0,
e:"insertItem and appendItem add one element each. Assigning to an existing index just replaces a value."},

{t:"concept",d:2,s:"txt",q:"What does MOD (%) return? What is 17 % 5?",
o:["The remainder; 2","The quotient; 3","The decimal part; 0.4","The remainder; 3"],a:0,
e:"17 = 5 × 3 + 2, so the remainder is 2. Common uses: x % 2 == 0 checks for even numbers, and i % length wraps an index."},

// ===== MIXED / EXAM BOSS =====
{t:"mixed",d:3,s:"js",out:1,c:`var a = [3, 1, 2];
var b = [];
for (var i = 0; i < a.length; i++) {
  appendItem(b, a[a[i] - 1]);
}
console.log(b);`,o:["[2, 3, 1]","[3, 1, 2]","[1, 2, 3]","[2, 1, 3]"],a:0,
e:"i=0: a[3-1] = a[2] = 2. i=1: a[1-1] = a[0] = 3. i=2: a[2-1] = a[1] = 1."},

{t:"mixed",d:3,s:"js",out:1,c:`var list = [1, 2, 3, 4, 5];
var i = 0;
while (i < list.length) {
  removeItem(list, i);
  i++;
}
console.log(list);`,o:["[2, 4]","[]","[1, 3, 5]","[2, 3, 4, 5]"],a:0,
e:"Remove index 0 → [2,3,4,5]. i=1 removes 3 → [2,4,5]. i=2 removes 5 → [2,4]. Now i=3 ≥ 2, so it stops. Every other element is deleted."},

{t:"mixed",d:3,s:"js",out:1,c:`var nums = [8, 3, 5, 1];
var out = "";
for (var i = 0; i < nums.length; i++) {
  if (nums[i] > i * 2) {
    out = out + "Y";
  } else {
    out = out + "N";
  }
}
console.log(out);`,o:["YYYN","YNYN","YYNN","YNNN"],a:0,
e:"Compare each value with i*2: 8>0 Y, 3>2 Y, 5>4 Y, 1>6 N."},

{t:"mixed",d:3,s:"js",out:1,c:`var a = [5, 10, 15];
var b = [];
for (var i = a.length - 1; i >= 0; i--) {
  appendItem(b, a[i] - i);
}
console.log(b);`,o:["[13, 9, 5]","[5, 9, 13]","[15, 10, 5]","[13, 10, 5]"],a:0,
e:"Going backward: i=2: 15-2 = 13, i=1: 10-1 = 9, i=0: 5-0 = 5. They're appended in the order they're visited."},

{t:"mixed",d:3,s:"js",out:1,c:`var x = 0;
var list = [2, 3, 4];
for (var i = 0; i < list.length; i++) {
  for (var j = 0; j < list[i]; j++) {
    x = x + j;
  }
}
console.log(x);`,o:["10","9","20","6"],a:0,
e:"The inner sums are 0+1 = 1, then 0+1+2 = 3, then 0+1+2+3 = 6. Total = 10."},

{t:"mixed",d:3,s:"js",out:1,c:`var words = ["hi", "hey", "yo"];
var s = "";
for (var i = 0; i < words.length; i++) {
  s = words[i] + s + i;
}
console.log(s);`,o:["yoheyhi012","hiheyyo012","yoheyhi210","hi0hey1yo2"],a:0,
e:"\"hi0\" → \"heyhi01\" → \"yoheyhi012\". Each new word goes in FRONT and each index goes on the END."},

{t:"mixed",d:3,s:"ap",out:1,c:`list ← [2, 7, 1, 8]
x ← 1
FOR EACH n IN list
{
   IF (n > x)
   {
      x ← n
   }
   ELSE
   {
      x ← x + n
   }
}
DISPLAY(x)`,js:`var list=[2,7,1,8]; var x=1; for(var n of list){ if(n>x) x=n; else x=x+n;} DISPLAY(x);`,o:["16","8","9","18"],a:0,
e:"2>1 → x = 2. 7>2 → x = 7. 1 is not > 7 → x = 7+1 = 8. Is 8 > 8? NO (they're equal), so x = 8+8 = 16. The trap: thinking the last 8 just replaces x."},

{t:"mixed",d:3,s:"ap",out:1,c:`aList ← [1, 2, 3]
bList ← []
i ← LENGTH(aList)
REPEAT UNTIL (i < 1)
{
   APPEND(bList, aList[i] * i)
   i ← i - 1
}
DISPLAY(bList)`,js:`var aList=[1,2,3]; var bList=[]; var i=LENGTH(aList); while(!(i<1)){ APPEND(bList,G(aList,i)*i); i=i-1;} DISPLAY(bList);`,o:["[9, 4, 1]","[1, 4, 9]","[6, 2, 0]","Error"],a:0,
e:"i = 3, 2, 1: 3*3, 2*2, 1*1. i stops before 0, so there's no out-of-bounds error."},

{t:"mixed",d:3,s:"ap",out:1,c:`list ← [3, 6, 9, 12]
i ← 1
REPEAT UNTIL (i > LENGTH(list))
{
   IF (list[i] MOD 2 = 0)
   {
      REMOVE(list, i)
   }
   ELSE
   {
      i ← i + 1
   }
}
DISPLAY(list)`,js:`var list=[3,6,9,12]; var i=1; while(!(i>LENGTH(list))){ if(G(list,i)%2==0) REMOVE(list,i); else i=i+1;} DISPLAY(list);`,o:["[3, 9]","[3, 6, 9]","[6, 12]","[3, 9, 12]"],a:0,
e:"Correct remove pattern: only move forward when nothing was removed. 6 and 12 are removed and every element gets checked."},

{t:"mixed",d:3,s:"ap",q:"What does this procedure return for mystery([4, 8, 6])?",c:`PROCEDURE mystery(aList)
{
   r ← aList[1]
   FOR EACH x IN aList
   {
      r ← (r + x) / 2
   }
   RETURN(r)
}`,o:["6","6.5","6.25","9"],a:0,
vo:{custom:`function mystery(a){var r=a[0]; for(var x of a){ r=(r+x)/2;} return r;} console.log(mystery([4,8,6]));`,expect:"6"},
e:"r = 4. Then (4+4)/2 = 4, (4+8)/2 = 6, (6+6)/2 = 6. Note the FOR EACH includes the first element again."},

{t:"mixed",d:3,s:"js",out:1,c:`var a = [1, 2, 3, 4];
for (var i = 0; i < a.length; i++) {
  if (a[i] % 2 == 0) {
    insertItem(a, i, 0);
    i++;
  }
}
console.log(a);`,o:["[1, 0, 2, 3, 0, 4]","[1, 2, 3, 4]","[0, 1, 0, 2, 3, 4]","Infinite loop"],a:0,
e:"Inserting at i pushes the even number to i+1. The extra i++ skips over it so it isn't seen again (otherwise it would be an infinite loop). Result: a 0 before each even number."},

{t:"mixed",d:3,s:"js",out:1,c:`var count = 0;
var n = 12;
for (var d = 1; d <= n; d++) {
  if (n % d == 0) {
    count++;
  }
}
console.log(count);`,o:["6","5","12","4"],a:0,
e:"This counts the divisors of 12: 1, 2, 3, 4, 6, 12. That's 6."},

{t:"mixed",d:3,s:"js",out:1,c:`var a = [10, 20, 30, 40];
var sum = 0;
var i = a.length - 1;
while (i >= 0) {
  sum = sum + a[i];
  i = i - 2;
}
console.log(sum);`,o:["60","100","40","80"],a:0,
e:"i = 3 (40), then 1 (20), then -1 stops. 40 + 20 = 60."},

{t:"mixed",d:3,s:"js",out:1,c:`var s = [];
for (var i = 1; i <= 3; i++) {
  insertItem(s, s.length - i + 1, i);
}
console.log(s);`,o:["[3, 2, 1]","[1, 2, 3]","[2, 1, 3]","[1, 3, 2]"],a:0,
e:"i=1: insert at 0-1+1 = 0 → [1]. i=2: insert at 1-2+1 = 0 → [2,1]. i=3: insert at 2-3+1 = 0 → [3,2,1]. Every insert lands at index 0."},

{t:"mixed",d:2,s:"js",out:1,c:`var a = ["x"];
for (var i = 0; i < 3; i++) {
  appendItem(a, a[a.length - 1] + "o");
}
console.log(a[a.length - 1]);`,o:["xooo","xo","ooo","xoooo"],a:0,
e:"Each pass copies the current LAST item and adds an \"o\": x → xo → xoo → xooo."}
);
