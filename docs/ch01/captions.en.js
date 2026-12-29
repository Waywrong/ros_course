window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "We want a little car to drive to the door by itself.",
  "It has to see the way, know where it is, decide how to go, and make its wheels turn.",
  "That is a lot. Where do we start?"
 ],
 "scratch": [
  "In the past, many labs wrote everything from scratch.",
  "This lab wrote it once, and that lab wrote it once more.",
  "Then the person who wrote it graduated, and the next one wrote it all again.",
  "It is as if everyone kept reinventing the wheel."
 ],
 "ninety": [
  "The people who started ROS talked to many robotics teams.",
  "They said 90 percent of the time went into rewriting code others had written, and building test machines.",
  "At most 10 percent was left for making something new."
 ],
 "idea": [
  "What if we built the parts everyone needs once, built them well, and shared them with everyone?",
  "In 2007, that is how ROS began.",
  "The code is open: anyone can use it, and anyone can change it."
 ],
 "name": [
  "ROS stands for Robot Operating System.",
  "But it is not Windows, and it is not a phone system either.",
  "So what is it?"
 ],
 "q1": [
  "Quick check.",
  "The system we use in class is called Ubuntu.",
  "Once ROS is installed, do we still need it?"
 ],
 "parts": [
  "Yes, we still do.",
  "ROS is installed on top of Ubuntu. It is a shared platform for building robots.",
  "How does it work?",
  "Idea one: take the big program apart.",
  "Each small program does just one job.",
  "One reads the laser, one works out the position, one finds the way, and one runs the motors.",
  "A small program like this is called a node."
 ],
 "plug": [
  "Now they are apart, how do we connect them?",
  "Idea two: make every plug the same.",
  "Each kind of data has an agreed format, called a message.",
  "It goes into a channel with a name, called a topic.",
  "With the same plugs, parts made by different people fit together."
 ],
 "swap": [
  "The benefit is that you can swap parts.",
  "This laser gives 360 numbers in one turn.",
  "Change it for another one, with 1081.",
  "Not one word of the avoidance program has changed, and it still turns in time.",
  "We really ran this, in a simulator."
 ],
 "tools": [
  "Idea three: ready-made tools.",
  "With RViz, you can see what the robot sees.",
  "With rosbag, you can record the data and play it back.",
  "With Gazebo, you can try things on a computer first. A crash there costs nothing."
 ],
 "share": [
  "Idea four: everyone builds together.",
  "Parts made by others are called packages, and there are now more than 30,000.",
  "Drawing a map? There is a package for that.",
  "Driving there by itself? There is one for that too.",
  "Plug them in, then change them to fit your needs."
 ],
 "q2": [
  "Quick check.",
  "You are building a robot that delivers food.",
  "Which part do you most need to write yourself?"
 ],
 "wide": [
  "The delivery steps.",
  "Only you know which table the food goes to.",
  "Where is ROS used?",
  "In warehouse carriers, underwater robots, drones in the sky, and flying robots inside the space station.",
  "More than 1,500 companies are known to use ROS."
 ],
 "course": [
  "This semester, we work the same way.",
  "First nodes and topics, then models and a simulator, then maps, and at last the car drives to its goal by itself.",
  "We use ROS 2.",
  "Why is there a 2?",
  "That is a story for another chapter."
 ],
 "wrap": [
  "Let's sum up.",
  "With ROS, you do not start from zero every time.",
  "A big program is split into small nodes.",
  "One shared format lets the parts fit together.",
  "Tools and packages are shared by everyone."
 ],
 "final1": [
  "Chapter practice.",
  "First think: what does ROS give you, and what must you bring yourself?"
 ],
 "finish": [
  "Well done, that is the end of this chapter.",
  "Next week, get your computer ready.",
  "The week after that, we drive our first little turtle."
 ]
};
