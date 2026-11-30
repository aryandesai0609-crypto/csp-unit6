// PART 7: AP-exam-style questions: AP pseudocode tracing (aptrace) + data, simulation & testing (apdata)
Q.push(
// ===================== aptrace =====================
{t:"aptrace",ap:1,d:1,s:"ap",out:1,blk:1,q:"Consider the following code segment. What is displayed as a result of executing the code segment?",c:`values ← [3, 8, 2, 7, 5]
total ← 0
FOR EACH v IN values
{
  IF (v MOD 2 = 1)
  {
    total ← total + v
  }
}
DISPLAY(total)`,o:["15","10","25","22"],a:0,
e:"v MOD 2 = 1 is true only for ODD values, so the loop adds 3 + 7 + 5 = 15. 10 is the sum of the even values and 25 is the sum of everything."},

{t:"aptrace",ap:1,d:2,s:"ap",out:1,blk:1,q:"Consider the following code segment. What is displayed as a result of executing the code segment?",c:`listA ← [4, 5, 6]
listB ← listA
APPEND(listA, 7)
listB[1] ← 9
DISPLAY(listA)
DISPLAY(listB)`,o:["[4, 5, 6, 7] [9, 5, 6]","[9, 5, 6, 7] [9, 5, 6, 7]","[4, 5, 6, 7] [9, 5, 6, 7]","[9, 5, 6, 7] [9, 5, 6]"],a:0,
e:"On the AP reference sheet, listB ← listA assigns a COPY of listA. After the copy the two lists are separate: APPEND only changes listA, and listB[1] ← 9 only changes listB. (In App Lab JavaScript the two names would share one list, but AP pseudocode copies.)"},

{t:"aptrace",ap:1,d:2,s:"ap",out:1,q:"Consider the following code segment. What is displayed as a result of executing the code segment?",c:`red ← [1, 2]
blue ← [3, 4, 5]
temp ← red
red ← blue
blue ← temp
APPEND(red, 6)
DISPLAY(blue)
DISPLAY(red)`,o:["[1, 2] [3, 4, 5, 6]","[3, 4, 5, 6] [3, 4, 5, 6]","[1, 2, 6] [3, 4, 5]","[3, 4, 5] [3, 4, 5, 6]"],a:0,
e:"This is a swap using a temporary list. temp gets a copy of [1, 2], red gets a copy of [3, 4, 5], and blue gets temp's [1, 2]. APPEND then changes only red."},

{t:"aptrace",ap:1,d:2,s:"ap",out:1,blk:1,q:"Consider the following code segment. What is displayed as a result of executing the code segment?",c:`letters ← ["a", "b", "c", "d"]
INSERT(letters, 2, "x")
REMOVE(letters, 4)
APPEND(letters, "y")
DISPLAY(letters)`,o:['["a", "x", "b", "d", "y"]','["a", "x", "c", "d", "y"]','["a", "b", "x", "d", "y"]','["x", "a", "b", "d", "y"]'],a:0,
e:"INSERT at index 2 shifts everything after it right: [a, x, b, c, d]. Now index 4 is \"c\", not \"d\", so REMOVE deletes c. Always re-number the list after every INSERT or REMOVE."},

{t:"aptrace",ap:1,d:3,s:"ap",nocheck:1,q:"Consider the following code segment. Assume that <code>i</code> is a number between 2 and LENGTH(nums), inclusive, and <code>j</code> is a number between 1 and 3, inclusive.<br>What is the largest possible value that the variable <code>x</code> can have after the code segment executes?",c:`nums ← [6, -3, 11, 4, 9, 2]
x ← nums[i] - nums[j]`,o:["14","12","8","5"],a:0,
e:"To make a difference as large as possible, make nums[i] as BIG as possible and nums[j] as SMALL as possible. i can reach index 3 (11). j can reach index 2 (-3). 11 - (-3) = 14. Subtracting a negative adds."},

{t:"aptrace",ap:1,d:2,s:"ap",out:1,blk:1,q:"Consider the following code segment. What is displayed as a result of executing the code segment?",c:`n ← 1
count ← 0
REPEAT UNTIL (n > 40)
{
  n ← n * 3
  count ← count + 1
}
DISPLAY(count)
DISPLAY(n)`,o:["4 81","3 27","4 27","3 81"],a:0,
e:"Trace it: n goes 3, 9, 27, 81 and count goes 1, 2, 3, 4. The loop only checks the condition at the TOP, so it keeps going after 27 (27 is not > 40) and stops once n is 81."},

{t:"aptrace",ap:1,d:2,s:"ap",q:"Consider the following code segment.<br>Which of the following replacements for &lt;MISSING CONDITION&gt; will result in an infinite loop?",c:`k ← 20
REPEAT UNTIL (<MISSING CONDITION>)
{
  k ← k - 3
}
DISPLAY(k)`,o:["k = 10","k = 2","k < 0","k ≤ 5"],a:0,cases:[{expect:"INFINITE"}],
e:"k takes the values 20, 17, 14, 11, 8, 5, 2, -1, … It never EQUALS 10, so 'k = 10' never becomes true. Conditions with < or ≤ can't be skipped over, and k = 2 does happen."},

{t:"aptrace",ap:1,d:3,s:"ap",multi:1,codeOpts:1,q:"The following code segment is intended to store the ten consecutive odd integers beginning with 1 (1, 3, 5, …, 19) in the list <code>oddList</code>, which is initially empty.<br>Which of the following can be used to replace &lt;MISSING CODE&gt; so that the code segment works as intended? <b>Select two answers.</b>",c:`oddList ← []
n ← 0
REPEAT 10 TIMES
{
  <MISSING CODE>
}
DISPLAY(oddList)`,o:["n ← n + 1\nAPPEND(oddList, 2 * n - 1)","APPEND(oddList, 2 * n + 1)\nn ← n + 1","APPEND(oddList, 2 * n - 1)\nn ← n + 1","n ← n + 2\nAPPEND(oddList, n + 1)"],a:[0,1],
cases:[{expect:"[1, 3, 5, 7, 9, 11, 13, 15, 17, 19]"}],
e:"Order matters. If n is increased FIRST, n runs 1 to 10 and 2n - 1 gives 1 to 19. If n is increased AFTER appending, n runs 0 to 9, so you need 2n + 1. Appending 2n - 1 first starts at -1. The last option starts at 3."},

{t:"aptrace",ap:1,d:2,s:"ap",codeOpts:1,q:"The following code segment is intended to store the first eight positive multiples of 4 in the list <code>mults</code> in DECREASING order, so that the list becomes [32, 28, 24, 20, 16, 12, 8, 4].<br>Which of the following can be used to replace &lt;MISSING CODE&gt; so that the code segment works as intended?",c:`mults ← []
k ← 8
REPEAT 8 TIMES
{
  <MISSING CODE>
}
DISPLAY(mults)`,o:["APPEND(mults, 4 * k)\nk ← k - 1","k ← k - 1\nAPPEND(mults, 4 * k)","APPEND(mults, k * 4)\nk ← k + 1","APPEND(mults, 32 - 4 * k)\nk ← k - 1"],a:0,
cases:[{expect:"[32, 28, 24, 20, 16, 12, 8, 4]"}],
e:"k starts at 8, so the first value has to be appended BEFORE k changes (4 × 8 = 32). Decreasing k first starts at 28 and ends at 0. 32 - 4k counts UP from 0."},

{t:"aptrace",ap:1,d:3,s:"ap",multi:1,codeOpts:1,q:"A store keeps prices in the list <code>prices</code>. The first element holds the customer's spending limit, and each remaining element holds the price of one item in the cart. Assume <code>prices</code> contains at least two elements.<br>Which of the following code segments will display <code>true</code> if at least one item costs <i>at least as much as</i> the spending limit and display <code>false</code> otherwise? <b>Select two answers.</b>",
o:[`found ← false
index ← 2
REPEAT UNTIL (index > LENGTH(prices))
{
  IF (prices[index] ≥ prices[1])
  {
    found ← true
  }
  index ← index + 1
}
DISPLAY(found)`,`found ← false
FOR EACH p IN prices
{
  IF (p ≥ prices[1])
  {
    found ← true
  }
}
DISPLAY(found)`,`found ← false
index ← 2
REPEAT UNTIL (index ≥ LENGTH(prices))
{
  IF (prices[index] ≥ prices[1])
  {
    found ← true
  }
  index ← index + 1
}
DISPLAY(found)`,`found ← false
index ← 2
REPEAT LENGTH(prices) - 1 TIMES
{
  IF (prices[index] ≥ prices[1])
  {
    found ← true
  }
  index ← index + 1
}
DISPLAY(found)`],a:[0,3],
cases:[{vars:{prices:[50,20,60,10]},expect:"true"},{vars:{prices:[50,20,30]},expect:"false"},{vars:{prices:[50,10,50]},expect:"true"},{vars:{prices:[50,60]},expect:"true"}],
e:"Start at index 2 so the limit isn't compared with itself. FOR EACH also visits element 1, and prices[1] ≥ prices[1] is always true, so it always displays true. Stopping when index ≥ LENGTH skips the LAST item. LENGTH - 1 repetitions starting at index 2 visit exactly indexes 2 through LENGTH."},

{t:"aptrace",ap:1,d:2,s:"ap",nocheck:1,q:"The code segment below uses the procedure <i>IsFound(list, item)</i>, which returns <code>true</code> if <i>item</i> appears in <i>list</i> and returns <code>false</code> otherwise. The list <code>result</code> is initially empty.<br>Which of the following best describes the contents of <code>result</code> after the code segment is executed?",c:`FOR EACH name IN listA
{
  IF (NOT IsFound(listB, name))
  {
    APPEND(result, name)
  }
}`,o:["Only elements that appear in listA but not in listB","Only elements that appear in listB but not in listA","Only elements that appear in both listA and listB","All elements of listA followed by the elements of listB that are not in listA"],a:0,
e:"The loop only looks at names from listA, and it keeps a name only when it is NOT found in listB. That's 'in A but not B'. Without the NOT, it would keep the names in both lists."},

{t:"aptrace",ap:1,d:3,s:"ap",multi:1,nocheck:1,q:"The code segment below uses the procedure <i>IsFound(list, item)</i>, which returns <code>true</code> if <i>item</i> appears in <i>list</i> and returns <code>false</code> otherwise. Assume <code>listA</code> and <code>listB</code> each contain no duplicate values.<br>Which of the following statements are true after the code segment is executed? <b>Select two answers.</b>",c:`result ← listA
FOR EACH x IN listB
{
  IF (NOT IsFound(result, x))
  {
    APPEND(result, x)
  }
}`,o:["result contains every element of listA, followed by each element of listB that was not already in listA","listA has not been changed by the code segment","listA contains exactly the same elements as result","result contains only the elements that appear in both listA and listB"],a:[0,1],
e:"result ← listA makes a COPY, so APPEND changes result, not listA. The loop then adds each listB value that isn't already there, which builds the union with no duplicates. The 'listA = result' option is the JavaScript-style mistake."},

{t:"aptrace",ap:1,d:2,s:"ap",out:1,blk:1,q:"Consider the following code segment. What is displayed as a result of executing the code segment?",c:`PROCEDURE countAbove(list, limit)
{
  count ← 0
  FOR EACH item IN list
  {
    IF (item > limit)
    {
      count ← count + 1
    }
  }
  RETURN(count)
}
scores ← [72, 88, 95, 60, 88]
DISPLAY(countAbove(scores, 88))
DISPLAY(countAbove(scores, 70))`,o:["1 4","3 4","1 5","3 5"],a:0,
e:"The comparison is strictly greater than. Above 88 there is only 95. The two 88s don't count because 88 > 88 is false. Above 70: 72, 88, 95, 88 → 4. count starts at 0 again on each call."},

{t:"aptrace",ap:1,d:3,s:"ap",multi:1,codeOpts:1,q:"The list <code>temps</code> contains one or more numbers, which may be positive, negative, or zero. Which of the following code segments will display the <b>smallest</b> value in <code>temps</code> for every possible list? <b>Select two answers.</b>",
o:[`low ← 0
FOR EACH t IN temps
{
  IF (t < low)
  {
    low ← t
  }
}
DISPLAY(low)`,`low ← temps[1]
FOR EACH t IN temps
{
  IF (t < low)
  {
    low ← t
  }
}
DISPLAY(low)`,`low ← temps[1]
i ← 2
REPEAT LENGTH(temps) - 1 TIMES
{
  IF (temps[i] < low)
  {
    low ← temps[i]
  }
  i ← i + 1
}
DISPLAY(low)`,`low ← temps[1]
i ← 1
REPEAT UNTIL (i = LENGTH(temps))
{
  IF (temps[i] < low)
  {
    low ← temps[i]
  }
  i ← i + 1
}
DISPLAY(low)`],a:[1,2],
cases:[{vars:{temps:[3,9,4]},expect:"3"},{vars:{temps:[-5,-2,-8]},expect:"-8"},{vars:{temps:[7,4,1]},expect:"1"},{vars:{temps:[6]},expect:"6"}],
e:"Start 'low' at a real element (temps[1]), never at a made-up number like 0. That fails when every value is positive. The REPEAT UNTIL (i = LENGTH) version stops before it checks the LAST element."},

{t:"aptrace",ap:1,d:3,s:"ap",out:1,blk:1,q:"Consider the following code segment. What is displayed as a result of executing the code segment?",c:`a ← false
b ← true
n ← 0
REPEAT UNTIL (a AND b)
{
  a ← NOT a
  IF (a)
  {
    b ← NOT b
  }
  n ← n + 1
}
DISPLAY(a, b, n)`,o:["true true 3","true false 1","true true 2","Infinite loop"],a:0,
e:"Pass 1: a = true, then b flips to false (n = 1). Pass 2: a = false, so b stays false (n = 2). Pass 3: a = true, b flips to true (n = 3). Now a AND b is true, so the loop stops."},

{t:"aptrace",ap:1,d:2,s:"ap",nocheck:1,q:"Consider the following code segment, where <code>list</code> contains at least one element.<br>Which of the following best describes the behavior of the code segment?",c:`left ← 1
right ← LENGTH(list)
REPEAT UNTIL (left ≥ right)
{
  temp ← list[left]
  list[left] ← list[right]
  list[right] ← temp
  left ← left + 1
  right ← right - 1
}`,o:["The order of the elements in list is reversed.","Only the first and last elements of list are swapped; all other elements are unchanged.","Every element of list is replaced by the value of the last element.","The code segment causes an error whenever list has an even number of elements."],a:0,
e:"left moves in from the front and right moves in from the back. Each pass swaps one pair (using temp so no value is lost) until they meet, which reverses the list. An even length stops cleanly when left passes right."},

{t:"aptrace",ap:1,d:3,s:"ap",out:1,blk:1,q:"The following code segment is intended to reverse the list, but the programmer left out the temporary variable. What is displayed as a result of executing the code segment?",c:`list ← [1, 2, 3, 4, 5]
left ← 1
right ← LENGTH(list)
REPEAT UNTIL (left ≥ right)
{
  list[left] ← list[right]
  list[right] ← list[left]
  left ← left + 1
  right ← right - 1
}
DISPLAY(list)`,o:["[5, 4, 3, 4, 5]","[5, 4, 3, 2, 1]","[1, 2, 3, 2, 1]","[5, 2, 3, 4, 1]"],a:0,
e:"The first line overwrites list[left], so the old value is lost. The second line just copies the new value back. Every front element becomes a copy of its mirror element, which gives [5, 4, 3, 4, 5]. A swap needs a temp."},

{t:"aptrace",ap:1,d:2,s:"ap",out:1,blk:1,q:"Consider the following code segment. What is displayed as a result of executing the code segment?",c:`data ← [2, 5, 1, 4]
sums ← []
total ← 0
FOR EACH d IN data
{
  total ← total + d
  APPEND(sums, total)
}
DISPLAY(sums[3])`,o:["8","12","7","1"],a:0,
e:"sums records the RUNNING total after each element: [2, 7, 8, 12]. AP lists start at index 1, so sums[3] is 8. (7 is what you'd get by counting from 0.)"},

{t:"aptrace",ap:1,d:3,s:"ap",out:1,q:"Consider the following code segment. What is the result of executing the code segment?",c:`nums ← [10, 20, 30]
i ← 0
REPEAT LENGTH(nums) TIMES
{
  i ← i + 1
  nums[i] ← nums[i] + nums[i + 1]
}
DISPLAY(nums)`,o:["An error occurs because an index is out of range","[30, 50, 30]","[30, 50, 60]","[30, 50, 80]"],a:0,
e:"On the third pass i = 3, so nums[i + 1] is nums[4]. The list only has 3 elements, and an index outside 1 to LENGTH is an error in AP pseudocode. Watch for i + 1 on the last pass."},

{t:"aptrace",ap:1,d:3,s:"ap",out:1,blk:1,q:"The following code segment is intended to remove every 4 from the list <code>vals</code>. What is displayed as a result of executing the code segment?",c:`vals ← [4, 4, 7, 4, 9]
i ← 1
REPEAT UNTIL (i > LENGTH(vals))
{
  IF (vals[i] = 4)
  {
    REMOVE(vals, i)
  }
  i ← i + 1
}
DISPLAY(vals)`,o:["[4, 7, 9]","[7, 9]","[4, 7, 4, 9]","An error occurs because an index is out of range"],a:0,
e:"After REMOVE, the next element slides into index i, but then i ← i + 1 skips past it. The second 4 slides into index 1 and is never checked. Removing while traversing forward skips elements."},

{t:"aptrace",ap:1,d:3,s:"ap",multi:1,codeOpts:1,q:"The following code segment is intended to remove every occurrence of 4 from the list <code>vals</code>. Which of the following can replace &lt;MISSING CODE&gt; so that the code segment works as intended for every list of numbers? <b>Select two answers.</b>",c:`i ← 1
REPEAT UNTIL (i > LENGTH(vals))
{
  <MISSING CODE>
}
DISPLAY(vals)`,o:[`IF (vals[i] = 4)
{
  REMOVE(vals, i)
}
ELSE
{
  i ← i + 1
}`,`IF (vals[i] = 4)
{
  REMOVE(vals, i)
  i ← i - 1
}
i ← i + 1`,`IF (vals[i] = 4)
{
  REMOVE(vals, i)
}
i ← i + 1`,`IF (vals[i] ≠ 4)
{
  REMOVE(vals, i)
}
i ← i + 1`],a:[0,1],
cases:[{vars:{vals:[4,4,7,4,9]},expect:"[7, 9]"},{vars:{vals:[1,2]},expect:"[1, 2]"},{vars:{vals:[4,4]},expect:"[]"},{vars:{vals:[5,4]},expect:"[5]"}],
e:"After a REMOVE, don't move forward, because the next value just slid into index i. Either only increase i when nothing was removed (the else version), or cancel the increase with i ← i - 1. Always moving forward skips back-to-back 4s."},

{t:"aptrace",ap:1,d:2,s:"ap",out:1,blk:1,q:"The lists <code>names</code> and <code>ages</code> are parallel lists: <code>ages[i]</code> is the age of the person <code>names[i]</code>. What is displayed as a result of executing the code segment?",c:`names ← ["Ana", "Ben", "Cy", "Dee"]
ages ← [15, 17, 16, 17]
result ← []
i ← 1
REPEAT LENGTH(names) TIMES
{
  IF (ages[i] ≥ 16)
  {
    APPEND(result, names[i])
  }
  i ← i + 1
}
DISPLAY(LENGTH(result))
DISPLAY(result[2])`,o:["3 Cy","2 Dee","3 Ben","2 Cy"],a:0,
e:"The same index i is used in both lists. Ben (17), Cy (16), and Dee (17) pass ≥ 16, so result = [Ben, Cy, Dee]. The length is 3, and the 2nd element is Cy."},

{t:"aptrace",ap:1,d:2,s:"ap",out:1,blk:1,q:"Consider the following code segment. What is displayed as a result of executing the code segment?",c:`count ← 0
REPEAT 4 TIMES
{
  k ← 0
  REPEAT UNTIL (k = 3)
  {
    count ← count + 2
    k ← k + 1
  }
}
DISPLAY(count)`,o:["24","12","8","Infinite loop"],a:0,
e:"k is reset to 0 at the start of every outer pass, so the inner loop runs 3 times on each of the 4 passes: 4 × 3 × 2 = 24."},

{t:"aptrace",ap:1,d:3,s:"ap",out:1,blk:1,q:"Consider the following code segment. Notice that <code>k ← 0</code> appears BEFORE the outer loop, not inside it. What is displayed as a result of executing the code segment?",c:`count ← 0
k ← 0
REPEAT 4 TIMES
{
  REPEAT UNTIL (k = 3)
  {
    count ← count + 2
    k ← k + 1
  }
}
DISPLAY(count)`,o:["6","24","Infinite loop","8"],a:0,
e:"k is never reset. The first outer pass brings k to 3 (count = 6). On every later pass, REPEAT UNTIL checks k = 3 FIRST, sees it is already true, and skips the body. It doesn't loop forever."},

{t:"aptrace",ap:1,d:2,s:"ap",nocheck:1,q:"In the code segment below, <i>n</i> is a positive integer (for example 1, 2, 3, …). What is the value of <code>total</code> after the code segment is executed?",c:`total ← 0
REPEAT n TIMES
{
  REPEAT 2 TIMES
  {
    total ← total + n
  }
}`,o:["2n²","2n","n + 2","n² + 2"],a:0,
e:"The inner statement runs n × 2 times in all, and each time it adds n. That's 2n additions of n, or 2n². Try n = 3: 6 additions of 3 = 18 = 2·9."},

{t:"aptrace",ap:1,d:2,s:"ap",out:1,blk:1,q:"Consider the following code segment. What is displayed as a result of executing the code segment?",c:`nums ← [12, 7, 30, 18, 5, 21]
count ← 0
FOR EACH n IN nums
{
  IF (n MOD 3 = 0 AND n MOD 2 = 0)
  {
    count ← count + 1
  }
}
DISPLAY(count)`,o:["3","4","2","6"],a:0,
e:"With AND, a number must be divisible by 3 AND even (divisible by 6): 12, 30, 18 → 3. 21 is divisible by 3 but odd. With OR, the count would be 4."},

{t:"aptrace",ap:1,d:3,s:"ap",multi:1,codeOpts:1,q:"The list <code>nums</code> contains one or more numbers. Which of the following code segments display the average (arithmetic mean) of the numbers in <code>nums</code>, and display nothing else? <b>Select two answers.</b>",
o:[`sum ← 0
FOR EACH n IN nums
{
  sum ← sum + n
}
DISPLAY(sum / LENGTH(nums))`,`sum ← 0
count ← 0
FOR EACH n IN nums
{
  sum ← sum + n
  count ← count + 1
}
DISPLAY(sum / count)`,`sum ← 0
FOR EACH n IN nums
{
  sum ← sum + n
  DISPLAY(sum / LENGTH(nums))
}`,`sum ← nums[1]
FOR EACH n IN nums
{
  sum ← sum + n
}
DISPLAY(sum / LENGTH(nums))`],a:[0,1],
cases:[{vars:{nums:[2,4,6]},expect:"4"},{vars:{nums:[5]},expect:"5"},{vars:{nums:[1,2]},expect:"1.5"}],
e:"Counting with a counter gives the same divisor as LENGTH. A DISPLAY inside the loop shows a value on EVERY pass. Starting sum at nums[1] and then also adding it in the loop counts the first number twice."},

{t:"aptrace",ap:1,d:3,s:"ap",out:1,q:"Consider the following code segment. What is displayed as a result of executing the code segment?",c:`q ← [5, 10, 15]
i ← 1
REPEAT 3 TIMES
{
  INSERT(q, i, 0)
  i ← i + 2
}
DISPLAY(q)`,o:["[0, 5, 0, 10, 0, 15]","[0, 0, 0, 5, 10, 15]","[0, 5, 10, 0, 15, 0]","An error occurs because an index is out of range"],a:0,
e:"Each INSERT shifts later elements right. Insert at 1 → [0, 5, 10, 15]. Insert at 3 → [0, 5, 0, 10, 15]. Insert at 5 → [0, 5, 0, 10, 0, 15]. Stepping i by 2 makes up for the shift."},

{t:"aptrace",ap:1,d:2,s:"ap",out:1,blk:1,q:"Consider the following code segment. What is displayed as a result of executing the code segment?",c:`nums ← [1, 2, 3]
FOR EACH n IN nums
{
  n ← n * 10
}
DISPLAY(nums)`,o:["[1, 2, 3]","[10, 20, 30]","[10, 2, 3]","An error occurs because n is modified inside the loop"],a:0,
e:"In FOR EACH, n gets a COPY of each element's value. Changing n doesn't change the list. To change the list itself, use an index: nums[i] ← nums[i] * 10."},

{t:"aptrace",ap:1,d:3,s:"ap",out:1,q:"Consider the following code segment. What is displayed as a result of executing the code segment?",c:`list ← [8, 3, 6]
APPEND(list, LENGTH(list))
INSERT(list, LENGTH(list), list[1])
DISPLAY(list)`,o:["[8, 3, 6, 8, 3]","[8, 3, 6, 3, 8]","[8, 3, 8, 6, 3]","[8, 3, 6, 4, 8]"],a:0,
e:"APPEND adds LENGTH(list), which is 3 at that moment: [8, 3, 6, 3]. Now LENGTH is 4, so INSERT puts list[1] (8) at index 4. The old element 4 (the 3) shifts right: [8, 3, 6, 8, 3]."},

{t:"aptrace",ap:1,d:2,s:"ap",out:1,blk:1,q:"Consider the following code segment. What is displayed as a result of executing the code segment?",c:`PROCEDURE firstOver(list, target)
{
  FOR EACH x IN list
  {
    IF (x > target)
    {
      RETURN(x)
    }
  }
  RETURN(-1)
}
DISPLAY(firstOver([4, 9, 2, 12], 5))
DISPLAY(firstOver([1, 2], 5))`,o:["9 -1","12 -1","9 12","12 9"],a:0,
e:"RETURN ends the procedure right away, so the first value over 5 (9) is returned and 12 is never reached. When nothing is over 5, the loop finishes and RETURN(-1) runs."},

{t:"aptrace",ap:1,d:2,s:"ap",out:1,blk:1,q:"Consider the following code segment. What is displayed as a result of executing the code segment?",c:`seq ← [1, 1]
REPEAT UNTIL (LENGTH(seq) = 6)
{
  n ← LENGTH(seq)
  APPEND(seq, seq[n] + seq[n - 1])
}
DISPLAY(seq[6])`,o:["8","5","13","An error occurs because an index is out of range"],a:0,
e:"Each pass adds the sum of the last two elements: [1, 1, 2, 3, 5, 8]. The loop stops when the length reaches 6, and seq[6] is 8."},

{t:"aptrace",ap:1,d:3,s:"ap",nocheck:1,blk:1,q:"The following program is intended to display <code>true</code> if <i>target</i> appears anywhere in <i>list</i> and <code>false</code> otherwise. Which of the following best describes the behavior of the program?",c:`found ← false
FOR EACH item IN list
{
  IF (item = target)
  {
    found ← true
  }
  ELSE
  {
    found ← false
  }
}
DISPLAY(found)`,o:["The program correctly displays whether target appears in list.","The program displays true if and only if the last element of list is equal to target.","The program displays true if and only if the first element of list is equal to target.","The program always displays false when target appears in list more than once."],a:1,
e:"The ELSE overwrites found on every element that doesn't match, so only the LAST comparison counts. If target appears twice including at the end, it still shows true. Fix: delete the ELSE."},

// ===================== apdata =====================
{t:"apdata",ap:1,d:1,s:"txt",nocheck:1,fixed:1,q:"The variable <code>isMuted</code> is to be used to indicate whether or not a video's sound is currently turned off. Which of the following is the most appropriate data type for <code>isMuted</code>?",o:["Boolean","number","string","list"],a:0,
e:"A yes/no (on/off) value is a Boolean: true or false. 'is…' and 'has…' names usually mean Boolean."},

{t:"apdata",ap:1,d:2,s:"txt",nocheck:1,fixed:1,q:"A weather app records the temperature once every hour for a full day so that it can later display the day's average temperature and the hottest hour. Which of the following is the most appropriate data type for storing the day's readings?",o:["Boolean","number","string","list"],a:3,
e:"There are 24 values that have to be stored together and traversed to find an average and a max. That's a collection, so a list. One number variable holds only one reading."},

{t:"apdata",ap:1,d:2,s:"txt",nocheck:1,fixed:1,q:"A school's app stores each student's ID, which looks like <code>S-20417</code> (a letter, a dash, and digits). The ID is only displayed and compared, never used in arithmetic. Which of the following is the most appropriate data type for the ID?",o:["Boolean","number","string","list"],a:2,
e:"It contains a letter and a dash, so it can't be a number. Text values are strings. Something that only looks numeric but is never used in math, like a phone number with dashes, is usually a string too."},

{t:"apdata",ap:1,d:1,s:"txt",nocheck:1,fixed:1,q:"A quiz app uses the variable <code>elapsedSeconds</code>, which starts at 0, increases by 1 every second, and is compared against a time limit of 600. Which of the following is the most appropriate data type for <code>elapsedSeconds</code>?",o:["Boolean","number","string","list"],a:1,
e:"It is increased and compared with < or >, so it needs math, which means a number. Storing it as a string would break comparisons like \"90\" vs \"600\"."},

{t:"apdata",ap:1,d:2,s:"txt",nocheck:1,q:"A fitness app currently stores a user's daily step counts for one month in 30 separate variables named day1, day2, …, day30. The programmer replaces them with a single list named <code>steps</code>. Which of the following best explains the benefit of this change?",o:["The same code can process every step count by traversing the list, and that code does not need to change if the app later tracks more days.","Storing the step counts in a list uses less memory, so the app will run noticeably faster on every device.","Storing the step counts in a list prevents any of the values from being changed accidentally by other parts of the program.","A list automatically keeps its values in sorted order, so the largest step count is always stored at the end."],a:0,
e:"Lists manage complexity: one name, one loop, and any number of items. Lists don't protect values, don't sort themselves, and aren't automatically faster."},

{t:"apdata",ap:1,d:2,s:"txt",nocheck:1,multi:1,q:"Which of the following are benefits of storing a collection of related values in a list instead of in individual variables? <b>Select two answers.</b>",o:["A loop can be used to apply the same operation to every value in the collection.","The program can manage a collection whose size is not known when the program is written.","The list guarantees that the same value cannot be stored more than once.","Each value in the list can be accessed without the use of an index or a loop."],a:[0,1],
e:"Lists let you traverse with one loop and grow or shrink as needed. They do allow duplicates, and you need an index (or FOR EACH) to reach an element."},

{t:"apdata",ap:1,d:2,s:"txt",nocheck:1,multi:1,q:"A programmer renames the variables <code>x1</code> and <code>x2</code> in a shopping app to <code>subtotal</code> and <code>taxRate</code>, without changing anything else. Which of the following are benefits of this change? <b>Select two answers.</b>",o:["Other programmers reading the code can more easily tell what each value represents.","When the tax rules change, it will be easier to find the code that needs to be modified.","The program will use less memory because descriptive names are stored more efficiently.","The program will now produce correct totals in cases where it previously did not."],a:[0,1],
e:"Good names help PEOPLE: readability and easier future changes. Renaming doesn't change memory use, speed, or what the program actually computes."},

{t:"apdata",ap:1,d:2,s:"txt",nocheck:1,multi:1,q:"City planners want to predict how traffic will change if a new bridge is built across a river. They use a computer simulation instead of building test bridges. Which of the following are benefits of using the simulation? <b>Select two answers.</b>",o:["Many different bridge designs and traffic levels can be tested quickly and cheaply before anything is built.","The simulation can model situations that would be unsafe or impractical to create in real life, such as a bridge closure at rush hour.","The simulation's results are guaranteed to match real traffic because computers do not make calculation errors.","Because the simulation produces the same output every time it runs, there is no need to run it more than once."],a:[0,1],
e:"Simulations save time, money, and risk, and they let you try 'what if' cases. They are simplified models, so the results aren't guaranteed, and random simulations are usually run many times."},

{t:"apdata",ap:1,d:2,s:"txt",nocheck:1,q:"A simulation of customer arrivals at a coffee shop assumes that the same number of customers arrive every minute of the day. Which of the following is the most likely consequence of this assumption?",o:["The simulation's results may differ from what actually happens, since real arrivals vary by time of day.","The simulation will take much longer to run than a version that allows arrivals to vary throughout the day.","The simulation will always produce more accurate predictions than observing the coffee shop in real life.","The simulation cannot be used at all, since a simulation must not contain any simplifying assumptions."],a:0,
e:"Every simulation uses simplifying assumptions. That's fine, but a bad assumption makes results less realistic. Refining the model (for example, rush-hour peaks) improves it."},

{t:"apdata",ap:1,d:3,s:"ap",nocheck:1,codeOpts:1,q:"A game simulates flipping a weighted coin that should land on heads 70% of the time. Which of the following conditions should be used in the statement <code>IF (&lt;condition&gt;) { DISPLAY(\"heads\") } ELSE { DISPLAY(\"tails\") }</code> so the simulation matches the coin?",o:["RANDOM(1, 10) ≤ 7","RANDOM(1, 10) < 7","RANDOM(0, 10) ≤ 7","RANDOM(1, 7) ≤ 10"],a:0,
e:"RANDOM(1, 10) has 10 equally likely results, and ≤ 7 matches 7 of them = 70%. < 7 matches only 6 (60%). RANDOM(0, 10) has 11 results (8/11). RANDOM(1, 7) is always ≤ 10, so it's 100%."},

{t:"apdata",ap:1,d:2,s:"txt",nocheck:1,q:"A ride-share simulation uses RANDOM(1, 12) to model a driver's arrival time in minutes. A researcher runs the simulation 1,000 times instead of once. Which of the following best explains why?",o:["Each run produces a different random result, so many runs give a better picture of the typical wait and its range.","Running the simulation many times makes each individual run produce the exact same arrival time as the first run.","Running the simulation many times removes the need for the model to include any assumptions about traffic.","The RANDOM procedure only works correctly after the program has called it at least several hundred times."],a:0,
e:"Random simulations vary from run to run, so repeating them shows the overall pattern (average, spread). One run is just one possible outcome."},

{t:"apdata",ap:1,d:2,s:"txt",nocheck:1,fixed:1,pre:"<b>StudyBuddy</b> is a mobile app for planning group study sessions. Each user creates a profile with a unique username, a list of the courses they are enrolled in, and a list of the time slots when they are available. Each user can also build a friend list of other users.<br>A user who is organizing a session selects group members from their own friend list. The app then suggests a time slot when every group member is available, and a library room that is not reserved during that time slot.<br>Suppose that Priya is using StudyBuddy to organize a session with Marcus and Lena.",
q:"Which of the following data are needed for StudyBuddy to suggest a time slot and a room for the group?<br>I. Each group member's list of available time slots<br>II. The reservation schedule for each library room<br>III. The courses that each person on Marcus's and Lena's friend lists is enrolled in",o:["I only","I and II only","II and III only","I, II, and III"],a:1,
e:"To pick a time you need everyone's availability (I). To pick a free room you need the room schedules (II). The friends-of-friends' courses (III) play no part in the suggestion. Read the feature and check each item against it."},

{t:"apdata",ap:1,d:3,s:"txt",nocheck:1,fixed:1,pre:"<b>StudyBuddy</b> is a mobile app for planning group study sessions. Each user creates a profile with a unique username, a list of the courses they are enrolled in, and a list of the time slots when they are available. Each user can also build a friend list of other users.<br>A user who is organizing a session selects group members from their own friend list. The app then suggests a time slot when every group member is available, and a library room that is not reserved during that time slot.<br>Suppose that Priya is using StudyBuddy to organize a session with Marcus and Lena.",
q:"Which of the following data is <b>not</b> provided by Priya but is necessary for StudyBuddy to make its suggestion?<br>I. Priya's own available time slots<br>II. Marcus's and Lena's available time slots<br>III. The reservation schedule for each library room",o:["I only","III only","II and III only","I, II, and III"],a:2,
e:"Priya provides her own profile (I). The other members' availability comes from THEIR profiles, and the room schedule comes from the library, so II and III are needed but not provided by Priya."},

{t:"apdata",ap:1,d:2,s:"txt",nocheck:1,pre:"<b>StudyBuddy</b> is a mobile app for planning group study sessions. Each user creates a profile with a unique username, a list of the courses they are enrolled in, and a list of the time slots when they are available. Each user can also build a friend list of other users.<br>A user who is organizing a session selects group members from their own friend list. The app then suggests a time slot when every group member is available, and a library room that is not reserved during that time slot.<br>Suppose that Priya is using StudyBuddy to organize a session with Marcus and Lena.",
q:"Using only the data described, which of the following could StudyBuddy determine?",o:["Which course is shared by the largest number of members in a study group","Which group member currently has the highest grade in a shared course","How long each past study session actually lasted once it began","Whether each group member has opened the app's suggestion yet"],a:0,
e:"Each profile includes a list of courses, so shared courses can be counted. Grades, actual session lengths, and read receipts are never collected."},

{t:"apdata",ap:1,d:2,s:"txt",nocheck:1,fixed:1,pre:"<b>TrailTracker</b> is a hiking app. While a hike is in progress, the app records the user's location as a latitude and longitude, together with a timestamp, every 10 seconds. Each user enters their body weight once, in their profile. After a hike, the app displays the total distance traveled and an estimate of calories burned.",
q:"Which of the following can be determined using only the data TrailTracker collects?<br>I. The total amount of time the hike took<br>II. The total elevation gained during the hike<br>III. The user's average speed during the hike",o:["I only","I and III only","II and III only","I, II, and III"],a:1,
e:"The timestamps give the total time (I), and distance ÷ time gives the average speed (III). Latitude and longitude don't include altitude, so elevation (II) can't be found."},

{t:"apdata",ap:1,d:2,s:"txt",nocheck:1,pre:"<b>TrailTracker</b> is a hiking app. While a hike is in progress, the app records the user's location as a latitude and longitude, together with a timestamp, every 10 seconds. Each user enters their body weight once, in their profile. After a hike, the app displays the total distance traveled and an estimate of calories burned.",
q:"Which of the following could <b>not</b> be determined using only the data TrailTracker collects?",o:["The weather conditions during the hike","The longest time the user stayed in one spot","Whether the hike ended where it started","The time of day when the hike began"],a:0,
e:"Location and timestamps tell you where and when, including stops (the same spot over many timestamps) and loops (the first location equals the last). Nothing about weather is recorded."},

{t:"apdata",ap:1,d:2,s:"ap",nocheck:1,q:"A programmer wrote the program below, which is intended to display the largest number in the list <code>nums</code>. To test the program, the programmer initializes <code>nums</code> to [3, 8, 5]. The program displays 8, and the programmer concludes that the program works as intended. Which of the following is true?",c:`max ← 0
FOR EACH n IN nums
{
  IF (n > max)
  {
    max ← n
  }
}
DISPLAY(max)`,o:["The conclusion is correct; the program works as intended for every list of numbers.","The conclusion is incorrect; the program does not display the correct value for the test case [3, 8, 5].","The conclusion is incorrect; the program does not work as intended for lists in which every number is negative.","The conclusion is incorrect; the program does not work as intended when the largest number is the last element."],a:2,
e:"One passing test doesn't prove a program correct. Starting max at 0 means a list like [-4, -1] displays 0, which isn't even in the list. Initialize to nums[1] instead."},

{t:"apdata",ap:1,d:2,s:"ap",nocheck:1,q:"The program below is intended to display how many scores in the list <code>scores</code> are greater than or equal to 50. Which of the following test cases would reveal that the program does NOT work as intended?",c:`count ← 0
FOR EACH s IN scores
{
  IF (s > 50)
  {
    count ← count + 1
  }
}
DISPLAY(count)`,o:["[50, 70]","[20, 80, 90]","[60, 51]","[10, 49]"],a:0,
e:"The bug only shows up at the BOUNDARY: a score of exactly 50 should count but doesn't (it displays 1 instead of 2). Good test cases include edge values."},

{t:"apdata",ap:1,d:3,s:"ap",nocheck:1,multi:1,q:"The program below is intended to display the number of times <code>target</code> appears in <code>list</code>. Assume <code>target</code> is 7 and <code>list</code> contains at least one element. Which of the following test cases would show that the program does NOT work as intended? <b>Select two answers.</b>",c:`count ← 0
i ← 1
REPEAT LENGTH(list) - 1 TIMES
{
  IF (list[i] = target)
  {
    count ← count + 1
  }
  i ← i + 1
}
DISPLAY(count)`,o:["list ← [7]","list ← [1, 7, 7]","list ← [7, 1]","list ← [2, 3]"],a:[0,1],
e:"The loop runs one time too few, so the LAST element is never checked. A test only shows the bug when the last element is 7: [7] displays 0 (should be 1), and [1, 7, 7] displays 1 (should be 2)."},

{t:"apdata",ap:1,d:2,s:"ap",nocheck:1,q:"Consider the following code segment, where <code>list</code> contains at least one element. Which of the following best describes the code segment?",c:`i ← 1
REPEAT UNTIL (i > LENGTH(list))
{
  DISPLAY(list[i])
  i ← i + 2
}`,o:["It is a partial traversal: only the elements at odd-numbered indices are accessed.","It is a complete traversal: every element of the list is accessed exactly once.","It causes an error whenever the list contains an even number of elements.","It never terminates whenever the list contains an odd number of elements."],a:0,
e:"i goes 1, 3, 5, … so only some elements are visited, which makes it a partial traversal. Because the condition uses > (not =), i jumping past LENGTH still stops the loop, and no index ever goes out of range."},

{t:"apdata",ap:1,d:2,s:"txt",nocheck:1,q:"A programmer writes one procedure, <code>average(numList)</code>, that returns the average of any list of numbers, and calls it for lists of test scores, daily temperatures, and game times. Which of the following best explains how this manages complexity?",o:["One procedure works for lists of any size and content, so separate code is not needed for each collection.","The procedure runs faster than writing the averaging code out separately each time it is needed in the program.","The procedure guarantees that the program cannot produce an error, even when a list is empty or holds text.","The procedure prevents any of the lists passed to it from ever being modified by the rest of the program."],a:0,
e:"Procedural abstraction with a list parameter: write it once and reuse it with different data. It doesn't promise speed, error-free behavior, or protection for the lists."},

{t:"apdata",ap:1,d:1,s:"txt",nocheck:1,multi:1,q:"An online ticket app uses the four variables below. Which TWO are most appropriately stored as Boolean values? <b>Select two answers.</b>",o:["hasPaid, which indicates whether the customer has completed payment","isLoggedIn, which indicates whether a user is currently signed in","numTickets, which holds how many tickets the customer is buying","seatLabel, which holds a seat name such as \"Row C, Seat 12\""],a:[0,1],
e:"Booleans answer yes/no questions. A count is a number, and a label with letters and spaces is a string."}
);
