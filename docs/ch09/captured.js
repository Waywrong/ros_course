// Generated: do not edit. Terminal output captured in a ros:jazzy container from the course's example
// (src/w07_parameter) and turtlesim, and the course's files, copied verbatim (the capture's `timeout` wrapper
// dropped from the command lines). SHOTS: the turtlesim window's background, read from its screenshots.
'use strict';
const CAPTURED = {
 "runDefault": [
  "$ ros2 run w07_parameter my_node04",
  "[INFO] [1797970300.472960966] [my_node04]: my_node04: hi :0 @3.00 sec",
  "[INFO] [1797970303.452782494] [my_node04]: my_node04: hi :1 @3.00 sec",
  "[INFO] [1797970306.452830345] [my_node04]: my_node04: hi :2 @3.00 sec"
 ],
 "runP1": [
  "$ ros2 run w07_parameter my_node04 --ros-args -p period:=1",
  "[INFO] [1797970309.169468795] [my_node04]: my_node04: hi :0 @1.00 sec",
  "[INFO] [1797970310.149514389] [my_node04]: my_node04: hi :1 @1.00 sec",
  "[INFO] [1797970311.149822431] [my_node04]: my_node04: hi :2 @1.00 sec",
  "[INFO] [1797970312.149472288] [my_node04]: my_node04: hi :3 @1.00 sec",
  "[INFO] [1797970313.149157477] [my_node04]: my_node04: hi :4 @1.00 sec"
 ],
 "getP1": [
  "$ ros2 param get /my_node04 period",
  "Integer value is: 1"
 ],
 "runAgain": [
  "$ ros2 run w07_parameter my_node04",
  "[INFO] [1797970327.152852019] [my_node04]: my_node04: hi :0 @3.00 sec",
  "[INFO] [1797970330.126839137] [my_node04]: my_node04: hi :1 @3.00 sec",
  "[INFO] [1797970333.126271250] [my_node04]: my_node04: hi :2 @3.00 sec"
 ],
 "runLive": [
  "$ ros2 run w07_parameter my_node04",
  "[INFO] [1797970337.821034185] [my_node04]: my_node04: hi :0 @3.00 sec",
  "[INFO] [1797970340.794149101] [my_node04]: my_node04: hi :1 @3.00 sec",
  "[INFO] [1797970343.792404791] [my_node04]: my_node04: hi :2 @3.00 sec",
  "[INFO] [1797970346.792847412] [my_node04]: my_node04: hi :3 @3.00 sec",
  "[INFO] [1797970349.297959240] [my_node04]: my_node04: hi :4 @0.50 sec",
  "[INFO] [1797970349.798062585] [my_node04]: my_node04: hi :5 @0.50 sec",
  "[INFO] [1797970350.297924015] [my_node04]: my_node04: hi :6 @0.50 sec",
  "[INFO] [1797970350.797744058] [my_node04]: my_node04: hi :7 @0.50 sec",
  "[INFO] [1797970351.298191373] [my_node04]: my_node04: hi :8 @0.50 sec",
  "[INFO] [1797970351.797526777] [my_node04]: my_node04: hi :9 @0.50 sec",
  "[INFO] [1797970352.297591784] [my_node04]: my_node04: hi :10 @0.50 sec",
  "[INFO] [1797970352.798129202] [my_node04]: my_node04: hi :11 @0.50 sec",
  "[INFO] [1797970353.297577551] [my_node04]: my_node04: hi :12 @0.50 sec",
  "[INFO] [1797970353.797484153] [my_node04]: my_node04: hi :13 @0.50 sec",
  "[INFO] [1797970354.297744362] [my_node04]: my_node04: hi :14 @0.50 sec",
  "[INFO] [1797970354.797622503] [my_node04]: my_node04: hi :15 @0.50 sec",
  "[INFO] [1797970355.297744299] [my_node04]: my_node04: hi :16 @0.50 sec",
  "[INFO] [1797970355.797849364] [my_node04]: my_node04: hi :17 @0.50 sec",
  "[INFO] [1797970356.298966762] [my_node04]: my_node04: hi :18 @0.50 sec",
  "[INFO] [1797970356.797489169] [my_node04]: my_node04: hi :19 @0.50 sec",
  "[INFO] [1797970357.297368407] [my_node04]: my_node04: hi :20 @0.50 sec",
  "[INFO] [1797970357.799487167] [my_node04]: my_node04: hi :21 @0.50 sec",
  "[INFO] [1797970358.297847147] [my_node04]: my_node04: hi :22 @0.50 sec",
  "[INFO] [1797970358.797742870] [my_node04]: my_node04: hi :23 @0.50 sec",
  "[INFO] [1797970359.297490389] [my_node04]: my_node04: hi :24 @0.50 sec",
  "[INFO] [1797970359.797846610] [my_node04]: my_node04: hi :25 @0.50 sec",
  "[INFO] [1797970360.297715379] [my_node04]: my_node04: hi :26 @0.50 sec",
  "[INFO] [1797970360.797306683] [my_node04]: my_node04: hi :27 @0.50 sec",
  "[INFO] [1797970361.297739224] [my_node04]: my_node04: hi :28 @0.50 sec",
  "[INFO] [1797970361.798189854] [my_node04]: my_node04: hi :29 @0.50 sec",
  "[INFO] [1797970362.297673096] [my_node04]: my_node04: hi :30 @0.50 sec",
  "[INFO] [1797970362.797553719] [my_node04]: my_node04: hi :31 @0.50 sec",
  "[INFO] [1797970363.297843080] [my_node04]: my_node04: hi :32 @0.50 sec",
  "[INFO] [1797970363.797304766] [my_node04]: my_node04: hi :33 @0.50 sec",
  "[INFO] [1797970364.297693217] [my_node04]: my_node04: hi :34 @0.50 sec",
  "[INFO] [1797970364.797730684] [my_node04]: my_node04: hi :35 @0.50 sec",
  "[INFO] [1797970365.297474979] [my_node04]: my_node04: hi :36 @0.50 sec",
  "[INFO] [1797970365.797639802] [my_node04]: my_node04: hi :37 @0.50 sec",
  "[INFO] [1797970366.297633619] [my_node04]: my_node04: hi :38 @0.50 sec",
  "[INFO] [1797970366.798439491] [my_node04]: my_node04: hi :39 @0.50 sec",
  "[INFO] [1797970367.297648122] [my_node04]: my_node04: hi :40 @0.50 sec",
  "[INFO] [1797970367.797512573] [my_node04]: my_node04: hi :41 @0.50 sec",
  "[INFO] [1797970368.297359968] [my_node04]: my_node04: hi :42 @0.50 sec",
  "[INFO] [1797970368.797672530] [my_node04]: my_node04: hi :43 @0.50 sec",
  "[INFO] [1797970369.297481541] [my_node04]: my_node04: hi :44 @0.50 sec",
  "[INFO] [1797970369.797584415] [my_node04]: my_node04: hi :45 @0.50 sec",
  "[INFO] [1797970370.297666852] [my_node04]: my_node04: hi :46 @0.50 sec",
  "[INFO] [1797970370.797504699] [my_node04]: my_node04: hi :47 @0.50 sec",
  "[INFO] [1797970371.297428951] [my_node04]: my_node04: hi :48 @0.50 sec",
  "[INFO] [1797970371.797598835] [my_node04]: my_node04: hi :49 @0.50 sec",
  "[INFO] [1797970372.297310158] [my_node04]: my_node04: hi :50 @0.50 sec",
  "[INFO] [1797970372.797544746] [my_node04]: my_node04: hi :51 @0.50 sec",
  "[INFO] [1797970373.297397937] [my_node04]: my_node04: hi :52 @0.50 sec",
  "[INFO] [1797970373.797377561] [my_node04]: my_node04: hi :53 @0.50 sec",
  "[INFO] [1797970374.297721534] [my_node04]: my_node04: hi :54 @0.50 sec",
  "[INFO] [1797970374.797770692] [my_node04]: my_node04: hi :55 @0.50 sec",
  "[INFO] [1797970375.297663999] [my_node04]: my_node04: hi :56 @0.50 sec"
 ],
 "paramList": [
  "$ ros2 param list /my_node04",
  "  period",
  "  start_type_description_service",
  "  use_sim_time"
 ],
 "paramGet": [
  "$ ros2 param get /my_node04 period",
  "Double value is: 3.0"
 ],
 "paramSet": [
  "$ ros2 param set /my_node04 period 0.5",
  "Set parameter successful"
 ],
 "setNeg": [
  "$ ros2 param set /my_node04 period -1",
  "Setting parameter failed: period must be a number > 0"
 ],
 "getAfter": [
  "$ ros2 param get /my_node04 period",
  "Double value is: 0.5"
 ],
 "liveTimes": [
  "set 1797970347.683736182",
  "set_done 1797970348.973182633",
  "neg 1797970352.977866361",
  "neg_done 1797970356.718238137",
  "stop 1797970375.696137514"
 ],
 "getA0": [
  "$ ros2 param get /robot_a period",
  "Double value is: 3.0"
 ],
 "getB0": [
  "$ ros2 param get /robot_b period",
  "Double value is: 3.0"
 ],
 "setA": [
  "$ ros2 param set /robot_a period 0.5",
  "Set parameter successful"
 ],
 "getA": [
  "$ ros2 param get /robot_a period",
  "Double value is: 0.5"
 ],
 "getB": [
  "$ ros2 param get /robot_b period",
  "Double value is: 3.0"
 ],
 "getAClosed": [
  "$ ros2 param get /robot_a period",
  "Node not found"
 ],
 "getAAgain": [
  "$ ros2 param get /robot_a period",
  "Double value is: 3.0"
 ],
 "myParams": [
  "$ cat ~/my_params.yaml",
  "# W07：給 my_node04 用的參數檔。第一層是 node 名稱。",
  "my_node04:",
  "  ros__parameters:",
  "    period: 0.8"
 ],
 "runFile": [
  "$ ros2 run w07_parameter my_node04 --ros-args --params-file ~/my_params.yaml",
  "[INFO] [1797970415.706421873] [my_node04]: my_node04: hi :0 @0.80 sec",
  "[INFO] [1797970416.484947940] [my_node04]: my_node04: hi :1 @0.80 sec",
  "[INFO] [1797970417.284875012] [my_node04]: my_node04: hi :2 @0.80 sec",
  "[INFO] [1797970418.085008854] [my_node04]: my_node04: hi :3 @0.80 sec",
  "[INFO] [1797970418.884950723] [my_node04]: my_node04: hi :4 @0.80 sec"
 ],
 "runFileP": [
  "$ ros2 run w07_parameter my_node04 --ros-args --params-file ~/my_params.yaml -p period:=0.4",
  "[INFO] [1797970420.475165671] [my_node04]: my_node04: hi :0 @0.40 sec",
  "[INFO] [1797970420.855919097] [my_node04]: my_node04: hi :1 @0.40 sec",
  "[INFO] [1797970421.252741663] [my_node04]: my_node04: hi :2 @0.40 sec",
  "[INFO] [1797970421.652653070] [my_node04]: my_node04: hi :3 @0.40 sec",
  "[INFO] [1797970422.052661433] [my_node04]: my_node04: hi :4 @0.40 sec",
  "[INFO] [1797970422.452942062] [my_node04]: my_node04: hi :5 @0.40 sec",
  "[INFO] [1797970422.852580171] [my_node04]: my_node04: hi :6 @0.40 sec",
  "[INFO] [1797970423.252787305] [my_node04]: my_node04: hi :7 @0.40 sec"
 ],
 "runPFile": [
  "$ ros2 run w07_parameter my_node04 --ros-args -p period:=0.4 --params-file ~/my_params.yaml",
  "[INFO] [1797970425.228676790] [my_node04]: my_node04: hi :0 @0.80 sec",
  "[INFO] [1797970426.002252707] [my_node04]: my_node04: hi :1 @0.80 sec",
  "[INFO] [1797970426.802400231] [my_node04]: my_node04: hi :2 @0.80 sec",
  "[INFO] [1797970427.602296460] [my_node04]: my_node04: hi :3 @0.80 sec",
  "[INFO] [1797970428.402520747] [my_node04]: my_node04: hi :4 @0.80 sec"
 ],
 "runFileEdited": [
  "$ ros2 run w07_parameter my_node04 --ros-args --params-file ~/my_params.yaml",
  "[INFO] [1797970438.187192691] [my_node04]: my_node04: hi :0 @0.80 sec",
  "[INFO] [1797970438.960470648] [my_node04]: my_node04: hi :1 @0.80 sec",
  "[INFO] [1797970439.760085701] [my_node04]: my_node04: hi :2 @0.80 sec",
  "[INFO] [1797970440.560604789] [my_node04]: my_node04: hi :3 @0.80 sec",
  "[INFO] [1797970441.360373746] [my_node04]: my_node04: hi :4 @0.80 sec",
  "[INFO] [1797970442.160079405] [my_node04]: my_node04: hi :5 @0.80 sec",
  "[INFO] [1797970442.960149258] [my_node04]: my_node04: hi :6 @0.80 sec",
  "[INFO] [1797970443.760508028] [my_node04]: my_node04: hi :7 @0.80 sec",
  "[INFO] [1797970444.560316558] [my_node04]: my_node04: hi :8 @0.80 sec",
  "[INFO] [1797970445.360608040] [my_node04]: my_node04: hi :9 @0.80 sec",
  "[INFO] [1797970446.160259750] [my_node04]: my_node04: hi :10 @0.80 sec",
  "[INFO] [1797970446.960285385] [my_node04]: my_node04: hi :11 @0.80 sec"
 ],
 "getFileEdited": [
  "$ ros2 param get /my_node04 period",
  "Double value is: 0.8"
 ],
 "myParamsEdited": [
  "$ cat ~/my_params.yaml",
  "# W07：給 my_node04 用的參數檔。第一層是 node 名稱。",
  "my_node04:",
  "  ros__parameters:",
  "    period: 2.0"
 ],
 "runFileWrongName": [
  "$ ros2 run w07_parameter my_node04 --ros-args --params-file ~/wrong_name.yaml",
  "[INFO] [1797970432.616541600] [my_node04]: my_node04: hi :0 @3.00 sec",
  "[INFO] [1797970435.589463592] [my_node04]: my_node04: hi :1 @3.00 sec"
 ],
 "runBad": [
  "$ ros2 run w07_parameter my_node04 --ros-args -p period:=-1",
  "[ERROR] [1797970449.681815249] [my_node04]: period=-1 不合理，改用預設值 3.0",
  "[INFO] [1797970452.683751524] [my_node04]: my_node04: hi :0 @3.00 sec",
  "[INFO] [1797970455.683396905] [my_node04]: my_node04: hi :1 @3.00 sec",
  "[INFO] [1797970458.683212046] [my_node04]: my_node04: hi :2 @3.00 sec"
 ],
 "getBad": [
  "$ ros2 param get /my_node04 period",
  "Double value is: 3.0"
 ],
 "tsList": [
  "$ ros2 param list /turtlesim",
  "  background_b",
  "  background_g",
  "  background_r",
  "  holonomic",
  "  qos_overrides./parameter_events.publisher.depth",
  "  qos_overrides./parameter_events.publisher.durability",
  "  qos_overrides./parameter_events.publisher.history",
  "  qos_overrides./parameter_events.publisher.reliability",
  "  start_type_description_service",
  "  use_sim_time"
 ],
 "tsDump": [
  "$ ros2 param dump /turtlesim",
  "/turtlesim:",
  "  ros__parameters:",
  "    background_b: 255",
  "    background_g: 86",
  "    background_r: 69",
  "    holonomic: false",
  "    qos_overrides:",
  "      /parameter_events:",
  "        publisher:",
  "          depth: 1000",
  "          durability: volatile",
  "          history: keep_last",
  "          reliability: reliable",
  "    start_type_description_service: true",
  "    use_sim_time: false"
 ],
 "tsDescribe": [
  "$ ros2 param describe /turtlesim background_r",
  "Parameter name: background_r",
  "  Type: integer",
  "  Description: Red channel of the background color",
  "  Constraints:",
  "    Min value: 0",
  "    Max value: 255",
  "    Step: 1"
 ],
 "tsGetR": [
  "$ ros2 param get /turtlesim background_r",
  "Integer value is: 69"
 ],
 "tsGetG": [
  "$ ros2 param get /turtlesim background_g",
  "Integer value is: 86"
 ],
 "tsGetB": [
  "$ ros2 param get /turtlesim background_b",
  "Integer value is: 255"
 ],
 "tsServices": [
  "$ ros2 service list",
  "/clear",
  "/kill",
  "/reset",
  "/spawn",
  "/turtle1/set_pen",
  "/turtle1/teleport_absolute",
  "/turtle1/teleport_relative",
  "/turtlesim/describe_parameters",
  "/turtlesim/get_parameter_types",
  "/turtlesim/get_parameters",
  "/turtlesim/get_type_description",
  "/turtlesim/list_parameters",
  "/turtlesim/set_parameters",
  "/turtlesim/set_parameters_atomically"
 ],
 "tsPose": [
  "$ ros2 topic echo /turtle1/pose --once",
  "x: 5.544444561004639",
  "y: 5.544444561004639",
  "theta: 0.0",
  "linear_velocity: 0.0",
  "angular_velocity: 0.0",
  "---"
 ],
 "tsSet": [
  "$ ros2 param set /turtlesim background_r 255",
  "Set parameter successful"
 ],
 "tsSetRange": [
  "$ ros2 param set /turtlesim background_r 300",
  "Setting parameter failed: Parameter {background_r} doesn't comply with integer range."
 ],
 "tsSetDouble": [
  "$ ros2 param set /turtlesim background_r 150.0",
  "Setting parameter failed: Wrong parameter type, parameter {background_r} is of type {integer}, setting it to {double} is not allowed."
 ],
 "tsSetTypo": [
  "$ ros2 param set /turtlesim backgroud_r 150",
  "Setting parameter failed: parameter 'backgroud_r' cannot be set because it was not declared"
 ],
 "tsGetRAfter": [
  "$ ros2 param get /turtlesim background_r",
  "Integer value is: 255"
 ],
 "tsGreen": [
  "$ cat green.yaml",
  "/turtlesim:",
  "  ros__parameters:",
  "    background_r: 40",
  "    background_g: 160",
  "    background_b: 80"
 ],
 "tsRunGreen": [
  "$ ros2 run turtlesim turtlesim_node --ros-args --params-file green.yaml",
  "[INFO] [1797970514.696109563] [turtlesim]: Starting turtlesim with node name /turtlesim",
  "[INFO] [1797970514.703598216] [turtlesim]: Spawning turtle [turtle1] at x=[5.544445], y=[5.544445], theta=[0.000000]",
  "[INFO] [1797970524.244031134] [rclcpp]: signal_handler(SIGINT/SIGTERM)"
 ],
 "tsGetGGreen": [
  "$ ros2 param get /turtlesim background_g",
  "Integer value is: 160"
 ],
 "tsWrong": [
  "$ cat wrong_name.yaml",
  "/turtle_sim:",
  "  ros__parameters:",
  "    background_r: 40",
  "    background_g: 160",
  "    background_b: 80"
 ],
 "tsRunWrong": [
  "$ ros2 run turtlesim turtlesim_node --ros-args --params-file wrong_name.yaml",
  "[INFO] [1797970526.663738354] [turtlesim]: Starting turtlesim with node name /turtlesim",
  "[INFO] [1797970526.672810232] [turtlesim]: Spawning turtle [turtle1] at x=[5.544445], y=[5.544445], theta=[0.000000]",
  "[INFO] [1797970533.619171927] [rclcpp]: signal_handler(SIGINT/SIGTERM)"
 ],
 "tsGetGWrong": [
  "$ ros2 param get /turtlesim background_g",
  "Integer value is: 86"
 ],
 "tsRunFloat": [
  "$ ros2 run turtlesim turtlesim_node --ros-args --params-file float.yaml",
  "terminate called after throwing an instance of 'rclcpp::exceptions::InvalidParameterTypeException'",
  "  what():  parameter 'background_g' has invalid type: Wrong parameter type, parameter {background_g} is of type {integer}, setting it to {double} is not allowed.",
  "[ros2run]: Aborted"
 ],
 "tsRunOneUnderscore": [
  "$ ros2 run turtlesim turtlesim_node --ros-args --params-file one_underscore.yaml",
  "[ERROR] [1797970536.521062699] [rcl]: Failed to parse global arguments",
  "terminate called after throwing an instance of 'rclcpp::exceptions::RCLInvalidROSArgsError'",
  "  what():  failed to initialize rcl: Couldn't parse params file: '--params-file one_underscore.yaml'. Error: Cannot have a value before ros__parameters at line 3, at ./src/parse.c:800, at ./src/rcl/arguments.c:415",
  "[ros2run]: Aborted"
 ]
};
const SHOTS = {"start": [69, 86, 255], "r255": [255, 86, 255], "refused": [255, 86, 255], "green": [40, 160, 80], "wrong": [69, 86, 255]};
const CODE = {
 "my_node04": [
  "\"\"\"W07 parameter：用參數 period 控制多久印一次。",
  "",
  "ROS 1 的參數放在全域的 parameter server（n.getParam(\"/para_Period\")）；",
  "ROS 2 的參數「屬於某個 node」，要先 declare 才能用。",
  "",
  "試試看：",
  "  ros2 run w07_parameter my_node04                                # 預設 3 秒",
  "  ros2 run w07_parameter my_node04 --ros-args -p period:=1        # 啟動時指定（整數、小數都可以）",
  "  ros2 param list /my_node04",
  "  ros2 param describe /my_node04 period",
  "  ros2 param set /my_node04 period 0.5                            # 執行中修改，馬上生效",
  "  ros2 param set /my_node04 period -1                             # 不合理的值會被拒絕",
  "  ros2 launch w07_parameter my_node04.launch.py                   # 從 YAML 檔讀",
  "對照 ROS 1 版 my_work04/src/myNode04.cpp。",
  "\"\"\"",
  "import rclpy",
  "from rclpy.executors import ExternalShutdownException",
  "from rclpy.node import Node",
  "from rclpy.parameter import Parameter",
  "from rcl_interfaces.msg import ParameterDescriptor, SetParametersResult",
  "",
  "DEFAULT_PERIOD = 3.0",
  "",
  "",
  "def valid_period(value):",
  "    \"\"\"period 必須是數字（整數或小數）而且 > 0。\"\"\"",
  "    return isinstance(value, (int, float)) and not isinstance(value, bool) and value > 0",
  "",
  "",
  "class MyNode04(Node):",
  "    def __init__(self):",
  "        super().__init__('my_node04')",
  "        # 宣告參數與預設值。dynamic_typing=True：學生打 period:=1（整數）或 1.0（小數）都接受，",
  "        # 否則 ROS 2 會因為「預設值是小數、輸入是整數」而拒絕",
  "        self.declare_parameter('period', DEFAULT_PERIOD, ParameterDescriptor(",
  "            description='每隔幾秒印一次（必須 > 0）', dynamic_typing=True))",
  "        period = self.get_parameter('period').value",
  "        if not valid_period(period):",
  "            self.get_logger().error(f'period={period!r} 不合理，改用預設值 {DEFAULT_PERIOD}')",
  "            period = DEFAULT_PERIOD",
  "            # 參數本身也改回預設值，ros2 param get 看到的才會和實際一樣",
  "            self.set_parameters([Parameter('period', value=DEFAULT_PERIOD)])",
  "        self.period = float(period)",
  "        self.count = 0",
  "        self.timer = self.create_timer(self.period, self.on_timer)",
  "        # 參數被 ros2 param set 修改時分兩步：",
  "        # 1. on_set：先檢查，不合理就拒絕（這時值還沒改）",
  "        # 2. post_set：值已經改好，才去換 timer",
  "        self.add_on_set_parameters_callback(self.check_params)",
  "        self.add_post_set_parameters_callback(self.apply_params)",
  "",
  "    def on_timer(self):",
  "        self.get_logger().info(f'my_node04: hi :{self.count} @{self.period:4.2f} sec')",
  "        self.count += 1",
  "",
  "    def check_params(self, params):",
  "        for p in params:",
  "            if p.name == 'period' and not valid_period(p.value):",
  "                return SetParametersResult(successful=False, reason='period must be a number > 0')",
  "        return SetParametersResult(successful=True)",
  "",
  "    def apply_params(self, params):",
  "        for p in params:",
  "            if p.name == 'period':",
  "                self.period = float(p.value)",
  "                self.destroy_timer(self.timer)  # 把舊的 timer 拿掉，換一個新週期的",
  "                self.timer = self.create_timer(self.period, self.on_timer)",
  "",
  "",
  "def main():",
  "    try:",
  "        rclpy.init()",
  "        node = MyNode04()",
  "        rclpy.spin(node)",
  "        node.destroy_node()",
  "    except (KeyboardInterrupt, ExternalShutdownException):",
  "        pass  # Ctrl-C 或系統關閉時正常結束，不印錯誤訊息",
  "    finally:",
  "        rclpy.try_shutdown()  # 放在 finally：不管怎麼離開都會關閉 ROS",
  "",
  "",
  "if __name__ == '__main__':",
  "    main()"
 ],
 "params": [
  "# W07：給 my_node04 用的參數檔。第一層是 node 名稱。",
  "my_node04:",
  "  ros__parameters:",
  "    period: 1.5"
 ]
};
