// PART 2: While loops, for loops, REPEAT / AP loops
Q.push(
// ===== WHILE =====
{t:"while",d:2,s:"js",out:1,c:`var x = 1;
while (x < 20) {
  x = x * 3;
}
console.log(x);`,o:["27","9","20","18"],a:0,
e:"x goes 1 → 3 → 9 → 27. The check x < 20 only happens at the TOP of each loop, so x can end up past 20 before the loop notices."},

{t:"while",d:3,s:"js",out:1,c:`var n = 100;
var steps = 0;
while (n > 1) {
  n = n / 2;
  steps++;
}
console.log(steps);`,o:["7","6","50","Infinite loop"],a:0,
e:"Division doesn't round to whole numbers: 50, 25, 12.5, 6.25, 3.125, 1.5625, 0.78125. That's 7 halvings before n ≤ 1."},

{t:"while",d:2,s:"js",out:1,q:"What happens when this code runs?",c:`var c = 10;
while (c != 0) {
  c = c - 3;
}
console.log(c);`,o:["Infinite loop (c skips over 0)","0","1","-2"],a:0,
e:"c goes 10, 7, 4, 1, -2, -5, ... and is never exactly 0. Using != with a step that jumps over the target makes an infinite loop. Safer: while (c > 0)."},

{t:"while",d:2,s:"js",out:1,c:`var x = 0;
var y = 10;
while (x < y) {
  x = x + 2;
  y = y - 1;
}
console.log(x + " " + y);`,o:["8 6","6 7","7 7","10 5"],a:0,
e:"(0,10) → (2,9) → (4,8) → (6,7) → (8,6). Now 8 < 6 is false, so it stops. 6 7 is one loop too early."},

{t:"while",d:2,s:"js",out:1,c:`var n = 1;
var total = 0;
while (total < 20) {
  total = total + n;
  n = n * 2;
}
console.log(n);`,o:["32","16","31","64"],a:0,
e:"total: 1, 3, 7, 15, 31 and n: 2, 4, 8, 16, 32. Once total is 31 the loop stops. The question asks for n, which is 32, not total (31)."},

{t:"while",d:2,s:"js",out:1,c:`var i = 5;
while (i > 0) {
  i--;
  console.log(i);
}`,o:["4 3 2 1 0","5 4 3 2 1","4 3 2 1","5 4 3 2 1 0"],a:0,
e:"i is lowered BEFORE it's printed, so the first output is 4. When i is 1, it becomes 0 and 0 gets printed, then the check 0 > 0 fails."},

{t:"while",d:3,s:"js",out:1,nocheck:1,c:`var word = "";
var k = 0;
while (word.length < 5) {
  word = word + k;
  k = k + 3;
}
console.log(word);`,o:["036912","0369","03691","0369 12"],a:0,
e:"\"0\" → \"03\" → \"036\" → \"0369\" (length 4, still < 5) → adds \"12\", which is TWO characters → \"036912\" (length 6). The loop checks the length of the string, not how many times it ran."},

{t:"while",d:2,s:"js",out:1,c:`var a = 3;
while (a < 10 && a % 2 == 1) {
  a = a + 3;
}
console.log(a);`,o:["6","9","12","3"],a:0,
e:"3 is < 10 AND odd → 6. 6 is even, so the && is false and the loop stops right away."},

{t:"while",d:2,s:"js",out:1,c:`var nums = [3, 6, 9, 12];
var i = 0;
while (nums[i] < 8) {
  i++;
}
console.log(i);`,o:["2","3","9","1"],a:0,
e:"3 < 8 → i = 1, 6 < 8 → i = 2, 9 < 8 is false → stop. It prints the INDEX 2, not the value 9."},

{t:"while",d:3,s:"js",out:1,c:`var list = [1, 2, 3, 4, 5];
while (list.length > 1) {
  appendItem(list, list[0]);
  removeItem(list, 0);
  removeItem(list, 0);
}
console.log(list);`,o:["[3]","[5]","[1]","[4]"],a:0,
e:"Each round, the front item moves to the back and the next item is deleted. [3,4,5,1] → [5,1,3] → [3,5] → [3]."},

{t:"while",d:2,s:"js",q:"x = 10 and y = 5. Which loop is an INFINITE loop?",
o:["while (x > y) {\n  y = y - 1;\n}","while (x > y) {\n  x = x - 1;\n}","while (x != y) {\n  x = x - 1;\n}","while (x < y) {\n  x = x + 1;\n}"],a:0,codeOpts:1,
vo:{setup:`var x = 10; var y = 5;`,after:``,expect:`INFINITE`},
e:"Making y smaller moves it AWAY from x, so x > y stays true forever. The second option counts x down to 5. The third hits exactly 5. The fourth never runs because 10 < 5 is false."},

{t:"while",d:3,s:"js",out:1,c:`var x = 1;
while (x < 100) {
  x = x * 2;
  if (x == 16) {
    x = x * 3;
  }
}
console.log(x);`,o:["192","128","96","48"],a:0,
e:"2, 4, 8, 16 → hits 16 so it becomes 48, then 96, then 192. Since 96 < 100, the loop runs once more."},

{t:"while",d:2,s:"js",out:1,c:`var lives = 3;
var score = 0;
while (lives > 0) {
  score = score + 10;
  if (score % 30 == 0) {
    lives--;
  }
}
console.log(score);`,o:["90","30","100","Infinite loop"],a:0,
e:"A life is lost at scores 30, 60, and 90. After 90, lives = 0, so the loop stops."},

{t:"while",d:3,s:"js",out:1,c:`var a = [4, 7, 1, 8];
var i = 0;
var sum = 0;
while (i < a.length && sum + a[i] <= 12) {
  sum = sum + a[i];
  i++;
}
console.log(i + " " + sum);`,o:["3 12","4 20","2 11","3 13"],a:0,
e:"4 (i=1), 11 (i=2), 12 (i=3). Next, 12 + 8 = 20 > 12, so it stops before adding the 8."},

{t:"while",d:3,s:"js",out:1,c:`var tasks = ["a", "b", "c"];
var done = "";
while (tasks.length > 0) {
  done = done + tasks[tasks.length - 1];
  removeItem(tasks, tasks.length - 1);
}
console.log(done);`,o:["cba","abc","c","Infinite loop"],a:0,
e:"It keeps taking the LAST item and removing it: c, b, a. The list shrinks to 0, so the loop does end."},

{t:"while",d:2,s:"txt",q:"When is a while loop a better choice than a for loop?",
o:["When you don't know ahead of time how many times it needs to repeat (e.g., keep rolling until doubles)","When you need to visit every element of a list","When you need to repeat exactly 10 times","A while loop can never do what a for loop does"],a:0,
e:"for loops are best for counting a known number of times or going through a list. while loops are best when you repeat until a condition changes, and you don't know when that will happen."},

{t:"while",d:3,s:"js",out:1,q:"What happens?",c:`var list = [3, -1, 2];
var i = 0;
var count = 0;
while (i < list.length) {
  if (list[i] > 0) {
    count++;
    i++;
  }
}
console.log(count);`,o:["Infinite loop","2","3","1"],a:0,
e:"i++ only runs when the element is positive. At index 1 the value is -1, so i never moves forward and the loop gets stuck forever. Fix: put i++ OUTSIDE the if."},

// ===== FOR =====
{t:"for",d:1,s:"js",out:1,c:`var sum = 0;
for (var i = 2; i <= 10; i += 2) {
  sum = sum + i;
}
console.log(sum);`,o:["30","20","40","18"],a:0,
e:"2 + 4 + 6 + 8 + 10 = 30. Because it's <=, the 10 is included."},

{t:"for",d:3,s:"js",out:1,c:`var s = "";
for (var i = 0; i < 4; i++) {
  if (i % 2 == 0) {
    s = s + i;
  } else {
    s = i + s;
  }
}
console.log(s);`,o:["3102","0123","1302","0213"],a:0,
e:"Even numbers get added to the END and odd numbers to the FRONT: \"0\" → \"10\" → \"102\" → \"3102\"."},

{t:"for",d:2,s:"js",out:1,c:`for (var i = 10; i > 0; i = i - 3) {
  console.log(i);
}`,o:["10 7 4 1","10 7 4","7 4 1","10 7 4 1 -2"],a:0,
e:"10, 7, 4, 1 all pass i > 0. The next value, -2, fails, so it never prints."},

{t:"for",d:2,s:"js",q:"How many times does the body of this loop run?",out:1,c:`var count = 0;
for (var i = 0; i < 20; i = i + 3) {
  count++;
}
console.log(count);`,o:["7","6","20","8"],a:0,
e:"i = 0, 3, 6, 9, 12, 15, 18 is 7 values. The next one, 21, fails. Shortcut: count how many values are in the range by listing them."},

{t:"for",d:3,s:"js",out:1,c:`var out = "";
for (var i = 0; i < 3; i++) {
  for (var j = i; j < 3; j++) {
    out = out + j;
  }
}
console.log(out);`,o:["012122","012012012","001122","0120"],a:0,
e:"The inner loop STARTS at i: when i=0 it adds 0,1,2; when i=1 it adds 1,2; when i=2 it adds 2. Together: \"012\"+\"12\"+\"2\"."},

{t:"for",d:2,s:"js",out:1,c:`var count = 0;
for (var i = 1; i <= 4; i++) {
  for (var j = 1; j <= i; j++) {
    count++;
  }
}
console.log(count);`,o:["10","16","4","8"],a:0,
e:"The inner loop runs i times: 1 + 2 + 3 + 4 = 10. 16 would be right only if the inner loop always ran 4 times."},

{t:"for",d:2,s:"js",out:1,c:`for (var i = 1; i < 50; i = i * 3) {
  console.log(i);
}`,o:["1 3 9 27","1 3 9 27 81","3 9 27","1 4 7 10"],a:0,
e:"The update can be anything, not just +1. Here i is tripled each time: 1, 3, 9, 27. 81 fails the i < 50 check."},

{t:"for",d:3,s:"js",out:1,c:`for (var i = 0; i < 5; i++) {
  if (i == 2) {
    i = i + 2;
  }
  console.log(i);
}`,o:["0 1 4","0 1 2 3 4","0 1 4 5","0 1 3 4"],a:0,
e:"When i hits 2 it jumps to 4 INSIDE the body, prints 4, and then i++ makes it 5, which ends the loop. Changing i inside a for loop changes what gets visited."},

{t:"for",d:1,s:"js",out:1,c:`var x = 0;
for (var i = 0; i < 4; i++) {
  x = x + i;
  console.log(x);
}`,o:["0 1 3 6","1 2 3 4","0 1 2 3","6"],a:0,
e:"The console.log is INSIDE the loop, so it prints the running total each time: 0, 1, 3, 6."},

{t:"for",d:2,s:"js",q:"Which goes in the blank so the code prints every element of list in REVERSE order, each exactly once?",c:`for (var i = ________; i >= 0; i--) {
  console.log(list[i]);
}`,o:["list.length - 1","list.length","list.length + 1","0"],a:0,
e:"The last valid index is length - 1. Starting at list.length would first print undefined. Starting at 0 prints only list[0]."},

{t:"for",d:3,s:"js",out:1,c:`var s = 0;
for (var i = 1; i <= 3; i++) {
  s = s + "" + i * i;
}
console.log(s);`,o:["0149","14","149","1+4+9"],a:0,
e:"s + \"\" turns s into a STRING. Multiplication happens before +, so the squares 1, 4, 9 are glued on: \"0\" → \"01\" → \"014\" → \"0149\"."},

{t:"for",d:3,s:"js",out:1,c:`for (var i = 0; i < 5; i++) {
}
console.log(i);`,o:["5","4","undefined","Error"],a:0,
e:"With var, i still exists after the loop. The loop stops when the check i < 5 fails, which happens when i = 5."},

{t:"for",d:2,s:"js",out:1,c:`var total = 1;
for (var i = 1; i < 4; i++) {
  total = total * i + 1;
}
console.log(total);`,o:["16","7","24","10"],a:0,
e:"i=1: 1*1+1 = 2. i=2: 2*2+1 = 5. i=3: 5*3+1 = 16. Multiply first, then add."},

{t:"for",d:3,s:"js",q:"list = [10, 5, 15]. Which loop prints 15, 5, 10 (each on its own line) and NOTHING else?",
o:["for (var i = list.length - 1; i >= 0; i--) {\n  console.log(list[i]);\n}","for (var i = list.length; i > 0; i--) {\n  console.log(list[i]);\n}","for (var i = list.length - 1; i > 0; i--) {\n  console.log(list[i]);\n}","for (var i = 0; i < list.length; i++) {\n  console.log(list[list.length - i]);\n}"],a:0,codeOpts:1,
vo:{setup:`var list = [10, 5, 15];`,after:``,expect:`15 5 10`},
e:"The second option prints undefined first and skips 10. The third stops before index 0. The fourth reads list[3] (undefined) first. You need: start at length-1 AND use >= 0."},

{t:"for",d:3,s:"js",out:1,c:`var evens = 0;
for (var i = 0; i < 10; i++) {
  if (i % 2 == 0) {
    evens++;
  } else {
    i++;
  }
}
console.log(evens);`,o:["1","5","10","4"],a:0,
e:"i=0 is even (evens = 1). i=1 is odd, so i becomes 2 and then the loop's i++ makes 3. From then on, i is always odd (3 → 5 → 7 → 9 → 11), so no more evens are counted. The answer is 1."},

{t:"for",d:3,s:"js",out:1,nocheck:1,q:"How many times is \"x\" printed?",c:`for (var i = 0; i < 3; i++) {
  for (var i = 0; i < 2; i++) {
    console.log("x");
  }
}`,o:["2","6","3","Infinite loop"],a:0,
e:"Both loops use the SAME variable i. The inner loop leaves i = 2, then the outer i++ makes it 3, and the outer loop stops. That's only 2 x's. Always use different names (i, j) for nested loops."},

{t:"for",d:2,s:"js",out:1,c:`var total = 0;
for (var i = 0; i < 3; i++) {
  for (var j = 0; j < 3; j++) {
    if (i != j) {
      total++;
    }
  }
}
console.log(total);`,o:["6","9","3","0"],a:0,
e:"There are 3×3 = 9 pairs. Take away the 3 where i == j: 9 − 3 = 6."},

{t:"for",d:3,s:"js",out:1,c:`var str = "";
var nums = [3, 1, 2];
for (var i = 0; i < nums.length; i++) {
  for (var k = 0; k < nums[i]; k++) {
    str = str + i;
  }
}
console.log(str);`,o:["000122","312","333122","0012"],a:0,
e:"The inner loop runs nums[i] times and adds the INDEX i each time: three 0s, one 1, two 2s."},

{t:"for",d:2,s:"js",out:1,c:`var a = [1, 2, 3];
for (var i = 0; i < 3; i++) {
  appendItem(a, a[i] * 10);
}
console.log(a);`,o:["[1, 2, 3, 10, 20, 30]","[10, 20, 30]","[1, 2, 3, 10, 100, 1000]","Infinite loop"],a:0,
e:"The loop limit is the fixed number 3, so it runs exactly 3 times and appends 10, 20, 30. Compare: if the limit were a.length, the list would keep growing and the loop would never end."},

{t:"for",d:3,s:"js",q:"What happens when this code runs?",out:1,c:`var a = [1, 2, 3];
for (var i = 0; i < a.length; i++) {
  appendItem(a, a[i]);
}
console.log(a.length);`,o:["Infinite loop","6","3","4"],a:0,
e:"Each pass adds an item, so a.length keeps growing and i never catches up. The loop never ends."},

// ===== REPEAT / AP LOOPS =====
{t:"repeat",d:2,s:"ap",out:1,c:`count ← 10
REPEAT UNTIL (count < 4)
{
   count ← count - 3
   DISPLAY(count)
}`,js:`var count=10; while(!(count<4)){ count=count-3; DISPLAY(count);}`,o:["7 4 1","10 7 4","7 4","7 4 1 -2"],a:0,
e:"4 is NOT < 4, so the loop runs once more and prints 1. REPEAT UNTIL stops when its condition becomes TRUE."},

{t:"repeat",d:2,s:"ap",out:1,c:`count ← 5
REPEAT UNTIL (count = 2)
{
   DISPLAY(count)
   count ← count - 1
   DISPLAY("x")
}`,js:`var count=5; while(!(count==2)){ DISPLAY(count); count=count-1; DISPLAY("x");}`,o:["5 x 4 x 3 x","x 4 x 3 x 2","5 x 4 x 3 x 2 x","4 x 3 x 2 x"],a:0,
e:"It prints count BEFORE lowering it. When count becomes 2, the check at the top stops the loop, so 2 is never printed."},

{t:"repeat",d:3,s:"ap",out:1,c:`a ← 1
REPEAT 4 TIMES
{
   DISPLAY(a)
   a ← a * 2 - 1
}`,js:`var a=1; for(var k=0;k<4;k++){ DISPLAY(a); a=a*2-1;}`,o:["1 1 1 1","1 2 4 8","1 3 5 7","1 1 3 5"],a:0,
e:"1*2 - 1 = 1, so a never changes. Don't assume a loop changes the value. Plug in the numbers."},

{t:"repeat",d:3,s:"ap",out:1,c:`x ← 0
REPEAT 3 TIMES
{
   REPEAT 4 TIMES
   {
      x ← x + 1
   }
   x ← x * 2
}
DISPLAY(x)`,js:`var x=0; for(var a=0;a<3;a++){ for(var b=0;b<4;b++) x=x+1; x=x*2;} DISPLAY(x);`,o:["56","24","96","28"],a:0,
e:"Each outer pass adds 4 and then doubles: (0+4)*2 = 8, (8+4)*2 = 24, (24+4)*2 = 56."},

{t:"repeat",d:2,s:"ap",q:"What happens?",c:`x ← 1
REPEAT UNTIL (x = 10)
{
   x ← x + 2
}
DISPLAY(x)`,o:["Infinite loop","10","11","The loop never runs"],a:0,out:1,js:`var x=1; while(!(x==10)){ x=x+2;} DISPLAY(x);`,
e:"x is always odd (1, 3, 5, 7, 9, 11, ...), so it never equals 10. The ending condition is never true, which is the definition of an infinite loop."},

{t:"repeat",d:2,s:"ap",out:1,c:`n ← 5
REPEAT UNTIL (n > 3)
{
   n ← n + 1
}
DISPLAY(n)`,js:`var n=5; while(!(n>3)){ n=n+1;} DISPLAY(n);`,o:["5","6","4","Infinite loop"],a:0,
e:"REPEAT UNTIL checks its condition FIRST. 5 > 3 is already true, so the body runs ZERO times."},

{t:"repeat",d:2,s:"ap",q:"How many total values are displayed?",c:`REPEAT 3 TIMES
{
   REPEAT 2 TIMES
   {
      DISPLAY("hi")
   }
   DISPLAY("bye")
}`,o:["9","6","5","3"],a:0,
e:"Each outer pass prints 2 \"hi\" + 1 \"bye\" = 3 values. 3 passes × 3 = 9. If you said 6, you counted only the \"hi\"s."},

{t:"repeat",d:2,s:"ap",out:1,c:`sum ← 0
i ← 1
REPEAT UNTIL (sum > 10)
{
   sum ← sum + i
   i ← i + 2
}
DISPLAY(i)`,js:`var sum=0; var i=1; while(!(sum>10)){ sum=sum+i; i=i+2;} DISPLAY(i);`,o:["9","7","16","4"],a:0,
e:"sum goes 1, 4, 9, 16 while i goes 3, 5, 7, 9. Once sum is 16 the loop stops. It displays i (9), not sum."},

{t:"repeat",d:3,s:"ap",out:1,c:`n ← 20
steps ← 0
REPEAT UNTIL (n = 1)
{
   IF (n MOD 2 = 0)
   {
      n ← n / 2
   }
   ELSE
   {
      n ← n - 1
   }
   steps ← steps + 1
}
DISPLAY(steps)`,js:`var n=20; var steps=0; while(!(n==1)){ if(n%2==0) n=n/2; else n=n-1; steps++;} DISPLAY(steps);`,o:["5","4","6","Infinite loop"],a:0,
e:"20 → 10 → 5 → 4 → 2 → 1 is 5 steps."},

{t:"repeat",d:3,s:"ap",q:"The code should display 1 3 5 7 and then stop. Which condition goes in <MISSING>?",c:`x ← 1
REPEAT UNTIL (<MISSING>)
{
   DISPLAY(x)
   x ← x + 2
}`,o:["x > 7","x = 7","x ≥ 7","x = 8"],a:0,
e:"After 7 is printed, x becomes 9, and 9 > 7 stops the loop. x = 7 and x ≥ 7 stop BEFORE 7 is printed. x = 8 is never true because x is always odd, so it would loop forever."},

{t:"repeat",d:3,s:"ap",q:"A robot starts in the center of a large grid facing UP. Where does it end up?",c:`REPEAT 3 TIMES
{
   MOVE_FORWARD()
   ROTATE_LEFT()
   MOVE_FORWARD()
   ROTATE_RIGHT()
}`,o:["3 squares up and 3 squares left, facing up","3 squares up, facing left","Back at the start, facing up","3 squares left, facing up"],a:0,
e:"Each pass moves up 1, turns left, moves left 1, then turns right (back to facing up). So it climbs like a staircase going up and to the left: 3 up and 3 left, facing up."},

{t:"repeat",d:3,s:"ap",q:"Which program moves the robot along the SAME path as this one?",c:`REPEAT 2 TIMES
{
   REPEAT 3 TIMES
   {
      MOVE_FORWARD()
   }
   ROTATE_LEFT()
   MOVE_FORWARD()
   ROTATE_RIGHT()
}`,o:["REPEAT 2 TIMES\n{\n   MOVE_FORWARD()\n   MOVE_FORWARD()\n   MOVE_FORWARD()\n   ROTATE_LEFT()\n   MOVE_FORWARD()\n   ROTATE_RIGHT()\n}","REPEAT 3 TIMES\n{\n   MOVE_FORWARD()\n}\nROTATE_LEFT()\nMOVE_FORWARD()\nROTATE_RIGHT()","REPEAT 6 TIMES\n{\n   MOVE_FORWARD()\n}\nROTATE_LEFT()\nMOVE_FORWARD()\nROTATE_RIGHT()","REPEAT 2 TIMES\n{\n   MOVE_FORWARD()\n   ROTATE_LEFT()\n   MOVE_FORWARD()\n   ROTATE_RIGHT()\n}"],a:0,codeOpts:1,
e:"Writing out the inner REPEAT 3 TIMES as three MOVE_FORWARD calls does exactly the same thing. The second option only does the pattern once. The third moves 6 squares before turning (a different path). The fourth only moves 1 forward each pass."},

{t:"repeat",d:2,s:"txt",multi:1,q:"Which TWO statements about REPEAT UNTIL(condition) are TRUE? (Select two.)",
o:["The condition is checked before each run of the body, so the body may run zero times","The loop stops as soon as the condition is true","The body always runs at least once","The loop keeps running while the condition is true"],a:[0,1],
e:"REPEAT UNTIL is the opposite of while: it keeps going while the condition is FALSE and stops when it's TRUE. The check comes first, so if the condition starts out true, the body never runs."},

{t:"repeat",d:2,s:"ap",out:1,c:`a ← 0
b ← 1
REPEAT 5 TIMES
{
   temp ← a + b
   a ← b
   b ← temp
}
DISPLAY(a)`,js:`var a=0; var b=1; for(var k=0;k<5;k++){ var temp=a+b; a=b; b=temp;} DISPLAY(a);`,o:["5","8","3","13"],a:0,
e:"(a,b): (0,1) → (1,1) → (1,2) → (2,3) → (3,5) → (5,8). These are Fibonacci numbers. After 5 passes, a = 5."},

{t:"repeat",d:3,s:"ap",out:1,c:`x ← 2
y ← 0
REPEAT UNTIL (x > 20 OR y = 3)
{
   x ← x * 2
   y ← y + 1
}
DISPLAY(x + y)`,js:`var x=2; var y=0; while(!(x>20 || y==3)){ x=x*2; y++;} DISPLAY(x+y);`,o:["19","35","20","32"],a:0,
e:"(4,1), (8,2), (16,3). Now y = 3 makes the OR true, so it stops even though x is only 16. 16 + 3 = 19."}
);
