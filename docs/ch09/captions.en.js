window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "This node prints once every 3 seconds.",
  "I'd like it to print every second instead. What do I do?",
  "Open the program and change the 3 to a 1: that works, of course. But the next time I want half a second, I have to change the program again.",
  "Take the values you often adjust out of the program, so they can be set from outside. Such a value is called a parameter."
 ],
 "board": [
  "Every node carries a settings board, with one row for each parameter: its name and its value.",
  "Adjust this one's board, and the others don't change with it.",
  "ROS 1 was different: parameters were all kept in one shared place.",
  "In ROS 2, a parameter belongs to one particular node.",
  "Close the node, and its settings board is put away with it."
 ],
 "look": [
  "First, a look at turtlesim's settings board.",
  "ros2 param list lists the name of every row; three of them are the background's red, green and blue.",
  "ros2 param get shows one row: red is 69, and its type is integer.",
  "In the last chapter, every node came with six windows for settings. The param commands go and ask at those windows."
 ],
 "set": [
  "Now let's change something.",
  "ros2 param set, followed by the node's name, the parameter's name, and the new value.",
  "Change red to 255, and the window's background changes at once.",
  "No need to change the program, and no need to restart."
 ],
 "refuse": [
  "Not every value is accepted.",
  "Set it to 300, and it is refused: out of range.",
  "Set it to 150.0, and it is refused too: this row needs an integer, and you gave a decimal.",
  "Leave a letter out of the name, and it is refused as well: no such row was ever declared.",
  "So after every change, read the line that comes back."
 ],
 "declare": [
  "So how does your own node get one more setting?",
  "Declare it with declare parameter: its name is period, and its default value is 3 seconds.",
  "Then read the value out, and use it to create the timer.",
  "Declare first, then use: the order cannot be swapped."
 ],
 "start": [
  "Let's run it.",
  "Add nothing, and it uses the default value and prints every 3 seconds.",
  "Add --ros-args, -p, and period:=1 at the end, and it prints every second.",
  "Not one word of the program has changed."
 ],
 "q1": [
  "Quiz.",
  "You set period to 1 with -p, then close the node. Start it again with nothing added: how often does it print?"
 ],
 "live": [
  "You can also change it while it is running.",
  "In another terminal, set period to 0.5.",
  "The node checks first: is it a number?",
  "Is it greater than zero?",
  "Only if it passes is the value written on the board. Then the old timer is taken down and a new one put in.",
  "It prints faster right away."
 ],
 "minus": [
  "And what if you set it to -1?",
  "The check stops it right there, and the reply gives the reason: period must be a number greater than zero.",
  "The value on the board has not changed, and the node keeps printing at the same speed."
 ],
 "yaml": [
  "With many parameters, typing them one by one is too slow. You can write them in a YAML file.",
  "The first level is the node's name. The second is always ros__parameters, with two underscores in the middle. Only the third holds the parameters and their values.",
  "At the start, name this file with --params-file, and the whole board is filled in at once."
 ],
 "both": [
  "The file says 0.8, and the command also gives 0.4. Which one counts?",
  "Look at the order: the later one replaces the earlier one.",
  "The file first, then -p: the result is 0.4.",
  "The other way round, -p first, then the file: the result is 0.8."
 ],
 "quiet": [
  "The hardest mistake to find: it is written in the file, yet it has no effect.",
  "The name on the first level is mistyped, with one underscore too many. It is like mailing it to a node that does not exist.",
  "There is no error message. The node starts all the same, and uses the default values.",
  "So after starting, check once with param get."
 ],
 "q2": [
  "Quiz.",
  "A YAML file makes the background green, but after starting it is still blue, with no error message.",
  "What do you check first?"
 ],
 "wrap": [
  "To sum up.",
  "One, a parameter belongs to a node; every node has its own settings board.",
  "Two, in the program, declare it first with a default value, then read it out and use it.",
  "Three, at the start, use -p or a YAML file; the later one replaces the earlier one.",
  "Four, while it runs, change it with param set, read the reply, then confirm with param get."
 ],
 "final1": [
  "This chapter's practice.",
  "For each case, think about how often the node will print."
 ],
 "finish": [
  "Well done, that's the end of week seven.",
  "Next week we learn action: work that reports its progress and can be cancelled."
 ]
};
