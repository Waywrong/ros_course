window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "Three nodes mean three terminals and three commands to type.",
  "To close them, you have to press Ctrl-C three times, once in each terminal.",
  "If a robot has ten nodes, starting them like this every time is exhausting.",
  "Can't they all be started at once?"
 ],
 "list": [
  "In chapter 5, a little robot fetched one node at a time for us.",
  "Now we give it a cast list, called a launch file.",
  "Type ros2 launch once, and all three nodes on the list start."
 ],
 "file": [
  "The list is a Python file.",
  "The nodes to start are listed in it, one by one.",
  "Each entry says which package and which executable: the same two words that come after ros2 run.",
  "To start another node, add another entry."
 ],
 "name": [
  "You can write two more things on the list.",
  "The first is name. It gives the node a new name plate, so talker is now called talk01.",
  "The second is parameters: it fills in the settings board beforehand, so the node uses that value from the very start."
 ],
 "q1": [
  "Quick check.",
  "talker and listener have new names. Does the listener still receive the messages?"
 ],
 "run": [
  "The output of all three nodes is crowded into one terminal.",
  "To tell who printed a line, look at how it begins.",
  "The first box is added by launch, and says which program printed the line.",
  "The box after it is the node's name."
 ],
 "stop": [
  "To finish, press Ctrl-C once, and all three nodes close together.",
  "But what if one of them breaks down by itself?",
  "launch prints an error line, and the other nodes carry on as usual.",
  "So it is up to you to read the messages and notice who is missing."
 ],
 "arg": [
  "You can leave a blank box on the list. It is called a launch argument.",
  "First give it a default value: two seconds.",
  "Type a new value after the command, and the box becomes 0.5.",
  "The list must then copy it onto the settings board, or the node can't use it."
 ],
 "typo": [
  "What if you leave a letter out of the argument's name?",
  "There is no error message, but the node still prints every two seconds.",
  "There is no such box, and launch doesn't tell you so.",
  "Add --show-args to see which arguments exist, and compare the names."
 ],
 "cond": [
  "Some nodes are not needed every time.",
  "Add a condition to the list, like a tick box.",
  "If it is true, the node comes on stage.",
  "If it is false, it stays behind.",
  "You decide when you type the command."
 ],
 "include": [
  "A list can also have another list tucked inside it. This is called include.",
  "On its own, this list starts just one node.",
  "Turn on the inner list too, and four nodes start in all.",
  "The value of an argument can be passed along too."
 ],
 "twins": [
  "Two of these four are the same program, so they need different names.",
  "If both had the same name and you asked how often it prints, the answer would sometimes be 3 and sometimes 1.",
  "You can't tell which one is answering."
 ],
 "install": [
  "You have written a new list, but when you run it, the file is not found.",
  "That is because the little robot looks only in the warehouse.",
  "First put the launch folder in setup.py, then run colcon build to store the list in the warehouse. Now it can be found."
 ],
 "wrong": [
  "What if one executable on the list is misspelt?",
  "launch prints an error and ends.",
  "But the talker listed before it is already on stage. It stays in the background and keeps sending messages.",
  "You fix the list and start again, and now two talkers are sending at the same time.",
  "Check with ros2 node list, and close the extra one."
 ],
 "q2": [
  "Quick check.",
  "You have added a new launch file. Without building first, you run it with ros2 launch.",
  "What happens next?"
 ],
 "when": [
  "Which one should you use, and when?",
  "To try out just one node, ros2 run is enough.",
  "To start a whole group together, use ros2 launch.",
  "The simulation in week 12 also uses one launch file to start all the programs it needs."
 ],
 "wrap": [
  "To sum up.",
  "One, a launch file is a list: one command starts everything.",
  "Two, names and parameters can both be written on the list.",
  "Three, copy a launch argument to the node; a misspelt name gives no warning.",
  "Four, a new launch file has to be built before it can be found."
 ],
 "final1": [
  "Chapter practice.",
  "Think about what is written on the list, and which nodes start in the end."
 ],
 "finish": [
  "Well done, that's all for launch.",
  "One more chapter this week, rosbag: record the messages, then play them back."
 ]
};
