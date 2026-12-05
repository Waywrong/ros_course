"""W15：一次啟動 rosbridge（網頁和 ROS 之間的橋）與 turtlesim。

對照 ROS 1 版（2026 年 Class-9）：
  roslaunch rosbridge_server rosbridge_websocket.launch
  rosrun turtlesim turtlesim_node
ROS 2 的 rosbridge launch 檔是 XML 格式（rosbridge_websocket_launch.xml），這裡用 include 把它和 turtlesim 一起開。

用法：
  ros2 launch w15_web web.launch.py                     # rosbridge（port 9090）＋ turtlesim
  ros2 launch w15_web web.launch.py turtlesim:=false    # 只開 rosbridge（turtlesim 自己另外開）
開好之後，用瀏覽器打開 src/w15_web/www/index.html（不用架網頁伺服器）。

rosbridge 會開兩個 node：
  /rosbridge_websocket：在 port 9090 等網頁連進來，幫網頁 publish、subscribe、呼叫 service
  /rosapi：讓網頁查詢 topic、service 的清單和型別（ros2 topic list 的網頁版）
"""
from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument, IncludeLaunchDescription
from launch.conditions import IfCondition
from launch.launch_description_sources import AnyLaunchDescriptionSource
from launch.substitutions import LaunchConfiguration, PathJoinSubstitution
from launch_ros.actions import Node
from launch_ros.substitutions import FindPackageShare


def generate_launch_description():
    return LaunchDescription([
        DeclareLaunchArgument('turtlesim', default_value='true',
                              description='要不要一起開 turtlesim'),
        # rosbridge_server 套件裡的 XML launch 檔；port 預設 9090
        IncludeLaunchDescription(
            AnyLaunchDescriptionSource(PathJoinSubstitution([
                FindPackageShare('rosbridge_server'), 'launch', 'rosbridge_websocket_launch.xml'])),
            # 網頁斷線後，rosbridge 預設把網頁用過的 publisher 再留 10 秒；這段時間按 Ctrl-C，
            # rosbridge 要等到 10 秒到才結束，launch 等 5 秒就強制關掉它（印出 process has died）。改成 1 秒
            launch_arguments={'unregister_timeout': '1.0'}.items(),
        ),
        Node(package='turtlesim', executable='turtlesim_node', name='turtlesim',
             condition=IfCondition(LaunchConfiguration('turtlesim'))),
    ])
