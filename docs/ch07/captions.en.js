window.CAPTIONS = window.CAPTIONS || {};
window.CAPTIONS.en = {
 "open": [
  "In the last chapter, both nodes were on the same computer.",
  "This week you practise in pairs: your computer runs talker, your classmate's runs listener.",
  "The two computers know nothing about each other. How do they find each other?",
  "And if nothing arrives, where do you start looking?"
 ],
 "discover": [
  "In ROS 1 you first started a roscore, and everyone checked in there.",
  "ROS 2 has no such centre.",
  "Each program, as it starts, calls out on the network by multicast: I'm here, and these are my topics.",
  "Programs that hear it connect to it directly.",
  "This is called discovery, and DDS underneath does it.",
  "So on your classmate's computer, ros2 node list shows the talker on yours."
 ],
 "domain": [
  "But in a classroom where everyone is calling out, won't it all get mixed up?",
  "That's why every program has a channel number, called ROS_DOMAIN_ID, like a walkie-talkie channel.",
  "Set both to thirty-seven, and they hear each other.",
  "One on thirty-seven and one on thirty-eight are on different channels: listener receives nothing, and there is no error message at all."
 ],
 "zero": [
  "And if it isn't set?",
  "ROS_DOMAIN_ID is empty, which means zero.",
  "If nobody in the class sets it, everyone is on channel zero.",
  "Your classmate's listener receives your talker too, and ros2 node list shows several listeners with the same name.",
  "So in this course everyone has their own number, already set by the week-one environment checklist."
 ],
 "q1": [
  "Quick check.",
  "Computer A is set to thirty-seven and computer B to thirty-eight. What happens to B's listener?"
 ],
 "range": [
  "Another setting decides how far to look: ROS_AUTOMATIC_DISCOVERY_RANGE.",
  "Unset, it is subnet: it finds other computers on the same network segment.",
  "Set to LOCALHOST, it looks only on this computer: things on the same computer still arrive, other computers' don't.",
  "When you practise alone and don't want to be disturbed, you can set it this way."
 ],
 "vm": [
  "Then there is the virtual machine's network.",
  "With VMware's default NAT, the virtual machine hides behind its own computer, and other computers can't find it.",
  "Switch to bridged, and the virtual machine joins the classroom network directly.",
  "Only when the two can ping each other are they really connected."
 ],
 "multicast": [
  "Some networks, like some school Wi-Fi, block multicast.",
  "Then the call never gets through: same number, network working, and still nothing arrives.",
  "The fix is to tell it where the other one is: put the other computer's IP in ROS_STATIC_PEERS.",
  "Then it doesn't wait for a call; it connects directly, and listener receives."
 ],
 "q2": [
  "Quick check.",
  "Same number, the two can ping each other, both on subnet, and still nothing arrives.",
  "What do you do next?"
 ],
 "wrap": [
  "To sum up: when nothing arrives, check in this order.",
  "One: is ROS_DOMAIN_ID the same on both?",
  "Two: has anyone set LOCALHOST?",
  "Three: are the virtual machines bridged?",
  "Can the two ping each other?",
  "Four: does the network block multicast?",
  "Then set ROS_STATIC_PEERS."
 ],
 "final1": [
  "Chapter practice.",
  "Think about which terminal each setting takes effect in."
 ],
 "finish": [
  "Well done: that's the end of week five's two chapters.",
  "Next week we learn service, a way to communicate by question and answer."
 ]
};
