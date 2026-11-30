// PART 6: AP-exam-style Robot Grid (aprobot) + Algorithms / Flowcharts (apalgo)
// ---------- helpers ----------
function IND(s) { return s.split("\n").map(l => "  " + l).join("\n"); }
function REP(n, body) { return "REPEAT " + n + " TIMES\n{\n" + IND(body) + "\n}"; }
function MF(n) { return REP(n, "MOVE_FORWARD()"); }
var __flowId = 0;
function FLOW(o) {
  // o = {init:[lines], cond:"x < 5", body:[items], exit:[items], loopOn:"true"|"false"}
  // item = "text" (rectangle; may contain \n) or {d:"DISPLAY(x)"} (parallelogram)
  var id = "fa" + (++__flowId), cx = 130, W = 470, y = 8, s = "";
  var E = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  var T = (x, yy, t, a) => `<text x="${x}" y="${yy}" text-anchor="${a || "middle"}" font-family="monospace" font-size="13" fill="#000">${E(t)}</text>`;
  var A = (pts) => `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="#000" stroke-width="1.5" marker-end="url(#${id})"/>`;
  function box(item, x, top) {
    var disp = typeof item === "object", lines = (disp ? item.d : item).split("\n"), h = 18 * lines.length + 14, w = 170, g = "";
    if (disp) g += `<polygon points="${x - w / 2 + 12},${top} ${x + w / 2 + 12},${top} ${x + w / 2 - 12},${top + h} ${x - w / 2 - 12},${top + h}" fill="#fff" stroke="#000" stroke-width="1.5"/>`;
    else g += `<rect x="${x - w / 2}" y="${top}" width="${w}" height="${h}" fill="#fff" stroke="#000" stroke-width="1.5"/>`;
    lines.forEach((l, i) => g += T(x, top + 20 + 18 * i, l));
    return { g: g, h: h };
  }
  s += `<ellipse cx="${cx}" cy="${y + 16}" rx="45" ry="16" fill="#fff" stroke="#000" stroke-width="1.5"/>` + T(cx, y + 21, "Start");
  y += 32;
  (o.init || []).forEach(it => { s += A([[cx, y], [cx, y + 18]]); y += 20; var b = box(it, cx, y); s += b.g; y += b.h; });
  s += A([[cx, y], [cx, y + 18]]); y += 20;
  var dy = y + 34; // diamond center
  s += `<polygon points="${cx},${y} ${cx + 85},${dy} ${cx},${dy + 34} ${cx - 85},${dy}" fill="#fff" stroke="#000" stroke-width="1.5"/>` + T(cx, dy + 5, o.cond);
  var loopOn = o.loopOn || "true", exitOn = loopOn === "true" ? "false" : "true";
  y = dy + 34;
  s += T(cx + 8, y + 14, loopOn, "start");
  (o.body || []).forEach(it => { s += A([[cx, y], [cx, y + 18]]); y += 20; var b = box(it, cx, y); s += b.g; y += b.h; });
  // loop back
  s += A([[cx, y], [cx, y + 14], [18, y + 14], [18, dy], [cx - 87, dy]]);
  var bottom = y + 20;
  // exit branch
  var ex = 372, ey = dy;
  s += T(cx + 92, dy - 7, exitOn, "start");
  var items = o.exit || [];
  if (items.length) {
    s += A([[cx + 85, dy], [ex - 92, dy]]);
    var first = true, top = dy - 16;
    items.forEach(it => { if (!first) { s += A([[ex, top], [ex, top + 18]]); top += 20; } var b = box(it, ex, top); s += b.g; top += b.h; first = false; });
    s += A([[ex, top], [ex, top + 18]]); top += 20;
    s += `<ellipse cx="${ex}" cy="${top + 16}" rx="40" ry="16" fill="#fff" stroke="#000" stroke-width="1.5"/>` + T(ex, top + 21, "End");
    bottom = Math.max(bottom, top + 36);
  } else {
    s += A([[cx + 85, dy], [ex - 42, dy]]);
    s += `<ellipse cx="${ex}" cy="${dy}" rx="40" ry="16" fill="#fff" stroke="#000" stroke-width="1.5"/>` + T(ex, dy + 5, "End");
    bottom = Math.max(bottom, dy + 20);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${bottom + 6}" width="${W}" style="max-width:100%;background:#fff"><defs><marker id="${id}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#000"/></marker></defs>${s}</svg>`;
}
const GL = ["(A)", "(B)", "(C)", "(D)"];

Q.push(
// ======================= ROBOT GRID (aprobot) =======================
{t:"aprobot",ap:1,d:2,s:"ap",q:"The grid below contains a robot represented as a triangle, which is initially facing right. The following code segment is intended to move the robot to the gray square.<br>Which of the following can be used as a replacement for <code>&lt;MISSING STATEMENT&gt;</code> so that the code segment works as intended?",
grid:{r:6,c:8,bot:[5,0,"E"],goal:[2,6]},
c:`<MISSING STATEMENT>
{
  MOVE_FORWARD()
  MOVE_FORWARD()
  ROTATE_LEFT()
  MOVE_FORWARD()
  ROTATE_RIGHT()
}`,o:["REPEAT 2 TIMES","REPEAT 3 TIMES","REPEAT 4 TIMES","REPEAT 6 TIMES"],a:1,fixed:1,
e:"Trace ONE pass first: 2 squares right, then 1 square up, ending facing right again. The gray square is 6 right and 3 up, so you need 3 passes. 6 would be right if you only counted columns; 4 drives the robot off the right edge."},

{t:"aprobot",ap:1,d:3,s:"ap",q:"The robot below is initially in the bottom-left square of the grid, facing toward the top of the grid. Consider the following code segment.<br>Which of the following shows the location and direction of the robot after the code segment is executed?",
grid:{r:5,c:5,bot:[4,0,"N"]},
c:`n ← 4
REPEAT 3 TIMES
{
  REPEAT n TIMES
  {
    MOVE_FORWARD()
  }
  ROTATE_RIGHT()
  n ← n - 1
}`,og:[[2,3,"W"],[2,3,"S"],[2,2,"W"],[0,3,"S"]],o:GL,a:0,fixed:1,
e:"A shrinking spiral: up 4 (top-left corner), turn right; right 3; turn right; down 2, turn right. The last ROTATE_RIGHT still runs after the final moves, so it ends facing left (west). Ending facing down means you skipped the last turn."},

{t:"aprobot",ap:1,d:2,s:"ap",multi:1,codeOpts:1,q:"The robot below is initially in the bottom-left square of the grid, facing right. Which of the following code segments can be used to move the robot to the gray square?<br><b>Select two answers.</b>",
grid:{r:5,c:5,bot:[4,0,"E"],goal:[1,3]},
o:[REP(3,"MOVE_FORWARD()\nROTATE_LEFT()\nMOVE_FORWARD()\nROTATE_RIGHT()"),
MF(3)+"\nROTATE_LEFT()\n"+MF(3),
"ROTATE_LEFT()\n"+MF(3)+"\nROTATE_LEFT()\n"+MF(3),
REP(3,"ROTATE_LEFT()\nMOVE_FORWARD()\nROTATE_LEFT()\nMOVE_FORWARD()")],a:[0,1],
e:"The goal is 3 right and 3 up. A staircase (right 1, up 1, three times) and an L-shape (right 3, then up 3) both work. Going up first and then turning LEFT points the robot off the left edge, and two left turns in a row reverse its direction."},

{t:"aprobot",ap:1,d:3,s:"ap",codeOpts:1,q:"The grid below contains a robot represented as a triangle, which is initially facing left. The robot can move into a white or gray square but cannot move into a black region. Which of the following code segments can be used to move the robot to the gray square?",
grid:{r:3,c:6,bot:[0,5,"W"],goal:[2,0],walls:[[0,0],[0,1],[1,0],[1,1],[1,3],[1,4],[1,5],[2,3],[2,4],[2,5]]},
o:[MF(3)+"\nROTATE_LEFT()\n"+MF(2)+"\nROTATE_RIGHT()\n"+MF(2),
MF(3)+"\nROTATE_LEFT()\n"+MF(2)+"\nROTATE_LEFT()\n"+MF(2),
MF(3)+"\nROTATE_RIGHT()\n"+MF(2)+"\nROTATE_LEFT()\n"+MF(2),
MF(2)+"\nROTATE_LEFT()\n"+MF(2)+"\nROTATE_RIGHT()\n"+MF(3)],a:0,
e:"Turns are RELATIVE to the way the robot faces. Facing left, a ROTATE_LEFT points it DOWN. Then facing down, a ROTATE_RIGHT points it LEFT. Tip: turn the page (or your head) so you face the same way as the triangle."},

{t:"aprobot",ap:1,d:2,s:"ap",q:"The robot below is initially facing toward the top of the grid. The robot cannot move into the black square. Consider the following code segment.<br>Which of the following shows the location and direction of the robot after the code segment is executed?",
grid:{r:4,c:4,bot:[2,0,"N"],walls:[[0,0]]},
c:`REPEAT 4 TIMES
{
  IF (CAN_MOVE(forward))
  {
    MOVE_FORWARD()
  }
  ELSE
  {
    ROTATE_RIGHT()
  }
}`,og:[[1,2,"E"],[1,3,"E"],[0,0,"N"],[1,1,"E"]],o:GL,a:0,fixed:1,
e:"Each of the 4 passes does ONE thing: move or turn. Pass 1 moves up, pass 2 is blocked so it only turns right, passes 3 and 4 each move right. A turn uses up a whole pass."},

{t:"aprobot",ap:1,d:3,s:"ap",nocheck:1,q:"The robot below is initially in the bottom-left square of the grid, facing toward the top of the grid. The procedure <code>Climb</code> is shown below. Assume that the parameter <code>p</code> has been assigned a positive integer value and that the robot stays on the grid.<br>Which of the following shows a possible result of calling <code>Climb(p)</code>?",
grid:{r:5,c:5,bot:[4,0,"N"]},
c:`PROCEDURE Climb(p)
{
  REPEAT p TIMES
  {
    MOVE_FORWARD()
    ROTATE_RIGHT()
    MOVE_FORWARD()
    ROTATE_LEFT()
  }
}`,og:[[2,2,"N"],[2,2,"E"],[3,1,"E"],[1,2,"N"]],o:GL,a:0,fixed:1,
e:"Each pass moves up 1 and right 1 and ends facing UP again, so after p passes the robot has moved equally up and right and still faces up. Only (A) (p = 2) fits. (B) and (C) face the wrong way; (D) is 3 up but only 2 right."},

{t:"aprobot",ap:1,d:3,s:"ap",multi:1,q:"The robot below is initially facing right. It cannot move into a black square. Which of the following can replace <code>&lt;MISSING CONDITION&gt;</code> so that the code segment moves the robot to the gray square?<br><b>Select two answers.</b>",
grid:{r:3,c:6,bot:[1,0,"E"],goal:[1,3],walls:[[1,4],[0,3]]},
c:`REPEAT UNTIL (<MISSING CONDITION>)
{
  MOVE_FORWARD()
}`,o:["NOT CAN_MOVE(forward)","NOT CAN_MOVE(left)","CAN_MOVE(forward)","CAN_MOVE(right)"],a:[0,1],
e:"REPEAT UNTIL checks the condition BEFORE each pass and stops when it is true. The gray square is the first square where the way ahead is blocked AND the first square where the square to the robot's left (above it) is blocked. CAN_MOVE(forward) and CAN_MOVE(right) are already true at the start, so the robot never moves."},

{t:"aprobot",ap:1,d:3,s:"ap",codeOpts:1,q:"The robot below is initially in the bottom-left square, facing right. Which of the following code segments moves the robot to the gray square along the path shown by the arrows?",
grid:{r:6,c:6,bot:[5,0,"E"],goal:[2,3],path:[[5,0],[5,1],[4,1],[4,2],[4,3],[3,3],[2,3]]},
o:["n ← 1\n"+REP(2,MF("n")+"\nROTATE_LEFT()\n"+MF("n")+"\nROTATE_RIGHT()\nn ← n + 1"),
"n ← 1\n"+REP(2,"n ← n + 1\n"+MF("n")+"\nROTATE_LEFT()\n"+MF("n")+"\nROTATE_RIGHT()"),
"n ← 1\n"+REP(2,MF("n")+"\nROTATE_RIGHT()\n"+MF("n")+"\nROTATE_LEFT()\nn ← n + 1"),
"n ← 1\n"+REP(3,MF("n")+"\nROTATE_LEFT()\n"+MF("n")+"\nROTATE_RIGHT()\nn ← n + 1")],a:0,
e:"The path goes right 1, up 1, then right 2, up 2, so n must be 1 on the first pass and 2 on the second. Increasing n BEFORE moving skips the 1-step part, ROTATE_RIGHT first points the robot down off the grid, and a third pass (n = 3) drives it off the right edge."},

{t:"aprobot",ap:1,d:2,s:"ap",q:"The robot below is initially in the bottom-left square, facing toward the top of the grid. It cannot move into a black square. Consider the following code segment.<br>Which of the following shows where the robot ends?",
grid:{r:5,c:5,bot:[4,0,"N"],walls:[[1,0],[2,2]]},
c:`REPEAT UNTIL (NOT CAN_MOVE(forward))
{
  MOVE_FORWARD()
}
ROTATE_RIGHT()
REPEAT UNTIL (NOT CAN_MOVE(forward))
{
  MOVE_FORWARD()
}`,og:[[2,1,"E"],[2,4,"E"],[2,1,"N"],[1,1,"E"]],o:GL,a:0,fixed:1,
e:"Each loop moves until the NEXT square is blocked, so the robot stops right before the black square, never on it. Up from the bottom it stops below the top-left black square, turns right, and stops before the black square in its row."},

{t:"aprobot",ap:1,d:3,s:"ap",multi:1,codeOpts:1,q:"The robot below is initially in the bottom-right square, facing left. The code segment below is intended to move the robot to the gray square in the top-left corner.<br>Which of the following can replace <code>&lt;MISSING CODE&gt;</code> so that the code segment works as intended?<br><b>Select two answers.</b>",
grid:{r:5,c:5,bot:[4,4,"W"],goal:[0,0]},
c:`REPEAT 4 TIMES
{
  <MISSING CODE>
}`,o:["MOVE_FORWARD()\nROTATE_RIGHT()\nMOVE_FORWARD()\nROTATE_LEFT()","ROTATE_RIGHT()\nMOVE_FORWARD()\nROTATE_LEFT()\nMOVE_FORWARD()","MOVE_FORWARD()\nROTATE_LEFT()\nMOVE_FORWARD()\nROTATE_RIGHT()","MOVE_FORWARD()\nMOVE_FORWARD()\nROTATE_RIGHT()"],a:[0,1],
e:"The goal is 4 left and 4 up. Both correct bodies move one square left and one square up and end facing LEFT again, so they repeat cleanly. Facing left, ROTATE_LEFT points DOWN (off the grid). The last option traces a 2×2 square and ends back where it started."},

{t:"aprobot",ap:1,d:2,s:"ap",q:"The robot below is initially in the top-right square, facing left. Consider the following program.<br>Which of the following shows the location and direction of the robot after the program runs?",
grid:{r:5,c:5,bot:[0,4,"W"]},
c:`PROCEDURE hop(k)
{
  REPEAT k TIMES
  {
    MOVE_FORWARD()
  }
  ROTATE_LEFT()
}
hop(3)
hop(2)
hop(3)`,og:[[2,4,"N"],[2,4,"E"],[2,3,"N"],[3,4,"N"]],o:GL,a:0,fixed:1,
e:"Each call moves k squares and THEN turns left. Facing left, a left turn points down; facing down, a left turn points right; facing right, a left turn points up. The turn at the end of the last call still happens."},

{t:"aprobot",ap:1,d:3,s:"ap",multi:1,codeOpts:1,q:"The robot below is initially in the bottom-left square, facing right. Which of the following code segments move the robot to the gray square <b>and</b> leave it facing toward the top of the grid?<br><b>Select two answers.</b>",
grid:{r:4,c:4,bot:[3,0,"E"],goal:[0,3,"N"]},
o:[MF(3)+"\nROTATE_LEFT()\n"+MF(3),
"ROTATE_LEFT()\n"+MF(3)+"\nROTATE_RIGHT()\n"+MF(3),
REP(3,"MOVE_FORWARD()\nROTATE_LEFT()\nMOVE_FORWARD()\nROTATE_RIGHT()")+"\nROTATE_LEFT()",
REP(3,"ROTATE_LEFT()\nMOVE_FORWARD()\nROTATE_RIGHT()\nMOVE_FORWARD()")],a:[0,2],
e:"Three of these reach the gray square, but only two end facing UP. Going up the left side and then right ends facing right, and the staircase that turns right last also ends facing right. The other staircase needs the extra ROTATE_LEFT at the end."},

{t:"aprobot",ap:1,d:2,s:"ap",q:"The robot below is initially in the center square, facing toward the top of the grid. Consider the following code segment.<br>Which of the following shows the result of running the code segment?",
grid:{r:3,c:3,bot:[1,1,"N"]},
c:`REPEAT 7 TIMES
{
  ROTATE_RIGHT()
}
MOVE_FORWARD()`,og:[[1,0,"W"],[1,2,"E"],[0,1,"N"],[2,1,"S"]],o:GL,a:0,fixed:1,
e:"4 right turns bring the robot back to where it started, so 7 right turns = 3 right turns = 1 LEFT turn. Facing up, one left turn faces left. Count leftover turns with 7 MOD 4 = 3."},

{t:"aprobot",ap:1,d:3,s:"ap",q:"The robot below is initially facing toward the top of the grid. Consider the following code segment.<br>Which of the following shows the location and direction of the robot after the code segment is executed?",
grid:{r:5,c:5,bot:[2,0,"N"]},
c:`REPEAT 2 TIMES
{
  REPEAT 3 TIMES
  {
    MOVE_FORWARD()
    MOVE_FORWARD()
    ROTATE_RIGHT()
  }
  ROTATE_LEFT()
}`,og:[[2,0,"N"],[2,0,"E"],[4,0,"N"],[2,2,"S"]],o:GL,a:0,fixed:1,
e:"The inner loop draws 3 sides of a 2×2 square (3 right turns), and the ROTATE_LEFT cancels one of those turns. After the second outer pass the robot has gone all the way around a 2×4 rectangle and is back where it started, facing up again."},

{t:"aprobot",ap:1,d:2,s:"ap",q:"The robot below is initially facing right. Which of the following can replace <code>&lt;MISSING CONDITION&gt;</code> so that the code segment moves the robot to the gray square?",
grid:{r:3,c:4,bot:[2,0,"E"],goal:[0,3]},
c:`REPEAT 6 TIMES
{
  IF (<MISSING CONDITION>)
  {
    MOVE_FORWARD()
  }
  ELSE
  {
    ROTATE_LEFT()
  }
}`,o:["CAN_MOVE(forward)","CAN_MOVE(left)","NOT CAN_MOVE(forward)","CAN_MOVE(right)"],a:0,
e:"The robot must go right 3, turn up at the wall, then go up 2. That is 6 passes: 3 moves, 1 turn, 2 moves. CAN_MOVE(left) checks the square ABOVE the robot (its left), which is open the whole time, so it would move off the right edge."},

{t:"aprobot",ap:1,d:3,s:"ap",q:"The robot below is initially in the bottom-left square, facing toward the top of the grid. Consider the following code segment.<br>Which of the following shows where the robot is when the code segment ends?",
grid:{r:5,c:5,bot:[4,0,"N"]},
c:`count ← 0
REPEAT UNTIL (count = 3)
{
  MOVE_FORWARD()
  IF (NOT CAN_MOVE(forward))
  {
    ROTATE_RIGHT()
    count ← count + 1
  }
}`,og:[[4,4,"W"],[4,4,"S"],[4,0,"N"],[0,4,"S"]],o:GL,a:0,fixed:1,
e:"The robot runs along the edge and turns right only when it reaches a wall: top-left corner (count 1), top-right (count 2), bottom-right (count 3). The loop stops right after the third turn, so it is in the bottom-right corner facing left."},

{t:"aprobot",ap:1,d:3,s:"ap",multi:1,codeOpts:1,q:"The robot below is initially in the bottom-left square, facing toward the top of the grid. It cannot move into a black square. Which of the following code segments can be used to move the robot to the gray square?<br><b>Select two answers.</b>",
grid:{r:4,c:4,bot:[3,0,"N"],goal:[0,0],walls:[[2,0],[2,1]]},
o:["ROTATE_RIGHT()\n"+MF(2)+"\nROTATE_LEFT()\n"+MF(3)+"\nROTATE_LEFT()\n"+MF(2),
"ROTATE_RIGHT()\n"+MF(3)+"\nROTATE_LEFT()\n"+MF(3)+"\nROTATE_LEFT()\n"+MF(3),
MF(3),
"ROTATE_RIGHT()\nMOVE_FORWARD()\nROTATE_LEFT()\n"+MF(3)],a:[0,1],
e:"The black squares block the two columns on the left, so the robot has to go around: right at least 2, up 3, then back left. Going straight up, or turning up after only 1 step right, runs into a black square and the program ends."},

{t:"aprobot",ap:1,d:2,s:"ap",q:"The robot below is initially in the bottom-left square, facing toward the top of the grid. Consider the following code segment.<br>Which of the following shows the result of running the code segment?",
grid:{r:5,c:5,bot:[4,0,"N"]},
c:`moves ← [3, 2, 1]
FOR EACH m IN moves
{
  REPEAT m TIMES
  {
    MOVE_FORWARD()
  }
  ROTATE_RIGHT()
}`,og:[[2,2,"W"],[2,2,"S"],[1,2,"S"],[2,1,"W"]],o:GL,a:0,fixed:1,
e:"The list drives the loop: up 3, turn right; right 2, turn right; down 1, turn right. Three right turns from facing up = facing left."},

{t:"aprobot",ap:1,d:2,s:"ap",q:"The robot below is initially in the bottom-left square, facing right. Consider the following code segment.<br>Which of the following shows the result of running the code segment?",
grid:{r:5,c:5,bot:[4,0,"E"]},
c:`i ← 1
REPEAT 4 TIMES
{
  IF (i MOD 2 = 0)
  {
    ROTATE_LEFT()
  }
  ELSE
  {
    MOVE_FORWARD()
  }
  i ← i + 1
}`,og:[[3,1,"W"],[3,1,"N"],[4,2,"N"],[2,1,"W"]],o:GL,a:0,fixed:1,
e:"Odd i (1, 3) moves, even i (2, 4) turns left: move right, turn up, move up, turn left. Only 2 moves happen, not 4."},

{t:"aprobot",ap:1,d:2,s:"ap",q:"The robot below is initially in the top-right square, facing toward the bottom of the grid. The code segment below is intended to move the robot to the gray square.<br>Which of the following can replace <code>&lt;MISSING STATEMENT&gt;</code> so that the code segment works as intended?",
grid:{r:6,c:6,bot:[0,5,"S"],goal:[3,2]},
c:`PROCEDURE step()
{
  MOVE_FORWARD()
  ROTATE_RIGHT()
  MOVE_FORWARD()
  ROTATE_LEFT()
}
<MISSING STATEMENT>
{
  step()
}`,o:["REPEAT 2 TIMES","REPEAT 3 TIMES","REPEAT 4 TIMES","REPEAT 6 TIMES"],a:1,fixed:1,
e:"Facing down, ROTATE_RIGHT points the robot LEFT (west). So each step() moves 1 down and 1 left and ends facing down again. The gray square is 3 down and 3 left."},

{t:"aprobot",ap:1,d:3,s:"ap",q:"The robot below is initially in the bottom-left square, facing toward the top of the grid. It cannot move into a black square. Consider the following code segment.<br>Which of the following shows the result of running the code segment?",
grid:{r:4,c:5,bot:[3,0,"N"],walls:[[1,1],[2,1],[3,1]]},
c:`REPEAT UNTIL (CAN_MOVE(right))
{
  MOVE_FORWARD()
}
ROTATE_RIGHT()
MOVE_FORWARD()`,og:[[0,1,"E"],[0,0,"E"],[0,1,"N"],[0,2,"E"]],o:GL,a:0,fixed:1,
e:"The robot climbs along the black wall on its right and stops at the first square where the square to its RIGHT is open (the top row). Then it turns right and moves one square into that gap."},

{t:"aprobot",ap:1,d:2,s:"ap",multi:1,q:"The robot below is initially in the top-left square, facing right. Which of the following can replace <code>&lt;MISSING CONDITION&gt;</code> so that the code segment moves the robot to the gray square?<br><b>Select two answers.</b>",
grid:{r:2,c:7,bot:[0,0,"E"],goal:[0,4]},
c:`steps ← 0
REPEAT UNTIL (<MISSING CONDITION>)
{
  MOVE_FORWARD()
  steps ← steps + 1
}`,o:["steps = 4","steps > 3","steps > 4","steps < 4"],a:[0,1],
e:"The robot must move exactly 4 times. The loop stops the first time the condition is true when it's checked: steps = 4 and steps > 3 are both first true when steps is 4. steps > 4 allows a 5th move, and steps < 4 is already true at 0, so the robot never moves."},

{t:"aprobot",ap:1,d:3,s:"ap",q:"The robot below is initially in the center square, facing toward the top of the grid. Consider the following code segment.<br>Which of the following shows the result of running the code segment?",
grid:{r:5,c:5,bot:[2,2,"N"]},
c:`REPEAT 2 TIMES
{
  ROTATE_LEFT()
  REPEAT 3 TIMES
  {
    MOVE_FORWARD()
    ROTATE_RIGHT()
    ROTATE_RIGHT()
    ROTATE_RIGHT()
  }
}`,og:[[4,2,"N"],[4,2,"S"],[0,2,"N"],[2,2,"N"]],o:GL,a:0,fixed:1,
e:"Three ROTATE_RIGHTs equal one ROTATE_LEFT. So each inner pass is: move, then turn left. Facing left: move left, turn down, move down, turn right, move right, turn up. Do it twice and the robot drops 2 rows and ends facing up."},

// ======================= ALGORITHMS & FLOWCHARTS (apalgo) =======================
{t:"apalgo",ap:1,d:3,s:"txt",nocheck:1,fixed:1,q:"There are 24 runners at a track meet. Two different algorithms are given for finding the FASTEST (lowest) race time.<br><b>Algorithm I</b><br>Step 1: The first runner writes his or her time on a card.<br>Step 2: The card is passed to the next runner. If that runner's time is less than the time on the card, the runner erases the card and writes his or her own time.<br>Step 3: Repeat step 2 until every runner has had the card. The time on the card is given to the coach.<br><b>Algorithm II</b><br>Step 1: All runners stand.<br>Step 2: Standing runners form pairs at the same time. In each pair, the runner with the LOWER time sits down. A runner without a partner stays standing.<br>Step 3: Repeat step 2 until one runner remains standing. That runner's time is given to the coach.<br>Which of the following statements is true?",
o:["Algorithm I always finds the fastest time, but Algorithm II does not.","Algorithm II always finds the fastest time, but Algorithm I does not.","Both Algorithm I and Algorithm II always find the fastest time.","Neither Algorithm I nor Algorithm II always finds the fastest time."],a:0,
e:"Algorithm I is a correct minimum traversal. In Algorithm II the runner with the LOWER time sits down, so the last runner standing has the SLOWEST time. Read every step literally; one flipped word breaks the algorithm."},

{t:"apalgo",ap:1,d:3,s:"txt",nocheck:1,fixed:1,q:"An algorithm will be used to find the minimum value in a list of one or more integers. Consider the two versions below.<br><b>Algorithm I:</b> Set the variable <i>min</i> to 0. Iterate through the list. If a data value is less than <i>min</i>, set <i>min</i> to that data value.<br><b>Algorithm II:</b> Set the variable <i>min</i> to the last data value in the list. Iterate through the entire list. If a data value is less than <i>min</i>, set <i>min</i> to that data value.<br>Which of the following statements best describes the behavior of the two algorithms?",
o:["Both algorithms work correctly on all lists of integers.","Algorithm II always works correctly, but Algorithm I only works correctly when the minimum value is less than or equal to 0.","Algorithm I always works correctly, but Algorithm II only works correctly when the minimum value is not the last value in the list.","Neither algorithm works correctly when the list contains both positive and negative values."],a:1,
e:"Starting min at 0 is a guess. If every value is positive (like [5, 8, 3]), nothing is less than 0 and the answer stays 0, which isn't even in the list. Starting at an actual list value (first OR last) always works, even if that value turns out to be the minimum."},

{t:"apalgo",ap:1,d:2,s:"txt",nocheck:1,q:"A flowchart is a way to visually represent an algorithm. Ovals mark the start and end, rectangles are processing steps, diamonds are decisions (follow the branch labeled with the result), and parallelograms display output.<br>What is displayed as a result of executing the algorithm in the flowchart?",
fig:FLOW({init:["x ← 1\ntotal ← 0"],cond:"x ≤ 4",body:["total ← total + x\nx ← x + 2"],exit:[{d:"DISPLAY(total)"}],loopOn:"true"}),
o:["4","9","10","16"],a:0,
e:"x takes the values 1 and 3 inside the loop (x goes up by 2). When x becomes 5 the test x ≤ 4 is false, so total = 1 + 3 = 4. 10 is what you get if x went up by 1."},

{t:"apalgo",ap:1,d:2,s:"txt",nocheck:1,q:"What is displayed as a result of executing the algorithm in the flowchart? (Each DISPLAY shows its value followed by a space.)",
fig:FLOW({init:["n ← 20"],cond:"n ≥ 3",body:[{d:"DISPLAY(n)"},"n ← n - 6"],exit:[],loopOn:"true"}),
o:["20 14 8","20 14 8 2","14 8 2","20 14"],a:0,
e:"The DISPLAY happens BEFORE n decreases, so 20 is shown first. After 8 is displayed, n becomes 2, the test 2 ≥ 3 is false, and the algorithm ends without displaying 2."},

{t:"apalgo",ap:1,d:3,s:"ap",codeOpts:1,q:"Which of the following code segments implements the algorithm shown in the flowchart?",
fig:FLOW({init:["count ← 0\nsum ← 0"],cond:"sum < 20",body:["sum ← sum + 5\ncount ← count + 1"],exit:[{d:"DISPLAY(count)"}],loopOn:"true"}),
o:["count ← 0\nsum ← 0\nREPEAT UNTIL (sum ≥ 20)\n{\n  sum ← sum + 5\n  count ← count + 1\n}\nDISPLAY(count)",
"count ← 0\nsum ← 0\nREPEAT UNTIL (sum < 20)\n{\n  sum ← sum + 5\n  count ← count + 1\n}\nDISPLAY(count)",
"count ← 0\nsum ← 0\nREPEAT UNTIL (sum > 20)\n{\n  sum ← sum + 5\n  count ← count + 1\n}\nDISPLAY(count)",
"count ← 0\nsum ← 0\nREPEAT UNTIL (sum ≥ 20)\n{\n  sum ← sum + 5\n  count ← count + 1\n  DISPLAY(count)\n}"],a:0,
cases:[{vars:{},expect:"4"}],
e:"The flowchart loops WHILE sum < 20. REPEAT UNTIL needs the OPPOSITE condition: NOT (sum < 20) is sum ≥ 20. Using sum > 20 runs one extra time (when sum is exactly 20), and putting DISPLAY inside the loop shows every count."},

{t:"apalgo",ap:1,d:2,s:"ap",multi:1,q:"Consider the following code segment.<br>Which of the following replacements for <code>&lt;MISSING CONDITION&gt;</code> will result in an infinite loop?<br><b>Select two answers.</b>",
c:`k ← 2
REPEAT UNTIL (<MISSING CONDITION>)
{
  k ← k + 3
}`,o:["k = 10","k = 13","k = 14","k > 13"],a:[0,1],cases:[{vars:{},expect:"INFINITE"}],
e:"k takes the values 2, 5, 8, 11, 14, 17, ... It is never 10 or 13, so an = test on those values is never true and the loop never stops. k = 14 does happen, and k > 13 is eventually true. With = conditions, list the actual values first."},

{t:"apalgo",ap:1,d:2,s:"ap",out:1,q:"Consider the following program code.<br>Which of the following best describes the result of running the program code?",
c:`total ← 0
j ← 1
REPEAT UNTIL (j > 5)
{
  total ← total + j
  j ← 2
  j ← j + 2
}
DISPLAY(total)`,o:["5","9","15","Nothing is displayed; the program results in an infinite loop."],a:3,
e:"Inside the loop j is reset to 2 and then becomes 4 on EVERY pass, so j can never get past 4 and the test j > 5 is never true. Watch for a statement that resets the loop variable inside the loop."},

{t:"apalgo",ap:1,d:2,s:"ap",nocheck:1,fixed:1,q:"In the program below, <i>n</i> is a positive integer (e.g., 1, 2, 3, ...).<br>What is the value of <code>count</code> after running the program?",
c:`count ← 0
REPEAT n TIMES
{
  REPEAT n TIMES
  {
    count ← count + 2
  }
}`,o:["n²","2n","2n²","(2n)²"],a:2,
e:"The inner loop adds 2 a total of n times (2n per outer pass), and the outer loop does that n times: n × 2n = 2n². Test it with n = 3: 9 inner passes × 2 = 18 = 2·3²."},

{t:"apalgo",ap:1,d:3,s:"ap",nocheck:1,fixed:1,q:"In the program below, <i>n</i> is a positive integer.<br>What is the value of <code>x</code> after running the program?",
c:`x ← 1
REPEAT n TIMES
{
  x ← x * 3
}
x ← x + n`,o:["4n","3ⁿ + n","n³ + n","3ⁿ⁺¹"],a:1,
e:"Multiplying by 3 n times gives 3ⁿ (try n = 2: 1 → 3 → 9). The last line runs once, after the loop, and adds n. n³ would come from multiplying by n three times, not by 3 n times."},

{t:"apalgo",ap:1,d:3,s:"txt",nocheck:1,fixed:1,q:"A list of numbers has <i>n</i> elements, indexed from 1 to <i>n</i>, where <i>n</i> ≥ 1. The following algorithm is intended to display the sum of the elements at the ODD-numbered positions (1, 3, 5, ...). Steps 3 and 4 are missing.<br>Step 1: Set <i>total</i> to 0 and <i>position</i> to 1.<br>Step 2: Add the value of the element at index <i>position</i> to <i>total</i>.<br>Step 3: (missing step)<br>Step 4: (missing step)<br>Step 5: Display the value of <i>total</i>.<br>Which of the following could be used to replace steps 3 and 4 so that the algorithm works as intended?",
o:["Step 3: Increase the value of position by 2. Step 4: Repeat steps 2 and 3 until the value of position is greater than n.","Step 3: Increase the value of position by 1. Step 4: Repeat steps 2 and 3 until the value of position is greater than n.","Step 3: Increase the value of position by 2. Step 4: Repeat steps 2 and 3 until the value of position is equal to n.","Step 3: Repeat step 2 until the value of position is greater than n. Step 4: Increase the value of position by 2."],a:0,
e:"Jump by 2 to stay on odd positions, and stop when position goes PAST n. \"Equal to n\" fails: when n is even, position (always odd) never equals n. Repeating step 2 alone never changes position, so it never ends."},

{t:"apalgo",ap:1,d:3,s:"ap",nocheck:1,fixed:1,q:"A programmer wrote the program below, which is intended to display the largest value in the list <i>nums</i>. To test it, the programmer sets <i>nums</i> to [3, 9, 4]. The program displays 9, and the programmer concludes that the program works as intended.<br>Which of the following is true?",
c:`max ← 0
FOR EACH num IN nums
{
  IF (num > max)
  {
    max ← num
  }
}
DISPLAY(max)`,o:["The conclusion is correct; the program works as intended.","The conclusion is incorrect; the program does not display the correct value for the test case [3, 9, 4].","The conclusion is incorrect; the program does not work correctly when every value in the list is negative.","The conclusion is incorrect; the program does not work correctly when the largest value is the last element."],a:2,
e:"One passing test case doesn't prove a program works. For [-4, -2, -7], no value is greater than 0, so it displays 0. Fix: start max at the first element of the list."},

{t:"apalgo",ap:1,d:3,s:"ap",multi:1,nocheck:1,q:"The program below is intended to display the average of the numbers in the list <i>vals</i>.<br>Which of the following test cases would reveal that the program is NOT correct?<br><b>Select two answers.</b>",
c:`sum ← 0
FOR EACH v IN vals
{
  sum ← sum + v
}
DISPLAY(sum / 4)`,o:["vals ← [2, 4, 6]","vals ← [5, 5, 5, 5]","vals ← [0, 0, 0]","vals ← [1, 2, 3, 4, 5]"],a:[0,3],
e:"The bug is dividing by 4 instead of LENGTH(vals). [2, 4, 6] shows 3 instead of 4 and [1, 2, 3, 4, 5] shows 3.75 instead of 3. A 4-item list hides the bug, and [0, 0, 0] gives 0 either way. A test case only reveals a bug if the wrong answer is different from the right one."},

{t:"apalgo",ap:1,d:3,s:"ap",nocheck:1,fixed:1,q:"Both procedures below are intended to return the number of even values in <i>list</i>.<br>Which of the following best describes the two procedures?",
c:`PROCEDURE countA(list)
{
  c ← 0
  FOR EACH x IN list
  {
    IF (x MOD 2 = 0)
    {
      c ← c + 1
    }
  }
  RETURN(c)
}

PROCEDURE countB(list)
{
  c ← 0
  i ← 1
  REPEAT UNTIL (i > LENGTH(list))
  {
    IF (list[i] MOD 2 = 0)
    {
      c ← c + 1
    }
    i ← i + 2
  }
  RETURN(c)
}`,o:["Both procedures return the correct count for every list.","countA always works, but countB is only correct if no even value is at an even-numbered index.","countB always works, but countA returns the wrong count when the list is empty.","Neither procedure returns the correct count when the list is empty."],a:1,
e:"countB adds 2 to i, so it only looks at indexes 1, 3, 5, ... An even value at index 2 or 4 is never checked. Both procedures correctly return 0 for an empty list."},

{t:"apalgo",ap:1,d:3,s:"ap",out:1,q:"Consider the following code segment.<br>What is displayed as a result of executing the code segment?",
c:`a ← 0
b ← 1
REPEAT UNTIL (b > 20)
{
  temp ← a + b
  a ← b
  b ← temp
}
DISPLAY(a)
DISPLAY(b)`,o:["13 21","21 34","8 13","21 21"],a:0,
e:"Track the pairs (a, b): (0,1) → (1,1) → (1,2) → (2,3) → (3,5) → (5,8) → (8,13) → (13,21). The loop stops as soon as b > 20. temp is needed so the old b is saved before it changes."},

{t:"apalgo",ap:1,d:2,s:"txt",nocheck:1,fixed:1,q:"The algorithm below simulates rolling a number cube until a 6 is rolled.<br>Step 1: Set <i>rolls</i> to 0.<br>Step 2: Set <i>roll</i> to a random integer from 1 to 6, inclusive, and increase <i>rolls</i> by 1.<br>Step 3: Repeat step 2 until <i>roll</i> equals 6.<br>Which of the following is NOT a possible value of <i>rolls</i> after the algorithm runs?",
o:["0","1","6","25"],a:0,
e:"Step 2 always runs at least once before the stopping check, so rolls is at least 1. It could be 1 (a 6 on the first roll) or any larger number, since there is no upper limit."},

{t:"apalgo",ap:1,d:2,s:"ap",multi:1,q:"Consider the following code segment.<br>Which of the following can replace <code>&lt;MISSING CONDITION&gt;</code> so that the loop body executes exactly 4 times?<br><b>Select two answers.</b>",
c:`n ← 20
REPEAT UNTIL (<MISSING CONDITION>)
{
  n ← n - 3
}
DISPLAY(n)`,o:["n < 10","n = 8","n ≤ 11","n < 8"],a:[0,1],cases:[{vars:{},expect:"8"}],
e:"After each pass n is 17, 14, 11, 8. The loop should stop the first time n reaches 8. n ≤ 11 is already true at 11 (only 3 passes), and n < 8 isn't true until n is 5 (5 passes)."},

{t:"apalgo",ap:1,d:2,s:"txt",nocheck:1,q:"What is displayed as a result of executing the algorithm in the flowchart?",
fig:FLOW({init:["p ← 1\nk ← 0"],cond:"p > 50",body:["p ← p * 3\nk ← k + 1"],exit:[{d:"DISPLAY(k)"}],loopOn:"false"}),
o:["4","5","81","3"],a:0,
e:"Here the loop runs on the FALSE branch, so it works like REPEAT UNTIL (p > 50). p goes 1 → 3 → 9 → 27 → 81, which is 4 multiplications, and then 81 > 50 is true. It displays k (4), not p (81)."},

{t:"apalgo",ap:1,d:3,s:"txt",nocheck:1,fixed:1,q:"Two algorithms are intended to set <i>found</i> to true if a list of numbers contains the value 0 and to false otherwise.<br><b>Algorithm I:</b> Set <i>found</i> to false. For each element in the list, if the element equals 0, set <i>found</i> to true.<br><b>Algorithm II:</b> Set <i>found</i> to false. For each element in the list, if the element equals 0, set <i>found</i> to true; otherwise, set <i>found</i> to false.<br>Which of the following statements is true?",
o:["Both algorithms always work correctly.","Algorithm I always works; Algorithm II fails when the list contains 0 but 0 is not the last element.","Algorithm II always works; Algorithm I fails when the list contains 0 more than one time.","Neither algorithm works correctly when the list contains 0 more than one time."],a:1,
e:"In Algorithm II, the 'otherwise' sets found back to false every time a later element isn't 0, so only the LAST element decides the result. Once a search finds the item, nothing should undo that."},

{t:"apalgo",ap:1,d:3,s:"ap",nocheck:1,fixed:1,q:"In the program below, <i>y</i> is a positive integer.<br>What is the value of <code>r</code> after running the program?",
c:`r ← 0
REPEAT y TIMES
{
  REPEAT 4 TIMES
  {
    r ← r + 1
  }
  r ← r - 1
}`,o:["y + 3","3y","4y","4y - 1"],a:1,
e:"Each outer pass adds 4, then takes away 1, for a net +3, and that happens y times, so 3y. 4y − 1 is what you'd get if the subtraction were outside the outer loop. Test it with y = 2: (4−1)+(4−1) = 6."},

{t:"apalgo",ap:1,d:3,s:"ap",multi:1,codeOpts:1,q:"The code segment below is intended to display how many values in the list <i>nums</i> are greater than 10 and less than 20.<br>Which of the following can replace <code>&lt;MISSING CODE&gt;</code> so that the code segment works as intended?<br><b>Select two answers.</b>",
c:`count ← 0
FOR EACH n IN nums
{
  <MISSING CODE>
}
DISPLAY(count)`,o:["IF (n > 10 AND n < 20)\n{\n  count ← count + 1\n}","IF (n > 10 OR n < 20)\n{\n  count ← count + 1\n}","IF (NOT (n ≤ 10 OR n ≥ 20))\n{\n  count ← count + 1\n}","IF (n > 10)\n{\n  IF (n < 20)\n  {\n    count ← count + 1\n  }\n  ELSE\n  {\n    count ← 0\n  }\n}"],a:[0,2],
cases:[{vars:{nums:[5,10,15,20,12,25]},expect:"2"},{vars:{nums:[]},expect:"0"},{vars:{nums:[11,19,30]},expect:"2"}],
e:"'Between' needs AND. NOT (n ≤ 10 OR n ≥ 20) means the same thing (De Morgan's law: NOT flips OR to AND and flips each comparison). OR is true for EVERY number, and the nested version resets count to 0 whenever it sees a value of 20 or more."},

{t:"apalgo",ap:1,d:1,s:"txt",multi:1,nocheck:1,q:"Which of the following statements about algorithms are true?<br><b>Select two answers.</b>",
o:["Every algorithm can be built by combining sequencing, selection, and iteration.","Two algorithms that look different can still produce the same result for every input.","An algorithm shown as a flowchart cannot be written as a program.","An algorithm that uses iteration must also use a list."],a:[0,1],
e:"Sequencing, selection, and iteration are enough to express any algorithm, and different algorithms (like a REPEAT UNTIL loop and a flowchart loop) can solve the same problem. Flowcharts can be turned into code, and loops don't need lists (count to 10, say)."}
);
