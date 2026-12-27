window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "On a web page there is a button: 前進 (forward).",
  "The turtle lives in the world of ROS.",
  "You press the button on the page. How would the turtle know?",
  "The two sides speak different languages."
 ],
 "bridge": [
  "So there has to be a translator in between.",
  "Its name is rosbridge.",
  "On one side, it understands the page's language.",
  "On the other side, it speaks the language of ROS.",
  "And it is itself a node."
 ],
 "line": [
  "Normally a web page asks once and gets one answer.",
  "After that, it is over.",
  "What we need here is a phone line that stays open.",
  "Once it is connected, both sides can talk at any time.",
  "This line is called a WebSocket."
 ],
 "press": [
  "Press forward once more.",
  "The page writes a slip. The first field says what to do, the next says who it is for, and the last is the speed.",
  "The slip reaches the translator, the translator turns it into a ROS message, and the turtle moves forward.",
  "The format of these slips is called JSON."
 ],
 "q1": [
  "Quick check.",
  "The page is connected. Now list every node in ROS: do you see this page?"
 ],
 "who": [
  "No, you don't.",
  "ROS sees only the translator, not the page.",
  "The speed the turtle gets is sent by the translator too.",
  "Open a second page, and it is still the same translator.",
  "Both pages can drive the same turtle."
 ],
 "back": [
  "It works the other way round too.",
  "The page says: I want to know where the turtle is.",
  "So the translator keeps sending back each new position.",
  "But sixty-odd a second is too many.",
  "So we ask it to send just one every 0.2 seconds."
 ],
 "ask": [
  "A service works too.",
  "The page hands over a call slip, the translator takes it to the window and asks, and a new turtle appears over there.",
  "Then the translator brings the reply back."
 ],
 "code": [
  "You don't have to write these slips yourself.",
  "A tool called roslibjs writes them for you.",
  "Part one phones the translator.",
  "Part two says which topic to use.",
  "Part three says which service to use."
 ],
 "run": [
  "Try it yourself.",
  "First start the translator and the turtle.",
  "Then open the page in a browser.",
  "Wait until it says 已連線 (connected) before you press any button."
 ],
 "early": [
  "What if you do it the other way round, and open the page first?",
  "The page phones once. Nobody answers, so it does not call again.",
  "Later the translator arrives, but the page does not know.",
  "Now press F5 to reload the page. Only then does it call again."
 ],
 "q2": [
  "Quick check.",
  "The translator is closed, then opened again.",
  "The page has stayed open all the time, and was not reloaded.",
  "Press forward again, and the message box says 送出 (sent).",
  "Does the turtle move?"
 ],
 "said": [
  "No, it doesn't.",
  "The page writes the word 送出 (sent) by itself.",
  "The line is cut. The slip never crossed the river.",
  "To know whether it arrived, look on the ROS side."
 ],
 "typo": [
  "There is another problem, and it is harder to spot.",
  "The name of the topic is missing one underscore.",
  "The page shows no error, and neither does the translator.",
  "The translator just opened a new tube with that name, and at the far end there is nobody at all.",
  "If you misspell the name of a service, you are told: it does not exist."
 ],
 "frozen": [
  "Next, close the turtle.",
  "The page still says 已連線 (connected).",
  "The position stays at the last one it got.",
  "Connected only means that the line between the page and the translator is open.",
  "It does not know whether anyone is across the bridge."
 ],
 "away": [
  "What if you want to open the page on another computer?",
  "In the address, localhost means “this computer”.",
  "So it phones itself, and of course nobody answers.",
  "Change it to the IP of the computer where the translator runs.",
  "But be careful: there is no password. Anyone who can reach it can drive your robot."
 ],
 "wrap": [
  "Let's sum up.",
  "Between the page and ROS, rosbridge does the translating.",
  "ROS sees only the translator, not the page.",
  "If the line is cut, the page does not reconnect by itself. Press F5.",
  "When the page says 送出 (sent), it does not mean that ROS received it."
 ],
 "final1": [
  "Chapter practice.",
  "First think about which kind of slip the page will write."
 ],
 "finish": [
  "Well done, that is the end of this chapter.",
  "You can start homework 6 now.",
  "Next week, we let the robot look at images."
 ]
};
