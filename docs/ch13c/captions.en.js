window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "RViz, in the last chapter, only draws pictures.",
  "The wheels may keep turning, but the car does not move forward.",
  "For a floor and walls, and things to bump into, we need a simulator."
 ],
 "tank": [
  "The simulator is called Gazebo.",
  "It is like a glass box with a small world inside.",
  "Things fall down. When they hit a pillar, they stop.",
  "Even the laser is simulated."
 ],
 "slot": [
  "But ROS is outside the box.",
  "The box has a small window, called the bridge.",
  "The laser data comes out here.",
  "The speed commands go in here.",
  "The data has to pass through it both ways."
 ],
 "scan": [
  "First, the laser.",
  "It sweeps once around and measures the distance in 360 directions.",
  "It writes the numbers in order on one long slip of paper.",
  "If there is nothing within 3.5 metres, it writes infinity.",
  "It sends 5 slips a second."
 ],
 "index": [
  "Which number is which direction?",
  "Number 0 is straight ahead.",
  "Then count to the left, one degree at a time.",
  "Number 90 is the left side.",
  "That is how this laser does it.",
  "Another laser may give a different number of readings, and start in a different direction."
 ],
 "q1": [
  "Quick check.",
  "If you keep counting like this, on which side is number 270?"
 ],
 "driver": [
  "The right side.",
  "Now here comes the driver.",
  "It is the obstacle avoidance program.",
  "It sits outside the box and cannot see what is inside.",
  "All it has is this slip of paper.",
  "It can only look at the numbers and decide how to drive."
 ],
 "front": [
  "To drive forward, look ahead first, of course.",
  "It only looks at the front, 30 degrees to each side.",
  "It ignores the other numbers for now.",
  "From these, it picks the nearest one."
 ],
 "rule": [
  "There is only one rule.",
  "Closer than half a metre: stop, and turn left on the spot.",
  "Otherwise, drive forward.",
  "Each time a slip arrives, it decides again."
 ],
 "run": [
  "Let's run it.",
  "It drives between the pillars, and turns when it comes to a wall.",
  "Then it follows the wall, round and round.",
  "In a minute and a half it drove about 12 metres and never hit anything."
 ],
 "jitter": [
  "But look closely: it often turns a little, then drives a little.",
  "That is because the distance is right around half a metre.",
  "0.49: turn.",
  "After a tiny turn it is 0.51, and it can drive again.",
  "We will work on this in the class exercise."
 ],
 "q2": [
  "Quick check.",
  "Put a very low box in the way, only 10 centimetres high.",
  "What will the car do?"
 ],
 "low": [
  "It runs into it.",
  "The laser sits about 18 centimetres up, so it passes over the box.",
  "The box is not on the slip at all.",
  "So the driver still says to go forward, and there is no warning."
 ],
 "slip": [
  "The car is pushing against the box, and the wheels are still turning.",
  "The wheels think they are moving forward all the time.",
  "In fact, the car stopped moving long ago.",
  "So you cannot trust the wheels alone.",
  "In the next chapter, we use the laser to correct them."
 ],
 "close": [
  "There is one more thing that is easy to forget.",
  "What happens if you close the driver's window while the car is moving?",
  "The car does not stop.",
  "It remembers the last speed it got, and keeps going until it hits a wall."
 ],
 "zero": [
  "So use Ctrl-C to end the program.",
  "Before the driver leaves, it sends one last slip, with a speed of 0.",
  "The program ends only after the car has stopped.",
  "Remember to do the same in your own programs."
 ],
 "type": [
  "What if you send a speed, but the car does not move?",
  "Check the type first.",
  "The turtle takes Twist.",
  "This car takes TwistStamped, which also carries the time.",
  "With the wrong type, the bridge does not take it, and the screen keeps printing Waiting."
 ],
 "wrap": [
  "Let's sum up.",
  "Gazebo is a glass box, and all the data goes in and out through the bridge.",
  "Each number from the laser has its own direction.",
  "What the laser cannot reach, the program does not know about.",
  "Before leaving, send a speed of 0.",
  "This driver does not remember where it has been.",
  "In the next chapter, we turn what the robot sees into a map."
 ],
 "final1": [
  "Chapter practice.",
  "First think: who sends to whom?"
 ],
 "finish": [
  "Well done, that is the end of this chapter.",
  "There is no homework this week. In class, open Gazebo and try driving it yourself."
 ]
};
