window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "The talker of the last two chapters keeps sending messages: whoever wants to listen, listens. It never waits for an answer.",
  "But sometimes you want to ask a question, and wait until the answer comes.",
  "For example: what is two plus three?",
  "This ask-and-answer way of communicating is called a service."
 ],
 "window": [
  "A service has two roles.",
  "The server opens a window with a name sign on it; here it is ros_tutorial_srv.",
  "The client walks up to the window and hands in a slip, called the request.",
  "The server works it out, writes the answer on another slip and hands it back: the response.",
  "If two clients ask at the same time, each asks on its own and each gets its own answer."
 ],
 "srv": [
  "Which fields the slips have is written in the srv file.",
  "Above the three dashes is the request: two integers, a and b.",
  "Below is the response: one integer, result.",
  "ros2 interface show shows you this table."
 ],
 "server": [
  "The server program does only two things.",
  "One: create service opens the window, stating the slip's format, the window's name, and the function to call when a slip arrives.",
  "Two: inside that function, put a plus b into the response, then return the response.",
  "In ROS 1 the function returned true; in ROS 2 it returns the filled-in response.",
  "Once it runs and prints ready, it is waiting for someone to ask."
 ],
 "call": [
  "Before writing a client, let's ask with a command.",
  "ros2 service list lists every window.",
  "Besides ours, every node comes with seven windows of its own; six are for settings, and we'll use them when we get to parameter.",
  "ros2 service call takes the window's name, the slip's format, and then a and b filled in.",
  "The reply is result equals five."
 ],
 "turtle": [
  "The turtlesim from week three opens several windows too.",
  "service list shows spawn, kill, reset and others.",
  "The spawn slip takes a position, an angle and a name on top, and replies with a name below.",
  "Call it once, and one more turtle appears.",
  "Leave the name empty, and it picks one itself and tells you in the reply: turtle3.",
  "teleport absolute moves the turtle straight there, and its pen draws a line.",
  "The reset slip is empty on both halves; call it once, and everything goes back to the start."
 ],
 "q1": [
  "Quiz.",
  "Two clients ask at the same time, one seven plus eight, the other one hundred plus one. What happens?"
 ],
 "client": [
  "The client program works the other way round.",
  "First, create client states which window to look for.",
  "Then wait for service waits for the window to open.",
  "Put a and b into the request, send it with call async, then keep calling spin until the reply comes back.",
  "Run add client two three, and it prints result five."
 ],
 "wait": [
  "If the server isn't running yet, what does the client do?",
  "It prints waiting once a second and keeps waiting.",
  "As soon as the server starts, it gets the answer.",
  "Careful: while it waits, service list shows this name too, because the client registered it as well.",
  "Use ros2 service info: Services count is zero, so the window isn't open yet."
 ],
 "name": [
  "Another way to wait forever is a mistyped name.",
  "Leave off the final srv, and the command only says waiting for service, with no error message at all.",
  "Just like a mistyped topic name, it waits quietly, so the name must match exactly."
 ],
 "q2": [
  "Quiz.",
  "The client keeps waiting, yet service list shows the name.",
  "Which command tells you for sure whether the server is running?"
 ],
 "when": [
  "So when do you use a topic, and when a service?",
  "Data that keeps changing, like the turtle's position or velocity commands: use a topic, and keep sending.",
  "Something done now and then that you wait for, like adding a turtle or resetting: use a service.",
  "Work that takes a long time, where you also want progress, is an action, in chapter ten."
 ],
 "wrap": [
  "To sum up.",
  "One, the srv file: above the three dashes is the request, below is the response.",
  "Two, the server opens the window with create service and returns the filled-in response.",
  "Three, the client first calls wait for service, then sends with call async.",
  "Four, if it keeps waiting, use service info to see whether the window is open, then check the name."
 ],
 "final1": [
  "This chapter's practice.",
  "For each case, think about what the terminal where you typed the command will show."
 ],
 "finish": [
  "Well done, that's the end of week six.",
  "Next week we learn parameter: each node's own settings."
 ]
};
