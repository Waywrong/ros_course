window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "This is a picture.",
  "One look, and you know it is a burger.",
  "But what does a robot's program see?",
  "How does it know there is anything in the picture?"
 ],
 "grid": [
  "Zoom in on the picture, and zoom in again.",
  "A picture is a great many small squares.",
  "Each square is a number.",
  "0 is the darkest.",
  "255 is the brightest.",
  "This picture is 240 squares high and 320 squares wide."
 ],
 "color": [
  "Now a picture in colour: each square needs three numbers.",
  "How much blue, how much green, how much red.",
  "In OpenCV the order is blue, green, red.",
  "When only the third number is large, the square is red."
 ],
 "q1": [
  "Quick check.",
  "You want to draw a red line, but you put 255 first.",
  "What colour will the line be?"
 ],
 "order": [
  "Blue.",
  "The first number is for blue.",
  "The program gives no error. The line simply comes out blue.",
  "For red, put it third."
 ],
 "tape": [
  "A picture can travel on a topic too.",
  "Before it is sent, it is cut into rows, and the rows are joined into one very long tape.",
  "This one picture is some 230,000 numbers.",
  "On the outside goes a label with the height, the width and the order of the colours."
 ],
 "bridge": [
  "Whoever receives the tape has to put the picture back together first.",
  "The tool that does this is called cv_bridge.",
  "It reads the label first, cuts the tape into rows of that width, stacks the rows, and there is the picture again."
 ],
 "label": [
  "What if the label is wrong?",
  "On the tape the order is blue, green, red.",
  "But the label says red, green, blue.",
  "It still follows the label, so red and blue change places.",
  "And again, there is no error at all."
 ],
 "edge": [
  "So how do you find the edges of things?",
  "First turn the picture grey, so that each square has just one number.",
  "Then look at the square next to it.",
  "If the two are about the same, it is not an edge.",
  "If they suddenly differ a lot, it is an edge.",
  "The OpenCV tool that does this is called Canny."
 ],
 "thresh": [
  "How much counts as a lot?",
  "You give it two thresholds.",
  "Anything above the high one is always an edge.",
  "Anything in between counts only if it is connected to an edge.",
  "With low thresholds, even the pale grid lines count.",
  "With high thresholds, the grid lines far away are gone.",
  "The few squares touching the track are still there."
 ],
 "q2": [
  "Quick check.",
  "Red on the left, green on the right.",
  "In grey, both sides have the same number.",
  "Can Canny find the edge between them?"
 ],
 "same": [
  "No, it can't.",
  "To Canny, both sides are the same grey.",
  "No difference, no edge.",
  "It is the same where a picture slowly gets brighter: each square differs only a little from the next.",
  "What you can see, a program may not."
 ],
 "send": [
  "The edges it finds are a picture too.",
  "cv_bridge turns that picture into a tape again, and it is sent out.",
  "The time it was taken is copied from the original picture.",
  "That is how others know which picture this result belongs to.",
  "The camera sends 30 pictures a second, and the program handles all 30."
 ],
 "name": [
  "What if the program keeps saying it is waiting for an image?",
  "The camera is on, no doubt about it.",
  "Look at the topic names: the two sides don't match.",
  "Give it the other name when you start it, and they are connected."
 ],
 "flip": [
  "You can also go the other way and draw a picture yourself.",
  "Here we draw the path the turtle has walked.",
  "In the turtle's world, y gets larger as you go up.",
  "In a picture it is different: y gets larger as you go down.",
  "Copy the numbers as they are, and the drawing is upside down.",
  "Subtract y from the height of the picture instead."
 ],
 "click": [
  "A button is just a drawn rectangle.",
  "Click the mouse, and OpenCV tells you which square you clicked.",
  "If it is inside this rectangle, you pressed forward: the speed is sent, and the turtle goes.",
  "Click on an empty spot, and nothing happens."
 ],
 "waitkey": [
  "Last, one line that is easy to forget.",
  "After drawing, you must call waitKey.",
  "Only then is the window drawn.",
  "Only then are mouse clicks received, too.",
  "Without it you get just a small empty window, and clicking does nothing."
 ],
 "wrap": [
  "Let's sum up.",
  "A picture is a lot of numbers, in the order blue, green, red.",
  "cv_bridge follows the label and turns the tape back into a picture.",
  "An edge is where neighbouring numbers differ a lot.",
  "When you open a window, don't forget waitKey."
 ],
 "final1": [
  "Chapter practice.",
  "Think first: which step does each tool do?"
 ],
 "finish": [
  "Well done. That is the end of this chapter.",
  "From two robots talking, to walking, drawing maps and looking at pictures: everyone from this semester is here.",
  "Next week we review for the exam."
 ]
};
