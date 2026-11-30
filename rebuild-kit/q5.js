// PART 5: extra Filter/Map/Reduce + trap-targeted questions
Q.push(
{t:"pattern",d:3,s:"js",out:1,q:"This should print the average of the numbers greater than 3. What does it ACTUALLY print?",c:`var nums = [4, 8, 6, 2];
var sum = 0;
var count = 0;
for (var i = 0; i < nums.length; i++) {
  if (nums[i] > 3) {
    sum = sum + nums[i];
    count++;
  }
}
console.log(sum / nums.length);`,o:["4.5","6","18","5"],a:0,
e:"It divides by nums.length (4) when it should divide by count (3). 18 / 4 = 4.5. The intended answer was 6. When you average a FILTERED group, divide by how many passed the filter."},

{t:"pattern",d:3,s:"js",q:"list = [4, -2, 6, -8]. Which segment prints the average of ONLY the positive numbers (5)?",
o:["var sum = 0;\nvar count = 0;\nfor (var i = 0; i < list.length; i++) {\n  if (list[i] > 0) {\n    sum = sum + list[i];\n    count++;\n  }\n}\nconsole.log(sum / count);","var sum = 0;\nfor (var i = 0; i < list.length; i++) {\n  if (list[i] > 0) {\n    sum = sum + list[i];\n  }\n}\nconsole.log(sum / list.length);","var count = 0;\nfor (var i = 0; i < list.length; i++) {\n  var sum = 0;\n  if (list[i] > 0) {\n    sum = sum + list[i];\n    count++;\n  }\n}\nconsole.log(sum / count);","var sum = 0;\nvar count = 0;\nfor (var i = 0; i < list.length; i++) {\n  if (list[i] > 0) {\n    sum = list[i];\n    count++;\n  }\n}\nconsole.log(sum / count);"],a:0,codeOpts:1,
vo:{setup:`var list = [4, -2, 6, -8];`,after:``,expect:`5`},
e:"You need BOTH an accumulator (sum = sum + …) and a counter, both set up BEFORE the loop, and you divide by count. The second option divides by 4, the third resets sum every pass, and the fourth overwrites sum instead of adding to it."},

{t:"pattern",d:2,s:"js",out:1,c:`var g = [55, 72, 90];
for (var i = 0; i < g.length; i++) {
  if (g[i] < 60) {
    g[i] = 60;
  } else {
    g[i] = g[i] + 5;
  }
}
console.log(g);`,o:["[60, 77, 95]","[60, 72, 90]","[65, 77, 95]","[55, 77, 95]"],a:0,
e:"This is a MAP with a condition: every element changes, but HOW depends on the if/else. 55 gets bumped up to 60 (and does NOT also get +5, because else only runs when the if is false)."},

{t:"pattern",d:2,s:"js",out:1,c:`var cities = ["LA", "SF", "LA", "NY"];
var temps = [80, 60, 75, 50];
var c = 0;
for (var i = 0; i < cities.length; i++) {
  if (cities[i] == "LA" && temps[i] > 76) {
    c++;
  }
}
console.log(c);`,o:["1","2","0","3"],a:0,
e:"Parallel lists plus &&: BOTH parts must be true at the same index. LA/80 ✓. LA/75 fails because 75 is not > 76."},

{t:"pattern",d:2,s:"js",out:1,c:`var nums = [3, 8, 2];
var r = "";
for (var i = 0; i < nums.length; i++) {
  if (nums[i] > 2) {
    r = r + nums[i] + ",";
  }
}
console.log(r);`,o:["3,8,","3,8","3,8,2,","38"],a:0,
e:"2 is not > 2, so it's skipped. The comma is added after EVERY kept item, including the last one, so there's a trailing comma."},

{t:"pattern",d:3,s:"js",out:1,c:`var words = ["apple", "kiwi", "fig", "banana"];
var short = [];
for (var i = 0; i < words.length; i++) {
  if (words[i].length <= 4) {
    appendItem(short, words[i].length);
  }
}
console.log(short);`,o:["[4, 3]","[\"kiwi\", \"fig\"]","[5, 4, 3, 6]","[\"apple\", \"kiwi\", \"fig\"]"],a:0,
e:"Read what gets APPENDED: words[i].length (a number), not words[i]. The filter keeps kiwi and fig, but what gets stored is their lengths."},

{t:"pattern",d:2,s:"ap",out:1,c:`list ← [2, 5, 7]
i ← 1
REPEAT LENGTH(list) TIMES
{
   list[i] ← list[i] * i
   i ← i + 1
}
DISPLAY(list)`,js:`var list=[2,5,7]; var i=1; for(var k=0;k<LENGTH(list);k++){ S(list,i,G(list,i)*i); i=i+1;} DISPLAY(list);`,o:["[2, 10, 21]","[0, 5, 14]","[2, 5, 7]","[4, 10, 14]"],a:0,
e:"A map in AP: each element is multiplied by its AP index (1, 2, 3). 2×1, 5×2, 7×3. [0,5,14] is what you get using 0-based indexes."},

{t:"pattern",d:3,s:"ap",out:1,q:"What is displayed?",c:`PROCEDURE keep(aList, lo, hi)
{
   r ← []
   FOR EACH x IN aList
   {
      IF (x ≥ lo AND x ≤ hi)
      {
         APPEND(r, x)
      }
   }
   RETURN(r)
}
DISPLAY(keep([5, 1, 9, 3, 7], 3, 7))`,js:`function keep(a,lo,hi){var r=[]; for(var x of a){ if(x>=lo && x<=hi) APPEND(r,x);} return r;} DISPLAY(keep([5,1,9,3,7],3,7));`,o:["[5, 3, 7]","[5]","[3, 5, 7]","[5, 9, 3, 7]"],a:0,
e:"A filter keeps the ORIGINAL order (it doesn't sort). ≥ and ≤ include the endpoints 3 and 7."},

{t:"pattern",d:3,s:"js",multi:1,q:"list = [4, 9, 2, 9]. Which TWO segments set best to the index of the LAST occurrence of the maximum (3)? (Select two.)",
o:["var best = 0;\nfor (var i = 1; i < list.length; i++) {\n  if (list[i] >= list[best]) {\n    best = i;\n  }\n}","var best = list.length - 1;\nfor (var i = list.length - 2; i >= 0; i--) {\n  if (list[i] > list[best]) {\n    best = i;\n  }\n}","var best = 0;\nfor (var i = 1; i < list.length; i++) {\n  if (list[i] > list[best]) {\n    best = i;\n  }\n}","var best = 0;\nfor (var i = 0; i < list.length; i++) {\n  if (list[i] > best) {\n    best = list[i];\n  }\n}"],a:[0,1],codeOpts:1,
vo:{setup:`var list = [4, 9, 2, 9];`,after:`console.log(best);`,expect:`3`},
e:"Going forward with >= lets a later tie take over. Going BACKWARD with > keeps the first max it finds from the end, which is the last one. The third option keeps the first 9 (index 1). The fourth stores the VALUE 9, not an index."},

{t:"pattern",d:3,s:"js",out:1,q:"This should check whether 7 is in the list. What is displayed?",c:`var list = [3, 7, 5];
var found = false;
for (var i = 0; i < list.length; i++) {
  if (list[i] == 7) {
    found = true;
  } else {
    found = false;
  }
}
console.log(found);`,o:["false","true","undefined","Infinite loop"],a:0,
e:"The else overwrites found on every element that isn't 7. At index 1 it becomes true, but at index 2 (5) it's set back to false. Fix: remove the else entirely."},

{t:"pattern",d:2,s:"js",out:1,c:`var a = [5, 1, 4, 2, 3];
var s = 0;
for (var i = 0; i < a.length; i += 2) {
  s = s + a[i];
}
console.log(s);`,o:["12","3","15","6"],a:0,
e:"Partial traversal: i = 0, 2, 4, so the values are 5 + 4 + 3 = 12. (3 is what you'd get adding the odd INDEXES' values, 1 + 2.)"},

{t:"pattern",d:3,s:"js",out:1,c:`var a = [3, 1, 4, 1, 5];
var mx = a[0];
var out = [];
for (var i = 0; i < a.length; i++) {
  if (a[i] > mx) {
    mx = a[i];
  }
  appendItem(out, mx);
}
console.log(out);`,o:["[3, 3, 4, 4, 5]","[3, 4, 5]","[3, 1, 4, 1, 5]","[5, 5, 5, 5, 5]"],a:0,
e:"appendItem is OUTSIDE the if, so it runs on every pass and records the running max so far. Only 3 values would be added if it were inside the if."},

{t:"pattern",d:3,s:"js",out:1,c:`var a = [1, 2, 3];
var c = 0;
for (var i = 0; i < a.length; i++) {
  for (var j = i + 1; j < a.length; j++) {
    if (a[i] + a[j] == 4) {
      c++;
    }
  }
}
console.log(c);`,o:["1","2","3","0"],a:0,
e:"j starts at i + 1, so each PAIR is checked once and nothing is paired with itself: (1,2) = 3, (1,3) = 4 ✓, (2,3) = 5. 2+2 is never checked."},

{t:"pattern",d:2,s:"txt",q:"Which needs a NEW empty list created before the loop?",
o:["Filter","Map (changing elements in place)","Reduce to a sum","Finding the index of the max"],a:0,
e:"A filter builds a new list (var out = [];) and appends the items that pass. Map changes the list in place, and reduce/find store ONE value in a variable."}
);
