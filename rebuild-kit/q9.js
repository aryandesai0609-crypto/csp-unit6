// PART 9: Code Studio-style "Errors & What Happens" + hard App Lab app/bug questions
Q.push(
// ===================== ERRORS & WHAT HAPPENS =====================
{t:"errors",d:2,s:"js",q:"What is displayed when this code runs?",c:`var scores = [88, 92, 75];
console.log(scores[scores.length]);`,
o:["undefined","75","NaN","An error: the index is out of range, and the program stops"],a:0,xo:"undefined",
e:"scores.length is 3, but the last index is 2. In App Lab, reading an index that doesn't exist gives undefined. It is NOT an error (that's the AP pseudocode rule)."},

{t:"errors",d:3,s:"js",q:"This code is supposed to display the total of the list. What is actually displayed?",c:`var nums = [4, 6, 8];
var total = 0;
for (var i = 0; i <= nums.length; i++) {
  total = total + nums[i];
}
console.log(total);`,
o:["NaN","18","undefined","An error occurs because nums[3] does not exist"],a:0,xo:"NaN",
e:"i <= nums.length runs one extra time with i = 3. nums[3] is undefined, and 18 + undefined is NaN (not a number). There is no error, and once total is NaN it stays NaN."},

{t:"errors",d:3,s:"js",q:"What happens when this code runs?",c:`var price = 12;
var qty = 3;
console.log(price);
var cost = price * qyt;
console.log(cost);`,
o:["12 is displayed, then an error because qyt is not defined; the last line never runs","An error occurs before anything is displayed, because qyt is not defined","12 is displayed, then NaN","12 is displayed, then 36"],a:0,xo:"12\nERROR: qyt is not defined",
e:"Code runs top to bottom, so 12 prints first. Then the misspelled name qyt was never declared, which is an error (\"qyt is not defined\") that stops the program. It doesn't turn into NaN; using a name that doesn't exist is an error."},

{t:"errors",d:2,s:"js",q:"The text input <code>ageInput</code> contains 15. What is displayed?",c:`var age = getText("ageInput");
var nextYear = age + 1;
console.log(nextYear);`,init:{ageInput:"15"},
o:["151","16","15 1","NaN"],a:0,xo:"151",
e:"getText always returns a STRING (\"15\"). A string + a number glues them together: \"15\" + 1 = \"151\". Use getNumber to get a real number."},

{t:"errors",d:3,s:"js",codeOpts:1,nocheck:1,q:"The text input <code>ageInput</code> contains 15. The code below displays 151 instead of 16. Which change makes it display 16?",c:`var age = getText("ageInput");
var nextYear = age + 1;
console.log(nextYear);`,
o:[`var age = getNumber("ageInput");`,`var nextYear = getNumber(age) + 1;`,`var nextYear = "age" + 1;`,`var age = getText("ageInput") + 0;`],a:0,
e:"getNumber(\"ageInput\") reads the input as a number, so 15 + 1 = 16. getNumber needs an element ID, not a variable holding text. \"age\" + 1 is the text \"age1\", and getText(...) + 0 glues a 0 on (\"150\"), which makes it worse."},

{t:"errors",d:2,s:"js",lines:1,q:"What is displayed when this code runs? (Each console.log prints on its own line.)",c:`for (var i = 0; i < 3; i++) {
  console.log("hi");
}
console.log(i);`,
o:["hi\nhi\nhi\n3","hi\nhi\nhi\n2","hi\nhi\nhi\nundefined","hi hi hi\n3"],a:0,
e:"A var made in a for loop still exists after the loop. The loop stops when i < 3 is false, so i is 3, not 2. Each console.log is its own line, so the three his aren't on one line."},

{t:"errors",d:3,s:"js",q:"The user clicks <code>startBtn</code>, then clicks <code>addBtn</code>. What happens?",c:`onEvent("startBtn", "click", function() {
  var bonusPts = 10;
});
onEvent("addBtn", "click", function() {
  bonusPts = bonusPts + 5;
  console.log(bonusPts);
});`,clicks:["startBtn","addBtn"],
o:["An error, because bonusPts only exists inside the startBtn event","15 is displayed","5 is displayed","NaN is displayed, because bonusPts is undefined in the second event"],a:0,xo:"ERROR: bonusPts is not defined",
e:"bonusPts is declared with var INSIDE the first event's function, so it is local: it disappears when that function ends. The second event reads a name that doesn't exist, so it's an error, not NaN. Declare it at the top (global) to share it."},

{t:"errors",d:2,s:"js",q:"What is displayed?",c:`var temps = [70, 72];
var next = temps[2] + 1;
console.log(next);`,
o:["NaN","undefined","1","73"],a:0,xo:"NaN",
e:"temps[2] doesn't exist, so it's undefined. undefined + 1 is NaN. Reading a missing index gives undefined, but doing MATH with it gives NaN."},

{t:"errors",d:3,s:"js",lines:1,q:"This code is supposed to remove every 5 from the list. What is displayed?",c:`var list = [5, 5, 8, 5];
for (var i = 0; i < list.length; i++) {
  if (list[i] == 5) {
    removeItem(list, i);
  }
}
console.log(list);`,
o:["[5, 8]","[8]","[5, 8, 5]","[8, 5]"],a:0,
e:"When i = 0 the first 5 is removed and the second 5 slides into index 0, but i moves on to 1, so it's skipped. Then the last 5 (index 2) is removed. Result: [5, 8]. There's no error, just a wrong answer. Loop backward when removing."},

{t:"errors",d:2,s:"js",q:"What happens when this code runs?",c:`var n = 1;
while (n != 10) {
  n = n + 2;
}
console.log(n);`,
o:["Nothing is displayed; the loop never ends","11 is displayed","9 is displayed","10 is displayed"],a:0,xo:"INFINITE",
e:"n goes 1, 3, 5, 7, 9, 11, … and is never exactly 10, so n != 10 is always true. It's an infinite loop, and console.log never runs. Using n < 10 would stop it at 11."},

{t:"errors",d:3,s:"js",q:"What happens when this code runs?",c:`var colors = ["red", "blue"];       // line 1
console.log(colors[1]);             // line 2
appendItem(colors, "green");        // line 3
console.log(colours.length);        // line 4
console.log(colors.length);         // line 5`,
o:["blue is displayed, then an error on line 4 stops the program","blue is displayed, then an error on line 4, then 3 is displayed","An error on line 4 before anything is displayed","blue, then undefined, then 3"],a:0,xo:"blue\nERROR: colours is not defined",
e:"Line 2 prints blue (index 1). Line 4 uses colours (with a u), which was never declared, so the program stops right there. Line 5 never runs. Lines BEFORE the error still ran."},

{t:"errors",d:3,s:"js",q:"What happens when this code runs?",c:`var names = ["Ana", "Ben"];
appendItem(names, "Cy");
console.log(names.length);
apendItem(names, "Dee");
console.log(names.length);`,
o:["3 is displayed, then an error because apendItem is not defined","3 is displayed, then 4","3 is displayed, then 3","An error occurs before anything is displayed"],a:0,xo:"3\nERROR: apendItem is not defined",
e:"The first appendItem works, so 3 prints. apendItem (one p) is a function that doesn't exist, so that line is an error and the program stops. The last line never runs."},

{t:"errors",d:3,s:"js",q:"Which statement best describes what this code displays each time it runs?",c:`var tips = ["Drink water", "Sleep", "Stretch"];
var pick = tips[randomNumber(0, tips.length)];
console.log(pick);`,randv:[3],
o:["Usually a tip, but sometimes undefined","Usually a tip, but sometimes an error stops the program","Always one of the three tips","Usually a tip, but the first tip is never picked"],a:0,xo:"undefined",
e:"randomNumber(0, 3) can return 0, 1, 2, or 3. Index 3 doesn't exist, so that time the result is undefined. That's not an error in App Lab. Use randomNumber(0, tips.length - 1)."},

{t:"errors",d:3,s:"js",lines:1,q:"What is displayed?",c:`var a = ["4", "5"];
var sum = 0;
for (var i = 0; i < a.length; i++) {
  sum = sum + a[i];
}
console.log(sum);`,
o:["045","9","45","NaN"],a:0,
e:"The list holds STRINGS (\"4\" and \"5\"). 0 + \"4\" glues to \"04\", then \"04\" + \"5\" = \"045\". The leading 0 stays because sum started as the number 0 and turned into text."},

{t:"errors",d:3,s:"js",q:"What is displayed?",c:`function double(x) {
  var result = x * 2;
}
var y = double(4);
console.log(y);`,
o:["undefined","8","NaN","An error, because result is not defined outside the function"],a:0,xo:"undefined",
e:"The function calculates 8 but never RETURNS it. A function with no return statement gives back undefined, so y is undefined. Nothing outside the function uses result, so there's no error."},

{t:"errors",d:3,s:"js",q:"What happens when this code runs?",c:`function makeTotal(list) {
  var grandSum = 0;
  for (var i = 0; i < list.length; i++) {
    grandSum = grandSum + list[i];
  }
  return grandSum;
}
var t = makeTotal([3, 4]);
console.log(t);
console.log(grandSum);`,
o:["7 is displayed, then an error because grandSum only exists inside the function","7 is displayed, then 7","7 is displayed, then 0","An error occurs before anything is displayed"],a:0,xo:"7\nERROR: grandSum is not defined",
e:"grandSum is a LOCAL variable of makeTotal. The returned value (7) is stored in t and printed. Outside the function grandSum doesn't exist, so the last line is an error."},

{t:"errors",d:3,s:"js",lines:1,q:"The text input <code>qty</code> contains 4. What is displayed?",c:`var q = getText("qty");
console.log(q * 3);
console.log(q + 3);`,init:{qty:"4"},
o:["12\n43","12\n7","43\n43","12\n12"],a:0,
e:"q is the string \"4\". * only does math, so \"4\" * 3 = 12. But + with a string GLUES: \"4\" + 3 = \"43\". Only + has this problem."},

{t:"errors",d:3,s:"js",q:"The screen has a label with the ID <code>statusLabel</code>. What happens when this code runs?",c:`var msg = "Saved!";
setText("statusLable", msg);
console.log("done");`,
o:["App Lab shows a warning that statusLable doesn't exist, and done is still displayed","An error stops the program, so done is never displayed","done is displayed and the label shows Saved!","done is displayed and no warning appears"],a:0,xo:"done",
e:"The ID is misspelled (Lable). App Lab shows a WARNING that the element doesn't exist and keeps running, so done still prints, but the label never changes. ID typos are warnings, not program-stopping errors."},

{t:"errors",d:3,s:"js",lines:1,q:"This code is supposed to display the highest score. What is displayed?",c:`var scores = [90, 70, 85];
var max = 0;
for (var i = 1; i < scores.length; i++) {
  if (scores[i] > max) {
    max = scores[i];
  }
}
console.log(max);`,
o:["85","90","70","0"],a:0,
e:"The loop starts at i = 1, so it never looks at scores[0] (the 90). It finds the max of 70 and 85, which is 85. No error, just a wrong answer from skipping index 0."},

{t:"errors",d:3,s:"js",lines:1,q:"What is displayed? (Each console.log prints on its own line.)",c:`var level = 1;
if (level = 3) {
  console.log("Boss");
} else {
  console.log("Normal");
}
console.log(level);`,
o:["Boss\n3","Normal\n1","Boss\n1","Normal\n3"],a:0,
e:"A single = ASSIGNS 3 to level. It doesn't compare, and the 3 counts as true, so Boss prints and level is now 3. To compare, use ==."},

{t:"errors",d:3,s:"js",lines:1,q:"What is displayed?",c:`var a = [1, 2];
var b = a;
appendItem(b, 3);
console.log(a);`,
o:["[1, 2, 3]","[1, 2]","[3]","[1, 2, 3, 3]"],a:0,
e:"In App Lab, var b = a does NOT copy the list. a and b are two names for the SAME list, so appending to b changes a too. (AP pseudocode is different: aList ← bList makes a copy.)"},

{t:"errors",d:3,s:"js",q:"What is displayed?",c:`var pts = [3, 6, 9];
var sum = 0;
for (var i = 0; i < pts.lenght; i++) {
  sum = sum + pts[i];
}
console.log(sum);`,
o:["0","18","An error, because lenght is not a property of the list","NaN"],a:0,xo:"0",
e:"pts.lenght (misspelled) is undefined, not an error. 0 < undefined is false, so the loop never runs and sum stays 0. A misspelled PROPERTY gives undefined; a misspelled VARIABLE or FUNCTION name is an error."},

{t:"errors",d:3,s:"js",q:"What happens when this code runs?",c:`var list = [1, 2];
for (var i = 0; i < list.length; i++) {
  appendItem(list, list[i] * 2);
}
console.log(list);`,
o:["Nothing is displayed; the loop never ends because the list keeps growing","[1, 2, 2, 4]","[2, 4]","[1, 2, 2, 4, 4, 8]"],a:0,xo:"INFINITE",
e:"Every pass adds an item, so list.length grows as fast as i does, and i never catches up. Infinite loop. Save the starting length in a variable first."},

{t:"errors",d:3,s:"js",codeOpts:1,q:"This code is supposed to display 18, but it displays NaN. Which loop should replace the one in the code so it displays 18?",c:`var nums = [4, 6, 8];
var total = 0;
for (var i = 0; i <= nums.length; i++) {
  total = total + nums[i];
}
console.log(total);`,
o:["for (var i = 0; i < nums.length; i++) {\n  total = total + nums[i];\n}","for (var i = 1; i <= nums.length; i++) {\n  total = total + nums[i];\n}","for (var i = 0; i < nums.length - 1; i++) {\n  total = total + nums[i];\n}","for (var i = 0; i <= nums.length - 2; i++) {\n  total = total + nums[i];\n}"],a:0,
vo:{setup:`var nums = [4, 6, 8];
var total = 0;`,after:`console.log(total);`,expect:`18`},
e:"Valid indexes are 0 through length - 1, so you need i = 0 with i < nums.length. Starting at 1 skips the 4 and still reads nums[3] (NaN). length - 1 and <= length - 2 both stop one early (10)."},

// ===================== HARD APP LAB APPS & BUGS =====================
{t:"applab",d:3,s:"js",screen:"parkName",q:"The user clicks <code>rightBtn</code> 4 times. What does the <code>parkName</code> label show?",c:`var parks = ["Yosemite", "Zion", "Acadia"];
var index = 0;
onEvent("rightBtn", "click", function() {
  if (index < parks.length - 1) {
    index = index + 1;
  }
  setText("parkName", parks[index]);
});`,clicks:["rightBtn","rightBtn","rightBtn","rightBtn"],
o:["Acadia","undefined","Yosemite","Zion"],a:0,
e:"index only goes up while it's less than 2 (length - 1), so it stops at 2. Extra clicks keep showing parks[2], Acadia. This is the \"stop at the end\" pattern from the National Parks app."},

{t:"applab",d:3,s:"js",screen:"parkName",q:"This version uses a different condition. The user clicks <code>rightBtn</code> 3 times. What does <code>parkName</code> show?",c:`var parks = ["Yosemite", "Zion", "Acadia"];
var index = 0;
onEvent("rightBtn", "click", function() {
  if (index < parks.length) {
    index = index + 1;
  }
  setText("parkName", parks[index]);
});`,clicks:["rightBtn","rightBtn","rightBtn"],
o:["undefined","Acadia","Yosemite","Zion"],a:0,
e:"With index < parks.length, index can reach 3: clicks make it 1, 2, 3. parks[3] doesn't exist, so the label shows undefined. The correct check is index < parks.length - 1."},

{t:"applab",d:3,s:"js",screen:"song",q:"The user clicks <code>nextBtn</code> 4 times. What does the <code>song</code> label show?",c:`var songs = ["A", "B", "C", "D"];
var i = 0;
onEvent("nextBtn", "click", function() {
  i = i + 1;
  if (i > songs.length) {
    i = 0;
  }
  setText("song", songs[i]);
});`,clicks:["nextBtn","nextBtn","nextBtn","nextBtn"],
o:["undefined","A","D","B"],a:0,
e:"Clicks make i 1, 2, 3, 4. When i is 4, 4 > 4 is false, so it does NOT wrap, and songs[4] is undefined. The wrap check should be i >= songs.length (or i > songs.length - 1)."},

{t:"applab",d:3,s:"js",screen:"label",q:"The user clicks <code>nextBtn</code> 3 times. What does <code>label</code> show?",c:`var pics = ["cat.png", "dog.png", "fox.png"];
onEvent("nextBtn", "click", function() {
  var index = 0;
  index = index + 1;
  setText("label", pics[index]);
});`,clicks:["nextBtn","nextBtn","nextBtn"],
o:["dog.png","fox.png","undefined","cat.png"],a:0,
e:"index is created INSIDE the event, so it resets to 0 on every click and becomes 1 every time. The label is stuck on pics[1]. Counters that need to remember must be global (declared outside)."},

{t:"applab",d:3,s:"js",q:"The user types <code>Shoes</code> into <code>itemInput</code> and clicks <code>addBtn</code> TWICE without typing anything else. What is the LAST line displayed?",c:`var wishList = [];
onEvent("addBtn", "click", function() {
  appendItem(wishList, getText("itemInput"));
  setText("itemInput", "");
  console.log(wishList);
});`,init:{itemInput:"Shoes"},clicks:["addBtn","addBtn"],
o:['["Shoes", ""]','["Shoes", "Shoes"]','["Shoes"]','["", ""]'],a:0,xo:'["Shoes"]\n["Shoes", ""]',
e:"After the first click the input is cleared to \"\". The second click reads that empty text and appends it, so the list ends with an empty string. Wish List apps should check that the input isn't empty before appending."},

{t:"applab",d:3,s:"js",lines:1,q:"The Dogs table has Name = Rex, Bo, Max, Ivy and Weight = 65, 50, 80, 20 (same row order). What is displayed?",c:`var names = getColumn("Dogs", "Name");
var weights = getColumn("Dogs", "Weight");
var big = [];
for (var i = 0; i < weights.length; i++) {
  if (weights[i] > 50) {
    appendItem(big, names[i]);
  }
}
console.log(big);`,tables:{"Dogs.Name":["Rex","Bo","Max","Ivy"],"Dogs.Weight":[65,50,80,20]},
o:['["Rex", "Max"]','["Rex", "Bo", "Max"]','[65, 80]','["Bo", "Max"]'],a:0,
e:"Parallel lists: the same i matches a name to its weight. Only 65 and 80 are > 50 (50 is NOT > 50), and it appends names[i], not weights[i]."},

{t:"bugs",d:3,s:"js",lines:1,q:"This is supposed to display the average of the temperatures that are 70 or higher. What is actually displayed?",c:`var temps = [60, 75, 90, 45];
var sum = 0;
var count = 0;
for (var i = 0; i < temps.length; i++) {
  if (temps[i] >= 70) {
    sum = sum + temps[i];
    count++;
  }
}
console.log(sum / temps.length);`,
o:["41.25","82.5","67.5","165"],a:0,
e:"sum is 75 + 90 = 165, but it divides by temps.length (4) instead of count (2): 165 / 4 = 41.25. The intended answer was 82.5."},

{t:"bugs",d:3,s:"js",lines:1,q:"This is supposed to display the biggest change in the list. What is displayed?",c:`var changes = [-4, -9, -2];
var best = 0;
for (var i = 0; i < changes.length; i++) {
  if (changes[i] > best) {
    best = changes[i];
  }
}
console.log(best);`,
o:["0","-2","-9","-4"],a:0,
e:"best starts at 0, and no negative number is > 0, so it never changes. The real max is -2. Start with best = changes[0]."},

{t:"applab",d:3,s:"js",lines:1,q:"A Lock Screen Maker-style loop draws one dot for each pass of the inner loop. What is displayed?",c:`var count = 0;
for (var row = 0; row < 3; row++) {
  for (var col = row; col < 3; col++) {
    count++;
  }
}
console.log(count);`,
o:["6","9","3","5"],a:0,
e:"The inner loop starts at col = row, so it runs 3, then 2, then 1 times: 3 + 2 + 1 = 6. It would only be 9 if col always started at 0."},

{t:"applab",d:3,s:"js",lines:1,q:"randomNumber returns 2, then 0, then 2. What is displayed?",c:`var colors = ["red", "blue", "green"];
var out = "";
for (var i = 0; i < 3; i++) {
  out = out + colors[randomNumber(0, colors.length - 1)] + " ";
}
console.log(out);`,randv:[2,0,2],
o:["green red green","blue red blue","red blue red","green\nred\ngreen"],a:0,
e:"Indexes 2, 0, 2 are green, red, green. They're added to ONE string, and console.log runs once AFTER the loop, so everything is on one line, not line by line."},

{t:"bugs",d:3,s:"js",lines:1,q:"What is displayed? (Each console.log prints on its own line.)",c:`var nums = [2, 4, 6];
var line = "";
for (var i = 0; i < nums.length; i++) {
  line = line + nums[i];
}
console.log(line);
console.log(nums.length);`,
o:["246\n3","2\n4\n6\n3","12\n3","246\n6"],a:0,
e:"line starts as a string, so + glues: \"246\" (not 12). console.log(line) runs ONCE after the loop, so the digits are together on one line. Then the length, 3, goes on the next line."},

{t:"applab",d:3,s:"js",screen:"countLabel",q:"The app starts, then the user clicks <code>nextBtn</code> 2 times. What does <code>countLabel</code> show?",c:`var items = ["pen", "cup", "hat"];
var index = 0;
function updateScreen() {
  setText("itemLabel", items[index]);
  setText("countLabel", (index + 1) + " of " + items.length);
}
onEvent("nextBtn", "click", function() {
  index = index + 1;
  updateScreen();
});
updateScreen();`,clicks:["nextBtn","nextBtn"],
o:["3 of 3","2 of 3","3 of 2","4 of 3"],a:0,
e:"Two clicks make index 2. The label shows index + 1, so \"3 of 3\". The parentheses make index + 1 happen as math BEFORE the string is glued on."},

{t:"bugs",d:3,s:"js",screen:"wordLabel",q:"The app starts, then the user clicks <code>nextBtn</code> 2 times. What does <code>wordLabel</code> show?",c:`var index = 0;
var words = ["one", "two", "three"];
function updateScreen() {
  setText("wordLabel", words[index]);
}
onEvent("nextBtn", "click", function() {
  index = index + 1;
});
updateScreen();`,clicks:["nextBtn","nextBtn"],
o:["one","three","two","undefined"],a:0,
e:"The click changes index to 2, but updateScreen() is never called inside the event, so the screen never updates. It still shows \"one\". Changing a variable doesn't change the screen by itself."},

{t:"bugs",d:3,s:"js",screen:"scoreLabel",q:"The user clicks <code>btn</code> once. What does <code>scoreLabel</code> show?",c:`var score = 4;
onEvent("btn", "click", function() {
  score = score + 1;
  setText("scoreLabel", "Score: " + score + 1);
});`,clicks:["btn"],
o:["Score: 51","Score: 6","Score: 5","Score: 41"],a:0,
e:"score becomes 5. Then left to right: \"Score: \" + 5 = \"Score: 5\", then + 1 glues another 1 on: \"Score: 51\". To show 6, use \"Score: \" + (score + 1)."},

{t:"bugs",d:3,s:"js",screen:"out",q:"The user clicks <code>btn</code> 2 times. What does <code>out</code> show?",c:`var clicks = 0;
onEvent("btn", "click", function() {
  var clicks = clicks + 1;
  setText("out", clicks);
});`,clicks:["btn","btn"],
o:["NaN","1","2","undefined"],a:0,
e:"The var inside the event makes a NEW local clicks that hides the global one. That local starts as undefined, so undefined + 1 = NaN, every click. Remove the inner var to update the global counter."},

{t:"bugs",d:3,s:"js",lines:1,q:"What is displayed? (Each console.log prints on its own line.)",c:`var grades = [91, 78, 85, 64, 99];
var aCount = 0;
for (var i = 0; i < grades.length; i++) {
  if (grades[i] > 90) {
    aCount++;
  } else if (grades[i] > 80) {
    console.log("B: " + grades[i]);
  }
}
console.log(aCount);`,
o:["B: 85\n2","B: 85\nB: 91\n2","2\nB: 85","B: 85 2"],a:0,
e:"91 and 99 go to the first branch (aCount = 2). Only 85 reaches the else if, since 91 never gets there. The B line prints DURING the loop, and the count prints after it, on its own line."},

{t:"applab",d:3,s:"js",lines:1,q:"In this Random Forecaster-style code, randomNumber returns 3, 4, 1, then 10. What is displayed?",c:`var forecast = [];
for (var day = 0; day < 4; day++) {
  var roll = randomNumber(1, 10);
  if (roll <= 3) {
    appendItem(forecast, "rain");
  } else {
    appendItem(forecast, "sun");
  }
}
console.log(forecast);`,randv:[3,4,1,10],
o:['["rain", "sun", "rain", "sun"]','["sun", "sun", "rain", "sun"]','["rain", "rain", "rain", "sun"]','["sun", "rain", "sun", "rain"]'],a:0,
e:"3 <= 3 is rain (the boundary counts), 4 is sun, 1 is rain, 10 is sun. Rolls 1-3 out of 10 give a 30% chance of rain."},

{t:"bugs",d:3,s:"js",lines:1,q:"This is supposed to double every price. What is displayed?",c:`var prices = [5, 10, 15];
for (var i = 1; i <= prices.length - 1; i++) {
  prices[i] = prices[i] * 2;
}
console.log(prices);`,
o:["[5, 20, 30]","[10, 20, 30]","[10, 20, 15]","[5, 20, 30, NaN]"],a:0,
e:"i runs 1 and 2, so index 0 (the 5) is skipped, but the last element IS included (i <= 2). Starting at 1 is the bug; the end condition is fine."},

{t:"bugs",d:3,s:"js",codeOpts:1,q:"<code>var s = [50, 40, 70, 30];</code> Which loop removes EVERY score below 60, leaving <code>[70]</code>?",
o:["for (var i = s.length - 1; i >= 0; i--) {\n  if (s[i] < 60) {\n    removeItem(s, i);\n  }\n}","for (var i = 0; i < s.length; i++) {\n  if (s[i] < 60) {\n    removeItem(s, i);\n  }\n}","for (var i = s.length; i > 0; i--) {\n  if (s[i] < 60) {\n    removeItem(s, i);\n  }\n}","for (var i = 0; i < s.length; i++) {\n  if (s[i] < 60) {\n    removeItem(s, i);\n    i++;\n  }\n}"],a:0,
vo:{setup:`var s = [50, 40, 70, 30];`,after:`console.log(s);`,expect:`[70]`},
e:"Going backward from the last index (length - 1) means a removal never shifts an item you haven't checked yet. Going forward skips the 40. Starting at s.length reads a missing index and never reaches index 0. Adding i++ after a removal skips even more."},

{t:"applab",d:3,s:"js",lines:1,q:"The Pets table has Type = cat, dog, cat, cat and Age = 4, 10, 2, 9. What is displayed?",c:`var types = getColumn("Pets", "Type");
var ages = getColumn("Pets", "Age");
var total = 0;
var count = 0;
for (var i = 0; i < types.length; i++) {
  if (types[i] == "cat") {
    total = total + ages[i];
    count++;
  }
}
console.log(total / count);`,tables:{"Pets.Type":["cat","dog","cat","cat"],"Pets.Age":[4,10,2,9]},
o:["5","6.25","3.75","7.5"],a:0,
e:"The cats' ages are 4 + 2 + 9 = 15, and count is 3, so 15 / 3 = 5. Dividing by all 4 pets gives 3.75, and averaging every age gives 6.25."},

{t:"bugs",d:3,s:"js",screen:"result",q:"The user types <code>B34</code> into <code>codeInput</code> and clicks <code>checkBtn</code>. What does <code>result</code> show?",c:`var codes = ["A12", "B34", "C56"];
onEvent("checkBtn", "click", function() {
  var guess = getText("codeInput");
  var msg = "Not found";
  for (var i = 0; i < codes.length; i++) {
    if (codes[i] == guess) {
      msg = "Found";
    } else {
      msg = "Not found";
    }
  }
  setText("result", msg);
});`,init:{codeInput:"B34"},clicks:["checkBtn"],
o:["Not found","Found","FoundNot found","undefined"],a:0,
e:"B34 matches at i = 1, but the loop keeps going, and C56 doesn't match, so the else sets msg back to \"Not found\". Only the LAST comparison counts. Remove the else."}
);
