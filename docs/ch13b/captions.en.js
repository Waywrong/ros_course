window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "When we talked about TF2, we typed a command to tell TF where the lidar is mounted.",
  "But the robot has more and more parts.",
  "Do we have to type them in slowly, one by one?"
 ],
 "sheet": [
  "No.",
  "Just write one assembly sheet. It is called a URDF.",
  "Each part is called a link.",
  "The body is a box.",
  "The wheels are two cylinders.",
  "There is a small ball at the front and a lidar on the roof."
 ],
 "pile": [
  "Now we have the parts, but they still have to be joined.",
  "What happens if the positions are left out?",
  "All the parts pile up at one point, tucked under the body.",
  "And there is no error at all."
 ],
 "joint": [
  "What joins two parts together is called a joint.",
  "It says which one is the parent, which one is the child, and where the child is in the parent.",
  "The lidar, for example: 8 centimetres forward and 15.5 centimetres up.",
  "The wheels: one on the left, one on the right.",
  "Once every joint is written, the car is assembled."
 ],
 "q1": [
  "Quick check.",
  "A cylinder in the sheet stands upright to begin with, like a can.",
  "A wheel needs one more line, to turn it 90 degrees.",
  "If you forget that line, what will the wheel look like?"
 ],
 "rpy": [
  "It lies flat, like a pancake.",
  "Put the line back, and the wheel stands up properly.",
  "It says 1.5708 here because angles are in radians.",
  "If you write 90, the wheel ends up crooked, and again there is no error at all."
 ],
 "type": [
  "Whether a part can move is written in the joint too.",
  "The lidar is fixed in place: write fixed.",
  "A wheel can keep turning: write continuous.",
  "You also have to say which axis it turns around.",
  "A wheel turns around y, the left-right direction.",
  "If you forget, the wheel tumbles over and over like a coin."
 ],
 "rsp": [
  "The sheet is written. Who reads it?",
  "This robot is called robot_state_publisher.",
  "It follows the sheet and joins up the frames one by one.",
  "Whatever is fixed, it says only once.",
  "Ask where the lidar is, and the answer matches the sheet exactly."
 ],
 "white": [
  "Open RViz and take a look.",
  "The body and the lidar are both in the right place.",
  "But the wheels are white, tucked under the body.",
  "The sheet only says that the wheels can turn. It does not say how far they have turned now."
 ],
 "states": [
  "So somebody has to keep reporting the angles.",
  "The topic for these reports is called /joint_states.",
  "Every report gives the names of the joints and their angles right now.",
  "Here a small program does the reporting, 10 times a second.",
  "On a real robot, the motors' program does it.",
  "Once the reports come in, the wheels go back to their places and start to turn."
 ],
 "q2": [
  "Quick check.",
  "The sheet says left_wheel_joint.",
  "The program that reports left off \"joint\" at the end of the name.",
  "What will happen?"
 ],
 "name": [
  "The right wheel keeps turning. Only the left one turns white.",
  "The name it reports is not in the sheet, so it is skipped.",
  "In the terminal there is no error at all.",
  "Only the RobotModel in RViz turns red.",
  "The names must be exactly the same."
 ],
 "rviz": [
  "Remember, RViz draws pictures. It is not a simulator.",
  "It reads the sheet to know what the parts look like, then TF to know where to put them.",
  "The wheels may keep turning, but the car will not move forward.",
  "Gravity and collisions have to wait for the simulator in week 12."
 ],
 "fixed": [
  "RViz has a setting called Fixed Frame: what it treats as standing still.",
  "Choose the body, and you see the wheels turning.",
  "Choose a wheel, and the whole car turns around that wheel.",
  "Both are right. They are just seen from different places."
 ],
 "nomap": [
  "What if you choose a frame that nobody publishes?",
  "map, for example: it does not exist yet.",
  "All the parts turn white, and red text appears on the left.",
  "When everything is white, check the Fixed Frame first."
 ],
 "root": [
  "There is one more case: nothing shows up at all.",
  "That is when to go back to the terminal.",
  "It says that it found two roots.",
  "It turns out that somebody forgot to attach the lidar to the body.",
  "One part is not joined, and the whole sheet cannot be used.",
  "You can check it beforehand with check_urdf."
 ],
 "next": [
  "The TurtleBot3 in week 12 has a sheet too.",
  "It has more parts, but you read it the same way.",
  "There, the simulator reports the angles.",
  "In week 13, the map will join this tree too."
 ],
 "wrap": [
  "Let's sum up.",
  "A link is a part, and a joint is how parts are joined.",
  "Lengths are in metres, angles in radians.",
  "For anything that moves, somebody has to keep reporting the angle.",
  "Only the wheels are white? See whether anybody is reporting the angles.",
  "Everything is white? Check the Fixed Frame.",
  "Nothing at all? Look at the terminal."
 ],
 "final1": [
  "Chapter practice.",
  "First think: is it written in the sheet, or does somebody have to report it?"
 ],
 "finish": [
  "Well done, that is the end of this chapter.",
  "There is no homework this week. In class, open RViz and take a look at your robot."
 ]
};
