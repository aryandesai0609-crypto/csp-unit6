// PART 8: Code Studio App Lab: output & display format + hard app-based questions
Q.push(
// ================= OUTPUT & DISPLAY FORMAT =================
{t:"output",d:2,s:"js",lines:1,q:"What is displayed in the console?",c:`var nums = [4, 7, 1];
for (var i = 0; i < nums.length; i++) {
  console.log(nums[i] * 2);
}`,o:["8\n14\n2","8 14 2","[8, 14, 2]","4\n7\n1"],a:0,
e:"console.log is INSIDE the loop, so it runs once per pass, and every console.log starts a NEW line. Three passes = three lines."},

{t:"output",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var nums = [4, 7, 1];
var out = "";
for (var i = 0; i < nums.length; i++) {
  out = out + nums[i] + ", ";
}
console.log(out);`,o:["4, 7, 1, ","4, 7, 1","4,\n7,\n1,","4\n7\n1"],a:0,
e:"The loop only BUILDS the string, and the one console.log after the loop prints it all on ONE line. The comma is added after every value, including the last one, so there's a trailing \", \"."},

{t:"output",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var out = "";
for (var i = 1; i <= 3; i++) {
  out = out + i;
  console.log(out);
}`,o:["1\n12\n123","123","1\n2\n3","1 12 123"],a:0,
e:"console.log is inside the loop, so it prints the string built SO FAR on every pass: 1, then 12, then 123, each on its own line."},

{t:"output",d:2,s:"js",screen:"display",q:"The app has a text area with the id \"display\". What does it show after this code runs?",c:`var names = ["Ava", "Ben", "Cy"];
for (var i = 0; i < names.length; i++) {
  setText("display", names[i]);
}`,o:["Cy","Ava\nBen\nCy","AvaBenCy","Ava"],a:0,
e:"setText REPLACES the text every time. It doesn't add to it. The loop sets Ava, then Ben, then Cy, and only the last one stays on screen."},

{t:"output",d:3,s:"js",screen:"display",q:"What does the text area \"display\" show after this code runs?",c:`var names = ["Ava", "Ben", "Cy"];
var text = "";
for (var i = 0; i < names.length; i++) {
  text = text + names[i] + "\\n";
}
setText("display", text);`,o:["Ava\nBen\nCy","AvaBenCy","Ava Ben Cy","Cy"],a:0,
e:"text ACCUMULATES every name plus \"\\n\" (a new line), and setText runs once after the loop. So all three names show, line after line."},

{t:"output",d:3,s:"js",screen:"display",q:"What does the text area \"display\" show after this code runs?",c:`var names = ["Ava", "Ben", "Cy"];
var text = "";
for (var i = 0; i < names.length; i++) {
  text = names[i] + " " + text;
}
setText("display", text);`,o:["Cy Ben Ava","Ava Ben Cy","Cy\nBen\nAva","Cy"],a:0,
e:"Each new name is put in FRONT of the old text (names[i] + \" \" + text), so the order comes out reversed, all on one line separated by spaces."},

{t:"output",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var a = "4";
var b = 5;
console.log(a + b);
console.log(b + b + a);
console.log(a + b + b);`,o:["45\n104\n455","9\n14\n14","45\n554\n455","45 104 455"],a:0,
e:"+ works left to right. \"4\" + 5 glues to \"45\". In b + b + a, the 5 + 5 happens first (both numbers) = 10, THEN it glues \"4\" to get \"104\". In a + b + b, the first + already made a string, so everything after it glues: \"455\"."},

{t:"output",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var pets = ["cat", "dog"];
appendItem(pets, "fish");
console.log("Pets: " + pets);
console.log(pets.length);`,o:["Pets: cat,dog,fish\n3","Pets: [cat, dog, fish]\n3","Pets: cat,dog,fish 3","Pets: cat,dog,fish\n2"],a:0,
e:"When you glue a list onto a string with +, the list turns into its values separated by commas with NO spaces and no brackets. Then the second console.log prints the length, 3, on its own line."},

{t:"output",d:2,s:"js",lines:1,q:"What is displayed in the console?",c:`var s = [2, 5, 8];
for (var i = 0; i < s.length; i++) {
  s[i] = s[i] + i;
}
console.log(s);`,o:["[2, 6, 10]","[3, 7, 11]","2\n6\n10","[2, 5, 8]"],a:0,
e:"A map that adds each element's INDEX: 2+0, 5+1, 8+2. The console.log is after the loop and prints the whole list once."},

{t:"output",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var total = 0;
for (var i = 1; i <= 3; i++) {
  total = total + i;
}
console.log("Total: " + total);
console.log("Total:" + total);`,o:["Total: 6\nTotal:6","Total: 6\nTotal: 6","Total:6\nTotal:6","Total: 6 Total:6"],a:0,
e:"With +, the string is glued exactly as written. The first string \"Total: \" ends with a space, but \"Total:\" does not. Two console.logs = two lines."},

{t:"output",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var list = [3, 6, 9];
for (var i = 0; i <= list.length; i++) {
  console.log(list[i]);
}`,o:["3\n6\n9\nundefined","3\n6\n9","3\n6\n9\n0","3 6 9 undefined"],a:0,
e:"i <= list.length runs one extra time with i = 3. In App Lab, list[3] doesn't exist, so it prints undefined (no error), on its own line."},

{t:"output",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var scores = [88, 92, 75];
for (var i = 0; i < scores.length; i++) {
  if (scores[i] > 80) {
    console.log(i);
  }
}`,o:["0\n1","88\n92","1\n2","0 1"],a:0,
e:"It prints i, the INDEX, not scores[i]. Indexes 0 and 1 have values over 80. Separate console.logs = separate lines."},

{t:"output",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var x = 1;
while (x < 20) {
  x = x * 3;
  console.log(x);
}`,o:["3\n9\n27","1\n3\n9","1\n3\n9\n27","3\n9"],a:0,
e:"x is updated BEFORE it's printed, so the first line is 3, not 1. When x = 9 the condition is still true, so it becomes 27 and prints 27 before the loop checks again and stops."},

{t:"output",d:2,s:"js",lines:1,q:"What is displayed in the console?",c:`var x = 1;
while (x < 20) {
  x = x * 3;
}
console.log(x);`,o:["27","9","3\n9\n27","81"],a:0,
e:"The console.log is AFTER the loop, so it prints only once, with the final value. 1 → 3 → 9 → 27, then 27 < 20 is false."},

{t:"output",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var out = "";
for (var r = 1; r <= 2; r++) {
  for (var c = 1; c <= 3; c++) {
    out = out + c;
  }
  out = out + "\\n";
}
console.log(out);`,o:["123\n123","123123","1\n2\n3\n1\n2\n3","123\n123\n123"],a:0,
e:"The inner loop glues 1, 2, 3 onto one row. The \"\\n\" is added only after each FULL row (it's in the outer loop), so there are 2 rows of 123."},

{t:"output",d:3,s:"js",screen:"countLabel",clicks:["addBtn","addBtn","addBtn"],q:"The user clicks addBtn 3 times. What does countLabel show?",c:`var count = 0;
onEvent("addBtn", "click", function() {
  count = count + 2;
  setText("countLabel", "Count: " + count);
});`,o:["Count: 6","Count: 2\nCount: 4\nCount: 6","Count: 246","Count: 2"],a:0,
e:"count is GLOBAL, so it keeps its value between clicks: 2, 4, 6. setText replaces the label each time, so only \"Count: 6\" is left."},

{t:"output",d:3,s:"js",screen:"countLabel",clicks:["addBtn","addBtn","addBtn"],q:"The user clicks addBtn 3 times. What does countLabel show?",c:`onEvent("addBtn", "click", function() {
  var count = 0;
  count = count + 2;
  setText("countLabel", "Count: " + count);
});`,o:["Count: 2","Count: 6","Count: 0","Count: 222"],a:0,
e:"count is created INSIDE the event, so it starts at 0 again on every click. Every click shows Count: 2."},

{t:"output",d:3,s:"js",lines:1,init:{boxA:"12",boxB:"30"},q:"The text box boxA contains 12 and boxB contains 30. What is displayed in the console?",c:`var x = getText("boxA") + getText("boxB");
var y = getNumber("boxA") + getNumber("boxB");
console.log(x);
console.log(y);`,o:["1230\n42","42\n42","1230\n1230","42\n1230"],a:0,
e:"getText always gives back a STRING, so + glues: \"1230\". getNumber gives back a number, so + adds: 42."},

{t:"output",d:3,s:"js",screen:"listOutput",q:"What does listOutput show after this code runs?",c:`var items = ["milk", "eggs"];
var text = "";
for (var i = 0; i < items.length; i++) {
  text = text + (i + 1) + ". " + items[i] + "\\n";
}
setText("listOutput", text);`,o:["1. milk\n2. eggs","01. milk\n11. eggs","1. milk 2. eggs","0. milk\n1. eggs"],a:0,
e:"The parentheses make i + 1 do math first (1, 2). Without them, text + i + 1 would glue \"0\" then \"1\". The \"\\n\" puts each item on its own line."},

{t:"output",d:3,s:"js",codeOpts:1,nocheck:1,q:"Which code segment displays <code>2 4 6</code> all on ONE line in the console?",
o:["var s = \"\";\nfor (var i = 2; i <= 6; i += 2) {\n  s = s + i + \" \";\n}\nconsole.log(s);","for (var i = 2; i <= 6; i += 2) {\n  console.log(i + \" \");\n}","var s = \"\";\nfor (var i = 2; i <= 6; i += 2) {\n  s = s + i + \" \";\n  console.log(s);\n}","var s = \"\";\nfor (var i = 2; i < 6; i += 2) {\n  s = s + i + \" \";\n}\nconsole.log(s);"],a:0,
e:"To get one line, build the whole string first and call console.log ONCE after the loop. A console.log inside the loop prints a new line every pass. i < 6 stops before 6."},

{t:"output",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var nums = [5, 10, 15];
var out = "";
for (var i = 0; i < nums.length; i++) {
  out = out + nums[i];
  if (i < nums.length - 1) {
    out = out + ", ";
  }
}
console.log(out);`,o:["5, 10, 15","5, 10, 15, ","5,\n10,\n15","51015"],a:0,
e:"The if only adds \", \" when i is NOT the last index (i < length - 1), so there's no trailing comma. It's all one string printed once, so it's on one line."},

{t:"output",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var score = 7;
console.log("Score: " + score + 3);
console.log("Score: " + (score + 3));
console.log(score + 3 + " points");`,o:["Score: 73\nScore: 10\n10 points","Score: 10\nScore: 10\n10 points","Score: 73\nScore: 10\n73 points","Score: 73 Score: 10 10 points"],a:0,
e:"Left to right: \"Score: \" + 7 is already a string, so + 3 glues to 73. Parentheses force the math first (10). In the last line, 7 + 3 are both numbers, so it adds to 10 BEFORE it reaches the string."},

{t:"output",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var a = [1, 2, 3];
while (a.length > 0) {
  removeItem(a, 0);
  console.log(a);
}`,o:["[2, 3]\n[3]\n[]","[2, 3]\n[3]","[1, 2, 3]\n[2, 3]\n[3]","[2, 3] [3] []"],a:0,
e:"It removes first, THEN prints, so the original list is never printed. The loop runs while the length is above 0, so the last pass prints the empty list []."},

// ================= CODE STUDIO APPS =================
{t:"lists",d:3,s:"js",screen:"parkName",clicks:["rightButton","rightButton","rightButton","rightButton"],q:"National Parks app. The user clicks rightButton 4 times. What does parkName show?",c:`var parks = ["Yosemite", "Zion", "Acadia"];
var index = 0;
onEvent("rightButton", "click", function() {
  if (index < parks.length - 1) {
    index = index + 1;
  }
  setText("parkName", parks[index]);
});`,o:["Acadia","undefined","Yosemite","Zion"],a:0,
e:"index only goes up while it's less than the LAST index (2). After 2 clicks it's at Acadia, and clicks 3 and 4 do nothing, so the button stops at the end."},

{t:"lists",d:3,s:"js",lines:1,clicks:["rightButton","rightButton","rightButton"],q:"The user clicks rightButton 3 times. What is displayed in the console?",c:`var parks = ["Yosemite", "Zion", "Acadia"];
var index = 0;
onEvent("rightButton", "click", function() {
  if (index < parks.length) {
    index = index + 1;
  }
  console.log(parks[index]);
});`,o:["Zion\nAcadia\nundefined","Zion\nAcadia\nAcadia","Zion\nAcadia\nYosemite","Zion\nAcadia"],a:0,
e:"The check uses parks.length (3) instead of length - 1, so on the 3rd click index goes from 2 to 3. parks[3] doesn't exist → undefined. This is the off-by-one bug from Lists Practice."},

{t:"lists",d:3,s:"js",lines:1,clicks:["rightButton","rightButton","rightButton","rightButton"],q:"The user clicks rightButton 4 times. What is displayed in the console?",c:`var parks = ["Yosemite", "Zion", "Acadia"];
var index = 0;
onEvent("rightButton", "click", function() {
  index = index + 1;
  if (index >= parks.length) {
    index = 0;
  }
  console.log(parks[index]);
});`,o:["Zion\nAcadia\nYosemite\nZion","Zion\nAcadia\nundefined\nYosemite","Yosemite\nZion\nAcadia\nYosemite","Zion\nAcadia\nAcadia\nAcadia"],a:0,
e:"This version WRAPS: when index reaches 3 (= length), it resets to 0 before printing, so it goes back to Yosemite. Click 1 prints Zion because index goes up before printing."},

{t:"lists",d:3,s:"js",screen:"parkName",clicks:["leftButton","rightButton","rightButton","rightButton","leftButton"],q:"The user clicks: left, right, right, right, left. What does parkName show at the end?",c:`var parks = ["Yosemite", "Zion", "Acadia"];
var index = 0;
onEvent("leftButton", "click", function() {
  if (index > 0) {
    index = index - 1;
  }
  setText("parkName", parks[index]);
});
onEvent("rightButton", "click", function() {
  if (index < parks.length - 1) {
    index = index + 1;
  }
  setText("parkName", parks[index]);
});`,o:["Zion","Acadia","Yosemite","undefined"],a:0,
e:"Track index: left at 0 stays 0, right → 1, right → 2, right stays 2 (already at the end), left → 1. parks[1] is Zion."},

{t:"lists",d:3,s:"js",screen:"listOutput",init:{itemInput:"skates"},clicks:["addButton","addButton"],q:"Wish List app. itemInput starts with the text skates. The user clicks addButton twice WITHOUT typing anything else. What does listOutput show? (Blank lines at the end are ignored.)",c:`var wishList = [];
onEvent("addButton", "click", function() {
  appendItem(wishList, getText("itemInput"));
  setText("itemInput", "");
  updateScreen();
});
function updateScreen() {
  var text = "";
  for (var i = 0; i < wishList.length; i++) {
    text = text + wishList[i] + "\\n";
  }
  setText("listOutput", text);
}`,o:["skates","skates\nskates","skates skates","nothing at all"],a:0,
e:"The first click adds \"skates\" and then CLEARS the input. The second click adds an empty string \"\", so the list is [\"skates\", \"\"] and the screen shows skates plus a blank line. That's why Wish List apps check for empty input before appending."},

{t:"lists",d:3,s:"js",lines:1,init:{indexInput:"1"},clicks:["removeButton","removeButton"],q:"indexInput contains 1. The user clicks removeButton twice. What is displayed in the console?",c:`var wishList = ["bike", "game", "shoes", "phone"];
onEvent("removeButton", "click", function() {
  removeItem(wishList, getNumber("indexInput"));
  console.log(wishList);
});`,o:["[\"bike\", \"shoes\", \"phone\"]\n[\"bike\", \"phone\"]","[\"bike\", \"shoes\", \"phone\"]\n[\"bike\", \"shoes\"]","[\"game\", \"shoes\", \"phone\"]\n[\"shoes\", \"phone\"]","[\"bike\", \"shoes\", \"phone\"]\n[\"bike\", \"shoes\", \"phone\"]"],a:0,
e:"Index 1 is the SECOND item (game). After it's removed, shoes slides into index 1, so the second click removes shoes."},

{t:"lists",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var list = ["a", "b", "c"];
insertItem(list, 1, "X");
removeItem(list, 2);
insertItem(list, list.length, "Y");
console.log(list);`,o:["[\"a\", \"X\", \"c\", \"Y\"]","[\"a\", \"X\", \"b\", \"Y\"]","[\"X\", \"a\", \"c\", \"Y\"]","[\"a\", \"X\", \"Y\", \"c\"]"],a:0,
e:"Redraw after each step: [a, X, b, c] → remove index 2 (b) → [a, X, c] → insert at index 3 (= length, the end) → [a, X, c, Y]."},

{t:"for",d:3,s:"js",lines:1,randv:[10,200,55],q:"Lock Screen Maker. randomNumber returns 10, then 200, then 55. What is displayed in the console?",c:`var colors = [];
for (var i = 0; i < 3; i++) {
  appendItem(colors, "rgb(" + randomNumber(0, 255) + ", 0, 0)");
}
console.log(colors.length);
console.log(colors[colors.length - 1]);`,o:["3\nrgb(55, 0, 0)","3\nrgb(200, 0, 0)","2\nrgb(55, 0, 0)","3\nrgb(10, 0, 0)"],a:0,
e:"The loop runs 3 times (i = 0, 1, 2), so 3 colors are added. colors.length - 1 = 2 is the LAST index, which holds the third random number, 55."},

{t:"for",d:3,s:"js",lines:1,q:"Lock Screen Maker draws one dot per count. What is displayed in the console?",c:`var count = 0;
for (var row = 0; row < 4; row++) {
  for (var col = row; col < 4; col++) {
    count++;
  }
}
console.log(count);`,o:["10","16","6","4"],a:0,
e:"The inner loop starts at col = row, so it runs 4, 3, 2, then 1 times. 4 + 3 + 2 + 1 = 10, not 4 × 4."},

{t:"pattern",d:3,s:"js",lines:1,q:"Grades.ly. What is displayed in the console?",c:`var grades = [92, 67, 85, 70, 58];
var passing = [];
var sum = 0;
for (var i = 0; i < grades.length; i++) {
  if (grades[i] >= 70) {
    appendItem(passing, grades[i]);
    sum = sum + grades[i];
  }
}
console.log(passing);
console.log(sum / passing.length);`,o:["[92, 85, 70]\n82.33333333333333","[92, 85]\n88.5","[92, 85, 70]\n49.4","[92, 67, 85, 70]\n78.5"],a:0,
e:">= 70 INCLUDES the 70. Sum = 247, and it's divided by passing.length (3), not by grades.length (5)."},

{t:"pattern",d:3,s:"js",lines:1,q:"This is supposed to average only the passing grades (60 and up). What does it ACTUALLY display?",c:`var grades = [90, 40, 80];
var sum = 0;
var count = 0;
for (var i = 0; i < grades.length; i++) {
  if (grades[i] >= 60) {
    sum = sum + grades[i];
  }
  count++;
}
console.log(sum / count);`,o:["56.666666666666664","85","70","56"],a:0,
e:"count++ is OUTSIDE the if, so it counts all 3 grades. Sum = 170 (only the passing ones), and 170 / 3 = 56.67. The intended answer, 85, needs count++ inside the if."},

{t:"lists",d:3,s:"js",nocheck:1,q:"Random Forecaster. Which values can be displayed?",c:`var forecasts = ["sunny", "rainy", "cloudy"];
var i = randomNumber(0, forecasts.length);
console.log(forecasts[i]);`,o:["sunny, rainy, cloudy, or undefined","sunny, rainy, or cloudy only","rainy, cloudy, or undefined only","sunny or rainy only"],a:0,
e:"randomNumber INCLUDES both ends, so i can be 0, 1, 2, or 3. Index 3 doesn't exist, so undefined is possible. The fix is randomNumber(0, forecasts.length - 1)."},

{t:"trav",d:3,s:"js",lines:1,randv:[81,80,90,62],q:"randomNumber returns 81, 80, 90, then 62. What is displayed in the console?",c:`var temps = [];
for (var d = 0; d < 4; d++) {
  appendItem(temps, randomNumber(60, 90));
}
var hot = 0;
for (var i = 0; i < temps.length; i++) {
  if (temps[i] > 80) {
    hot++;
  }
}
console.log(temps);
console.log(hot);`,o:["[81, 80, 90, 62]\n2","[81, 80, 90, 62]\n3","[81, 80, 90, 62]\n1","[81, 90]\n2"],a:0,
e:"> 80 does NOT count 80 itself, so only 81 and 90 count. temps still holds all 4 values. The second loop only counts, it doesn't filter."},

{t:"pattern",d:3,s:"js",lines:1,tables:{"Pokemon.Name":["Charmander","Vulpix","Squirtle","Growlithe"],"Pokemon.Type":["Fire","Fire","Water","Fire"]},q:"PokéStats. The Pokemon table's Name column is Charmander, Vulpix, Squirtle, Growlithe and its Type column is Fire, Fire, Water, Fire. What is displayed in the console?",c:`var names = getColumn("Pokemon", "Name");
var types = getColumn("Pokemon", "Type");
var fire = [];
for (var i = 0; i < types.length; i++) {
  if (types[i] == "Fire") {
    appendItem(fire, names[i]);
  }
}
console.log(fire);`,o:["[\"Charmander\", \"Vulpix\", \"Growlithe\"]","[\"Fire\", \"Fire\", \"Fire\"]","[\"Charmander\", \"Vulpix\"]","[0, 1, 3]"],a:0,
e:"Parallel lists: the filter CHECKS types[i] but APPENDS names[i] at the same index. All 3 Fire types are found, including the last one."},

{t:"trav",d:3,s:"js",lines:1,tables:{"Pokemon.Name":["Charmander","Vulpix","Squirtle","Growlithe"],"Pokemon.Attack":[52,65,48,65]},q:"PokéStats. Attack is 52, 65, 48, 65 for Charmander, Vulpix, Squirtle, Growlithe. What is displayed in the console?",c:`var attack = getColumn("Pokemon", "Attack");
var names = getColumn("Pokemon", "Name");
var best = 0;
for (var i = 1; i < attack.length; i++) {
  if (attack[i] > attack[best]) {
    best = i;
  }
}
console.log(names[best] + " " + attack[best]);`,o:["Vulpix 65","Growlithe 65","1 65","Vulpix\n65"],a:0,
e:"With >, a TIE doesn't replace the best, so the FIRST 65 (Vulpix) wins. It's one console.log with the values glued with a space, so it's on one line."},

{t:"pattern",d:3,s:"js",lines:1,q:"PokéStats map. What is displayed in the console?",c:`var kg = [10, 4.5];
var lbs = [];
for (var i = 0; i < kg.length; i++) {
  appendItem(lbs, Math.round(kg[i] * 2.2));
}
console.log(lbs);`,o:["[22, 10]","[22, 9.9]","[22, 9]","[10, 4.5, 22, 10]"],a:0,
e:"A map into a NEW list: 10 × 2.2 = 22, and 4.5 × 2.2 = 9.9, which Math.round turns into 10. kg doesn't change, and lbs only gets the converted values."},

{t:"pattern",d:3,s:"js",lines:1,q:"This is supposed to display the average HP. What does it ACTUALLY display?",c:`var hp = [40, 60, 50];
for (var i = 0; i < hp.length; i++) {
  var sum = 0;
  sum = sum + hp[i];
}
console.log(sum / hp.length);`,o:["16.666666666666668","50","150","NaN"],a:0,
e:"var sum = 0 is INSIDE the loop, so it resets every pass. After the loop, sum is just the last value, 50. 50 / 3 = 16.67. The accumulator has to be set up BEFORE the loop."},

{t:"while",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var list = [1];
while (list.length < 5) {
  appendItem(list, list[list.length - 1] * 2);
}
console.log(list);`,o:["[1, 2, 4, 8, 16]","[1, 2, 4, 8]","[1, 2, 4, 8, 16, 32]","[2, 4, 8, 16]"],a:0,
e:"Each pass doubles the LAST element and appends it. It stops once the length reaches 5, so there are exactly 5 elements, including the starting 1."},

{t:"while",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var nums = [3, 8, 2, 9, 4];
var i = 0;
while (i < nums.length) {
  if (nums[i] > 3) {
    removeItem(nums, i);
  } else {
    i++;
  }
}
console.log(nums);`,o:["[3, 2]","[3, 2, 4]","[8, 9, 4]","[3, 2, 9]"],a:0,
e:"i only moves forward when nothing was removed. After a removal, the next item slides into spot i and gets checked too. If i++ ran every time, the 4 would get skipped and stay."},

{t:"for",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var s = "";
for (var i = 5; i > 0; i -= 2) {
  s = s + i;
}
console.log(s);`,o:["531","53","5\n3\n1","9"],a:0,
e:"i = 5, 3, 1 (then -1 fails i > 0). s is a STRING, so the digits glue together, and the one console.log after the loop prints them on one line."},

{t:"trav",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var temps = [70, 75, 68, 80];
var rises = 0;
for (var i = 1; i < temps.length; i++) {
  if (temps[i] > temps[i - 1]) {
    rises++;
  }
}
console.log(rises);`,o:["2","3","1","4"],a:0,
e:"Starting at i = 1 compares each day to the day BEFORE it: 75 > 70 yes, 68 > 75 no, 80 > 68 yes. Starting at 1 avoids reading temps[-1]."},

{t:"trav",d:3,s:"js",lines:1,q:"What is displayed in the console?",c:`var list = [4, 6];
var sum = 0;
for (var i = 0; i <= list.length; i++) {
  sum = sum + list[i];
}
console.log(sum);`,o:["NaN","10","undefined","10undefined"],a:0,
e:"The <= runs one extra pass, where list[2] is undefined. A number + undefined gives NaN (Not a Number), and NaN stays NaN. It's not a string, so nothing gets glued."}
);
