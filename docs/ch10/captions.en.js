window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "In chapter 8, the service was asked two plus three, and the answer came at once.",
  "But some work takes a long time: twenty seconds, say.",
  "You stand at the window and wait. You can't tell how far along it is, and if you change your mind halfway, there is nothing you can do.",
  "Work like this is a job for an action."
 ],
 "shop": [
  "Behind an action's window there is a workshop.",
  "You hand in a work order, called the goal. The goal here: build a train of numbers.",
  "Each time a car is coupled on, a photo is sent out to report progress. It is called feedback.",
  "You also hold a bell, so you can cancel on the way.",
  "If nobody cancels, the work is finished and the whole train is handed over. That is the result."
 ],
 "turtle": [
  "Let's first play with a ready-made one.",
  "turtlesim has an action of its own: it turns the turtle to a given angle.",
  "Send the goal 1.57, which means facing straight up.",
  "The turtle turns slowly, and feedback keeps reporting how much is left: less and less.",
  "Only when it has finished turning does the result come back."
 ],
 "file": [
  "The format of the work order is written in an action file.",
  "Two separator lines divide it into three parts.",
  "The first part is the goal: how long to make the train.",
  "The second part is the result: the whole train.",
  "The feedback comes third: how far the train has got.",
  "Notice that the order in the file is not the order in which things happen."
 ],
 "q1": [
  "Quick check.",
  "This action file has three parts. Which part is the feedback?"
 ],
 "server": [
  "On the workshop's side is the server.",
  "First it opens the workshop, giving its name and the format of the work order.",
  "When a work order arrives, it works lap by lap.",
  "It checks whether anyone wants to cancel, couples on one car, sends feedback, and waits one second.",
  "When every car is on, it marks the goal as succeeded and hands back the result."
 ],
 "client": [
  "The one who hands in the work order is the client.",
  "It waits for the workshop to open, then sends the goal.",
  "The workshop first answers whether it accepts the order. Work starts only once it is accepted.",
  "After that, each feedback calls the function you prepared, once each time. Last of all, wait for the result."
 ],
 "run": [
  "Let's run it, with order set to 5.",
  "The 0 and 1 at the start are already in place. Then one car is added every second: each new number is the sum of the two before it.",
  "Feedback four times, and the result once, at the end.",
  "It says the same as the last photo, but only the result means the work is done."
 ],
 "two": [
  "What if two clients come at the same time?",
  "This server works on both at once: each gets its own feedback and its own result.",
  "In ROS 1, the common way was for a new order to push out the old one.",
  "In ROS 2, the server's program decides how to handle them."
 ],
 "cancel": [
  "Halfway through, you no longer want it.",
  "Set order to 20 and press Ctrl-C while it runs: the client first sends a cancel request, then exits.",
  "The workshop sees it before coupling the next car, and stops.",
  "If the client is still waiting, it receives the half-built train."
 ],
 "check": [
  "Cancelling is a request, not a switch.",
  "For every car, the workshop itself has to look up and check.",
  "If the program leaves this step out, it still replies that the cancel is accepted, then keeps its head down, works to the end and hands over the whole train.",
  "So when you write a server, check on every lap."
 ],
 "parts": [
  "Let's take down the workshop's wall and look inside.",
  "There are three service windows: send the goal, get the result, and cancel.",
  "And two topic tubes: progress, and status.",
  "All of it is what you have already learned.",
  "Their names contain _action, and they are normally left out of the lists."
 ],
 "wait": [
  "The client stops at \"waiting\", and nothing more happens.",
  "Either the workshop isn't open, or the name is mistyped. And there is no error message.",
  "Look with ros2 action list, and the name is there all the same, because the client registered it too.",
  "Look at ros2 action info instead: if Action servers is 0, no workshop is open under that name."
 ],
 "q2": [
  "Quick check.",
  "The workshop couples one car every second.",
  "It has just coupled one when you cancel. What happens next?"
 ],
 "when": [
  "Three ways to communicate: how do you choose?",
  "Data that keeps changing: use a topic.",
  "Something that is answered at once: use a service.",
  "Something that takes a while, where you want to know the progress and may want to cancel: use an action.",
  "Navigation, in week 14, is an action: you send a target point, it reports all the way how far is left, and you can cancel at any time."
 ],
 "wrap": [
  "To sum up.",
  "One, an action has three parts: goal, result and feedback.",
  "Two, on every lap the server checks for a cancel request, then reports progress.",
  "Three, the client first asks whether the goal is accepted, then waits for the result.",
  "Four, if it keeps waiting, use action info to see whether the workshop is open."
 ],
 "final1": [
  "Chapter practice.",
  "Think about what the workshop will hand over, and which way of communicating to use."
 ],
 "finish": [
  "Well done, that's the end of week eight.",
  "Next week we learn launch, which starts several nodes at once."
 ]
};
