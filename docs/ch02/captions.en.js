window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "Online, you find a tutorial about ROS.",
  "The first line tells you to type roscore.",
  "You type it, and the terminal says there is no such command.",
  "Is the tutorial wrong?"
 ],
 "before": [
  "It is not wrong. It teaches ROS 1.",
  "When ROS 1 was first made, people had one robot in a lab in mind.",
  "The computer was fast, the network was good, and everyone using it did research."
 ],
 "world": [
  "Later, people used it for other things.",
  "Some ran a whole fleet of robots, some had only a tiny board, some had a network that kept dropping, and some sold to customers.",
  "ROS 1 was no longer quite enough."
 ],
 "core": [
  "Here is the first difference.",
  "ROS 1 has a check-in desk, called roscore.",
  "Every program has to check in there first.",
  "To find another program, it also has to ask the desk."
 ],
 "q1": [
  "Quick check.",
  "Two programs are already passing data.",
  "Now the desk suddenly shuts.",
  "What happens?"
 ],
 "point": [
  "The ones already connected keep passing data.",
  "But a new program cannot find anyone.",
  "All it says is that it cannot reach the desk.",
  "Everyone depends on this one point.",
  "We really ran this."
 ],
 "peer": [
  "ROS 2 takes the desk away.",
  "Every program calls out, and they find each other by themselves.",
  "One that comes late gets connected just the same."
 ],
 "fleet": [
  "One company makes robots that carry goods in warehouses.",
  "They say that in their tests with ROS 1, they could not get past 25 robots.",
  "With ROS 2, they can run more than 100 at one site."
 ],
 "wifi": [
  "The second difference shows when the network is bad.",
  "In ROS 2, you can choose how to send.",
  "One way: everything must arrive.",
  "What gets lost is sent again, but it may come late.",
  "The other way: only the newest.",
  "What gets lost is gone, but there is no waiting."
 ],
 "q2": [
  "Quick check.",
  "The camera on a remote-controlled car keeps sending pictures back.",
  "The network is very bad.",
  "Which way do you choose?"
 ],
 "lock": [
  "Only the newest.",
  "If you are looking at a picture from seconds ago, the car may already have crashed.",
  "The third difference is security.",
  "ROS 1 has no lock: anyone who can connect can drive your car.",
  "ROS 2 has a lock, but it is not locked by default. You have to lock it yourself."
 ],
 "small": [
  "The fourth difference is small boards.",
  "Next to a motor, there is often a tiny board.",
  "Through micro-ROS, it can join in too."
 ],
 "why": [
  "So why not just change ROS 1?",
  "Many robots depend on it for their work.",
  "Changing the foundation is too dangerous.",
  "So they put up a new building next to it.",
  "A bridge between the two lets data go both ways."
 ],
 "cost": [
  "Of course, there is a price.",
  "The commands are different, the way you build is different, and so is the way you write programs.",
  "Old programs have to be changed before they work."
 ],
 "now": [
  "In May 2025, the last version of ROS 1 stopped getting updates.",
  "That October, nine out of ten ROS downloads were ROS 2.",
  "So this course starts with ROS 2."
 ],
 "tell": [
  "Next time you see a tutorial online, check which ROS it is for.",
  "If you see roscore, catkin_make or rospy, it is ROS 1.",
  "Learn the ideas, but do not copy the commands."
 ],
 "wrap": [
  "Let's sum up.",
  "ROS 2 has no check-in desk.",
  "When the network is bad, you can choose how to send.",
  "It has a lock, and you have to lock it yourself.",
  "Small boards can join in too."
 ],
 "final1": [
  "Chapter practice.",
  "First look carefully: is it ROS 1 or ROS 2?"
 ],
 "finish": [
  "Well done. That is the end of this chapter.",
  "Next, open a terminal and start your first little turtle."
 ]
};
