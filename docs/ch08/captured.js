// Generated: do not edit. Terminal output captured in a ros:jazzy container from the course's examples
// (src/w06_service) and turtlesim, and the course's files, copied verbatim (the capture's `timeout` wrapper
// dropped from the command lines).
'use strict';
const CAPTURED = {
 "interfaceShow": [
  "$ ros2 interface show course_interfaces/srv/SrvTutorial",
  "int64 a",
  "int64 b",
  "---",
  "int64 result"
 ],
 "server": [
  "$ ros2 run w06_service add_server",
  "[INFO] [1796113493.329466674] [service_server]: ready srv server!",
  "[INFO] [1796113503.039479243] [service_server]: request: a=2, b=3 -> result=5",
  "[INFO] [1796113504.180927551] [service_server]: request: a=2, b=0 -> result=2",
  "[INFO] [1796113505.577606439] [service_server]: request: a=2, b=3 -> result=5",
  "[INFO] [1796113509.132632830] [service_server]: request: a=10, b=20 -> result=30",
  "[INFO] [1796113510.373740980] [service_server]: request: a=7, b=8 -> result=15",
  "[INFO] [1796113511.916357186] [service_server]: request: a=100, b=1 -> result=101",
  "[INFO] [1796113514.015032930] [service_server]: request: a=2, b=3 -> result=5"
 ],
 "serverLate": [
  "$ ros2 run w06_service add_server",
  "[INFO] [1796113481.118180050] [service_server]: ready srv server!",
  "[INFO] [1796113481.319571662] [service_server]: request: a=4, b=5 -> result=9"
 ],
 "serviceList": [
  "$ ros2 service list",
  "/ros_tutorial_srv",
  "/service_server/describe_parameters",
  "/service_server/get_parameter_types",
  "/service_server/get_parameters",
  "/service_server/get_type_description",
  "/service_server/list_parameters",
  "/service_server/set_parameters",
  "/service_server/set_parameters_atomically"
 ],
 "serviceListT": [
  "$ ros2 service list -t",
  "/ros_tutorial_srv [course_interfaces/srv/SrvTutorial]",
  "/service_server/describe_parameters [rcl_interfaces/srv/DescribeParameters]",
  "/service_server/get_parameter_types [rcl_interfaces/srv/GetParameterTypes]",
  "/service_server/get_parameters [rcl_interfaces/srv/GetParameters]",
  "/service_server/get_type_description [type_description_interfaces/srv/GetTypeDescription]",
  "/service_server/list_parameters [rcl_interfaces/srv/ListParameters]",
  "/service_server/set_parameters [rcl_interfaces/srv/SetParameters]",
  "/service_server/set_parameters_atomically [rcl_interfaces/srv/SetParametersAtomically]"
 ],
 "serviceListEmpty": [
  "$ ros2 service list"
 ],
 "serviceType": [
  "$ ros2 service type /ros_tutorial_srv",
  "course_interfaces/srv/SrvTutorial"
 ],
 "serviceInfo": [
  "$ ros2 service info /ros_tutorial_srv",
  "Type: course_interfaces/srv/SrvTutorial",
  "Clients count: 0",
  "Services count: 1"
 ],
 "topicListServer": [
  "$ ros2 topic list",
  "/parameter_events",
  "/rosout"
 ],
 "serviceCall": [
  "$ ros2 service call /ros_tutorial_srv course_interfaces/srv/SrvTutorial \"{a: 2, b: 3}\"",
  "waiting for service to become available...",
  "requester: making request: course_interfaces.srv.SrvTutorial_Request(a=2, b=3)",
  "",
  "response:",
  "course_interfaces.srv.SrvTutorial_Response(result=5)"
 ],
 "serviceCallOnlyA": [
  "$ ros2 service call /ros_tutorial_srv course_interfaces/srv/SrvTutorial \"{a: 2}\"",
  "waiting for service to become available...",
  "requester: making request: course_interfaces.srv.SrvTutorial_Request(a=2, b=0)",
  "",
  "response:",
  "course_interfaces.srv.SrvTutorial_Response(result=2)"
 ],
 "client23": [
  "$ ros2 run w06_service add_client 2 3",
  "[INFO] [1796113505.607550068] [service_client]: result: 5"
 ],
 "client1020": [
  "$ ros2 run w06_service add_client 10 20",
  "[INFO] [1796113507.625528081] [service_client]: waiting for ros_tutorial_srv ...",
  "[INFO] [1796113508.630635436] [service_client]: waiting for ros_tutorial_srv ...",
  "[INFO] [1796113509.133875275] [service_client]: result: 30"
 ],
 "clientTwo": [
  "$ ros2 run w06_service add_client 7 8 & ros2 run w06_service add_client 100 1 & wait",
  "[INFO] [1796113510.404722997] [service_client]: result: 15",
  "[INFO] [1796113511.162727179] [service_client]: waiting for ros_tutorial_srv ...",
  "[INFO] [1796113511.978582319] [service_client]: result: 101"
 ],
 "clientOneArg": [
  "$ ros2 run w06_service add_client 2",
  "Usage: ros2 run w06_service add_client <a> <b>",
  "[ros2run]: Process exited with failure 1"
 ],
 "clientWaiting": [
  "$ ros2 run w06_service add_client 4 5",
  "[INFO] [1796113476.303281936] [service_client]: waiting for ros_tutorial_srv ...",
  "[INFO] [1796113477.305541417] [service_client]: waiting for ros_tutorial_srv ...",
  "[INFO] [1796113478.308527474] [service_client]: waiting for ros_tutorial_srv ...",
  "[INFO] [1796113479.311222852] [service_client]: waiting for ros_tutorial_srv ...",
  "[INFO] [1796113480.314896975] [service_client]: waiting for ros_tutorial_srv ...",
  "[INFO] [1796113481.320841824] [service_client]: result: 9"
 ],
 "serviceListWaiting": [
  "$ ros2 service list",
  "/ros_tutorial_srv",
  "/service_client/describe_parameters",
  "/service_client/get_parameter_types",
  "/service_client/get_parameters",
  "/service_client/get_type_description",
  "/service_client/list_parameters",
  "/service_client/set_parameters",
  "/service_client/set_parameters_atomically"
 ],
 "serviceInfoWaiting": [
  "$ ros2 service info /ros_tutorial_srv",
  "Type: course_interfaces/srv/SrvTutorial",
  "Clients count: 1",
  "Services count: 0"
 ],
 "serviceCallNoServer": [
  "$ ros2 service call /ros_tutorial_srv course_interfaces/srv/SrvTutorial \"{a: 2, b: 3}\"",
  "waiting for service to become available..."
 ],
 "serviceCallTypo": [
  "$ ros2 service call /ros_tutorial course_interfaces/srv/SrvTutorial \"{a: 2, b: 3}\"",
  "waiting for service to become available..."
 ],
 "serviceListTypo": [
  "$ ros2 service list",
  "/ros_tutorial_srv",
  "/service_server/describe_parameters",
  "/service_server/get_parameter_types",
  "/service_server/get_parameters",
  "/service_server/get_type_description",
  "/service_server/list_parameters",
  "/service_server/set_parameters",
  "/service_server/set_parameters_atomically"
 ],
 "serverForTypo": [
  "$ ros2 run w06_service add_server",
  "[INFO] [1796113517.126146849] [service_server]: ready srv server!"
 ],
 "tsNode": [
  "$ ros2 run turtlesim turtlesim_node",
  "[INFO] [1796114125.835082753] [turtlesim]: Starting turtlesim with node name /turtlesim",
  "[INFO] [1796114125.848534085] [turtlesim]: Spawning turtle [turtle1] at x=[5.544445], y=[5.544445], theta=[0.000000]",
  "[INFO] [1796114141.932747352] [turtlesim]: Spawning turtle [turtle2] at x=[2.000000], y=[2.000000], theta=[0.200000]",
  "[INFO] [1796114144.443153282] [turtlesim]: Spawning turtle [turtle3] at x=[8.000000], y=[8.000000], theta=[3.140000]",
  "[ERROR] [1796114147.700767244] [turtlesim]: A turtle named [turtle2] already exists",
  "[ERROR] [1796114162.677128722] [turtlesim]: Tried to kill turtle [turtle9], which does not exist",
  "[INFO] [1796114163.669578461] [turtlesim]: Clearing turtlesim.",
  "[INFO] [1796114166.180691909] [turtlesim]: Resetting turtlesim.",
  "[INFO] [1796114166.199951896] [turtlesim]: Spawning turtle [turtle1] at x=[5.544445], y=[5.544445], theta=[0.000000]"
 ],
 "tsServiceList": [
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
 "tsInterfaceSpawn": [
  "$ ros2 interface show turtlesim/srv/Spawn",
  "float32 x",
  "float32 y",
  "float32 theta",
  "string name # Optional.  A unique name will be created and returned if this is empty",
  "---",
  "string name"
 ],
 "tsInterfaceReset": [
  "$ ros2 service type /reset; ros2 interface show std_srvs/srv/Empty",
  "std_srvs/srv/Empty",
  "---"
 ],
 "tsSpawn2": [
  "$ ros2 service call /spawn turtlesim/srv/Spawn \"{x: 2.0, y: 2.0, theta: 0.2, name: turtle2}\"",
  "waiting for service to become available...",
  "requester: making request: turtlesim.srv.Spawn_Request(x=2.0, y=2.0, theta=0.2, name='turtle2')",
  "",
  "response:",
  "turtlesim.srv.Spawn_Response(name='turtle2')"
 ],
 "tsSpawnNoname": [
  "$ ros2 service call /spawn turtlesim/srv/Spawn \"{x: 8.0, y: 8.0, theta: 3.14}\"",
  "waiting for service to become available...",
  "requester: making request: turtlesim.srv.Spawn_Request(x=8.0, y=8.0, theta=3.14, name='')",
  "",
  "response:",
  "turtlesim.srv.Spawn_Response(name='turtle3')"
 ],
 "tsSpawnDup": [
  "$ ros2 service call /spawn turtlesim/srv/Spawn \"{x: 5.0, y: 2.0, theta: 0.0, name: turtle2}\"",
  "waiting for service to become available...",
  "requester: making request: turtlesim.srv.Spawn_Request(x=5.0, y=2.0, theta=0.0, name='turtle2')",
  "",
  "response:",
  "turtlesim.srv.Spawn_Response(name='')"
 ],
 "tsTeleport": [
  "$ ros2 service call /turtle1/teleport_absolute turtlesim/srv/TeleportAbsolute \"{x: 8.0, y: 3.0, theta: 1.57}\"",
  "waiting for service to become available...",
  "requester: making request: turtlesim.srv.TeleportAbsolute_Request(x=8.0, y=3.0, theta=1.57)",
  "",
  "response:",
  "turtlesim.srv.TeleportAbsolute_Response()"
 ],
 "tsReset": [
  "$ ros2 service call /reset std_srvs/srv/Empty",
  "waiting for service to become available...",
  "requester: making request: std_srvs.srv.Empty_Request()",
  "",
  "response:",
  "std_srvs.srv.Empty_Response()"
 ],
 "tsTopicList": [
  "$ ros2 topic list",
  "/parameter_events",
  "/rosout",
  "/turtle1/cmd_vel",
  "/turtle1/color_sensor",
  "/turtle1/pose"
 ],
 "tsNodeListAfterSpawn": [
  "$ ros2 node list",
  "/turtlesim"
 ],
 "tsPose1Start": [
  "$ ros2 topic echo /turtle1/pose --once",
  "x: 5.544444561004639",
  "y: 5.544444561004639",
  "theta: 0.0",
  "linear_velocity: 0.0",
  "angular_velocity: 0.0",
  "---"
 ],
 "tsPose1Teleport": [
  "$ ros2 topic echo /turtle1/pose --once",
  "x: 8.0",
  "y: 3.0",
  "theta: 1.5700000524520874",
  "linear_velocity: 0.0",
  "angular_velocity: 0.0",
  "---"
 ],
 "tsPose2": [
  "$ ros2 topic echo /turtle2/pose --once",
  "A message was lost!!!",
  "\ttotal count change:3",
  "\ttotal count: 3---",
  "x: 2.0",
  "y: 2.0",
  "theta: 0.20000000298023224",
  "linear_velocity: 0.0",
  "angular_velocity: 0.0",
  "---"
 ],
 "tsPose3": [
  "$ ros2 topic echo /turtle3/pose --once",
  "x: 8.0",
  "y: 8.0",
  "theta: 3.140000104904175",
  "linear_velocity: 0.0",
  "angular_velocity: 0.0",
  "---"
 ],
 "tsPose1Reset": [
  "$ ros2 topic echo /turtle1/pose --once",
  "x: 5.544444561004639",
  "y: 5.544444561004639",
  "theta: 0.0",
  "linear_velocity: 0.0",
  "angular_velocity: 0.0",
  "---"
 ]
};
const CODE = {
 "add_server": [
  "\"\"\"W06 service server：收到 a、b，回傳 a + b。",
  "",
  "服務名稱 ros_tutorial_srv，型別 course_interfaces/srv/SrvTutorial（int64 a, int64 b --- int64 result）。",
  "對照 ROS 1 版 ros_tutorials_service/src/service_server.cpp。",
  "",
  "試試看（另開一個終端機）：",
  "  ros2 service list",
  "  ros2 service call /ros_tutorial_srv course_interfaces/srv/SrvTutorial \"{a: 2, b: 3}\"",
  "\"\"\"",
  "import rclpy",
  "from rclpy.executors import ExternalShutdownException",
  "from rclpy.node import Node",
  "from course_interfaces.srv import SrvTutorial",
  "",
  "",
  "class AddServer(Node):",
  "    def __init__(self):",
  "        super().__init__('service_server')",
  "        self.srv = self.create_service(SrvTutorial, 'ros_tutorial_srv', self.on_request)",
  "        self.get_logger().info('ready srv server!')",
  "",
  "    def on_request(self, request, response):",
  "        response.result = request.a + request.b",
  "        self.get_logger().info(f'request: a={request.a}, b={request.b} -> result={response.result}')",
  "        return response  # ROS 1 是回傳 true；ROS 2 回傳填好的 response",
  "",
  "",
  "def main():",
  "    try:",
  "        rclpy.init()",
  "        node = AddServer()",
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
 "add_client": [
  "\"\"\"W06 service client：把命令列的兩個整數送給 server，印出結果。",
  "",
  "用法：ros2 run w06_service add_client 2 3",
  "      ros2 run w06_service add_client 2 3 --ros-args -r __node:=my_client   # 也可以加 ROS 參數",
  "對照 ROS 1 版 ros_tutorials_service/src/service_client.cpp。",
  "\"\"\"",
  "import sys",
  "import rclpy",
  "from rclpy.node import Node",
  "from rclpy.utilities import remove_ros_args",
  "from course_interfaces.srv import SrvTutorial",
  "",
  "",
  "def main():",
  "    # 先拿掉 --ros-args 之後的 ROS 參數，剩下的才是我們自己的 a、b",
  "    args = remove_ros_args(sys.argv)",
  "    if len(args) != 3:",
  "        print('Usage: ros2 run w06_service add_client <a> <b>')",
  "        return 1",
  "    rclpy.init()  # 不帶參數：rclpy 自己會讀 sys.argv 裡的 --ros-args",
  "    try:",
  "        node = Node('service_client')",
  "        client = node.create_client(SrvTutorial, 'ros_tutorial_srv')",
  "        # 等 server 出現（server 還沒開時會一直等）",
  "        while not client.wait_for_service(timeout_sec=1.0):",
  "            node.get_logger().info('waiting for ros_tutorial_srv ...')",
  "        request = SrvTutorial.Request()",
  "        request.a = int(args[1])",
  "        request.b = int(args[2])",
  "        future = client.call_async(request)  # 送出請求，不會卡住",
  "        rclpy.spin_until_future_complete(node, future)  # 等到回覆",
  "        node.get_logger().info(f'result: {future.result().result}')",
  "        node.destroy_node()",
  "    except KeyboardInterrupt:",
  "        pass",
  "    finally:",
  "        rclpy.try_shutdown()",
  "    return 0",
  "",
  "",
  "if __name__ == '__main__':",
  "    sys.exit(main())"
 ],
 "SrvTutorial": [
  "int64 a",
  "int64 b",
  "---",
  "int64 result"
 ]
};
