// PART 3: Traversals, filter/map/reduce patterns, debugging
Q.push(
{t:"trav",d:2,s:"js",out:1,c:`var names = ["Ava", "Ben", "Cy", "Dee", "Eli"];
var scores = [88, 92, 75, 92, 60];
var top = [];
for (var i = 0; i < scores.length; i++) {
  if (scores[i] >= scores[1]) {
    appendItem(top, names[i]);
  }
}
console.log(top);`,o:["[\"Ben\", \"Dee\"]","[\"Ava\", \"Ben\", \"Dee\"]","[\"Ben\"]","[\"Ava\", \"Ben\", \"Cy\", \"Dee\"]"],a:0,
e:"scores[1] is 92 (App Lab counts from 0). Only the two 92s are ≥ 92. These are parallel lists, so names[i] goes with scores[i]."},

{t:"trav",d:3,s:"js",out:1,c:`var list = [3, 9, 2, 12];
var max = list[0];
for (var i = 1; i < list.length - 1; i++) {
  if (list[i] > max) {
    max = list[i];
  }
}
console.log(max);`,o:["9","12","3","2"],a:0,
e:"i < list.length - 1 stops at i = 2, so index 3 (the 12) is never checked. Classic off-by-one."},

{t:"trav",d:3,s:"js",out:1,c:`var nums = [2, 4, 4, 5, 6];
for (var i = 0; i < nums.length; i++) {
  if (nums[i] % 2 == 0) {
    removeItem(nums, i);
  }
}
console.log(nums);`,o:["[4, 5]","[5]","[4, 5, 6]","[2, 4, 5]"],a:0,
e:"Removing shifts every later item LEFT, but i still goes up, so the item that slid into spot i gets skipped. i=0 removes 2 → [4,4,5,6]. i=1 removes a 4 → [4,5,6]. i=2 removes 6 → [4,5]. The first 4 survives."},

{t:"trav",d:3,s:"js",multi:1,q:"nums = [2, 4, 4, 5, 6]. Which TWO segments correctly remove EVERY even number, leaving [5]? (Select two.)",
o:["for (var i = nums.length - 1; i >= 0; i--) {\n  if (nums[i] % 2 == 0) {\n    removeItem(nums, i);\n  }\n}","var i = 0;\nwhile (i < nums.length) {\n  if (nums[i] % 2 == 0) {\n    removeItem(nums, i);\n  } else {\n    i++;\n  }\n}","for (var i = 0; i < nums.length; i++) {\n  if (nums[i] % 2 == 0) {\n    removeItem(nums, i);\n  }\n}","for (var i = 0; i < nums.length - 1; i++) {\n  if (nums[i] % 2 == 0) {\n    removeItem(nums, i);\n    i++;\n  }\n}"],a:[0,1],codeOpts:1,
vo:{setup:`var nums = [2, 4, 4, 5, 6];`,after:`console.log(nums);`,expect:`[5]`},
e:"Going BACKWARD means a removal only shifts items you've already checked. The while version only moves forward when it DIDN'T remove, so nothing gets skipped. The plain forward loop skips items."},

{t:"trav",d:2,s:"js",out:1,c:`var list = [5, 3, 9];
var min = 0;
for (var i = 0; i < list.length; i++) {
  if (list[i] < min) {
    min = list[i];
  }
}
console.log(min);`,o:["0","3","5","9"],a:0,
e:"min starts at 0, and no positive number is < 0, so min never changes. The fix is min = list[0]. Starting a min or max at 0 is a classic exam trap."},

{t:"trav",d:3,s:"js",q:"This code should find the minimum of ANY list of numbers (positive or negative). What should replace <MISSING>?",c:`var minimum = <MISSING>;
for (var i = 0; i < numList.length; i++) {
  if (numList[i] < minimum) {
    minimum = numList[i];
  }
}`,o:["numList[0]","0","numList.length","numList[numList.length]"],a:0,
e:"Starting with a real element guarantees the answer is one of the list's values. 0 fails for all-positive lists. numList.length is a count, not a value. numList[numList.length] is undefined."},

{t:"trav",d:2,s:"js",out:1,c:`var list = [6, 3, 9];
var sum = 0;
for (var i = 0; i < list.length; i++) {
  sum = sum + list[i];
  console.log(sum / list.length);
}`,o:["2 3 6","6","6 9 18","2 1 3"],a:0,
e:"The console.log is INSIDE the loop, so it prints a partial average every pass: 6/3, 9/3, 18/3. To print only the final average, the console.log has to go after the loop."},

{t:"trav",d:2,s:"js",out:1,c:`var words = ["sky", "ocean", "sun", "river", "sea"];
var out = [];
for (var i = 1; i < words.length; i++) {
  if (words[i].length > words[i - 1].length) {
    appendItem(out, words[i]);
  }
}
console.log(out);`,o:["[\"ocean\", \"river\"]","[\"sky\", \"ocean\", \"river\"]","[\"ocean\", \"river\", \"sea\"]","[\"sun\", \"sea\"]"],a:0,
e:"Each word is compared to the one right BEFORE it. The loop starts at 1, so \"sky\" is never added. Only ocean (5 > 3) and river (5 > 3) are longer than the word before them."},

{t:"trav",d:3,s:"js",out:1,c:`var prices = [10, 25, 40];
for (var i = 0; i < prices.length; i++) {
  prices[i] = prices[i] + prices[0];
}
console.log(prices);`,o:["[20, 45, 60]","[20, 35, 50]","[10, 35, 50]","[20, 45, 85]"],a:0,
e:"On the first pass, prices[0] becomes 20. Every pass after that adds the NEW prices[0] (20), not the original 10. Values can change during the loop."},

{t:"trav",d:2,s:"js",out:1,c:`var temps = [71, 68, 75, 80, 68];
var c = 0;
for (var i = 0; i < temps.length; i++) {
  if (temps[i] > temps[0]) {
    c++;
  }
}
console.log(c);`,o:["2","3","1","4"],a:0,
e:"Only 75 and 80 are greater than 71. The first element isn't > itself."},

{t:"trav",d:2,s:"js",out:1,c:`var letters = ["c", "a", "t"];
var w = "";
for (var i = letters.length - 1; i >= 0; i--) {
  w = w + letters[i];
}
console.log(w);`,o:["tac","cat","act","ta"],a:0,
e:"Going backward from index 2 to 0 builds \"t\", then \"ta\", then \"tac\"."},

{t:"trav",d:3,s:"js",out:1,c:`var a = [4, 9, 2, 9, 1];
var best = 0;
for (var i = 1; i < a.length; i++) {
  if (a[i] >= a[best]) {
    best = i;
  }
}
console.log(best);`,o:["3","1","9","4"],a:0,
e:"best holds an INDEX. With >=, a tie also moves best, so it ends on the LAST 9 (index 3). With > it would stay at index 1."},

{t:"trav",d:2,s:"js",out:1,c:`var names = ["Kai", "Zoe", "Kai", "Lu"];
var found = -1;
for (var i = 0; i < names.length; i++) {
  if (names[i] == "Kai") {
    found = i;
  }
}
console.log(found);`,o:["2","0","-1","1"],a:0,
e:"Nothing stops the loop early, so found keeps getting overwritten. It ends with the LAST match, at index 2."},

{t:"trav",d:2,s:"js",out:1,c:`var nums = [5, 12, 7, 20, 3];
var big = [];
var small = [];
for (var i = 0; i < nums.length; i++) {
  if (nums[i] > 6) {
    appendItem(big, nums[i]);
  } else {
    appendItem(small, nums[i]);
  }
}
console.log(big.length - small.length);`,o:["1","3","-1","2"],a:0,
e:"big = [12,7,20] (3 items) and small = [5,3] (2 items). 3 − 2 = 1."},

{t:"trav",d:3,s:"js",q:"names = getColumn(\"Dogs\", \"Name\") and lifespans = getColumn(\"Dogs\", \"Lifespan\"). Which loop puts the NAMES of dogs that live more than 12 years into longLived?",
o:["for (var i = 0; i < names.length; i++) {\n  if (lifespans[i] > 12) {\n    appendItem(longLived, names[i]);\n  }\n}","for (var i = 0; i < names.length; i++) {\n  if (lifespans[i] > 12) {\n    appendItem(longLived, lifespans[i]);\n  }\n}","for (var i = 0; i < names.length; i++) {\n  if (names[i] > 12) {\n    appendItem(longLived, names[i]);\n  }\n}","for (var i = 0; i <= names.length; i++) {\n  if (lifespans[i] > 12) {\n    appendItem(longLived, names);\n  }\n}"],a:0,codeOpts:1,
e:"getColumn lists are parallel: index i in every column is the same row (the same dog). Check the lifespan at i, then add the name at i. The second option adds numbers, the third compares names to 12, and the fourth goes one index too far and adds the whole list."},

{t:"trav",d:3,s:"js",out:1,c:`var g = [90, 80, 85];
var total = g[0];
for (var i = 0; i < g.length; i++) {
  total = total + g[i];
}
console.log(total / g.length);`,o:["115","85","86.25","255"],a:0,
e:"total starts at 90 AND the loop also adds g[0], so 90 gets counted twice: (90+90+80+85)/3 = 345/3 = 115. An accumulator for a sum should start at 0."},

{t:"trav",d:2,s:"js",out:1,c:`var names = ["ana", "ben"];
for (var i = 0; i < names.length; i++) {
  names[i] = names[i].length + names[i];
}
console.log(names);`,o:["[\"3ana\", \"3ben\"]","[3, 3]","[\"ana3\", \"ben3\"]","[\"ana\", \"ben\"]"],a:0,
e:"This is the map pattern: each element is replaced. The number 3 + \"ana\" glues together into \"3ana\" (number first, so it comes first)."},

{t:"trav",d:3,s:"js",out:1,c:`var a = [1, 2, 3];
var b = [10, 20, 30];
var c = [];
for (var i = 0; i < a.length; i++) {
  appendItem(c, a[i] + b[a.length - 1 - i]);
}
console.log(c);`,o:["[31, 22, 13]","[11, 22, 33]","[13, 22, 31]","[31, 22, 11]"],a:0,
e:"b is read BACKWARD: when i = 0, the index into b is 2 (30). The pairs are 1+30, 2+20, 3+10."},

{t:"trav",d:2,s:"js",out:1,c:`var a = [1, 1, 2, 2, 2, 3];
var c = 0;
for (var i = 1; i < a.length; i++) {
  if (a[i] == a[i - 1]) {
    c++;
  }
}
console.log(c);`,o:["3","2","5","4"],a:0,
e:"This counts neighbors that match: (1,1), (2,2), and (2,2) again. The three 2s make TWO pairs."},

{t:"trav",d:3,s:"js",out:1,c:`var a = [2, 3, 5];
for (var i = 1; i < a.length; i++) {
  a[i] = a[i] + a[i - 1];
}
console.log(a);`,o:["[2, 5, 10]","[2, 5, 8]","[5, 8, 5]","[2, 3, 5]"],a:0,
e:"a[1] = 3+2 = 5. Then a[2] = 5 + the UPDATED a[1] (5) = 10. Each spot ends up holding a running total."},

{t:"trav",d:3,s:"js",out:1,c:`var a = [1, 2, 3, 4, 5, 6];
for (var i = 0; i < a.length; i += 2) {
  a[i] = a[i + 1];
}
console.log(a);`,o:["[2, 2, 4, 4, 6, 6]","[2, 3, 4, 5, 6, 6]","[1, 1, 3, 3, 5, 5]","[2, 4, 6]"],a:0,
e:"i = 0, 2, 4. Each even index copies the value to its right. The odd indexes are never touched."},

{t:"trav",d:2,s:"js",out:1,c:`var temps = [60, 72, 84, 90, 68];
var hot = [];
for (var i = 0; i < temps.length; i++) {
  if (temps[i] >= 72) {
    appendItem(hot, temps[i]);
  }
}
var sum = 0;
for (var j = 0; j < hot.length; j++) {
  sum = sum + hot[j];
}
console.log(sum / hot.length);`,o:["82","74.8","246","61.5"],a:0,
e:"Filter first: [72,84,90]. Then reduce: 246 / 3 = 82. Divide by hot.length (3), not temps.length (5)."},

{t:"trav",d:3,s:"js",out:1,c:`var w = ["tree", "bark", "leaf", "moss"];
var longest = w[0];
for (var i = 1; i < w.length; i++) {
  if (w[i].length >= longest.length) {
    longest = w[i];
  }
}
console.log(longest);`,o:["moss","tree","leaf","bark"],a:0,
e:"Every word has 4 letters. With >=, every tie replaces longest, so it ends on the LAST word. With > it would stay \"tree\"."},

{t:"trav",d:3,s:"js",out:1,c:`var data = [3, -1, 4, -1, 5];
var s = 0;
for (var i = 0; i < data.length; i++) {
  if (data[i] < 0) {
    s = s * 2;
  } else {
    s = s + data[i];
  }
}
console.log(s);`,o:["25","10","13","15"],a:0,
e:"3 → doubled to 6 → +4 = 10 → doubled to 20 → +5 = 25."},

{t:"trav",d:2,s:"js",out:1,c:`var flags = [true, false, true, true];
var c = 0;
for (var i = 0; i < flags.length; i++) {
  if (flags[i]) {
    c++;
  } else {
    c = 0;
  }
}
console.log(c);`,o:["2","3","1","0"],a:0,
e:"c is reset to 0 on every false: 1, 0, 1, 2. It tracks the CURRENT streak of trues, not the total count."},

{t:"trav",d:3,s:"js",out:1,c:`var list = [9, 3, 7];
var i = 0;
while (i < list.length) {
  if (list[i] > 5) {
    removeItem(list, i);
  } else {
    i++;
  }
}
console.log(list);`,o:["[3]","[3, 7]","[9, 3]","[]"],a:0,
e:"This is the CORRECT way to remove while moving forward: only step ahead when nothing was removed. 9 is removed, 3 stays, 7 is removed."},

{t:"trav",d:3,s:"js",out:1,c:`var nums = ["3", "4"];
var total = 0;
for (var i = 0; i < nums.length; i++) {
  total = total + nums[i];
}
console.log(total);`,o:["034","7","34","NaN"],a:0,
e:"The elements are STRINGS. 0 + \"3\" glues into \"03\", then + \"4\" gives \"034\". This bug shows up when you use getText without converting to a number (use getNumber)."},

{t:"trav",d:2,s:"js",out:1,c:`var a = [2, 5, 8];
for (var i = 0; i < a.length; i++) {
  if (a[i] % 2 == 0) {
    console.log(i);
  } else {
    console.log(a[i]);
  }
}`,o:["0 5 2","2 5 8","0 1 2","2 1 8"],a:0,
e:"Even VALUES print their INDEX: 2 is at index 0, and 8 is at index 2. The odd value 5 prints itself."},

{t:"trav",d:3,s:"js",out:1,q:"What is displayed? (Read the loop condition carefully.)",c:`var a = [1, 2, 3, 4, 5];
var i = 0;
var j = a.length - 1;
while (i < a.length) {
  var t = a[i];
  a[i] = a[j];
  a[j] = t;
  i++;
  j--;
}
console.log(a);`,o:["[1, 2, 3, 4, 5]","[5, 4, 3, 2, 1]","[5, 4, 3, 4, 5]","Error"],a:0,
e:"The loop runs all 5 times instead of stopping in the middle (i < j). The first two swaps reverse the list, then the last two swaps UNDO them, so it ends exactly where it started."},

{t:"trav",d:3,s:"js",out:1,c:`var nums = [1, 2, 3, 4, 5, 6];
var evens = [];
for (var i = 0; i < nums.length; i++) {
  if (i % 2 == 0) {
    appendItem(evens, nums[i]);
  }
}
console.log(evens);`,o:["[1, 3, 5]","[2, 4, 6]","[0, 2, 4]","[1, 2, 3]"],a:0,
e:"The check is on the INDEX i, not the VALUE. Even indexes 0, 2, 4 hold 1, 3, 5. Always look at whether code tests i or list[i]."},

{t:"trav",d:3,s:"js",out:1,c:`var a = [0, 0, 0];
for (var i = 0; i < 5; i++) {
  a[i % 3] = a[i % 3] + i;
}
console.log(a);`,o:["[3, 5, 2]","[0, 1, 2]","[3, 4, 2]","[0, 1, 2, 3, 4]"],a:0,
e:"i % 3 wraps around: 0, 1, 2, 0, 1. So a[0] gets 0+3, a[1] gets 1+4, and a[2] gets 2."},

{t:"trav",d:3,s:"js",out:1,c:`var hist = [0, 0, 0, 0];
var data = [1, 3, 1, 0, 3, 3];
for (var i = 0; i < data.length; i++) {
  hist[data[i]]++;
}
console.log(hist);`,o:["[1, 2, 0, 3]","[0, 2, 0, 3]","[1, 3, 1, 0]","[2, 1, 3, 0]"],a:0,
e:"Each VALUE in data is used as an INDEX into hist, so hist counts how often each number appears: one 0, two 1s, zero 2s, three 3s."},

{t:"trav",d:2,s:"js",out:1,c:`var a = [1, 2, 3, 4];
var b = [];
for (var i = 0; i < a.length; i += 2) {
  appendItem(b, a[i] * a[i + 1]);
}
console.log(b);`,o:["[2, 12]","[2, 6, 12]","[1, 3]","[2, 12, NaN]"],a:0,
e:"i = 0 and 2, so it multiplies pairs: 1*2 and 3*4. i = 4 fails the condition, so a[5] is never read."},

{t:"pattern",d:2,s:"txt",q:"Which traversal pattern does this code use?\n\nfor (...) { if (ages[i] >= 18) { appendItem(adults, names[i]); } }",
o:["Filter","Map","Reduce","Neither, it's not a traversal"],a:0,
e:"FILTER creates a new list containing only the items that pass a test. MAP changes every item. REDUCE combines the whole list into one value (sum, average, min, max, count)."},

{t:"pattern",d:2,s:"txt",q:"Which traversal pattern does this code use?\n\nfor (...) { prices[i] = prices[i] * 1.1; }",
o:["Map","Filter","Reduce","Search"],a:0,
e:"MAP applies the same change to EVERY element (here, a 10% increase). The list stays the same length."},

{t:"pattern",d:2,s:"txt",q:"A program goes through a list of 1,000 test scores and stores only the highest one in a variable. This is an example of:",
o:["Reduce: the list is combined down to a single value","Filter: some values are kept","Map: every value is changed","Data abstraction: a new list is made"],a:0,
e:"Finding the max, min, sum, average, or count all REDUCE a list to ONE value."},

{t:"pattern",d:3,s:"txt",multi:1,q:"Which TWO of these always produce a list the SAME length as the original? (Select two.)",
o:["Map (changing every element in place)","Copying every element into a new list with appendItem","Filter","Reduce"],a:[0,1],
e:"Map keeps every element, just changed. Copying everything also keeps the length. A filter can shrink the list, and reduce returns a single value, not a list."},

{t:"pattern",d:3,s:"js",out:1,c:`var nums = [4, 7, 10, 13];
var result = 0;
for (var i = 0; i < nums.length; i++) {
  if (nums[i] > result) {
    result = nums[i] - result;
  }
}
console.log(result);`,o:["6","13","3","7"],a:0,
e:"4 > 0 → 4. 7 > 4 → 3. 10 > 3 → 7. 13 > 7 → 6. This LOOKS like a max pattern, but the update is different. Always trace the actual code."},

// ===== BUGS =====
{t:"bugs",d:2,s:"js",out:1,c:`var list = [2, 4, 6];
var sum = 0;
for (var i = 0; i <= list.length; i++) {
  sum = sum + list[i];
}
console.log(sum);`,o:["NaN","12","6","Error"],a:0,
e:"With <=, i reaches 3, and list[3] is undefined. A number + undefined = NaN (\"Not a Number\"), which spoils the whole sum. App Lab doesn't crash here."},

{t:"bugs",d:2,s:"js",out:1,c:`var list = [5, 8, 9, 2];
for (var i = 0; i < list.length; i++) {
  var count = 0;
  if (list[i] > 4) {
    count++;
  }
}
console.log(count);`,o:["0","3","1","4"],a:0,
e:"count is reset to 0 at the start of EVERY pass. On the last pass, 2 > 4 is false, so count stays 0. Set up accumulators BEFORE the loop."},

{t:"bugs",d:2,s:"js",out:1,c:`var c = 0;
var list = [7, 8, 9];
for (var i = 0; i < list.length; i++) {
  if (list[i] > 7) {
    c + 1;
  }
}
console.log(c);`,o:["0","2","3","1"],a:0,
e:"c + 1 calculates a value and then throws it away. It never assigns anything. You need c = c + 1 or c++."},

{t:"bugs",d:3,s:"js",q:"In an App Lab app, index = 0 and list has 4 items. Each click of \"next\" runs the code below. What is the FIRST problem the user sees after clicking next several times?",c:`onEvent("next", "click", function() {
  index++;
  if (index > list.length) {
    index = 0;
  }
  setText("display", list[index]);
});`,o:["On the 4th click the screen shows \"undefined\"","It never shows the last item","The 1st click shows \"undefined\"","It works perfectly"],a:0,
e:"After 4 clicks, index = 4, and 4 > 4 is FALSE, so it doesn't wrap. list[4] is undefined. Fix: if (index >= list.length) or if (index > list.length - 1)."},

{t:"bugs",d:3,s:"js",q:"list has 4 items and index starts at 0. The user clicks back 2 times, then next 3 times. What is index at the end?",c:`onEvent("back", "click", function() {
  index--;
  if (index < 0) {
    index = list.length - 1;
  }
});
onEvent("next", "click", function() {
  index++;
  if (index >= list.length) {
    index = 0;
  }
});`,o:["1","3","0","2"],a:0,
vo:{custom:`var list=[1,2,3,4]; var index=0; function back(){ index--; if(index<0) index=list.length-1;} function next(){ index++; if(index>=list.length) index=0;} back();back();next();next();next(); console.log(index);`,expect:"1"},
e:"back: -1 wraps to 3; back: 2. next: 3; next: 4 wraps to 0; next: 1."},

{t:"bugs",d:2,s:"js",q:"This code should count scores above 80, but it prints a number for EVERY score. What is the bug?",c:`var count = 0;
for (var i = 0; i < scores.length; i++) {
  if (scores[i] > 80) {
    count++;
  }
  console.log(count);
}`,o:["console.log is inside the loop; it should be after the closing }","count should start at 1","The condition should use >=","i should start at 1"],a:0,
e:"Anything inside the loop's braces runs on every pass. To show only the final result, it has to go after the loop. Watch where the braces end."},

{t:"bugs",d:3,s:"js",q:"This button filters words longer than 1 letter. words = [\"a\", \"bb\", \"ccc\"]. The user clicks the button TWICE. What is long.length after the second click?",c:`var long = [];
onEvent("filterBtn", "click", function() {
  for (var i = 0; i < words.length; i++) {
    if (words[i].length > 1) {
      appendItem(long, words[i]);
    }
  }
});`,o:["4","2","6","3"],a:0,
vo:{custom:`var words=["a","bb","ccc"]; var long=[]; function click(){ for(var i=0;i<words.length;i++){ if(words[i].length>1) appendItem(long,words[i]);}} click(); click(); console.log(long.length);`,expect:"4"},
e:"long is created ONCE, outside the event, and never cleared. Each click adds 2 more items. Fix: set long = [] at the START of the click function. This is a real hackathon bug."},

{t:"bugs",d:2,s:"js",q:"Which change fixes this loop so it checks EVERY element (it currently misses one)?",c:`for (var i = 0; i < list.length - 1; i++) {
  if (list[i] == target) {
    found = true;
  }
}`,o:["Change list.length - 1 to list.length","Change i = 0 to i = 1","Change i = 0 to i = -1","Change list.length - 1 to list.length + 1"],a:0,
e:"With < length - 1, the last index (length - 1) is never reached. Use i < list.length. Using + 1 would go TWO past the end."},

{t:"bugs",d:3,s:"txt",q:"A student writes: <code>if (scores > 80) { ... }</code> where scores is a list. What is wrong?",
o:["It compares the whole list to 80; it should compare one element, like scores[i] > 80","Lists can't be used in conditions at all, so App Lab gives a syntax error","Nothing, App Lab checks each element automatically","It should be scores.length > 80"],a:0,
e:"You have to use an index to reach one element: scores[i]. A list never gets checked item by item on its own, so you need a loop."},

{t:"bugs",d:3,s:"js",q:"The user typed 5 in the box. getText always returns a string. What is displayed?",c:`var guesses = [10, 20];
appendItem(guesses, getText("box"));
var total = 0;
for (var i = 0; i < guesses.length; i++) {
  total = total + guesses[i];
}
console.log(total);`,o:["305","35","30","NaN"],a:0,
vo:{custom:`function getText(){return "5";} var guesses=[10,20]; appendItem(guesses,getText("box")); var total=0; for(var i=0;i<guesses.length;i++){ total=total+guesses[i];} console.log(total);`,expect:"305"},
e:"10 + 20 = 30, then 30 + \"5\" glues into \"305\". Use getNumber(\"box\") for numeric input."},

{t:"bugs",d:2,s:"txt",q:"Which error would make a loop run one time TOO MANY on a list?",
o:["Using i <= list.length instead of i < list.length","Using i < list.length instead of i <= list.length - 1","Starting i at 0","Using i++ as the update"],a:0,
e:"i < list.length and i <= list.length - 1 are EXACTLY the same. Only <= list.length goes past the end. These mistakes are called OFF-BY-ONE errors."},

{t:"bugs",d:3,s:"js",q:"This should print 1 through 5. What does it actually do?",c:`var i = 1;
while (i <= 5) {
  console.log(i);
}
i++;`,o:["Prints 1 forever (infinite loop)","Prints 1 2 3 4 5","Prints nothing","Prints 1 once"],a:0,
e:"i++ is OUTSIDE the braces, so i never changes inside the loop. That's an infinite loop."}
);
