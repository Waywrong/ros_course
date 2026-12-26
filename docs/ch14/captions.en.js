window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "The car has arrived somewhere it has never been.",
  "There is no map here. It does not know where the walls are, or where it is itself.",
  "If it is to drive to a destination on its own, a map has to be drawn first."
 ],
 "scan": [
  "There is a lidar on its head.",
  "It turns once around and measures the distance in 360 directions.",
  "Wherever the light hits something, we get a point.",
  "These points are the walls and the pillars.",
  "It can only measure up to 3.5 metres, and it cannot see behind the pillars."
 ],
 "stitch": [
  "So it has to look while it drives.",
  "Drive a little way, make a turn, and scan again.",
  "Now the points of the two scans have to be put together.",
  "Lay one straight on top of the other, and the walls do not match.",
  "First you need to know how far the car has driven and how many degrees it has turned."
 ],
 "wheels": [
  "The simplest way is to watch the wheels.",
  "Count how many times a wheel has turned, and you know how far the car has gone.",
  "If the left and right wheels turn by different amounts, the car has made a turn.",
  "This method is called odometry.",
  "It is like walking with your eyes shut and counting your steps."
 ],
 "slip": [
  "The trouble is that wheels slip.",
  "The odometry cannot tell. It just keeps counting.",
  "We skewed the odometry on purpose: it counts every turn as one tenth more than it really is.",
  "Draw the whole map from the positions it gives, and the walls pile up in crooked layers and the pillars fall apart."
 ],
 "q1": [
  "Quick check.",
  "The car turns left. It really turns 90 degrees, but the odometry says 99 degrees.",
  "If we go on drawing by the odometry, what happens to the next wall?"
 ],
 "match": [
  "It comes out 9 degrees off and lies across the old wall, in two layers.",
  "Now it is time to open your eyes.",
  "Take the scan just made and lay it on the map drawn so far.",
  "Shift it and turn it until the points line up with the walls.",
  "Once they line up, you know where the car really is, and you can draw the new wall."
 ],
 "slam": [
  "You see, these two things need each other.",
  "You need a map to know where you are.",
  "You need to know where you are to draw the map.",
  "So after every short stretch, first correct the position, then draw a little more.",
  "Finding your place and building the map at the same time: this is called SLAM."
 ],
 "same": [
  "This is the skewed data drawn with the wheels only.",
  "Give the same data to slam_toolbox, and it comes out like this.",
  "The walls are single lines, and all nine pillars are there."
 ],
 "q2": [
  "Quick check.",
  "The last chapter said that ropes join the coordinate frames into a tree.",
  "This is the one the odometry publishes, and it is already off.",
  "slam_toolbox has to make a correction. Which rope will it change?"
 ],
 "fix": [
  "The top one, from map to odom.",
  "The one below is still published by the odometry itself, because a frame can have only one parent.",
  "So the correction is written on the one above.",
  "In the end the odometry has turned about 63 degrees too far, and this one turns back by almost the same amount.",
  "Join the two together, and the position is right."
 ],
 "grid": [
  "The map is like a sheet of squared paper, where one cell is 5 centimetres wide.",
  "A laser beam goes out. The cells it passes through are empty, and are marked 0.",
  "The cell where it stops has something in it, and is marked 100.",
  "Cells the light never reached, such as those outside the walls, are unknown, and are marked -1."
 ],
 "run": [
  "Try it yourself.",
  "In the first terminal, start slam_toolbox and RViz.",
  "In the second, play the course's bag with --clock added at the end, so that everyone uses the time in the bag.",
  "In the third, watch the size of the map.",
  "The map is updated every 5 seconds, and there are fewer and fewer unknown cells."
 ],
 "again": [
  "What happens if you play the same bag again?",
  "The map does not change at all.",
  "Time has jumped back. slam_toolbox has already seen the last second, and does not take older data.",
  "Messages like these keep coming up on the screen.",
  "To draw a new map, close slam_toolbox, start it again, and then play the bag."
 ],
 "lost": [
  "If no map ever appears, check whether the bag holds the relations between the frames.",
  "It needs /tf, and it needs /tf_static too.",
  "If one is missing, the rope is broken.",
  "Without knowing where the lidar is, slam_toolbox can only throw the scans away, one after another.",
  "With both of them there, the map appears."
 ],
 "save": [
  "When the bag has finished, do not close anything yet.",
  "The map is still inside slam_toolbox. Close it, and the map is gone.",
  "This command saves it as two files.",
  "One is the picture. The other describes it: how big a cell is, and where the bottom left corner is.",
  "In week 14, the car will use this map to drive by itself."
 ],
 "wrap": [
  "Let's sum up.",
  "With the wheels only, the car drifts further and further off.",
  "SLAM matches the laser against the walls and puts the position right.",
  "The correction goes into map to odom.",
  "The map is a sheet of squared paper: empty, occupied and unknown cells.",
  "Before you play the same bag again, restart slam_toolbox."
 ],
 "final1": [
  "Chapter practice.",
  "First think about where the laser can reach."
 ],
 "finish": [
  "Well done, that is the end of this chapter.",
  "This week there is homework 5: follow the slides and build a map from the course's bag."
 ]
};
