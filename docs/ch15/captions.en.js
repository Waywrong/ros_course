window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "Last time we drew a map.",
  "Now we click a spot on that map, and want the car to get there by itself.",
  "If it goes straight ahead, it scrapes the very first pillar.",
  "To get there well on its own, it needs Nav2."
 ],
 "team": [
  "Nav2 is like a small team inside the car, with four members.",
  "The first finds the place: it knows where the car is.",
  "The second finds the way: it draws a path.",
  "The third does the driving: it follows the path.",
  "The fourth is in charge: when a goal comes in, it gets everyone moving."
 ],
 "guess": [
  "Just after starting, the one who finds the place does not yet know where it is.",
  "So first, in RViz, you click roughly where the car is.",
  "Around that spot it plants two thousand little flags.",
  "Each flag means: I might be here."
 ],
 "match": [
  "How does it know which flag is right?",
  "It asks at every flag: if I were here, what should the laser see?",
  "Then it compares that with the real laser. Flags that do not fit are pulled out.",
  "As the car moves a few steps, the flags draw closer and closer together.",
  "Where they are closest together, that is its position."
 ],
 "q1": [
  "Quick check.",
  "The click for the position was not accurate: it is 35 cm off, and the heading is 20 degrees off too.",
  "If the car sets out like that, what happens?"
 ],
 "fixed": [
  "After a few steps, it has corrected itself.",
  "The pale car is where it thinks it is.",
  "The dark one is where it really is.",
  "At first the laser's points and the walls do not match.",
  "A few steps on, the two cars come closer and closer.",
  "At the goal they are only a few centimetres apart."
 ],
 "cost": [
  "Next, finding the way.",
  "But the car has a width. It cannot drive right along a wall.",
  "So the walls and pillars are made fatter first, with an extra ring of colour around them.",
  "The closer to an obstacle, the higher the cost.",
  "This picture is called a costmap."
 ],
 "plan": [
  "The one who finds the way keeps to where the cost is low, and draws a path.",
  "Look, it goes through between the pillars.",
  "And every second it is drawn afresh.",
  "Because the car keeps moving, and the things around it may change too."
 ],
 "drive": [
  "The driver follows this path.",
  "It only looks at a 3 by 3 metre area around the car, and keeps working out how fast to go now and how much to turn.",
  "Then it sends that speed to the wheels.",
  "Near the goal it slows down, and at the end it turns to the heading you asked for."
 ],
 "q2": [
  "Quick check.",
  "Halfway there, a box suddenly appears in front.",
  "The box is not on the map.",
  "What does the car do?"
 ],
 "box": [
  "It goes round it.",
  "The laser sees the box, and the costmap gains a new patch.",
  "The next time the path is drawn, it bends round the box.",
  "The map file is still the same as before.",
  "But there has to be room beside the box, or it cannot get round."
 ],
 "order": [
  "A goal does not have to be clicked with the mouse. A program can send it too.",
  "This is the action you already know.",
  "The goal is a work order that says where to go.",
  "On the way, progress keeps coming in: how many metres are left.",
  "On arrival, you get the result.",
  "The course's program is called goal_sender. After it, you write x and y."
 ],
 "cancel": [
  "Halfway there, you close the program's window. Does the car stop?",
  "No, it keeps going.",
  "Because Nav2 still has the work order.",
  "It stops only once the goal is cancelled.",
  "Press Ctrl-C in goal_sender, and it cancels first, then exits."
 ],
 "fail": [
  "Sometimes you get a failure.",
  "This line says the goal was rejected. Most likely the position has not been set yet.",
  "This line, status 6, means it cannot get there: for example, the goal is outside the map."
 ],
 "flip": [
  "This is the one to watch out for most.",
  "The two ends of the hall look alike, and the start was clicked at the opposite end.",
  "It sets out all the same, and in the end it says it has arrived.",
  "In fact it is still more than a metre from the goal.",
  "So after setting the position, do not set out yet. Check whether the laser's points lie on the walls.",
  "If they do not match, click again."
 ],
 "run": [
  "Try it yourself.",
  "In the first terminal, start the simulation.",
  "In the second, start Nav2 and RViz.",
  "First use this button to set the position.",
  "Then use this button to give the goal.",
  "If your computer cannot run the simulation, add this part, and you do not need Gazebo."
 ],
 "wrap": [
  "Let's sum up.",
  "Finding the place, finding the way, driving, being in charge: four members share the work.",
  "Before setting out, set the position and check that the laser matches the walls.",
  "The path avoids obstacles, and it is drawn again and again.",
  "Before you close the program, cancel the goal."
 ],
 "final1": [
  "Chapter practice.",
  "First think about whose job in the team this is."
 ],
 "finish": [
  "Well done, that is the end of this chapter.",
  "There is no homework this week. In class, let the car make a trip on its own."
 ]
};
