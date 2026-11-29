window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "Last week's talker was a node from the very start.",
  "But if what you have is an ordinary Python program, how do you turn it into a node?",
  "And when two nodes use different topic names, they can't connect.",
  "Can we connect them without changing the code?",
  "This chapter does both."
 ],
 "plain": [
  "First, an ordinary program called plain_counter.",
  "It uses a while loop: print a number, then sleep one second with time.sleep, over and over.",
  "Run it, and it prints one line a second.",
  "Check with ros2 node list now and you see nothing: it is not a ROS node.",
  "Press Ctrl C to stop it, and it prints a long Traceback as well."
 ],
 "name": [
  "Making it a node takes three changes.",
  "First, give it an identity.",
  "Call rclpy.init() first, then write a class that inherits from Node, and name it counter_node.",
  "Check with ros2 node list now, and there it is."
 ],
 "timer": [
  "Second, no more while plus sleep of our own.",
  "Use create_timer instead, set to call on_timer once every second.",
  "Then hand it over to spin.",
  "Just like last week's talker: when the time comes, spin makes the call.",
  "Each line of output is exactly one second after the last."
 ],
 "logger": [
  "Third, print becomes get_logger().info.",
  "Every line it prints now starts with a level, a time and the node's name.",
  "These messages also go to a topic called /rosout, where other programs can see them.",
  "And main catches Ctrl C, so it no longer prints a Traceback when it stops."
 ],
 "why": [
  "Why not just write our own while plus sleep?",
  "Because a node often has several things to look after at once: several timers, incoming messages, other nodes' requests.",
  "spin goes round and round, and handles whichever one is ready.",
  "With your own sleep, nothing can happen while it sleeps, and incoming messages just have to wait in line."
 ],
 "q1": [
  "Quick check.",
  "While plain_counter is running, what does ros2 node list show?"
 ],
 "mismatch": [
  "Now for the second thing.",
  "This node is called cmd_listener, and it subscribes to a topic called cmd.",
  "talker, run as it is, sends to chatter.",
  "Both nodes are there, but the two channels aren't joined, so cmd_listener prints nothing.",
  "Check /cmd with ros2 topic info: Publisher count is zero. Nobody sends here."
 ],
 "remap": [
  "No need to change the code.",
  "When you run talker, add --ros-args, then write -r chatter:=cmd.",
  "It's like putting a new sign on talker's door.",
  "The code still says chatter, but what goes out is cmd.",
  "cmd_listener starts printing heard.",
  "Check again: Publisher count is now one."
 ],
 "rule": [
  "Here's how to remember it: left of the colon-equals is the name in the code; on the right, the name to use instead.",
  "So the same program, with not one line changed, can connect to different places."
 ],
 "q2": [
  "Quick check.",
  "How must talker be run so that cmd_listener receives its messages?"
 ],
 "wrap": [
  "To sum up.",
  "An ordinary program becomes a node: rclpy.init(), inherit from Node, give it a name.",
  "Use a timer plus spin instead of while plus sleep.",
  "Use get_logger().info instead of print.",
  "When topics don't connect, add --ros-args -r at run time to replace the old name with a new one."
 ],
 "final1": [
  "Chapter practice.",
  "Think about where each name comes from."
 ],
 "finish": [
  "Well done.",
  "In the next chapter, nodes on two computers find each other."
 ]
};
