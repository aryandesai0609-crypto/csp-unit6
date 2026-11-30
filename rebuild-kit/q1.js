// PART 1: Lists (App Lab) + AP pseudocode lists
Q.push(
{t:"lists",d:1,s:"js",out:1,c:`var a = [5, 10, 15, 20];
console.log(a[a.length - 2]);`,o:["15","10","20","undefined"],a:0,
e:"a.length is 4, so a.length - 2 is 2. Index 2 (counting from 0) is 15. Picking 10 means you counted from 1."},

{t:"lists",d:2,s:"js",out:1,c:`var a = ["x", "y", "z"];
a[3] = "w";
console.log(a.length);`,o:["4","3","undefined","Error"],a:0,
e:"In App Lab (JavaScript), assigning to index 3 (= the current length) adds a new element at the end, so the length becomes 4. It is NOT an error in App Lab. (In AP pseudocode, assigning to an index past the end IS an error.)"},

{t:"lists",d:1,s:"js",out:1,c:`var list = [1, 2, 3];
insertItem(list, list.length, 9);
console.log(list);`,o:["[1, 2, 3, 9]","[1, 2, 9, 3]","[9, 1, 2, 3]","Error"],a:0,
e:"list.length is 3. Inserting at index 3 puts 9 after the last element (index 2), which is the same as appendItem."},

{t:"lists",d:2,s:"js",out:1,c:`var w = ["tree", "rock", "air"];
w[0] = w[2];
w[2] = w[0];
console.log(w);`,o:["[\"air\", \"rock\", \"tree\"]","[\"air\", \"rock\", \"air\"]","[\"tree\", \"rock\", \"tree\"]","[\"tree\", \"rock\", \"air\"]"],a:1,
e:"This is NOT a swap. Line 2 overwrites w[0] with \"air\", so \"tree\" is gone forever. Line 3 copies \"air\" back into w[2]. To swap you need a temp variable."},

{t:"lists",d:2,s:"js",q:"<code>var w = [\"a\", \"b\", \"c\"];</code> Which code segment changes w to <code>[\"c\", \"b\", \"a\"]</code>?",
o:["var t = w[0];\nw[0] = w[2];\nw[2] = t;","w[0] = w[2];\nw[2] = w[0];","var t = w[0];\nw[2] = w[0];\nw[0] = t;","var t = w[2];\nw[0] = t;\nw[2] = w[0];"],a:0,codeOpts:1,
vo:{setup:`var w = ["a","b","c"];`,after:`console.log(w);`,expect:`["c","b","a"]`},
e:"A swap needs 3 steps: save one value in temp, overwrite that spot, then put temp in the other spot. Every other option overwrites a value before saving it."},

{t:"lists",d:2,s:"js",out:1,c:`var nums = [20, 10, 5];
appendItem(nums, 50);
appendItem(nums, 100);
removeItem(nums, 1);
insertItem(nums, 0, 30);
console.log(nums[2] + nums.length);`,o:["10","55","9","25"],a:0,
e:"[20,10,5] → [20,10,5,50] → [20,10,5,50,100] → remove index 1 → [20,5,50,100] → insert 30 at 0 → [30,20,5,50,100]. nums[2] = 5 and the length is 5, so 5 + 5 = 10."},

{t:"lists",d:2,s:"js",out:1,c:`var a = [3, 6, 9];
removeItem(a, a.length - 1);
appendItem(a, a.length);
console.log(a);`,o:["[3, 6, 2]","[3, 6, 3]","[3, 6, 9, 3]","[3, 9, 2]"],a:0,
e:"Removing index 2 (the 9) gives [3,6]. Now the length is 2, so appendItem adds 2. a.length is checked at the moment that line runs, not at the start."},

{t:"lists",d:2,s:"js",out:1,c:`var a = ["A", "B", "C", "D"];
removeItem(a, 0);
removeItem(a, 1);
console.log(a);`,o:["[\"C\", \"D\"]","[\"B\", \"D\"]","[\"B\", \"C\"]","[\"A\", \"D\"]"],a:1,
e:"After the first remove, the list is [B,C,D] and everything shifted left. Index 1 is now C, not B, so removing it leaves [B,D]."},

{t:"lists",d:1,s:"js",out:1,c:`var a = [2, 4, 6];
var b = a[1] + a[2] * a[0];
console.log(b);`,o:["16","20","14","24"],a:0,
e:"a[1]=4, a[2]=6, a[0]=2. Multiply first: 6*2 = 12, then 4 + 12 = 16. 20 is what you get going left to right ((4+6)*2), which ignores order of operations."},

{t:"lists",d:2,s:"js",out:1,c:`var a = [7];
insertItem(a, 0, a[0] + 1);
insertItem(a, 1, a.length);
console.log(a);`,o:["[8, 2, 7]","[8, 7, 2]","[7, 8, 2]","[8, 1, 7]"],a:0,
e:"Insert 8 at index 0 → [8,7]. Now the length is 2, so insert 2 at index 1 → [8,2,7]. insertItem pushes the old item at that index to the right."},

{t:"lists",d:2,s:"js",out:1,c:`var names = ["Mo", "Li", "Jo"];
console.log(names[names.length]);`,o:["undefined","\"Jo\"","3","Error"],a:0,
e:"The last valid index is length - 1 = 2. Index 3 doesn't exist. In App Lab that gives undefined (no crash). In AP pseudocode, an out-of-range index is an ERROR."},

{t:"lists",d:2,s:"js",out:1,nocheck:1,c:`var s = ["4", "5"];
console.log(s[0] + s[1]);`,o:["45","9","4 5","NaN"],a:0,
e:"The quotes make them strings, and + on two strings glues them together: \"4\" + \"5\" = \"45\"."},

{t:"lists",d:3,s:"js",out:1,c:`var a = [10, 20, 30];
var i = 1;
a[i + 1] = a[i - 1] + a[i];
console.log(a);`,o:["[10, 20, 30]","[10, 30, 30]","[10, 20, 50]","[30, 20, 30]"],a:0,
e:"a[2] = a[0] + a[1] = 10 + 20 = 30. Index 2 already held 30, so the list looks unchanged. Don't assume the code must change something."},

{t:"lists",d:2,s:"js",out:1,c:`var a = [5, 6, 7];
console.log(a.length + a[a.length - 1] + a[0]);`,o:["15","16","375","13"],a:0,
e:"3 + 7 + 5 = 15. They're all numbers, so + adds them instead of gluing them like strings."},

{t:"lists",d:2,s:"js",out:1,nocheck:1,c:`var scores = [90, 85];
console.log("Top: " + scores[0] + scores[1]);`,o:["Top: 9085","Top: 175","Top: 90 85","Error"],a:0,
e:"+ works left to right. \"Top: \" + 90 makes the string \"Top: 90\", then + 85 glues on \"85\". To add first you'd need parentheses: \"Top: \" + (scores[0] + scores[1])."},

{t:"lists",d:2,s:"js",out:1,c:`var list = [];
appendItem(list, list.length);
appendItem(list, list.length);
appendItem(list, list.length * 2);
console.log(list);`,o:["[0, 1, 4]","[1, 2, 6]","[0, 1, 2]","[1, 2, 3]"],a:0,
e:"The length is read before each append happens: 0 → [0]; 1 → [0,1]; 2*2 = 4 → [0,1,4]."},

{t:"lists",d:2,s:"js",out:1,c:`var a = [1, 2, 3, 4, 5];
removeItem(a, 2);
removeItem(a, 2);
console.log(a);`,o:["[1, 2, 5]","[1, 4, 5]","[1, 5]","[1, 2, 4]"],a:0,
e:"Removing index 2 deletes the 3 → [1,2,4,5]. The 4 slides into index 2, so the second remove deletes the 4 → [1,2,5]."},

{t:"lists",d:2,s:"js",out:1,c:`var a = ["red", "green", "blue"];
insertItem(a, 1, "pink");
removeItem(a, 2);
console.log(a);`,o:["[\"red\", \"pink\", \"blue\"]","[\"red\", \"green\", \"blue\"]","[\"pink\", \"green\", \"blue\"]","[\"red\", \"pink\", \"green\"]"],a:0,
e:"After the insert: [red, pink, green, blue]. Index 2 is now \"green\", so that's what gets removed."},

{t:"lists",d:3,s:"js",out:1,c:`var a = [2, 0, 1];
console.log(a[a[a[0]]]);`,o:["0","1","2","undefined"],a:0,
e:"Work from the inside out: a[0] = 2 → a[2] = 1 → a[1] = 0."},

{t:"lists",d:3,s:"js",out:1,c:`var a = [4, 8];
var b = a;
appendItem(b, 12);
console.log(a.length);`,o:["3","2","1","Error"],a:0,
e:"App Lab (JavaScript) detail: var b = a does NOT copy the list. Both names point to the SAME list, so adding to b also changes a. The AP reference sheet is different: there, aList ← bList makes a COPY."},

{t:"lists",d:2,s:"js",out:1,c:`var list = ["a", "b", "c", "d"];
insertItem(list, 2, list[3]);
removeItem(list, list.length - 1);
console.log(list);`,o:["[\"a\", \"b\", \"d\", \"c\"]","[\"a\", \"b\", \"c\", \"d\"]","[\"a\", \"b\", \"d\", \"c\", \"d\"]","[\"a\", \"d\", \"c\", \"d\"]"],a:0,
e:"Insert \"d\" at index 2 → [a,b,d,c,d]. The length is now 5, so remove index 4 → [a,b,d,c]."},

{t:"lists",d:2,s:"js",out:1,c:`var n = [5, 3, 8];
n[n.length] = n[0];
removeItem(n, 0);
console.log(n);`,o:["[3, 8, 5]","[5, 3, 8]","[8, 5, 3]","[3, 8]"],a:0,
e:"Copy the first item onto the end → [5,3,8,5], then remove the front → [3,8,5]. This shifts everything one spot left and wraps the first item to the back."},

{t:"lists",d:2,s:"js",out:1,c:`var pets = ["cat", "dog"];
console.log(pets.length + pets[0].length);`,o:["5","2","23","6"],a:0,
e:"pets.length = 2 (how many items) and pets[0].length = 3 (letters in \"cat\"). Both are numbers, so 2 + 3 = 5."},

{t:"lists",d:2,s:"js",out:1,c:`var a = [1, 2, 3];
var b = [];
for (var i = 0; i < a.length; i++) {
  insertItem(b, 0, a[i]);
}
console.log(b);`,o:["[3, 2, 1]","[1, 2, 3]","[1, 3, 2]","[3, 1, 2]"],a:0,
e:"Each new item is inserted at the FRONT (index 0), pushing the older ones back. 1 → [1], 2 → [2,1], 3 → [3,2,1]. This is how you reverse a list."},

{t:"lists",d:3,s:"js",out:1,c:`var s = [5, 10];
var t = s.length;
appendItem(s, t);
t = s.length;
console.log(t + s[2]);`,o:["5","4","6","12"],a:0,
e:"t = 2, so 2 is appended → [5,10,2]. Then t is updated to 3, and s[2] = 2, so 3 + 2 = 5."},

{t:"lists",d:3,s:"js",out:1,c:`var x = [3, 4];
x[x.length - 1] = x.length;
x[x.length] = x[0] + x[1];
console.log(x);`,o:["[3, 2, 5]","[3, 4, 7]","[3, 2, 7]","[3, 4, 2, 5]"],a:0,
e:"Line 2: x[1] = 2 → [3,2]. Line 3: x[2] = 3 + 2 = 5 → [3,2,5]. Remember the 4 was already replaced before line 3 runs."},

{t:"lists",d:1,s:"txt",q:"In the list <code>[5, 0, 3]</code> in App Lab, what is the element at index 1, and what is the index of the element 3?",
o:["element 0; index 2","element 5; index 3","element 0; index 3","element 5; index 2"],a:0,
e:"The element is the VALUE and the index is the POSITION (App Lab counts from 0). Index 1 holds 0, and the value 3 sits at index 2. In AP pseudocode the answer would be element 5, index 3."},

{t:"lists",d:2,s:"txt",q:"A list has 8 elements. What is the index of the LAST element in App Lab, and in AP pseudocode?",
o:["App Lab: 7, AP: 8","App Lab: 8, AP: 8","App Lab: 7, AP: 7","App Lab: 8, AP: 7"],a:0,
e:"App Lab counts from 0, so the last index is length - 1 = 7. AP counts from 1, so the last index is LENGTH(list) = 8."},

{t:"lists",d:2,s:"txt",q:"Which statement about App Lab lists is TRUE?",
o:["removeItem changes list.length, but list[2] = 99 (when index 2 exists) does not","list[2] = 99 always adds a new element","removeItem(list, i) replaces the element at i with undefined","insertItem replaces the element at the given index"],a:0,
e:"Assigning to an index that already exists just REPLACES that value, so the length stays the same. removeItem deletes the element, shifts the rest left, and shrinks the length by 1. insertItem shifts things right and grows the length."},

// ===== AP PSEUDOCODE LISTS =====
{t:"aplists",d:1,s:"ap",out:1,c:`aList ← [15, "hello", true]
DISPLAY(aList[2])`,js:`var aList=[15,"hello",true]; DISPLAY(G(aList,2));`,o:["hello","15","true","Error"],a:0,
e:"AP lists start at index 1. Index 2 is the second element, \"hello\". AP lists can hold mixed types."},

{t:"aplists",d:2,s:"ap",out:1,c:`aList ← [10, 20, 30, 40]
INSERT(aList, 2, 5)
REMOVE(aList, LENGTH(aList))
DISPLAY(aList[2] + aList[3])`,js:`var aList=[10,20,30,40]; INSERT(aList,2,5); REMOVE(aList,LENGTH(aList)); DISPLAY(G(aList,2)+G(aList,3));`,o:["25","50","35","Error"],a:0,
e:"INSERT at 2 → [10,5,20,30,40]. REMOVE at index 5 (the last one) → [10,5,20,30]. aList[2] + aList[3] = 5 + 20 = 25. Getting 50 means you used index 0 (JavaScript habits)."},

{t:"aplists",d:2,s:"ap",q:"What is stored in aList after this code runs?",c:`aList ← [20, 40, 60]
bList ← [10, 30, 50]
aList ← bList
bList ← [15, 45, 90]`,js:`var aList=[20,40,60]; var bList=[10,30,50]; aList=bList.slice(); bList=[15,45,90]; DISPLAY(aList);`,o:["[10, 30, 50]","[15, 45, 90]","[20, 40, 60]","[10, 30, 50, 15, 45, 90]"],a:0,out:1,
e:"The AP reference sheet says aList ← bList assigns a COPY of bList to aList. Giving bList a new value afterward doesn't change aList."},

{t:"aplists",d:2,s:"ap",out:1,c:`nums ← [1, 2, 3, 4]
REMOVE(nums, 1)
REMOVE(nums, 1)
DISPLAY(nums[1])`,js:`var nums=[1,2,3,4]; REMOVE(nums,1); REMOVE(nums,1); DISPLAY(G(nums,1));`,o:["3","2","4","1"],a:0,
e:"REMOVE(nums, 1) deletes the FIRST element (AP counts from 1): [2,3,4], then [3,4]. nums[1] = 3. If you thought index 1 was the second element, you'd get 4."},

{t:"aplists",d:2,s:"ap",out:1,c:`list ← [8, 6, 4]
DISPLAY(list[LENGTH(list)])`,js:`var list=[8,6,4]; DISPLAY(G(list,LENGTH(list)));`,o:["4","Error","6","3"],a:0,
e:"In AP, LENGTH(list) IS the last index. list[3] = 4. In JavaScript, list[list.length] would be undefined, so don't mix up the two systems."},

{t:"aplists",d:2,s:"ap",out:1,c:`list ← [8, 6, 4]
DISPLAY(list[0])`,js:`var list=[8,6,4]; DISPLAY(G(list,0));`,o:["Error","8","0","Nothing is displayed"],a:0,
e:"AP indexes go from 1 to LENGTH(list). Index 0 is out of bounds, so the program shows an error and stops."},

{t:"aplists",d:2,s:"ap",out:1,c:`aList ← []
APPEND(aList, 5)
INSERT(aList, 1, 7)
APPEND(aList, LENGTH(aList))
DISPLAY(aList)`,js:`var aList=[]; APPEND(aList,5); INSERT(aList,1,7); APPEND(aList,LENGTH(aList)); DISPLAY(aList);`,o:["[7, 5, 2]","[5, 7, 2]","[7, 5, 3]","[5, 7, 3]"],a:0,
e:"[5] → INSERT 7 at index 1 (the front) → [7,5] → the length is 2, so APPEND 2 → [7,5,2]."},

{t:"aplists",d:3,s:"ap",q:"What is displayed?",c:`nums ← [1, 2, 3]
FOR EACH n IN nums
{
   n ← n * 2
}
DISPLAY(nums)`,js:`var nums=[1,2,3]; for (var n of nums){ n = n*2; } DISPLAY(nums);`,o:["[1, 2, 3]","[2, 4, 6]","[1, 2, 3, 2, 4, 6]","Error"],a:0,out:1,
e:"In FOR EACH, n is a separate variable that gets a COPY of each element. Changing n doesn't change the list. To change the list you have to use an index: nums[i] ← nums[i] * 2."},

{t:"aplists",d:3,s:"ap",out:1,c:`values ← [3, 8, 1, 9, 4]
result ← []
FOR EACH v IN values
{
   IF (v > LENGTH(result))
   {
      APPEND(result, v)
   }
}
DISPLAY(result)`,js:`var values=[3,8,1,9,4]; var result=[]; for (var v of values){ if (v>LENGTH(result)) APPEND(result,v);} DISPLAY(result);`,o:["[3, 8, 9, 4]","[3, 8, 9]","[3, 8, 1, 9, 4]","[8, 9, 4]"],a:0,
e:"The comparison value LENGTH(result) grows each time something is added: 3>0 ✓, 8>1 ✓, 1>2 ✗, 9>2 ✓, 4>3 ✓."},

{t:"aplists",d:2,s:"ap",out:1,c:`scores ← [55, 90, 62, 70]
result ← []
FOR EACH s IN scores
{
   IF (s MOD 2 = 0)
   {
      APPEND(result, s / 2)
   }
   ELSE
   {
      APPEND(result, s)
   }
}
DISPLAY(result)`,js:`var scores=[55,90,62,70]; var result=[]; for (var s of scores){ if (s%2==0) APPEND(result,s/2); else APPEND(result,s);} DISPLAY(result);`,o:["[55, 45, 31, 35]","[27.5, 45, 31, 35]","[55, 90, 62, 70]","[45, 31, 35]"],a:0,
e:"s MOD 2 = 0 means s is even. 55 is odd, so it's kept as is. 90, 62, and 70 are even, so they get cut in half."},

{t:"aplists",d:3,s:"ap",q:"What is displayed?",c:`list ← [3, 5, 7, 9]
i ← 1
REPEAT UNTIL (i > LENGTH(list))
{
   list[i] ← list[i] + i
   i ← i + 2
}
DISPLAY(list)`,js:`var list=[3,5,7,9]; var i=1; while(!(i>LENGTH(list))){ S(list,i,G(list,i)+i); i=i+2;} DISPLAY(list);`,o:["[4, 5, 10, 9]","[3, 6, 7, 12]","[4, 7, 10, 13]","Error"],a:0,out:1,
e:"i = 1: list[1] = 3+1 = 4. i = 3: list[3] = 7+3 = 10. i = 5 > 4, so it stops. Only odd positions change. [3,6,7,12] is the answer you'd get counting from 0."},

{t:"aplists",d:3,s:"ap",out:1,c:`list ← [10, 20, 30]
i ← LENGTH(list)
REPEAT UNTIL (i = 0)
{
   DISPLAY(list[i])
   i ← i - 1
}`,js:`var list=[10,20,30]; var i=LENGTH(list); while(!(i==0)){ DISPLAY(G(list,i)); i=i-1;}`,o:["30 20 10","20 10","30 20 10, then an error","Error immediately"],a:0,
e:"i goes 3, 2, 1, and the loop stops once i = 0. All of those indexes are valid in AP (they count from 1), so there's no error."},

{t:"aplists",d:3,s:"ap",out:1,c:`list ← [4, 1, 3]
x ← list[list[1]]
DISPLAY(x)`,js:`var list=[4,1,3]; var x=G(list,G(list,1)); DISPLAY(x);`,o:["Error","1","3","4"],a:0,
e:"list[1] = 4 (the first element). Then list[4] doesn't exist because the length is 3, so it's an ERROR. Picking 1 means you counted from 0."},

{t:"aplists",d:2,s:"ap",out:1,c:`list ← [10, 20, 30, 40, 50]
REMOVE(list, 2)
INSERT(list, 4, list[2])
DISPLAY(list)`,js:`var list=[10,20,30,40,50]; REMOVE(list,2); INSERT(list,4,G(list,2)); DISPLAY(list);`,o:["[10, 30, 40, 30, 50]","[10, 30, 40, 50, 30]","[10, 20, 40, 20, 50]","[10, 30, 40, 40, 50]"],a:0,
e:"REMOVE index 2 (the 20) → [10,30,40,50]. list[2] is now 30. INSERT 30 at index 4 → [10,30,40,30,50]."},

{t:"aplists",d:2,s:"ap",out:1,c:`list ← [2, 4, 6]
APPEND(list, list[1] + list[LENGTH(list)])
DISPLAY(LENGTH(list) + list[4])`,js:`var list=[2,4,6]; APPEND(list,G(list,1)+G(list,LENGTH(list))); DISPLAY(LENGTH(list)+G(list,4));`,o:["12","10","14","Error"],a:0,
e:"list[1] + list[3] = 2 + 6 = 8, which gets appended → [2,4,6,8]. LENGTH is now 4 and list[4] = 8, so 4 + 8 = 12."},

{t:"aplists",d:3,s:"ap",out:1,c:`list ← [1, 2, 3, 4, 5, 6]
i ← 1
REPEAT UNTIL (i > LENGTH(list))
{
   REMOVE(list, i)
   i ← i + 1
}
DISPLAY(list)`,js:`var list=[1,2,3,4,5,6]; var i=1; while(!(i>LENGTH(list))){ REMOVE(list,i); i=i+1;} DISPLAY(list);`,o:["[2, 4, 6]","[1, 3, 5]","[]","Error"],a:0,
e:"Remove index 1 (the 1) → [2,3,4,5,6]. i = 2 removes the 3 → [2,4,5,6]. i = 3 removes the 5 → [2,4,6]. i = 4 > 3, so it stops. Everything shifts after each REMOVE, so every other element gets skipped."},

{t:"aplists",d:2,s:"ap",out:1,c:`names ← ["Al", "Bo", "Cy"]
ages ← [17, 15, 18]
i ← 1
REPEAT LENGTH(ages) TIMES
{
   IF (ages[i] ≥ 17)
   {
      DISPLAY(names[i])
   }
   i ← i + 1
}`,js:`var names=["Al","Bo","Cy"]; var ages=[17,15,18]; var i=1; for(var k=0;k<LENGTH(ages);k++){ if (G(ages,i)>=17) DISPLAY(G(names,i)); i=i+1;}`,o:["Al Cy","Cy","Al Bo Cy","Bo"],a:0,
e:"These are parallel lists: index i in ages goes with index i in names. Al is 17 (≥ 17 ✓), Bo is 15 ✗, Cy is 18 ✓. Remember ≥ includes 17."},

{t:"aplists",d:2,s:"ap",out:1,q:"What is displayed?",c:`PROCEDURE countAbove(aList, t)
{
   c ← 0
   FOR EACH x IN aList
   {
      IF (x > t)
      {
         c ← c + 1
      }
   }
   RETURN(c)
}
DISPLAY(countAbove([4, 9, 2, 9, 7], 7))`,js:`function countAbove(aList,t){var c=0; for(var x of aList){ if(x>t) c++; } return c;} DISPLAY(countAbove([4,9,2,9,7],7));`,o:["2","3","1","4"],a:0,
e:"Only the two 9s are > 7. The 7 itself is NOT > 7. If you picked 3, you treated it like ≥."},

{t:"aplists",d:3,s:"ap",out:1,q:"What is displayed?",c:`PROCEDURE findFirst(aList, target)
{
   i ← 1
   FOR EACH x IN aList
   {
      IF (x = target)
      {
         RETURN(i)
      }
      i ← i + 1
   }
   RETURN(-1)
}
DISPLAY(findFirst([5, 8, 5, 8], 8))`,js:`function findFirst(aList,target){var i=1; for(var x of aList){ if(x==target) return i; i++;} return -1;} DISPLAY(findFirst([5,8,5,8],8));`,o:["2","4","1","-1"],a:0,
e:"RETURN ends the procedure right away, so it returns at the FIRST 8, which is at AP index 2. Picking 1 is the JavaScript habit of counting from 0. Picking 4 means you forgot that RETURN stops the procedure."},

{t:"aplists",d:3,s:"ap",out:1,q:"What is displayed?",c:`PROCEDURE contains(aList, t)
{
   FOR EACH x IN aList
   {
      IF (x = t)
      {
         RETURN(true)
      }
      ELSE
      {
         RETURN(false)
      }
   }
}
DISPLAY(contains([3, 6, 9], 6))`,js:`function contains(aList,t){ for (var x of aList){ if(x==t) return true; else return false; } } DISPLAY(contains([3,6,9],6));`,o:["false","true","Error","Nothing"],a:0,
e:"Classic bug: one branch or the other RETURNs on the very FIRST element, so the loop never reaches the 6. To fix it, RETURN(false) should go AFTER the loop."},

{t:"aplists",d:3,s:"ap",q:"This procedure is supposed to return the largest value in a list. For which list does it return the WRONG answer?",c:`PROCEDURE findMax(aList)
{
   max ← 0
   FOR EACH x IN aList
   {
      IF (x > max)
      {
         max ← x
      }
   }
   RETURN(max)
}`,o:["[-5, -2, -9]","[0, 3, 1]","[7, 7, 7]","[2, -4, 6]"],a:0,
vo:{setup:`function findMax(aList){var max=0; for(var x of aList){ if(x>max) max=x;} return max;} function realMax(l){return Math.max.apply(null,l);}`,expr:1,expect:"WRONG"},
optsCheck:[`[-5,-2,-9]`,`[0,3,1]`,`[7,7,7]`,`[2,-4,6]`],
e:"If every value is negative, none of them is > 0, so it returns 0, which isn't even in the list. The fix is to start with max ← aList[1]."},

{t:"aplists",d:3,s:"ap",multi:1,q:"Which TWO code segments correctly display the sum of all elements in list? (Select two.)",
o:["sum ← 0\nFOR EACH n IN list\n{\n   sum ← sum + n\n}\nDISPLAY(sum)","sum ← 0\ni ← 0\nREPEAT LENGTH(list) TIMES\n{\n   i ← i + 1\n   sum ← sum + list[i]\n}\nDISPLAY(sum)","sum ← 0\ni ← 1\nREPEAT UNTIL (i = LENGTH(list))\n{\n   sum ← sum + list[i]\n   i ← i + 1\n}\nDISPLAY(sum)","FOR EACH n IN list\n{\n   sum ← 0\n   sum ← sum + n\n}\nDISPLAY(sum)"],a:[0,1],codeOpts:1,
e:"Option 2 looks wrong because i starts at 0, but i is increased BEFORE it's used, so it reads list[1] through list[LENGTH]. Option 3 stops when i = LENGTH, so it never adds the last element. Option 4 resets sum every time, so it only keeps the last value."},

{t:"aplists",d:3,s:"ap",out:1,q:"What is displayed?",c:`PROCEDURE mystery(aList)
{
   i ← 1
   REPEAT LENGTH(aList) - 1 TIMES
   {
      IF (aList[i] > aList[i + 1])
      {
         temp ← aList[i]
         aList[i] ← aList[i + 1]
         aList[i + 1] ← temp
      }
      i ← i + 1
   }
   RETURN(aList)
}
DISPLAY(mystery([4, 3, 2, 1]))`,js:`function mystery(a){var i=1; for(var k=0;k<LENGTH(a)-1;k++){ if(G(a,i)>G(a,i+1)){var t=G(a,i); S(a,i,G(a,i+1)); S(a,i+1,t);} i++;} return a;} DISPLAY(mystery([4,3,2,1]));`,o:["[3, 2, 1, 4]","[1, 2, 3, 4]","[3, 4, 2, 1]","[4, 3, 2, 1]"],a:0,
e:"This is ONE pass of swapping neighbors that are out of order. Pass by pass: [3,4,2,1] → [3,2,4,1] → [3,2,1,4]. The biggest value moves all the way to the end, but one pass isn't enough to fully sort the list."},

{t:"aplists",d:2,s:"ap",out:1,q:"What is displayed?",c:`PROCEDURE build(aList)
{
   result ← [0]
   FOR EACH x IN aList
   {
      INSERT(result, 1, x)
   }
   RETURN(result)
}
DISPLAY(build([1, 2, 3]))`,js:`function build(a){var r=[0]; for(var x of a){ INSERT(r,1,x);} return r;} DISPLAY(build([1,2,3]));`,o:["[3, 2, 1, 0]","[0, 1, 2, 3]","[1, 2, 3, 0]","[0, 3, 2, 1]"],a:0,
e:"Each element is inserted at the FRONT (index 1), pushing everything else right. The starting 0 ends up last, and 1, 2, 3 come out reversed: [3,2,1,0]."},

{t:"aplists",d:3,s:"ap",out:1,c:`list ← [1, 2, 3, 4, 1]
count ← 0
i ← 1
REPEAT UNTIL (i > LENGTH(list))
{
   IF (list[i] = list[LENGTH(list) - i + 1])
   {
      count ← count + 1
   }
   i ← i + 1
}
DISPLAY(count)`,js:`var list=[1,2,3,4,1]; var count=0; var i=1; while(!(i>LENGTH(list))){ if(G(list,i)==G(list,LENGTH(list)-i+1)) count++; i++;} DISPLAY(count);`,o:["3","5","2","1"],a:0,
e:"Each element is compared with its mirror spot: (1,1) ✓, (2,4) ✗, (3,3) ✓ (the middle compares to itself), (4,2) ✗, (1,1) ✓. That's 3."},

{t:"aplists",d:2,s:"ap",out:1,c:`list ← [5, 2, 8, 1]
min ← list[1]
FOR EACH x IN list
{
   IF (x < min)
   {
      min ← x
   }
}
DISPLAY(min)`,js:`var list=[5,2,8,1]; var min=G(list,1); for(var x of list){ if(x<min) min=x;} DISPLAY(min);`,o:["1","5","2","Error"],a:0,
e:"This is the correct min pattern: start with the first element (list[1] in AP), then compare every element. The answer is 1."},

{t:"aplists",d:2,s:"ap",out:1,c:`nums ← [3, 4, 9, 10]
total ← 0
FOR EACH n IN nums
{
   IF (n MOD 3 = 0)
   {
      total ← total + n
   }
   ELSE
   {
      total ← total - 1
   }
}
DISPLAY(total)`,js:`var nums=[3,4,9,10]; var total=0; for(var n of nums){ if(n%3==0) total+=n; else total-=1;} DISPLAY(total);`,o:["10","12","14","11"],a:0,
e:"3 → 3; 4 → 2; 9 → 11; 10 → 10. 10 MOD 3 is 1, not 0, so it subtracts 1."}
);
