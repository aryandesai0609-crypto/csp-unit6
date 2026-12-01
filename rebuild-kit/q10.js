// PART 10: "minus" math in loops: i--, length - 1, length - i, length - 1 - i, i -= 2, backward traversal (App Lab + AP)
Q.push(
{t:"minus",d:1,s:"js",lines:1,q:"What is displayed in the console?",c:`var a = [4, 8, 15, 16];
console.log(a[a.length - 1]);`,o:["16","15","undefined","4"],a:0,
e:"a.length is 4. 4 - 1 = 3. a[3] = 16. In App Lab the LAST index is always length - 1, because counting starts at 0."},

{t:"minus",d:1,s:"js",lines:1,q:"What is displayed in the console?",c:`var a = [4, 8, 15, 16];
console.log(a[a.length - 2]);`,o:["15","8","16","undefined"],a:0,
e:"4 - 2 = 2. a[2] = 15 (index 0 = 4, index 1 = 8, index 2 = 15). length - 2 is the SECOND-TO-LAST element."},

{t:"minus",d:1,s:"js",lines:1,q:"What is displayed in the console?",c:`var a = [4, 8, 15, 16];
console.log(a[a.length]);`,o:["undefined","16","15","4"],a:0,
e:"a.length is 4, but the indexes only go 0, 1, 2, 3. a[4] doesn't exist, so App Lab gives undefined. That's why the last element needs the - 1."},

{t:"minus",d:1,s:"js",lines:1,q:"What is displayed in the console?",c:`for (var i = 3; i > 0; i--) {
  console.log(i);
}`,o:["3\n2\n1","3\n2\n1\n0","2\n1\n0","3 2 1"],a:0,
e:"i-- means i = i - 1. i = 3 ✓ print, 2 ✓ print, 1 ✓ print, then i = 0 and 0 > 0 is false, so it stops. 0 is never printed. Each console.log is its own line."},

{t:"minus",d:2,s:"js",lines:1,q:"What is displayed in the console?",c:`for (var i = 5; i > 0; i--) {
}
console.log(i);`,o:["0","1","-1","5"],a:0,
e:"The loop stops the first time the check fails. i goes 5, 4, 3, 2, 1, then i-- makes it 0, and 0 > 0 is false. So after the loop i = 0 (the first value that FAILS)."},

{t:"minus",d:2,s:"js",lines:1,q:"What is displayed in the console?",c:`var c = 0;
for (var i = 4; i >= 0; i--) {
  c++;
}
console.log(c);`,o:["5","4","6","3"],a:0,
e:"i = 4, 3, 2, 1, 0 all pass i >= 0 (0 >= 0 is true). That's 5 passes. With i > 0 it would be only 4."},

{t:"minus",d:2,s:"js",lines:1,q:"What is displayed in the console?",c:`for (var i = 10; i > 0; i -= 3) {
  console.log(i);
}`,o:["10\n7\n4\n1","10\n7\n4","10\n7\n4\n1\n-2","7\n4\n1"],a:0,
e:"i -= 3 means i = i - 3. 10 ✓, 7 ✓, 4 ✓, 1 ✓ (1 > 0), then -2 fails, so it stops. -2 is never printed."},

{t:"minus",d:2,s:"js",lines:1,q:"What is displayed in the console?",c:`var a = [2, 4, 6];
for (var i = a.length - 1; i >= 0; i--) {
  console.log(a[i]);
}`,o:["6\n4\n2","6\n4","4\n2","undefined\n6\n4\n2"],a:0,
e:"Backward traversal. Start at the last index: 3 - 1 = 2. i = 2 → a[2] = 6, i = 1 → 4, i = 0 → 2 (0 >= 0 is true). Then i = -1 fails."},

{t:"minus",d:2,s:"js",lines:1,q:"This is supposed to print the list backward. What is displayed?",c:`var a = [2, 4, 6];
for (var i = a.length; i > 0; i--) {
  console.log(a[i]);
}`,o:["undefined\n6\n4","6\n4\n2","6\n4","undefined\n6\n4\n2"],a:0,
e:"Two bugs. It starts at i = 3 (no - 1), and a[3] doesn't exist → undefined. It stops at i > 0, so index 0 (the 2) is never printed: i = 3 → undefined, 2 → 6, 1 → 4."},

{t:"minus",d:2,s:"js",lines:1,q:"What is displayed in the console?",c:`var a = [7, 8, 9];
var s = 0;
for (var i = a.length - 1; i > 0; i--) {
  s = s + a[i];
}
console.log(s);`,o:["17","24","15","9"],a:0,
e:"i starts at 3 - 1 = 2. i = 2 → +9, i = 1 → +8, then i = 0 fails because 0 > 0 is false. The 7 at index 0 is skipped: 9 + 8 = 17. Use i >= 0 to include index 0."},

{t:"minus",d:2,s:"js",lines:1,q:"What is displayed in the console?",c:`var a = [10, 20, 30, 40];
for (var i = 1; i <= a.length; i++) {
  console.log(a[a.length - i]);
}`,o:["40\n30\n20\n10","30\n20\n10\nundefined","40\n30\n20","undefined\n40\n30\n20"],a:0,
e:"length - i with i going UP walks the list BACKWARD. i = 1 → 4 - 1 = 3 → 40, i = 2 → 2 → 30, i = 3 → 1 → 20, i = 4 → 0 → 10."},

{t:"minus",d:3,s:"js",lines:1,q:"Same idea, but now i starts at 0. What is displayed?",c:`var a = [10, 20, 30, 40];
for (var i = 0; i < a.length; i++) {
  console.log(a[a.length - i]);
}`,o:["undefined\n40\n30\n20","40\n30\n20\n10","undefined\n40\n30\n20\n10","40\n30\n20"],a:0,
e:"i = 0 → 4 - 0 = 4 → a[4] doesn't exist → undefined. i = 1 → 3 → 40, i = 2 → 2 → 30, i = 3 → 1 → 20. The 10 is never reached. With i starting at 0 you need length - 1 - i."},

{t:"minus",d:2,s:"js",lines:1,q:"What is displayed in the console?",c:`var a = [3, 5, 7];
var b = [];
for (var i = 0; i < a.length; i++) {
  appendItem(b, a[a.length - 1 - i]);
}
console.log(b);`,o:["[7, 5, 3]","[3, 5, 7]","[7, 5]","[5, 3]"],a:0,
e:"length - 1 - i is the MIRROR index. i = 0 → 3 - 1 - 0 = 2 → 7, i = 1 → 1 → 5, i = 2 → 0 → 3. So b is a reversed copy: [7, 5, 3]."},

{t:"minus",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var w = [1, 2, 3, 4, 1];
var count = 0;
for (var i = 0; i < w.length; i++) {
  if (w[i] == w[w.length - 1 - i]) {
    count++;
  }
}
console.log(count);`,o:["3","2","5","1"],a:0,
e:"Compare each element with its mirror (5 - 1 - i). i = 0: w[0] = 1 vs w[4] = 1 ✓. i = 1: 2 vs w[3] = 4 ✗. i = 2: 3 vs w[2] = 3 ✓. i = 3: 4 vs w[1] = 2 ✗. i = 4: 1 vs w[0] = 1 ✓. 3 matches."},

{t:"minus",d:2,s:"js",lines:1,q:"What is displayed in the console?",c:`var a = [5, 6, 7, 8];
removeItem(a, a.length - 1);
console.log(a[a.length - 1]);`,o:["7","8","6","undefined"],a:0,
e:"First line: 4 - 1 = 3, so it removes a[3] (the 8). Now a = [5, 6, 7] and the length is 3. Second line: 3 - 1 = 2 → a[2] = 7. length - 1 is re-figured every time with the NEW length."},

{t:"minus",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var s = "";
for (var i = 6; i > 0; i -= 2) {
  s = s + i + ",";
}
console.log(s);
console.log(i);`,o:["6,4,2,\n0","6,4,2,\n2","6,4,2,0,\n-2","6\n4\n2\n0"],a:0,
e:"i = 6 ✓, 4 ✓, 2 ✓, then i -= 2 makes 0 and 0 > 0 fails. The string gets 6,4,2, (one line, trailing comma). After the loop i = 0, printed on its own line."},

{t:"minus",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var a = [1, 2, 2, 3];
for (var i = a.length - 1; i >= 0; i--) {
  if (a[i] == 2) {
    removeItem(a, i);
  }
}
console.log(a);`,o:["[1, 3]","[1, 2, 3]","[1]","[3]"],a:0,
e:"Going BACKWARD is the safe way to remove. i = 3 → 3 (keep), i = 2 → 2 (remove), i = 1 → 2 (remove), i = 0 → 1 (keep). Removing only shifts things you've already visited, so nothing is skipped."},

{t:"minus",d:1,s:"ap",ap:1,out:1,q:"AP lists start at index 1. What is displayed?",c:`list ← [9, 4, 7]
DISPLAY(list[LENGTH(list)])`,o:["7","4","9","Error"],a:0,
e:"In AP, LENGTH(list) is 3 and index 3 IS the last element: 7. No - 1 needed, because AP counts from 1."},

{t:"minus",d:2,s:"ap",ap:1,out:1,q:"What is displayed?",c:`list ← [9, 4, 7]
DISPLAY(list[LENGTH(list) - 1])`,o:["4","7","9","Error"],a:0,
e:"3 - 1 = 2, and AP index 2 is the SECOND element: 4. In AP, LENGTH - 1 is second-to-last (in App Lab, length - 1 is the last)."},

{t:"minus",d:2,s:"ap",ap:1,out:1,q:"What is displayed?",c:`list ← [2, 4, 6, 8]
i ← 1
REPEAT LENGTH(list) TIMES
{
  DISPLAY(list[LENGTH(list) - i + 1])
  i ← i + 1
}`,o:["8 6 4 2","6 4 2","8 6 4","2 4 6 8"],a:0,
e:"LENGTH - i + 1 is AP's mirror index. i = 1 → 4 - 1 + 1 = 4 → 8, i = 2 → 3 → 6, i = 3 → 2 → 4, i = 4 → 1 → 2. Without the + 1 you'd start at index 3 and end at 0 (an error)."},

{t:"minus",d:2,s:"ap",ap:1,out:1,q:"What is displayed?",c:`n ← 5
REPEAT UNTIL (n < 1)
{
  DISPLAY(n)
  n ← n - 2
}`,o:["5 3 1","5 3 1 -1","5 3","3 1"],a:0,
e:"It checks BEFORE each pass. 5 (not < 1) → show 5, n = 3 → show 3, n = 1 (1 < 1 is false) → show 1, n = -1 → -1 < 1 is true, so it stops. -1 is never shown."},

{t:"minus",d:3,s:"ap",ap:1,out:1,q:"This is supposed to display the list backward. What happens?",c:`list ← [3, 6, 9]
i ← LENGTH(list)
REPEAT UNTIL (i < 0)
{
  DISPLAY(list[i])
  i ← i - 1
}`,o:["9 6 3 followed by an error","9 6 3","9 6 3 0","6 3"],a:0,
e:"i = 3 → 9, i = 2 → 6, i = 1 → 3, then i = 0: 0 < 0 is false, so it runs again and list[0] is an ERROR in AP (lists start at 1). It should stop with REPEAT UNTIL (i < 1) or (i = 0)."}
);
