window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "The robot makes a run and sends its messages one by one. Once they have been sent, they are gone.",
  "The program is fixed and we want to try again. Does the robot really have to make the whole run once more?"
 ],
 "idea": [
  "There is a tool that records messages. It is called rosbag.",
  "As the name says, it is a bag.",
  "Messages go into the bag first, and then you can play them back as often as you like."
 ],
 "record": [
  "Let's start with recording.",
  "The command is ros2 bag record.",
  "After it comes the name of the bag, and then the topic to record.",
  "To record several topics, just list them one after another."
 ],
 "sub": [
  "It records the same way a listener listens: it subscribes to the topic.",
  "It gets its own copy of every message, stamps the time on it and puts it in the bag.",
  "Only when this line appears has the recording really started.",
  "Anything sent before that is not in the bag."
 ],
 "q1": [
  "Quick check.",
  "talker had been sending for a while before we started recording.",
  "Which number is the first message in the bag?"
 ],
 "stop": [
  "When you have recorded enough, press Ctrl-C once.",
  "It puts the messages it is still holding into the bag, and then writes an index.",
  "The recording is finished only when you see this line."
 ],
 "close": [
  "What if you just close the terminal window instead of pressing Ctrl-C?",
  "It is still holding the messages, and has no time to put them in the bag.",
  "Look: the file is empty. The whole recording is lost."
 ],
 "info": [
  "After recording, first look at what is in the bag.",
  "It shows which topic was recorded, how many messages there are, and the time from the first to the last.",
  "A bag is really a folder. To give someone a copy, copy the whole folder."
 ],
 "play": [
  "Now stop talker and leave only the listener running.",
  "Run ros2 bag play, and the messages in the bag are sent out one by one, with the same gaps as before.",
  "The listener receives them as usual. It can't tell who is sending them."
 ],
 "early": [
  "But when you play a bag, the beginning is often missing.",
  "Playing starts before the listener is connected, so the first messages are lost.",
  "Add -d 5 and it waits five seconds before sending. This time, not one is missing."
 ],
 "again": [
  "After playing, the messages are still in the bag.",
  "Play it again, and you get exactly the same messages.",
  "Add -r 2 to play at twice the speed.",
  "While it is playing, press the space bar to pause, and press it again to resume."
 ],
 "q2": [
  "Quick check.",
  "Once, while a bag was playing, the numbers the listener received kept jumping between large and small.",
  "What could be the reason?"
 ],
 "mixed": [
  "The reason is that talker was left running.",
  "The bag is sending and so is talker, both on the same topic, so new and old messages get mixed.",
  "So stop talker before you play a bag."
 ],
 "typo": [
  "What happens if you leave one letter out of the topic name when recording?",
  "There is no error message, but it keeps waiting for a topic that nobody sends to.",
  "In the end there is not a single message in the bag.",
  "So after you start recording, check for the line that says it has subscribed."
 ],
 "when": [
  "When will we use this?",
  "In week 13 we are going to make a map.",
  "For the course, a simulated robot drove two laps, and the messages it sent were recorded in a bag.",
  "Everyone plays the same bag, so you can make the map without running the simulation on your own computer."
 ],
 "wrap": [
  "Let's sum up.",
  "First: recording has really started only when you see that it has subscribed.",
  "Second: when you finish recording, press Ctrl-C. Don't just close the window.",
  "Third: after recording, check how many messages are in the bag.",
  "Fourth: before you play a bag, stop talker, and add -d 5."
 ],
 "final1": [
  "Chapter practice.",
  "Think about whether each message got into the bag, and who is sending when it plays."
 ],
 "finish": [
  "Well done! You have finished both of this week's chapters.",
  "Homework 4 uses launch and rosbag. The requirements are in the slides."
 ]
};
