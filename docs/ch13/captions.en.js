window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "The lidar has detected something.",
  "It says there is a box 2 metres ahead.",
  "But where does that go on the map?",
  "The lidar only knows what is in front of it. It does not know where on the map it is."
 ],
 "ruler": [
  "Every part of the robot has its own pair of rulers.",
  "Forward is x, left is y.",
  "Such a pair of rulers is called a coordinate frame, or just a frame.",
  "When the car turns, the rulers on it turn too."
 ],
 "same": [
  "One and the same box: the lidar says it is 2 metres ahead.",
  "The centre of the body is a little farther back, so for the body it is 2.08 metres.",
  "On the map, x is 3 and y is 3.08.",
  "All three answers are right. They are just seen from different places."
 ],
 "rope": [
  "To convert between them, you only need to know two things.",
  "First, how far apart they are.",
  "Second, how many degrees one is turned.",
  "The two together are called a transform.",
  "The lidar is 8 centimetres ahead of the centre of the body.",
  "On the map, the car is at x 3 and y 1, and it is turned 90 degrees to the left."
 ],
 "q1": [
  "Quick check.",
  "This time the car has not turned left: it faces along the map's x axis.",
  "The box is still 2 metres in front of the lidar. Does its position on the map change?"
 ],
 "tree": [
  "It does change.",
  "\"Ahead\" is whichever way the car is facing.",
  "So we convert one step at a time: first to the body, then to the map.",
  "Joined together, these relations look like a tree.",
  "Each frame hangs from just one parent frame.",
  "For any two frames in the same tree, TF can do the sums for you."
 ],
 "static": [
  "Somebody has to tell TF about these relations.",
  "The lidar is bolted to the car and does not move. A relation like this only has to be sent once.",
  "This is the command for it.",
  "First comes how far apart they are, then the names of the parent frame and the child frame."
 ],
 "echo": [
  "To find out where something is, use tf2_echo.",
  "Give it two names. It prints where the second one is, seen from the first.",
  "Swap the two names and the answer is different.",
  "Just after it starts it says it is waiting. A few seconds later the answer comes."
 ],
 "moving": [
  "What about things that move?",
  "The turtle keeps walking, so its position keeps changing.",
  "That takes a program that keeps publishing the latest position. It is called a broadcaster.",
  "This one publishes about 62 times a second.",
  "A fixed relation is sent once. A moving one has to be sent again and again."
 ],
 "ask": [
  "Now there are two turtles, and the second wants to chase the first.",
  "Both positions hang from world.",
  "The second turtle only has to ask one thing: where is the first one, seen from where I am?",
  "TF answers how far ahead it is and how far to the left."
 ],
 "q2": [
  "Quick check.",
  "TF answers: x is 0 and y is 2.",
  "Which way should the second turtle turn?"
 ],
 "follow": [
  "y is to the left, so it turns left.",
  "If the first is to the left, turn left; if it is to the right, turn right. The farther away the first is, the faster the second goes.",
  "Every 0.1 s, it asks again.",
  "The distance gets smaller and smaller, until it has caught up."
 ],
 "broken": [
  "Sometimes there is no answer.",
  "Here one link is missing: nobody publishes where the car is, so one tree has split into two.",
  "The screen says that the two frames are not part of the same tree.",
  "Add the missing link and the answer appears, with no need to restart."
 ],
 "typo": [
  "Another cause is a misspelt name.",
  "Here one letter is wrong, and the screen says that the frame does not exist.",
  "It does not stop by itself; it goes on waiting.",
  "If that line still appears after a few seconds, check the name."
 ],
 "stale": [
  "This one is the hardest to notice.",
  "The first turtle's broadcaster has stopped, but the turtle walks on.",
  "TF does not report an error right away. It still gives you the last answer.",
  "The second turtle thinks the first is still beside it, so it stays where it is.",
  "This is when to look at the time: the number never changes."
 ],
 "next": [
  "The coming weeks all use this tree.",
  "In week 12 we start a simulated robot.",
  "In week 13 we make a map.",
  "In week 14 the robot drives to its goal by itself.",
  "The robot's parts are described in a URDF file, and RViz shows them. We will go through both in class."
 ],
 "wrap": [
  "Let's sum up.",
  "Every part has its own frame.",
  "One hangs from another, and together they make a tree.",
  "Fixed relations are sent once; moving ones are sent all the time.",
  "No answer? Check the names, then see whether the tree is broken.",
  "A strange answer? See whether the time is changing."
 ],
 "final1": [
  "Chapter practice.",
  "First think about who is asking, and about whom."
 ],
 "finish": [
  "Well done, that is the end of this chapter.",
  "There is no homework this week. We will do the exercises together in class."
 ]
};
